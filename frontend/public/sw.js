/// <reference lib="webworker" />

/**
 * Service worker for Curated Space PWA.
 *
 * Two jobs:
 * 1. Cache the app shell so it loads instantly on repeat visits.
 * 2. Intercept Web Share Target POST requests (images shared from the OS share
 *    sheet) and hand them to the client page for authenticated upload.
 *
 * The session cookie is httpOnly, so the SW cannot read it; API requests are
 * always made by the page, not by the SW.
 */

const SW_VERSION = '2'
const CACHE_NAME = `cs-shell-v${SW_VERSION}`

/** App shell assets cached on install. */
const SHELL_ASSETS = ['/', '/manifest.json']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  )
  // Activate immediately without waiting for existing tabs to close.
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  // Purge old caches from previous versions.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('cs-shell-v') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  )
  // Start controlling all open tabs immediately.
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)

  // ── Share Target POST ─────────────────────────────────────────────
  // The OS share sheet posts to /share. The SW intercepts it, stashes
  // the shared file(s) in a temporary cache, and redirects to the app
  // at /?shared=<batch> so the client page can pick them up and upload with
  // the user's session cookie.
  if (url.pathname === '/share' && event.request.method === 'POST') {
    event.respondWith(handleShareTarget(event.request))
    return
  }

  // ── API calls go straight to network ──────────────────────────────
  if (url.pathname.startsWith('/api/')) return

  // ── App shell: network-first with cache fallback ──────────────────
  // Navigation requests (HTML) fall back to the cached shell so the
  // app still loads offline. Static assets (JS/CSS) use the same
  // strategy; Vite hashes filenames, so a stale cache self-corrects
  // on the next online load.
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone))
          return response
        })
        .catch(() => caches.match('/').then((r) => r || new Response('Offline', { status: 503 })))
    )
    return
  }
})

/** Stash shared files and redirect the browser to the app. */
async function handleShareTarget(request) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('media').filter((file) => file instanceof File)
    if (!files.length) throw new Error('No files')
    const cache = await caches.open('cs-share-target')
    const batch = crypto.randomUUID()
    // Store binary multipart bodies separately so retries keep only unsaved files.
    for (const key of await cache.keys()) {
      const response = await cache.match(key)
      if (response && Date.now() - Number(response.headers.get('X-Shared-At')) > 86400000) {
        await cache.delete(key)
      }
    }
    const written = []
    try {
      for (const file of files) {
        const key = '/_shared-files/' + batch + '/' + crypto.randomUUID()
        const body = new FormData()
        body.append('media', file)
        await cache.put(key, new Response(body, { headers: { 'X-Shared-At': String(Date.now()) } }))
        written.push(key)
      }
    } catch (error) {
      await Promise.all(written.map((key) => cache.delete(key)))
      throw error
    }
    return Response.redirect('/?shared=' + batch, 303)
  } catch {
    return Response.redirect('/?shared=error', 303)
  }
}
