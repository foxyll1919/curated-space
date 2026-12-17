# Curated Space: Technical Project Showcase

## Project summary

Curated Space is a screenshot-first personal knowledge library. It addresses a
simple retrieval problem: screenshots are easy to save, but difficult to find
later when the user remembers an idea or topic rather than a filename. The
system turns each uploaded image into a private library item with searchable
metadata, keyword and semantic retrieval, and optional grounded answers.

The design also treats model calls as a cost and reliability boundary. Repeated
images should not be analyzed twice, provider output must be validated before it
is stored, and budget limits should defer work rather than discard an upload.

## Why it was started

The original idea was a second brain for screenshots: save useful images and
find them again by meaning instead of relying on memory or filenames. Keeping
Gemini usage affordable was an early constraint, so duplicate analysis needed
to be avoided and per-call spend needed to be visible and bounded. The project
also became a practical GenAI/agentic-AI exercise, extending the basic
extract-and-classify pipeline with retrieval-augmented answers over the saved
library.

## What is implemented

- **Full-stack screenshot library:** React, TypeScript and Vite frontend backed
  by a FastAPI API. Users can sign in, upload and browse screenshots, search,
  correct metadata, and manage items.
- **Hardened image ingestion:** bounded upload reads; validation based on the
  decoded image format rather than client MIME or filename; rejection of
  unsupported, animated, corrupt and oversized images; metadata-stripping PNG
  normalization; and a pixel-based SHA-256 identity. A smaller image is
  generated for model input. See
  [`image_firewall.py`](backend/app/services/image_firewall.py).
- **Recoverable asynchronous analysis:** uploads return an accepted item with a
  status instead of waiting for Gemini. A conditional database update claims
  retryable work, status transitions distinguish pending, processing, ready,
  failed and deferred outcomes, and startup recovery requeues stale processing
  items. See [`pipeline.py`](backend/app/services/pipeline.py) and
  [`jobs.py`](backend/app/services/jobs.py).
- **Structured, replaceable extraction:** the Gemini extractor sits behind a
  provider interface and returns schema-validated title, description and tags.
  Bounded retries and a limited schema-repair attempt keep provider failures
  explicit and constrained.
- **Cost-aware model use:** extraction cache keys combine normalized pixel
  identity with model, prompt and schema versions. Cache hits avoid provider
  calls; token usage, latency and estimated cost are recorded; daily-spend and
  request-rate guards defer analysis on a cache miss. See
  [`analysis_cache.py`](backend/app/services/analysis_cache.py) and
  [`budget.py`](backend/app/services/budget.py).
- **Replaceable local classifier:** a TF-IDF + LinearSVC artifact is served
  through a small adapter. Its model card carries taxonomy and runtime
  provenance; predictions use a decision-margin abstention rule rather than
  pretending the scores are calibrated probabilities. The shared
  [`curated_ml`](ml/src/curated_ml) package keeps training and serving text
  construction aligned.
- **Owner-scoped search and answers:** lexical search and embedding-based
  semantic retrieval can be combined with reciprocal-rank fusion, avoiding
  comparisons between unlike score scales. Retrieval can feed citation-oriented
  RAG answers; a LangGraph workflow supports query rewriting, retrieval routing,
  answer generation and streaming. See
  [`retrieval.py`](backend/app/services/retrieval.py),
  [`agent.py`](backend/app/services/agent.py), and the
  [intelligence API](backend/app/api/routes/intelligence.py).
- **Authentication and data isolation:** browser sessions use `httpOnly`
  cookies, while scripts can use an API key. Both resolve to an owner identity
  used in item queries. The first account can adopt legacy items; passwords are
  hashed and stored session tokens are represented by digests.
- **Storage and schema seams:** SQLAlchemy models and Alembic migrations support
  local SQLite and filesystem defaults, with optional PostgreSQL/Supabase
  database and Supabase Storage configuration. Storage and model providers are
  separated behind interfaces.
- **Evaluation and operational checks:** offline tests cover the firewall,
  processing, caching, auth boundaries, retrieval and model-artifact
  compatibility. The evaluation tools report missing labels and unknown prices
  honestly instead of manufacturing quality or cost results.

