import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpIcon,
  MessageSquarePlusIcon,
  HistoryIcon,
  SquareIcon,
  Trash2Icon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { api } from '@/lib/api'
import type { AskSource } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'
import { useConversations } from '@/hooks/useConversations'
import type { ChatMessage } from '@/hooks/useConversations'
import { cn } from 'cn'

const SUGGESTIONS = [
  'What design references have I saved?',
  'Show me screenshots related to dashboards',
  'Which screenshots mention authentication?',
]

// ---------------------------------------------------------------------------
// Lightweight inline markdown renderer
// ---------------------------------------------------------------------------

function MarkdownText({ text, sources }: { text: string; sources: AskSource[] }) {
  const parts = text.split(/(\[(?:screenshot\s+)?[\w-]+\]|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith('[')) {
          const id = part.slice(1, -1).replace(/^screenshot\s+/, '')
          const index = sources.findIndex((source) => source.id === id)
          if (index >= 0) {
            return (
              <Link
                key={i}
                to={`/item/${encodeURIComponent(id)}`}
                className="font-medium underline underline-offset-2"
                aria-label={`Source ${index + 1}, ${sources[index]?.title || 'Untitled screenshot'}`}
              >
                [{index + 1}]
              </Link>
            )
          }
        }
        if (part.startsWith('**') && part.endsWith('**'))
          return (
            <strong key={i} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          )
        if (part.startsWith('*') && part.endsWith('*'))
          return (
            <em key={i} className="italic">
              {part.slice(1, -1)}
            </em>
          )
        if (part.startsWith('`') && part.endsWith('`'))
          return (
            <code key={i} className="rounded bg-muted px-1 py-0.5 text-[13px]">
              {part.slice(1, -1)}
            </code>
          )
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}

function AnswerBlock({ text, sources }: { text: string; sources: AskSource[] }) {
  const lines = text.split('\n')
  return (
    <div className="max-w-[74ch] space-y-2 text-[15px] leading-7 text-foreground">
      {lines.map((line, i) => {
        const trimmed = line.trim()
        if (!trimmed) return <div key={i} className="h-2" />
        const bullet = trimmed.match(/^[-•*]\s+(.+)/)
        if (bullet) {
          return (
            <div key={i} className="flex gap-2 pl-2">
              <span className="mt-[11px] size-1 shrink-0 rounded-full bg-muted-foreground" />
              <MarkdownText text={bullet[1]!} sources={sources} />
            </div>
          )
        }
        const numbered = trimmed.match(/^(\d+)[.)]\s+(.+)/)
        if (numbered) {
          return (
            <div key={i} className="flex gap-2 pl-2">
              <span className="mt-0.5 shrink-0 text-xs font-medium text-muted-foreground">
                {numbered[1]}.
              </span>
              <MarkdownText text={numbered[2]!} sources={sources} />
            </div>
          )
        }
        return (
          <p key={i}>
            <MarkdownText text={trimmed} sources={sources} />
          </p>
        )
      })}
    </div>
  )
}

function SourceCard({ source, number }: { source: AskSource; number: number }) {
  const [imgError, setImgError] = useState(false)
  return (
    <Link
      to={`/item/${encodeURIComponent(source.id)}`}
      className="group flex min-w-0 items-center gap-3 border-t border-border py-3 hover:bg-muted"
    >
      {!imgError && (
        <img
          src={api.imageUrl(source.id)}
          alt=""
          className="h-14 w-20 shrink-0 bg-muted object-contain"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      )}
      <div className="min-w-0">
        <p className="line-clamp-2 text-sm font-medium group-hover:underline">
          [{number}] {source.title || 'Untitled screenshot'}
        </p>
        {source.description && (
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{source.description}</p>
        )}
      </div>
    </Link>
  )
}

type Pending = {
  conversationId: string
  messageId: string
  controller: AbortController
}

const MAX_QUESTION = 1000

