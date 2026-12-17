import { useCallback, useEffect, useRef, useState } from 'react'
import { ImagePlusIcon, ShieldIcon, XIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useOutletContext } from 'react-router-dom'
import { useAuth } from '@/lib/auth-context'
import { ACCEPTED_TYPES, type useUploadQueue, type UploadJob } from '@/hooks/useUpload'
import { cn } from 'cn'

/** Rows shown before the batch is collapsed behind a "Show all" control. */
const VISIBLE_JOBS = 4

function readFiles(list: FileList | null): File[] {
  return list ? Array.from(list) : []
}

/** Only screenshots are accepted, so files from a paste or a drop are typed first. */
function looksLikeImage(file: File): boolean {
  return file.type.startsWith('image/')
}

/**
 * The three ways a screenshot arrives: dropped, picked, or pasted. All three
 * funnel into the same validation and the same upload queue.
 *
 * This is deliberately one short band rather than a panel. The library is the
 * point, so the way in stays a single strip above it.
 */
export function UploadSurface() {
  const { account } = useAuth()
  const [dragging, setDragging] = useState(false)
  const [showAllJobs, setShowAllJobs] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const dragDepth = useRef(0)

  const { jobs, enqueue, dismiss, clearSaved, retry, waiting, skipAnalysis, setSkipAnalysis, shared } =
    useOutletContext<ReturnType<typeof useUploadQueue>>()
  const incoming = shared.entries

  const submit = useCallback(
    (files: File[]) => {
      const images = files.filter(looksLikeImage)
      const rejected = files.length - images.length
      if (rejected > 0) {
        toast.error(
          `${rejected} ${rejected === 1 ? 'file was' : 'files were'} skipped. Only images can be saved.`,
        )
      }
      if (images.length === 0) return

      enqueue(images.map((file) => ({ file, id: crypto.randomUUID() })), skipAnalysis)
    },
    [enqueue, skipAnalysis],
  )

  // Paste is the path most people take with a screenshot, so it is bound
  // globally rather than only while the band has focus.
  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      const files = readFiles(event.clipboardData?.files ?? null)
      if (files.length === 0) return
      event.preventDefault()
      submit(files)
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [submit])

  function onDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    dragDepth.current = 0
    setDragging(false)
    submit(readFiles(event.dataTransfer.files))
  }

  const saved = jobs.filter((job) => job.state === 'accepted')
  const failures = jobs.filter((job) => job.state === 'failed')
  const pending = jobs.filter((job) => job.state !== 'accepted' && job.state !== 'failed')
  const ordered = [...failures, ...pending, ...saved]
  const visibleJobs = showAllJobs ? ordered : ordered.slice(0, VISIBLE_JOBS)

  return (
    <section aria-label="Save screenshots" className="flex flex-col gap-3">
      <div
        onDragEnter={(event) => {
          event.preventDefault()
          dragDepth.current += 1
          setDragging(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          event.preventDefault()
          dragDepth.current -= 1
          if (dragDepth.current <= 0) setDragging(false)
        }}
        onDrop={onDrop}
        className={cn(
          'flex flex-col gap-3 rounded-none border border-dashed px-4 py-3',
          'transition-colors duration-150 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between',
          dragging ? 'border-ring bg-ring/6' : 'border-border bg-card/40',
        )}
      >
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-medium text-foreground">
            {dragging ? 'Drop to save' : 'Drop screenshots here, or paste from the clipboard'}
          </p>
          <p className="text-xs text-muted-foreground">
            PNG, JPEG or WebP, up to 8 MB each.
          </p>
        </div>

        <Button onClick={() => inputRef.current?.click()} className="shrink-0 self-start sm:self-auto">
          <ImagePlusIcon data-icon="inline-start" />
          Choose files
        </Button>

        {/*
          The privacy toggle is given its own labelled block and a sentence of
          explanation, because turning it on changes who can see the image.
        */}
        <div className="flex min-w-0 max-w-full items-start gap-2.5 border-t border-border pt-3 sm:border-t-0 sm:pt-0">
          <Switch
            id="skip-analysis"
            checked={skipAnalysis}
            onCheckedChange={setSkipAnalysis}
            className="mt-0.5"
            aria-describedby="skip-analysis-description"
          />
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="skip-analysis" className="text-sm font-medium">
              Don&apos;t analyze
            </Label>
            <p id="skip-analysis-description" className="max-w-[26ch] text-xs text-muted-foreground">
              {skipAnalysis ? 'Saves the image without sending it to Gemini.' : 'Gemini will read the image to suggest a title and tags.'}
            </p>
          </div>
          <ShieldIcon aria-hidden="true" className="mt-0.5 hidden size-4 text-muted-foreground sm:block" />
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          multiple
          hidden
          aria-label="Choose screenshot files"
          onChange={(event) => {
            submit(readFiles(event.target.files))
            event.target.value = ''
          }}
        />
      </div>

      {shared.error && (
        <p role="alert" className="text-sm text-status-failed">
          Could not open the shared files. Choose the images to upload them directly.
        </p>
      )}
      {incoming.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 border-b border-border pb-3 text-sm">
          <p className="min-w-0 flex-auto wrap-anywhere">
            Save {incoming.length} shared {incoming.length === 1 ? 'image' : 'images'} to {account?.email}
            {skipAnalysis ? ' without analysis?' : ' with Gemini analysis?'}
          </p>
          <Button onClick={() => {
            enqueue(incoming, skipAnalysis)
            shared.take()
          }}>Save shared images</Button>
          <Button variant="outline" onClick={shared.discard}>Discard</Button>
        </div>
      )}
      {waiting && (
        <p role="status" className="text-sm text-foreground">
          Upload limit reached. Saving will resume automatically when the limit resets.
        </p>
      )}

      {jobs.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-foreground" role="status">
              {saved.length} of {jobs.length} saved{failures.length ? ', ' + failures.length + ' failed' : ''}
            </p>
            <div className="flex items-center gap-1">
              {jobs.length > VISIBLE_JOBS ? (
                <Button variant="ghost" size="xs" onClick={() => setShowAllJobs((open) => !open)}>
                  {showAllJobs ? 'Show less' : `Show all ${jobs.length}`}
                </Button>
              ) : null}
              {saved.length > 0 ? (
                <Button variant="ghost" size="xs" onClick={clearSaved}>
                  Clear saved
                </Button>
              ) : null}
            </div>
          </div>
          <ul className="flex flex-col">
            {visibleJobs.map((job) => (
              <li
                key={job.localId}
                className="flex items-center gap-3 border-b border-border py-1.5 text-sm last:border-b-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-foreground" title={job.name}>{job.name}</p>
                  {job.error && <p className="wrap-anywhere text-sm text-status-failed">{job.error}</p>}
                </div>
                {job.retryable && (
                  <Button variant="outline" size="sm" onClick={() => retry(job.localId)}
                    aria-label={'Retry ' + job.name}>
                    Retry
                  </Button>
                )}
                <span
                  className={cn(
                    'shrink-0 text-xs',
                    job.state === 'failed' ? 'text-status-failed' : 'text-muted-foreground',
                  )}
                >
                  {JOB_TEXT[job.state]}
                </span>
                {job.state === 'failed' || job.state === 'accepted' ? (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => dismiss(job.localId)}
                    aria-label={`Dismiss ${job.name}`}
                  >
                    <XIcon />
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}

const JOB_TEXT: Record<UploadJob['state'], string> = {
  queued: 'Waiting',
  uploading: 'Saving',
  waiting: 'Rate limited',
  accepted: 'Saved',
  failed: 'Failed',
}
