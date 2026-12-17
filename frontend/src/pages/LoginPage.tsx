import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate, useSearchParams, type Location } from 'react-router-dom'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/lib/auth-context'
import { ApiError } from '@/lib/errors'

type Mode = 'sign-in' | 'create'

/**
 * Where to go after signing in: back to whatever protected page sent the
 * reader here, or the library. `/login` is never a valid destination.
 */
function returnPath(location: Location): string {
  const from = (location.state as { from?: string } | null)?.from
  return from && from !== '/login' ? from : '/'
}

/** Human-friendly messages for Google OAuth error codes from the callback. */
const GOOGLE_ERROR_MESSAGES: Record<string, string> = {
  google_denied: 'You cancelled the Google sign-in.',
  google_missing_params: 'The sign-in response was incomplete. Try again.',
  google_state_mismatch: 'The sign-in session expired. Try again.',
  google_exchange_failed: 'Could not complete sign-in with Google. Try again.',
  google_unverified_email: 'Google did not provide a verified email address.',
  google_account_error: 'Could not create or link your account. Registration may be closed.',
}

/**
 * Sign in, or create the very first account.
 *
 * Both modes live on one page because a fresh install has exactly one person in
 * it: until the reader picks a tab, the form shows "create account" if nobody
 * has signed up yet and "sign in" otherwise. That is derived from
 * `GET /auth/status` during render rather than stored, so it corrects itself the
 * moment the status arrives or changes.
 *
 * The password is sent once and never stored, read back or logged. There is no
 * "remember me" checkbox on purpose: the session cookie is the only credential
 * and the backend sets its own lifetime.
 */
export function LoginPage() {
  const { account, isLoading, isSubmitting, status, signIn, createAccount } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const [choice, setChoice] = useState<Mode | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState<string | null>(() => {
    const code = searchParams.get('error')
    return code ? GOOGLE_ERROR_MESSAGES[code] ?? 'Sign-in with Google failed. Try again.' : null
  })
  const emailRef = useRef<HTMLInputElement>(null)
  const emailId = useId()
  const passwordId = useId()
  const confirmationId = useId()

  // Nobody has signed up yet, so create one; otherwise sign in.
  const isCreate = choice !== null ? choice === 'create' : status?.users === 0

  // Remove the OAuth callback code once the initial message is captured.
  useEffect(() => {
    if (!searchParams.has('error')) return
    const next = new URLSearchParams(searchParams)
    next.delete('error')
    setSearchParams(next, { replace: true, state: location.state })
  }, [searchParams, setSearchParams, location.state])

  useEffect(() => {
    if (error) emailRef.current?.focus()
  }, [error])

  // A signed-in reader has no business on this page.
  if (!isLoading && account) {
    return <Navigate to={returnPath(location)} replace />
  }

  const registrationOpen = status?.registration_open ?? false
  const googleEnabled = status?.google_enabled ?? false
  const mismatch = isCreate && confirmation.length > 0 && confirmation !== password

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (isCreate && confirmation !== password) {
      setError('Those passwords do not match.')
      return
    }

    try {
      if (isCreate) {
        await createAccount(email.trim(), password)
      } else {
        await signIn(email.trim(), password)
      }
      // The provider now holds an account, so the redirect above takes over.
      navigate(returnPath(location), { replace: true })
    } catch (cause) {
      // The backend answers every failed attempt the same way, so this message
      // cannot be used to tell whether an address exists.
      if (cause instanceof ApiError) {
        setError(
          cause.isRateLimited
            ? 'Too many attempts. Wait a minute, then try again.'
            : cause.status === 401
              ? 'That email and password do not match an account.'
              : cause.message,
        )
      } else {
        setError('Could not reach the server. Check that the backend is running.')
      }
      setPassword('')
      setConfirmation('')
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="flex items-center justify-end px-4 pt-4 sm:px-6">
        <ThemeToggle />
      </div>

      <main className="flex flex-1 items-center justify-center px-4 pb-16 sm:px-6">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2.5 font-serif text-[17px] italic leading-none text-foreground">
            <img
              src="/favicon.jpg"
              alt=""
              aria-hidden="true"
              className="size-5 rounded-full object-cover"
            />
            Curated Space
          </div>

          <h1 className="mt-8 font-serif text-3xl italic text-balance leading-tight tracking-tight">
            {isCreate ? 'Create your account' : 'Sign in'}
          </h1>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">
            {isCreate
              ? 'This library is private. One account owns the screenshots, and nothing is shared without your permission.'
              : 'Your screenshot library is waiting.'}
          </p>

          {googleEnabled ? (
            <>
              <a
                href="/api/v1/auth/google"
                className="mt-8 flex h-10 w-full items-center justify-center gap-2.5 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <svg className="size-[18px]" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </a>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">or</span>
                </div>
              </div>
            </>
          ) : null}

          <form onSubmit={onSubmit} noValidate className={`flex flex-col gap-5${googleEnabled ? '' : ' mt-8'}`}>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={emailId} className="text-sm font-medium">
                Email
              </label>
              <Input
                ref={emailRef}
                id={emailId}
                name="email"
                type="email"
                autoComplete="username"
                required
                spellCheck={false}
                autoFocus={!googleEnabled}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="h-10 px-3"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={passwordId} className="text-sm font-medium">
                Password
              </label>
              <Input
                id={passwordId}
                name="password"
                type="password"
                autoComplete={isCreate ? 'new-password' : 'current-password'}
                required
                minLength={isCreate ? 10 : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-10 px-3"
              />
              {isCreate ? (
                <p className="text-xs text-muted-foreground">
                  At least 10 characters. A short sentence you can remember beats a
                  scrambled word.
                </p>
              ) : null}
            </div>

            {isCreate ? (
              <div className="flex flex-col gap-1.5">
                <label htmlFor={confirmationId} className="text-sm font-medium">
                  Confirm password
                </label>
                <Input
                  id={confirmationId}
                  name="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  aria-invalid={mismatch || undefined}
                  className="h-10 px-3"
                />
                {mismatch ? (
                  <p className="text-xs text-destructive">Those passwords do not match.</p>
                ) : null}
              </div>
            ) : null}

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <Button type="submit" disabled={isSubmitting} className="h-10 justify-center">
              {isSubmitting
                ? isCreate
                  ? 'Creating account…'
                  : 'Signing in…'
                : isCreate
                  ? 'Create account'
                  : 'Sign in'}
            </Button>
          </form>

          {registrationOpen ? (
            <p className="mt-6 text-sm text-muted-foreground">
              {isCreate ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setChoice('sign-in')
                      setError(null)
                    }}
                    className="text-foreground underline decoration-orchid decoration-2 underline-offset-4"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  First time here?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setChoice('create')
                      setError(null)
                    }}
                    className="text-foreground underline decoration-orchid decoration-2 underline-offset-4"
                  >
                    Create an account
                  </button>
                </>
              )}
            </p>
          ) : (
            <p className="mt-6 text-xs text-muted-foreground">
              This library already has an account. Ask its owner to add yours.
            </p>
          )}
        </div>
      </main>
    </div>
  )
}