export function AskPage() {
  const { account } = useAuth()
  const {
    conversations, activeConversation, activeId, startNewConversation, selectConversation,
    deleteConversation, clearAllConversations, addMessage, updateMessage,
  } = useConversations(account?.id)

  const [question, setQuestion] = useState('')
  const [historyOpen, setHistoryOpen] = useState(false)
  const [partial, setPartial] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef<Pending | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const latestRef = useRef<HTMLElement>(null)
  const messages = activeConversation?.messages ?? []

  useEffect(() => () => {
    pending.current?.controller.abort()
    pending.current = null
  }, [])

  // Keep the start of a long answer in view. Never yank the reader back
  // down the page each time a new token arrives.
  useEffect(() => {
    latestRef.current?.scrollIntoView({ block: 'start' })
  }, [activeId, messages.length])

  function stop() {
    const request = pending.current
    if (!request) return
    pending.current = null
    request.controller.abort()
    updateMessage(request.conversationId, request.messageId, { error: 'You stopped this answer.' })
    setBusy(false)
    setPartial('')
  }

  function openConversation(id: string | null) {
    if (id !== activeId || !id) {
      stop()
      setQuestion('')
      if (id) selectConversation(id)
      else startNewConversation()
    }
    setHistoryOpen(false)
    inputRef.current?.focus({ preventScroll: true })
  }

  async function submit(retry?: ChatMessage) {
    const trimmed = (retry?.question ?? question).trim()
    if (!trimmed || trimmed.length > MAX_QUESTION || pending.current) return

    const prior = retry ? messages.slice(0, messages.indexOf(retry)) : messages
    const history = prior
      .filter((m) => m.response)
      .slice(-6)
      .flatMap((m) => [
        { role: 'user' as const, content: m.question.slice(0, MAX_QUESTION) },
        { role: 'assistant' as const, content: Array.from(m.response!.answer).slice(0, 2000).join('') },
      ])

    const { conversationId, messageId } = addMessage(trimmed, retry?.id)
    const controller = new AbortController()
    const request = { conversationId, messageId, controller }
    pending.current = request
    if (!retry) setQuestion('')
    setPartial('')
    setBusy(true)
    setHistoryOpen(false)
    const timer = window.setTimeout(() => controller.abort(), 90_000)
    try {
      const response = await api.askStream(trimmed, history, controller.signal, (text) => {
        if (pending.current === request) setPartial(text)
      })
      if (pending.current === request) updateMessage(conversationId, messageId, { response })
    } catch (cause) {
      if (pending.current !== request) return
      const error = controller.signal.aborted
        ? 'The answer took too long. Try again in a moment.'
        : cause instanceof Error ? cause.message : 'Could not reach the answer service.'
      updateMessage(conversationId, messageId, { error })
    } finally {
      window.clearTimeout(timer)
      if (pending.current === request) {
        pending.current = null
        setBusy(false)
        setPartial('')
      }
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col lg:flex-row">
      <aside className="shrink-0 border-border lg:sticky lg:top-14 lg:h-[calc(100dvh-3.5rem)] lg:w-64 lg:border-r">
        <div className="flex flex-wrap items-center justify-between border-b border-border px-3 py-1.5">
          <span className="hidden text-sm font-medium lg:block">Conversations</span>
          <Button
            variant="ghost"
            className="h-11 lg:hidden"
            aria-controls="ask-history"
            aria-expanded={historyOpen}
            onClick={() => setHistoryOpen(!historyOpen)}
          >
            <HistoryIcon /> History
          </Button>
          <Button variant="ghost" className="h-11" onClick={() => openConversation(null)}>
            <MessageSquarePlusIcon /> New chat
          </Button>
        </div>

        <div id="ask-history" className={cn(
          'max-h-[45dvh] overflow-y-auto border-b border-border lg:block lg:max-h-[calc(100%-3.6rem)] lg:border-none',
          !historyOpen && 'hidden',
        )}>
          <nav aria-label="Conversations">
            {conversations.length === 0 && (
              <p className="p-4 text-sm text-muted-foreground">No conversations yet</p>
            )}
            {conversations.map((conv) => (
              <div key={conv.id} className={cn(
                'flex items-center border-b border-border hover:bg-muted',
                conv.id === activeId && 'bg-muted',
              )}>
                <button
                  onClick={() => openConversation(conv.id)}
                  aria-current={conv.id === activeId ? 'true' : undefined}
                  className="min-h-11 min-w-0 flex-1 truncate px-3 text-left text-sm text-muted-foreground aria-[current=true]:font-semibold aria-[current=true]:text-foreground focus-visible:-outline-offset-2"
                  title={conv.title}
                >
                  {conv.title}
                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 text-muted-foreground hover:text-status-failed"
                  aria-label={`Delete conversation ${conv.title}`}
                  onClick={() => {
                    if (!window.confirm('Delete this conversation from this browser?')) return
                    if (conv.id === activeId) {
                      stop()
                      setQuestion('')
                    }
                    deleteConversation(conv.id)
                  }}
                >
                  <Trash2Icon />
                </Button>
              </div>
            ))}
          </nav>
          {conversations.length > 0 && (
            <Button
              variant="ghost"
              className="h-11 w-full text-muted-foreground"
              onClick={() => {
                if (!window.confirm('Delete all conversations from this browser?')) return
                stop()
                clearAllConversations()
                setQuestion('')
                setHistoryOpen(false)
              }}
            >
              Clear history
            </Button>
          )}
        </div>
      </aside>

      <div className="mx-auto flex min-h-[calc(100dvh-7.25rem)] w-full min-w-0 max-w-3xl flex-1 flex-col px-4 pt-6 sm:px-6 lg:min-h-[calc(100dvh-3.625rem)] lg:pt-9">
        <h1 className="mb-5 font-serif text-3xl italic text-balance sm:text-4xl">Ask your library</h1>
        <div className="flex flex-1 flex-col gap-7 pb-6">
          {!messages.length && (
            <div className="border-t border-border pt-5">
              <p className="max-w-prose text-sm leading-6 text-muted-foreground">
                Ask a question about your analyzed screenshots. Open a source to see the original.
              </p>
              <div className="mt-6 border-b border-border">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setQuestion(suggestion)
                      inputRef.current?.focus()
                    }}
                    className="flex min-h-12 w-full items-center justify-between gap-4 border-t border-border py-3 text-left text-sm hover:bg-muted"
                  >
                    {suggestion}
                    <ArrowUpIcon className="size-4 shrink-0 rotate-45 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => {
            const streaming = !message.error && !message.response
            const text = streaming ? partial : message.response?.answer
            const sources = message.response?.sources ?? []
            return (
              <article
                key={message.id}
                ref={index === messages.length - 1 ? latestRef : null}
                className="scroll-mt-16 space-y-4 border-t border-border pt-5 [overflow-wrap:anywhere]"
              >
                <h2 className="whitespace-pre-wrap font-semibold">{message.question}</h2>
                {streaming && !text && (
                  <p role="status" className="text-sm text-muted-foreground">Searching your library…</p>
                )}
                {message.error && (
                  <div className="flex flex-wrap items-center gap-3">
                    <p role="alert" className="text-sm text-status-failed">{message.error}</p>
                    <Button
                      variant="outline"
                      className="h-11"
                      disabled={busy}
                      onClick={() => {
                        if (message.question.length > MAX_QUESTION) {
                          setQuestion(message.question)
                          inputRef.current?.focus()
                        } else void submit(message)
                      }}
                    >
                      {message.question.length > MAX_QUESTION ? 'Edit question' : 'Try again'}
                    </Button>
                  </div>
                )}
                {text && <AnswerBlock text={text} sources={sources} />}
                {sources.length > 0 && (
                  <section>
                    <h3 className="mb-2 text-sm font-medium">Sources</h3>
                    <div className="grid gap-x-5 sm:grid-cols-2">
                      {sources.map((source, i) => (
                        <SourceCard key={source.id} source={source} number={i + 1} />
                      ))}
                    </div>
                  </section>
                )}
              </article>
            )
          })}
        </div>
        <span role="status" className="sr-only">
          {busy && partial ? 'Writing answer…' : messages.at(-1)?.response ? 'Answer ready.' : ''}
        </span>
        <form
          className="sticky bottom-0 border-t border-border bg-background pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <div className="flex items-end gap-2">
            <label htmlFor="ask-input" className="sr-only">Ask about your screenshots</label>
            <Textarea
              id="ask-input"
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about your screenshots…"
              className="max-h-[30dvh] min-h-12 min-w-0 flex-1 resize-none border-muted-foreground py-2.5"
              aria-describedby="ask-hint"
              aria-invalid={question.trim().length > MAX_QUESTION}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  void submit()
                }
              }}
            />
            {busy ? (
              <Button key="stop" type="button" size="icon" className="size-12" variant="outline" onClick={stop} aria-label="Stop generating">
                <SquareIcon />
              </Button>
            ) : (
              <Button
                key="send"
                type="submit"
                size="icon"
                className="size-12"
                disabled={!question.trim() || question.trim().length > MAX_QUESTION}
                aria-label="Ask"
              >
                <ArrowUpIcon />
              </Button>
            )}
          </div>
          <p id="ask-hint" className="mt-2 flex flex-wrap justify-between gap-x-2 text-xs text-muted-foreground">
            {question.trim().length > MAX_QUESTION ? (
              <span role="alert" className="text-status-failed">Shorten your question to 1,000 characters.</span>
            ) : (
              <span className="hidden sm:inline">Enter to send · Shift + Enter for a new line</span>
            )}
            <span className="ml-auto tabular-nums">{question.trim().length} / 1,000</span>
          </p>
        </form>
      </div>
    </div>
  )
}
