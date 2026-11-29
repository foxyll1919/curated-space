import { useCallback, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { api } from '@/lib/api'

/**
 * Picks up images stashed by the service worker's share target handler and
 * uploads them through the normal authenticated API.
 *
 * The SW cannot call the API itself (the session cookie is httpOnly and not
 * accessible from a service worker), so the flow is:
 *
 * 1. OS share sheet → POST /share → SW intercepts, stashes files in a
 *    temporary cache, redirects to /?shared=1
 * 2. The app loads, this hook sees `?shared=1`, reads the cache, uploads
 *    each file, and cleans up.
 */
export function useShareTarget() {
  const [searchParams, setSearchParams] = useSearchParams()
  const processed = useRef(false)

  const processSharedFiles = useCallback(async () => {
    if (processed.current) return
    processed.current = true

    try {
      const cache = await caches.open('cs-share-target')
      const response = await cache.match('/_shared-files')
      if (!response) return

      const files: Array<{ name: string; type: string; buffer: number[] }> =
        await response.json()

      await cache.delete('/_shared-files')

      if (files.length === 0) return

      toast(`Saving ${files.length} shared ${files.length === 1 ? 'screenshot' : 'screenshots'}…`)

      let succeeded = 0
      let failed = 0

      for (const entry of files) {
        try {
          const bytes = new Uint8Array(entry.buffer)
          const file = new File([bytes], entry.name || 'shared-image.png', {
            type: entry.type || 'image/png',
          })
          await api.upload(file, false)
          succeeded++
        } catch {
          failed++
        }
      }

      if (succeeded > 0) {
        toast.success(
          `${succeeded} ${succeeded === 1 ? 'screenshot' : 'screenshots'} saved to your library.`,
        )
      }
      if (failed > 0) {
        toast.error(`${failed} ${failed === 1 ? 'screenshot' : 'screenshots'} could not be saved.`)
      }
    } catch (err) {
      console.error('Share target processing failed:', err)
      toast.error('Could not process the shared image.')
    }
  }, [])

  useEffect(() => {
    if (searchParams.get('shared') === '1') {
      setSearchParams({}, { replace: true })
      void processSharedFiles()
    }
  }, [searchParams, setSearchParams, processSharedFiles])
}