## Major design decisions

| Decision | Why it matters |
|---|---|
| Normalize and hash decoded pixels, not uploaded bytes | Equivalent pixels retain a stable identity across file encodings; rebuilding the PNG also removes untrusted image metadata before storage or model use. |
| Return an accepted item and track analysis as state | Slow or interrupted provider work does not hold the upload request open; atomic claiming and startup recovery reduce duplicate or stranded work. |
| Cache by content and analysis versions | Re-saves avoid repeat model charges, while prompt, schema or model changes do not silently reuse stale metadata. |
| Check budget only after a cache miss; defer blocked items | Free cache hits remain available, and a temporary budget limit does not lose the saved screenshot. |
| Keep the classifier local, versioned and able to abstain | Taxonomy and model provenance travel with the artifact; uncertain or unavailable predictions do not have to become confidently wrong labels. |
| Fuse search by rank rather than raw score | Keyword relevance and vector similarity use different scales; reciprocal-rank fusion combines their orderings and keeps per-result evidence available. |
| Resolve identity before querying library data | Browser sessions and script credentials can share the API without making item ownership an afterthought. |
| Keep the ingest pipeline linear and isolate conversational retrieval | Upload processing stays predictable; multi-step rewrite/retrieve/answer behavior lives in the separate intelligence workflow. |

## Resume-ready bullets

- Built a full-stack screenshot knowledge library with a React/TypeScript
  interface and FastAPI backend, including owner-scoped accounts, uploads,
  metadata editing and search.
- Designed a defensive image-ingestion pipeline that bounds upload size,
  validates decoded formats, strips metadata, normalizes pixels and generates
  stable content identities before persistence or model inference.
- Implemented asynchronous, idempotent image analysis with recoverable item
  states, version-aware extraction caching, token/cost telemetry and daily
  budget/rate guards.
- Added hybrid keyword and embedding retrieval with rank fusion, plus a
  citation-oriented RAG and LangGraph workflow for asking questions over saved
  screenshots.
- Built a versioned TF-IDF/LinearSVC serving adapter with model-card checks and
  margin-based abstention, alongside offline tests and evaluation tooling that
  distinguishes synthetic fixtures from real quality evidence.

## Portfolio description

Curated Space is a screenshot-first personal knowledge library that turns
images into searchable, owner-scoped records. I built the full-stack application
around a privacy-conscious image firewall, asynchronous and recoverable
analysis, version-aware model caching and budget controls, local ML
classification, and hybrid search with grounded answers. The project emphasizes
explicit failure states, replaceable provider boundaries, and honest evaluation
over unsupported model-quality claims.

## Evaluation status and limitations

- The serving classifier uses the legacy eight-category taxonomy. The
  repository's synthetic, templated classifier data is useful for exercising
  training and serving code, but it does **not** establish screenshot
  classification quality. A labeled screenshot holdout is needed before
  reporting accuracy or macro-F1 as product performance.
- Retrieval has offline tests and evaluation tooling. Existing synthetic
  retrieval questions do not establish quality on real user libraries; the
  recorded owner-provided keyword baseline does not measure semantic or hybrid
  retrieval quality.
- Background processing uses bounded in-process tasks, not a durable
  distributed queue. Startup recovery handles stale jobs, but does not provide
  cross-process scheduling guarantees.
- Cost figures are estimates derived from recorded usage, not provider invoices.
- A share-sheet client is not included. Local SQLite and disk storage are the
  defaults; deployment hardening, secrets management and external-service
  operations remain deployment responsibilities.
- Review the [README data-handling and known-limitations notes](readme.md)
  before using real or sensitive screenshots with an external model provider.

## Where to explore

- [`readme.md`](readme.md): setup, API, configuration, privacy and limitations.
- [`build.md`](build.md): backend and ML architecture brief and acceptance
  criteria.
- [`PROGRESS.md`](PROGRESS.md): implementation milestones and verification
  history.
- [`backend/tests/`](backend/tests): backend behavior and boundary tests.
- [`ml/evals/`](ml/evals): model evaluation harness and evaluation data.
