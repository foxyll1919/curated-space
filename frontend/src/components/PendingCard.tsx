import { useEffect, useRef } from 'react'
import { RefreshCwIcon } from 'lucide-react'
import type { Item } from '@/lib/api'
import { MASONRY_CAPTION_PX } from '@/components/MasonryItem'
import { StatusChip } from '@/components/StatusChip'
import { Button } from '@/components/ui/button'
import { useItemStatusPoll } from '@/hooks/useItems'
import { cn } from 'cn'

type PendingCardProps = {
  item: Item
  onResolved: () => void
}

export function PendingCard({ item, onResolved }: PendingCardProps) {
  const { item: polled, gaveUp, error, settled, refresh } = useItemStatusPoll(item.id)

  useEffect(() => {
    if (settled && !gaveUp) onResolved()
  }, [settled, gaveUp, onResolved])

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-none border border-border bg-card">
      {gaveUp || error ? (
        <div className="flex min-h-0 flex-1 items-center justify-center p-4">
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-sm font-medium text-foreground">{error ? 'Screenshot unavailable' : 'Still processing'}</p>
            <p className="text-sm text-muted-foreground">
              {error ? 'Refresh the library to check this item.' : 'Your screenshot is saved. Analysis is taking longer than usual.'}
            </p>
            <Button variant="outline" onClick={refresh}>
              <RefreshCwIcon data-icon="inline-start" />
              Check again
            </Button>
          </div>
        </div>
      ) : (
        <div className="cs-shimmer min-h-0 flex-1 bg-muted" role="status">
          <span className="sr-only">Analyzing this screenshot.</span>
        </div>
      )}
      <CardFooter status={polled?.status ?? item.status} />
    </div>
  )
}

function CardFooter({ status }: { status: Item['status'] }) {
  return (
    <div
      className="flex shrink-0 flex-col justify-between gap-1.5 border-t border-border px-2.5 py-2"
      style={{ height: MASONRY_CAPTION_PX }}
    >
      <p className="line-clamp-2 font-serif text-[15px] leading-snug text-muted-foreground">
        Reading the screenshot
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <StatusChip status={status} />
      </div>
    </div>
  )
}

/**
 * Loads the next cursor page when a sentinel near the end scrolls into view.
 * The observer is disconnected once the backend stops offering a cursor.
 */
export function InfiniteScrollSentinel({
  hasMore,
  onLoadMore,
  busy,
}: {
  hasMore: boolean
  onLoadMore: () => void
  busy: boolean
}) {
  const ref = useRef<HTMLLIElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || !hasMore || busy) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoadMore()
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, busy, onLoadMore])

  if (!hasMore) return null

  return (
    <li ref={ref} className={cn('col-span-full flex justify-center py-8')}>
      {busy ? <p className="text-sm text-muted-foreground">Loading more</p> : null}
    </li>
  )
}