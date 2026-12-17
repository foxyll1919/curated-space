# Refined Submission Diagrams (2026-12-02)

Six diagrams rebuilt from the `.archify/submission-refresh-20261128-162938/` candidates,
organized in refined presentation order. All source citations are pinned to
revision `c139892`.

## Diagram index

| # | Title | Type | HTML |
|---|---|---|---|
| 1 | **Curated Space Runtime Architecture** | architecture | [`1-runtime-architecture/curated-space-runtime.html`](1-runtime-architecture/curated-space-runtime.html) |
| 2 | **3.2.2 Agent Workflow** | workflow | [`2-agent-workflow/agent-workflow.html`](2-agent-workflow/agent-workflow.html) |
| 3 | **3.2.4 Data Flow Diagram — Level 1** | dataflow | [`3-dfd-level-1/dfd-level-1.html`](3-dfd-level-1/dfd-level-1.html) |
| 4 | **3.2.5 RAG Pipeline — Screenshot Library** | dataflow | [`4-rag-pipeline/rag-pipeline.html`](4-rag-pipeline/rag-pipeline.html) |
| 5 | **3.2.7 User–Agent–LLM Sequence** | sequence | [`5-agent-sequence/agent-sequence.html`](5-agent-sequence/agent-sequence.html) |
| 6 | **3.2.8 Agent Reasoning State — Single Pass** | lifecycle | [`6-agent-state/agent-state.html`](6-agent-state/agent-state.html) |

## Presentation order rationale

1. **Runtime Architecture** — the top-level system overview: browser → API → pipeline → Gemini → data stores. Sets context for every other diagram.
2. **Agent Workflow** — how the Ask agent moves through supervisor → retrieval → answer. The workflow view shows the lane structure and error branches.
3. **DFD Level 1** — data flow through the entire system (upload path + Ask path), showing where data lives and how it moves between processes.
4. **RAG Pipeline** — focused data flow for the retrieval-augmented generation pipeline: ingestion, embedding, indexing, retrieval, grounded answer.
5. **Agent Sequence** — the full call-by-call interaction between Owner, UI, Agent, Gemini, Retrieval, and Database during an Ask session.
6. **Agent State** — the lifecycle of a single agent reasoning pass, showing state transitions and terminal outcomes.

## Verification

Every diagram passed the Archify `finalize` gates: validate, deliver, strict
check and real-browser check. Receipts sit beside each candidate as
`*.finalize.json`, `*.finalize-summary.json` and `*.browser-check.json`.

The runtime architecture (diagram 1) passes all automated gates but reports
layout crossings around the `api` component, consistent with the original
submission refresh. The layout is usable as-is.

## Key source references

- `backend/app/services/agent.py` — rewrite → route → retrieval → answer, no tool layer.
- `backend/app/services/retrieval.py` — 0.35 similarity cutoff, AND→OR fallback, dialect-aware keyword search.
- `backend/app/api/routes/intelligence.py` — `/ask` and `/agent` history, citation filtering.
- `backend/app/db/session.py`, `backend/app/services/storage.py` — Postgres and Supabase Storage with local fallbacks.
- `backend/app/services/pipeline.py` — cache → extract → classify pipeline, embedding generation.
- `backend/app/services/extraction/gemini.py` — structured extraction with bounded retries.
- `backend/app/main.py` — FastAPI app factory, lifespan, startup recovery.
