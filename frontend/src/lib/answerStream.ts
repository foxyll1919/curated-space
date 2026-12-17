import type { AskResponse } from './api'

const interrupted = 'The answer was interrupted. Check your connection and try again.'

// A TCP read can end inside a UTF-8 character, an event or its CRLF separator.
// Finish only after the server has sent both the sources and the done event.
export async function readAnswer(
  body: ReadableStream<Uint8Array>,
  onText: (answer: string) => void,
): Promise<AskResponse> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let answer = ''
  let sources: AskResponse['sources'] | undefined
  let insufficient = false
  let tools: string[] = []

  try {
    while (true) {
      const { value, done } = await reader.read().catch(() => { throw new Error(interrupted) })
      if (done) throw new Error(interrupted)
      const frames = (buffer + decoder.decode(value, { stream: true })).split(/\r?\n\r?\n/)
      buffer = frames.pop() ?? ''
      for (const frame of frames) {
        const type = /^event: *(\S+)/m.exec(frame)?.[1]
        if (!type) continue // heartbeat
        const data = [...frame.matchAll(/^data: *(.*)$/gm)].map((m) => m[1]).join('\n')
        let event
        try {
          event = JSON.parse(data)
        } catch {
          throw new Error(interrupted)
        }
        switch (type) {
          case 'tool_trace':
            if (Array.isArray(event?.tools)) tools = event.tools
            break
          case 'answer_chunk':
            if (typeof event?.chunk !== 'string') throw new Error(interrupted)
            answer += event.chunk
            onText(answer)
            break
          case 'sources':
            if (!Array.isArray(event?.sources) || typeof event.insufficient_evidence !== 'boolean') {
              throw new Error(interrupted)
            }
            sources = event.sources
            insufficient = event.insufficient_evidence
            break
          case 'error':
            throw new Error(typeof event?.message === 'string' ? event.message : interrupted)
          case 'done':
            if (!sources || !answer.trim()) throw new Error(interrupted)
            return { answer, sources, insufficient_evidence: insufficient, tool_trace: tools }
        }
      }
    }
  } finally {
    void reader.cancel().catch(() => {})
  }
}
