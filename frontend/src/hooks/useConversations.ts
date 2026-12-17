import { useState, useEffect, useCallback } from 'react'
import type { AskResponse } from '@/lib/api'

export type ChatMessage = {
  id: string
  question: string
  response?: AskResponse
  error?: string
  createdAt: number
}

export type Conversation = {
  id: string
  title: string
  createdAt: number
  updatedAt: number
  messages: ChatMessage[]
}

const STORAGE_PREFIX = 'curated_space_conversations_'
const MAX_CONVERSATIONS = 50

function getStorageKey(accountId?: string | null): string {
  return `${STORAGE_PREFIX}${accountId || 'guest'}`
}

function uid(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

function loadConversations(key: string): Conversation[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Conversation[]
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.response?.answer?.trim() || m.error
            ? m
            : { ...m, response: undefined, error: 'This question was interrupted.' },
        ),
      }))
      .sort((a, b) => b.updatedAt - a.updatedAt)
  } catch {
    return []
  }
}

function saveConversations(key: string, list: Conversation[]): void {
  try {
    const trimmed = list.slice(0, MAX_CONVERSATIONS)
    localStorage.setItem(key, JSON.stringify(trimmed))
  } catch {
    /* storage full or blocked — chat still works */
  }
}

export function useConversations(accountId?: string | null) {
  // SignedInShell remounts this hook when the signed-in account changes.
  const storageKey = getStorageKey(accountId)

  const [conversations, setConversations] = useState<Conversation[]>(() =>
    loadConversations(storageKey),
  )

  const [activeId, setActiveId] = useState<string | null>(conversations[0]?.id ?? null)

  // Partial text lives only in the view. Save the question and final result
  // without serializing every conversation for each streamed token.
  useEffect(() => {
    saveConversations(storageKey, conversations)
  }, [conversations, storageKey])

  const activeConversation = conversations.find((c) => c.id === activeId) ?? null

  const startNewConversation = useCallback(() => {
    setActiveId(null)
  }, [])

  const selectConversation = useCallback((id: string) => {
    setActiveId(id)
  }, [])

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((current) => current.filter((c) => c.id !== id))
      if (activeId === id) setActiveId(conversations.find((c) => c.id !== id)?.id ?? null)
    },
    [activeId, conversations],
  )

  const clearAllConversations = useCallback(() => {
    setConversations([])
    setActiveId(null)
  }, [])

  // React may defer or replay the updater. Its input and the stream must
  // agree on both IDs before the update is queued.
  const addMessage = useCallback(
    (question: string, retryId?: string) => {
      const messageId = retryId ?? uid()
      const conversationId = activeId ?? `conv_${messageId}`
      const now = Date.now()
      const message: ChatMessage = { id: messageId, question, createdAt: now }

      setConversations((current) => {
        const existing = current.find((c) => c.id === conversationId)
        const prior = existing?.messages ?? []
        const conversation: Conversation = {
          id: conversationId,
          title: existing?.title ?? (question.length > 45 ? `${question.slice(0, 45)}…` : question),
          createdAt: existing?.createdAt ?? now,
          updatedAt: now,
          messages: retryId
            ? prior.map((m) => (m.id === retryId ? message : m))
            : [...prior, message],
        }
        return [conversation, ...current.filter((c) => c.id !== conversationId)]
      })
      setActiveId(conversationId)
      return { conversationId, messageId }
    },
    [activeId],
  )

  const updateMessage = useCallback(
    (convId: string, msgId: string, patch: Partial<ChatMessage>) => {
      const updatedAt = Date.now()
      setConversations((current) =>
        current.map((c) => {
          if (c.id !== convId) return c
          return {
            ...c,
            updatedAt,
            messages: c.messages.map((m) => (m.id === msgId ? { ...m, ...patch } : m)),
          }
        }),
      )
    },
    [],
  )

  return {
    conversations,
    activeConversation,
    activeId,
    startNewConversation,
    selectConversation,
    deleteConversation,
    clearAllConversations,
    addMessage,
    updateMessage,
  }
}
