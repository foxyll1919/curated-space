import { useCallback, useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { api, type ItemStatus } from '@/lib/api'
import { ApiError } from '@/lib/errors'
import { itemKeys } from './useItems'
import { useShareTarget } from './useShareTarget'

const MAX_BYTES = 8 * 1024 * 1024
export const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const CONCURRENCY = 2
const MAX_ATTEMPTS = 4

export type UploadJob = {
  localId: string
  name: string
  state: 'queued' | 'uploading' | 'waiting' | 'accepted' | 'failed'
  itemId?: string
  itemStatus?: ItemStatus
  error?: string
  retryable?: boolean
}

export type UploadEntry = {
  id: string
  file: File
  remove?: () => void
}

type QueuedJob = UploadEntry & { skipAnalysis: boolean }

function validate(file: File): string | undefined {
  if (!ACCEPTED_TYPES.includes(file.type)) return 'Choose a PNG, JPEG or WebP image.'
  if (file.size > MAX_BYTES) return 'Choose an image under 8 MB.'
  if (!file.size) return 'This file is empty.'
}

/** Owned by the signed-in layout. Route changes keep the queue, sign-out drops it. */
export function useUploadQueue() {
  const client = useQueryClient()
  const shared = useShareTarget()
  const [skipAnalysis, setSkipAnalysis] = useState(false)
  const [jobs, setJobs] = useState<UploadJob[]>([])
  const queue = useRef<QueuedJob[]>([])
  const failed = useRef(new Map<string, QueuedJob>())
  const active = useRef(0)
  const mounted = useRef(true)
  const pauseUntil = useRef(0)

  useEffect(() => {
    const failedEntries = failed.current
    mounted.current = true
    return () => {
      mounted.current = false
      queue.current = []
      failedEntries.clear()
    }
  }, [])

  const patch = useCallback((id: string, changes: Partial<UploadJob>) => {
    setJobs((current) => current.map((job) => job.localId === id ? { ...job, ...changes } : job))
  }, [])

  const pump = useCallback(function pump() {
    async function send(entry: QueuedJob) {
      const { file, id, skipAnalysis } = entry
      for (let attempt = 1; mounted.current; attempt++) {
        while (pauseUntil.current > Date.now()) {
          patch(id, { state: 'waiting' })
          await new Promise((resolve) => window.setTimeout(resolve, pauseUntil.current - Date.now()))
          if (!mounted.current) return
        }
        patch(id, { state: 'uploading' })
        let accepted
        try {
          accepted = await api.upload(file, skipAnalysis, id)
        } catch (cause) {
          if (!mounted.current) return
          const error = cause instanceof ApiError ? cause : null
          if (error?.isRateLimited) {
            pauseUntil.current = Math.max(pauseUntil.current, Date.now() + (error.retryAfterMs ?? 60_000))
            if (attempt < MAX_ATTEMPTS) continue
          }
          failed.current.set(id, entry)
          patch(id, {
            state: 'failed',
            error: error?.message ?? 'That file could not be uploaded.',
            retryable: !error || error.isRateLimited || error.status === 0 || error.status >= 500,
          })
          return
        }
        entry.remove?.()
        if (!mounted.current) return
        patch(id, {
          state: 'accepted',
          itemId: accepted.id,
          itemStatus: accepted.status as ItemStatus,
        })
        void client.invalidateQueries({ queryKey: itemKeys.lists() })
        return
      }
    }

    while (mounted.current && active.current < CONCURRENCY && queue.current.length) {
      const entry = queue.current.shift()
      if (!entry) return
      active.current++
      void send(entry).finally(() => {
        active.current--
        pump()
      })
    }
  }, [client, patch])

  const enqueue = useCallback((entries: UploadEntry[], skipAnalysis: boolean) => {
    const added = entries.map((entry): UploadJob => {
      const error = validate(entry.file)
      const job = { ...entry, skipAnalysis }
      if (error) failed.current.set(entry.id, job)
      else queue.current.push(job)
      return { localId: entry.id, name: entry.file.name, state: error ? 'failed' : 'queued', error }
    })
    setJobs((current) => [...current, ...added])
    pump()
    return added
  }, [pump])

  function retry(id: string) {
    const entry = failed.current.get(id)
    if (!entry) return
    failed.current.delete(id)
    patch(id, { state: 'queued', error: undefined, retryable: false })
    queue.current.push(entry)
    pump()
  }

  function dismiss(id: string) {
    failed.current.get(id)?.remove?.()
    failed.current.delete(id)
    setJobs((current) => current.filter((job) => job.localId !== id))
  }

  function clearSaved() {
    setJobs((current) => current.filter((job) => job.state !== 'accepted'))
  }

  const waiting = jobs.some((job) => job.state === 'waiting')
  return { jobs, enqueue, dismiss, clearSaved, retry, waiting, skipAnalysis, setSkipAnalysis, shared }
}
