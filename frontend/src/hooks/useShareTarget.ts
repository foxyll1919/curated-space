import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import type { UploadEntry } from './useUpload'

const CACHE = 'cs-share-target'
const SESSION_KEY = 'cs-share-batch'

// A sign-in redirect may replace the URL before the library mounts. Retain
// only the random batch identifier in this tab, never file bytes or names.
export function rememberShare() {
  const batch = new URLSearchParams(location.search).get('shared')
  if (!batch) return
  try {
    sessionStorage.setItem(SESSION_KEY, batch)
  } catch {
    // The library reports unavailable storage when loading the batch.
  }
}

export function forgetShare() {
  try {
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // This browser has disabled tab storage.
  }
}

export function useShareTarget() {
  const [entries, setEntries] = useState<UploadEntry[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const batch = sessionStorage.getItem(SESSION_KEY)
      if (!batch) return
      if (batch === 'error') {
        sessionStorage.removeItem(SESSION_KEY)
        setError(true)
        return
      }
      if (!/^[0-9a-f-]{36}$/.test(batch)) return
      const cache = await caches.open(CACHE)
      const prefix = '/_shared-files/' + batch + '/'
      const keys = (await cache.keys()).filter((key) => new URL(key.url).pathname.startsWith(prefix))
      const loaded: UploadEntry[] = []
      for (const key of keys) {
        const response = await cache.match(key)
        if (!response) continue
        if (Date.now() - Number(response.headers.get('X-Shared-At')) > 86400000) {
          await cache.delete(key)
          continue
        }
        const file = (await response.formData()).get('media')
        if (!(file instanceof File)) continue
        loaded.push({
          file,
          id: key.url.slice(key.url.lastIndexOf('/') + 1),
          remove: () => {
            void cache.delete(key).catch(() => toast.error('Could not clear a temporary shared file.'))
          },
        })
      }
      if (cancelled) return
      if (!loaded.length) sessionStorage.removeItem(SESSION_KEY)
      setEntries(loaded)
    }
    void load().catch(() => { if (!cancelled) setError(true) })
    return () => { cancelled = true }
  }, [])

  const discard = useCallback(() => {
    for (const entry of entries) entry.remove?.()
    forgetShare()
    setEntries([])
  }, [entries])

  return { entries, discard, error, take: () => setEntries([]) }
}
