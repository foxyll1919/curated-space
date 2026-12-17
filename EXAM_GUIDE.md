# Curated Space: external practical walkthrough

This guide gives a short, reproducible path through the project for a practical
exam. It describes the current code and its boundaries; see
[`PROJECT_SHOWCASE.md`](PROJECT_SHOWCASE.md) for the longer design narrative.

## One-minute introduction

Curated Space is a screenshot-first personal knowledge library. It validates
uploaded images, extracts searchable metadata with Gemini, stores owner-scoped
items, and supports keyword and semantic retrieval with grounded answers. The
backend is FastAPI; the ML package owns the shared text preprocessing,
classifier adapter data utilities, taxonomy and evaluation helpers.

## Suggested demonstration

1. Start in [`readme.md`](readme.md) and explain the problem: screenshots are
   easy to save and hard to find again.
2. Trace an upload through the diagram in the README: API and ownership checks,
   image firewall, sanitized storage, database state, analysis cache, budget
   guard and structured Gemini extraction.
3. Run the local setup and upload commands from the README with a **non-sensitive
   demo image**. Show the item status and extracted metadata, then find it using
   the item-list search endpoint or the intelligence search endpoint.
4. Show the fake-provider evaluation command in
   [`ml/evals/README.md`](ml/evals/README.md) to explain how the harness can run
   without a live API key. Do not present synthetic fixture scores as real
   screenshot quality.
5. Finish with one limitation and its engineering consequence: the legacy
   eight-class classifier is a placeholder pending labeled screenshot data;
   the upload-analysis jobs and rate limits are process-local.

The setup commands require a locally configured Gemini API key. If a usable key
is unavailable, present the code path and fake-provider evaluation instead of
claiming a live Gemini run. The configured project was recorded as Free tier;
use only a non-sensitive image with it.

## Code map

| Area | What to open |
|---|---|
| API and app lifecycle | `backend/app/main.py`, `backend/app/api/routes/` |
| Settings, security and logging | `backend/app/core/` |
| Image validation and storage | `backend/app/services/image_firewall.py`, `storage.py` |
| Extraction and processing | `backend/app/services/extraction/`, `pipeline.py`, `jobs.py` |
| Persistence and schema history | `backend/app/db/`, `backend/migrations/` |
| Shared classifier package | `ml/src/curated_ml/` |
| Training and model provenance | `ml/train.py`, `ml/model/` |
| Offline evaluation | `ml/src/curated_evals/`, `ml/evals/` |
| Behavior and boundary coverage | `backend/tests/` |

## Viva questions to prepare

- **Why normalize an image before using it?** Decode and re-encode to enforce
  format and size limits, strip untrusted metadata and make content identity
  independent of the uploaded file encoding.
- **Why cache before checking the budget?** A valid cache hit makes no provider
  call, so it should remain available when the budget guard blocks new work.
- **How are model responses handled?** Structured output is validated against
  the application schema; bounded retry/repair behavior and explicit item
  states keep failures inspectable.
- **What does the classifier score mean?** It is a LinearSVC decision margin,
  not a calibrated probability. The legacy taxonomy and synthetic training
  data do not establish screenshot-domain quality.
- **What is the main scaling limitation?** Background jobs and rate limits are
  in-process; multiple workers need durable/shared coordination.
- **What happens to sensitive screenshots?** They are stored locally by default
  and may be sent to the configured provider for analysis. The recorded Free
  tier may use submitted content to improve services; do not use sensitive
  images with that project. `skip_analysis=true` stores the image without a
  model call.

## Keep claims evidence-based

Use [`PROJECT_SHOWCASE.md`](PROJECT_SHOWCASE.md) and [`PROGRESS.md`](PROGRESS.md)
for implemented features and evaluation status. The README records the exact
local commands and operational caveats. Do not claim benchmark quality from
synthetic fixtures, a completed real-data evaluation, durable distributed jobs,
or a finalized Intent × Domain taxonomy.
