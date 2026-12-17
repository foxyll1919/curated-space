import { useCallback, useEffect, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { AlertCircleIcon, CompassIcon, RefreshCwIcon, SearchXIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ItemCard } from '@/components/ItemCard'
import { MasonryItem } from '@/components/MasonryItem'
import { InfiniteScrollSentinel, PendingCard } from '@/components/PendingCard'
import { LibraryControls, type Filters } from '@/components/LibraryControls'
import { UploadSurface } from '@/components/UploadSurface'
import { isItemStatus, labelEntries, type ItemStatus } from '@/lib/api'
import { itemRatio } from '@/lib/ratio'
import type { useUploadQueue } from '@/hooks/useUpload'
import { itemKeys, useInfiniteItems, useItemStatusPoll } from '@/hooks/useItems'

const SKELETON_COUNT = 10
const GRID_CLASSES =
  'grid grid-cols-1 gap-x-4 gap-y-0 [grid-auto-rows:8px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'

function readFilters(params: URLSearchParams): Filters {
  const q = params.get('q') ?? ''
  const status = params.get('status')
  const label = params.get('label')
  return {
    q,
    ...(status && isItemStatus(status) ? { status: status as ItemStatus } : {}),
    ...(label ? { label } : {}),
  }
}

export function LibraryPage() {
  const [params, setParams] = useSearchParams()
  const queryClient = useQueryClient()
  const { jobs } = useOutletContext<ReturnType<typeof useUploadQueue>>()
  useEffect(() => {
    if (!params.has('shared')) return
    const next = new URLSearchParams(params)
    next.delete('shared')
    setParams(next, { replace: true })
  }, [params, setParams])

  const filters = useMemo(() => readFilters(params), [params])

  const query = useMemo(
    () => ({ q: filters.q, status: filters.status, label: filters.label }),
    [filters.q, filters.status, filters.label],
  )

  const { data, isPending, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteItems(query)

  const pages = data?.pages
  const serverItems = useMemo(() => (pages ?? []).flatMap((page) => page.items), [pages])

  /**
   * Labels for the filter menu are gathered from what the backend has actually
   * returned so far. Nothing is assumed about the taxonomy.
   */
  const labels = useMemo(() => {
    const found = new Set<string>()
    for (const item of serverItems) {
      for (const [, value] of labelEntries(item)) found.add(value)
    }
    return [...found].sort((a, b) => a.localeCompare(b))
  }, [serverItems])

  const onChange = useCallback(
    (next: Filters) => {
      const updated = new URLSearchParams()
      if (next.q) updated.set('q', next.q)
      if (next.status) updated.set('status', next.status)
      if (next.label) updated.set('label', next.label)
      setParams(updated, { replace: true })
    },
    [setParams],
  )

  const onResolved = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: itemKeys.lists() })
  }, [queryClient])

  // The server owns filter membership, including newly accepted screenshots.
  const total = serverItems.length
  const filtering = filters.q !== '' || filters.status !== undefined || filters.label !== undefined
  const showEmptyLibrary = !isPending && !isError && total === 0 && !filtering
  const showNoMatches = !isPending && !isError && total === 0 && filtering

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="sr-only">Screenshot library</h1>
      <UploadSurface />
      {filtering && jobs.map(({ itemId, itemStatus }) =>
        itemId && (itemStatus === 'pending' || itemStatus === 'processing') &&
        !serverItems.some((item) => item.id === itemId) ? (
          <FilteredUpload key={itemId} id={itemId} onResolved={onResolved} />
        ) : null,
      )}

      <LibraryControls
        filters={filters}
        onChange={onChange}
        labels={labels}
        resultCount={isPending ? null : total}
      />

      {isError && error ? (
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>The library could not be loaded</AlertTitle>
          <AlertDescription className="flex flex-col items-start gap-3">
            <span>{error.message}</span>
            <Button variant="outline" size="sm" onClick={() => void queryClient.invalidateQueries()}>
              <RefreshCwIcon data-icon="inline-start" />
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      ) : null}

      {isPending ? <GridSkeleton /> : null}

      {showEmptyLibrary ? <EmptyLibrary /> : null}
      {showNoMatches ? <NoMatches filters={filters} onClear={() => onChange({ q: '' })} /> : null}

      {serverItems.length > 0 ? (
        <ul className={GRID_CLASSES} aria-label="Saved screenshots">
          {serverItems.map((item) => (
            <MasonryItem key={item.id} ratio={itemRatio(item)}>
              {item.status === 'pending' || item.status === 'processing' ? (
                <PendingCard item={item} onResolved={onResolved} />
              ) : (
                <ItemCard item={item} />
              )}
            </MasonryItem>
          ))}
          <InfiniteScrollSentinel
            hasMore={Boolean(hasNextPage)}
            busy={Boolean(isFetchingNextPage)}
            onLoadMore={() => void fetchNextPage()}
          />
        </ul>
      ) : null}
    </div>
  )
}

// A new item may only match the current search after its title and tags arrive.
function FilteredUpload({ id, onResolved }: { id: string; onResolved: () => void }) {
  const { settled, gaveUp } = useItemStatusPoll(id)
  useEffect(() => {
    if (settled && !gaveUp) onResolved()
  }, [settled, gaveUp, onResolved])
  return null
}

function GridSkeleton() {
  return (
    <ul className={GRID_CLASSES} aria-hidden="true">
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <MasonryItem key={index} ratio={index % 3 === 0 ? 1.8 : index % 3 === 1 ? 0.75 : 1.2}>
          <div className="flex h-full flex-col overflow-hidden rounded-none border border-border bg-card">
            <Skeleton className="min-h-0 flex-1 rounded-none bg-muted" />
            <div className="flex shrink-0 flex-col justify-center gap-2 border-t border-border p-2.5">
              <Skeleton className="h-4 w-4/5 rounded-none" />
              <Skeleton className="h-3 w-2/5 rounded-none" />
            </div>
          </div>
        </MasonryItem>
      ))}
    </ul>
  )
}

function EmptyLibrary() {
  return (
    <div className="flex flex-col items-start gap-3 border-t border-border py-16">
      <CompassIcon className="size-6 text-muted-foreground" aria-hidden="true" />
      <p className="font-serif text-xl italic text-balance text-foreground">Nothing saved yet</p>
      <p className="max-w-prose text-sm text-pretty text-muted-foreground">
        Drop a screenshot above, paste one straight from the clipboard, or pick files. For sensitive
        screenshots, turn on “Don’t analyze” before saving. You can add titles and tags yourself.
      </p>
    </div>
  )
}

function NoMatches({ filters, onClear }: { filters: Filters; onClear: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 border-t border-border py-16">
      <SearchXIcon className="size-6 text-muted-foreground" aria-hidden="true" />
      <p className="font-serif text-xl italic text-balance text-foreground">No screenshots match</p>
      <p className="max-w-prose text-sm text-muted-foreground">
        {filters.q ? (
          <>
            Nothing matches <span className="wrap-anywhere text-foreground">{filters.q}</span>. Terms are matched
            together, so all of them have to appear.
          </>
        ) : (
          'No screenshots match these filters.'
        )}
      </p>
      <Button variant="outline" onClick={onClear} className="mt-1">
        Clear search and filters
      </Button>
    </div>
  )
}
