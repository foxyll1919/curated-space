import { Navigate, Outlet, RouterProvider, createBrowserRouter, useLocation } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppShell } from '@/components/AppShell'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { AuthProvider } from '@/hooks/useAuth'
import { useUploadQueue } from '@/hooks/useUpload'
import { useAuth } from '@/lib/auth-context'
import { isApiError } from '@/lib/api'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      retry: (failureCount, error) => {
        // A 404 or a refused session will not fix itself, so it is not retried.
        if (isApiError(error) && (error.isNotFound || error.isUnauthorized)) return false
        return failureCount < 2
      },
    },
  },
})

/**
 * Gate for the signed-in part of the app.
 *
 * While the "who am I" request is in flight nothing is rendered, so the library
 * never flashes before the cookie turns out to be expired. The attempted path
 * travels along in router state and the sign-in page returns to it afterwards.
 */
function RequireAccount() {
  const { isLoading, account } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <span className="text-sm text-muted-foreground">Checking your session…</span>
      </div>
    )
  }

  if (account === null) {
    return <Navigate to="/welcome" replace state={{ from: location.pathname }} />
  }

  return <SignedInShell key={account.id} />
}

function SignedInShell() {
  const uploads = useUploadQueue()
  return (
    <AppShell>
      <Outlet context={uploads} />
    </AppShell>
  )
}

/** Keeps a signed-in reader away from the sign-in page. */
function RedirectIfSignedIn() {
  const { isLoading, account } = useAuth()
  if (!isLoading && account) return <Navigate to="/" replace />
  return <LoginPage />
}

/** Shows the landing page to visitors, redirects signed-in users to the library. */
function LandingGate() {
  const { isLoading, account } = useAuth()
  if (isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <span className="text-sm text-muted-foreground">Loading…</span>
      </div>
    )
  }
  if (account) return <Navigate to="/" replace />
  return <LandingPage />
}

const router = createBrowserRouter([
  {
    path: '/welcome',
    element: <LandingGate />,
  },
  {
    path: '/login',
    element: <RedirectIfSignedIn />,
  },
  {
    // The service worker intercepts POST /share from the OS share sheet,
    // stashes the files, and redirects to /?shared=<batch>. A direct GET /share
    // (e.g. a bookmark) just goes to the library.
    path: '/share',
    element: <Navigate to="/" replace />,
  },
  {
    path: '/',
    element: <RequireAccount />,
    hydrateFallbackElement: <p role="status" className="p-6 text-sm">Loading library…</p>,
    children: [
      { index: true, lazy: async () => ({ Component: (await import('@/pages/LibraryPage')).LibraryPage }) },
      { path: 'ask', lazy: async () => ({ Component: (await import('@/pages/AskPage')).AskPage }) },
      { path: 'settings', lazy: async () => ({ Component: (await import('@/pages/SettingsPage')).SettingsPage }) },
      { path: 'usage', element: <Navigate to="/settings" replace /> },
      { path: 'item/:id', lazy: async () => ({ Component: (await import('@/pages/ItemPage')).ItemPage }) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <RouterProvider router={router} />
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
