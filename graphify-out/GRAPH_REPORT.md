# Graph Report - curated-space-main  (2026-12-17)

## Corpus Check
- 340 files · ~1,516,509 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .csv 24, (none) 16, .pkl 6)

## Summary
- 2065 nodes · 5284 edges · 112 communities (77 shown, 35 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 433 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `463350f5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- test_evals.py
- routes/auth.py
- Curated Space — Backend + ML Build Brief (for the coding agent)
- Storage
- RequestSecurityMiddleware
- Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?
- dropdown-menu.tsx
- README.md
- useUpload.ts
- curated-ml
- ItemDetailDialog.tsx
- schemas/items.py
- deps.py
- test_classification.py
- services/auth.py
- model_card.py
- dataset.py
- ._validate
- Human-labeled holdout
- intelligence.py
- build_text
- ExtractedMetadata
- App.tsx
- react
- runner.py
- AskPage.tsx
- NotFoundPage.tsx
- GeminiExtractor
- make_image
- EmbeddingProvider
- services/usage.py
- dependencies
- ready
- report.py
- pipeline.py
- typing
- datasets.py
- frontend/package.json
- Backend + ML build progress
- LibraryControls.tsx
- budget.py
- sqlalchemy
- compilerOptions
- test_cost_layer.py
- Milestone 6 verification
- components.json
- pathlib
- Curated Space: external practical walkthrough
- routes/items.py
- test_auth_api.py
- compilerOptions
- app/main.py
- UnavailableClassifier
- benchmark.py
- Curated Space
- Curated Space frontend
- LabeledSet
- PipelineContext
- FakeExtractor
- core/config.py
- vercel.json
- select.tsx
- LibraryPage.tsx
- Curated Space: Technical Project Showcase
- security.py
- test_intelligence.py
- create_app
- .oxlintrc.json
- tsconfig.json
- test_agent_stream_error_on_provider_failure
- Curated Space backend
- test_gemini_failure_returns_200_with_insufficient_evidence
- manifest.json
- embeddings.py
- test_a_failing_item_is_a_data_0/synthetic/README.md
- test_a_second_pass_over_the_sa0/synthetic/README.md
- test_loader_reads_images_label0/synthetic/README.md
- test_loader_rejects_a_gold_lab0/synthetic/README.md
- test_loader_rejects_a_row_poin0/synthetic/README.md
- test_provider_label_and_classi0/synthetic/README.md
- test_report_carries_the_proven0/synthetic/README.md
- test_report_flags_a_synthetic_0/synthetic/README.md
- test_report_is_json_serializab0/synthetic/README.md
- test_report_prints_n_a_rather_0/synthetic/README.md
- test_runner_marks_an_unpriced_0/synthetic/README.md
- test_runner_scores_against_gol0/synthetic/README.md
- test_the_classifier_is_challen0/synthetic/README.md
- test_unlabeled_rows_still_load0/synthetic/README.md
- test_google_oauth.py
- Eval harness
- GeminiEmbeddingProvider
- devDependencies
- api.ts
- evaluate_retrieval.py
- train.py
- Settings
- google_oauth.py
- ask-audit.cjs
- scripts
- UnavailableEmbeddingProvider
- Refined Submission Diagrams (2026-12-02)
- Diagram refresh for submission (2026-11-28)
- sw.js
- package.json

## God Nodes (most connected - your core abstractions)
1. `make_image()` - 76 edges
2. `Settings` - 69 edges
3. `Item` - 69 edges
4. `create_app()` - 52 edges
5. `react` - 44 edges
6. `GeminiExtractor` - 42 edges
7. `process_item()` - 42 edges
8. `ExtractedMetadata` - 38 edges
9. `sanitize_image()` - 36 edges
10. `PipelineContext` - 35 edges

## Surprising Connections (you probably didn't know these)
- `13a. Demo acceptance and targets` --references--> `ready()`  [INFERRED]
  build.md → backend/app/api/routes/health.py
- `API` --references--> `ready()`  [INFERRED]
  readme.md → backend/app/api/routes/health.py
- `Milestone 7 verification (2026-10-13)` --references--> `read_bounded()`  [INFERRED]
  PROGRESS.md → backend/app/services/image_firewall.py
- `7. Gemini extraction (`services/extraction/`)` --references--> `error_code()`  [INFERRED]
  build.md → scripts/section5/run_cases.py
- `Local setup on Windows` --references--> `error_code()`  [INFERRED]
  readme.md → scripts/section5/run_cases.py

## Import Cycles
- None detected.

## Communities (112 total, 35 thin omitted)

### Community 0 - "test_evals.py"
Cohesion: 0.06
Nodes (33): estimate_cost_usd(), load_pricing_table(), ModelPrice, PricingTable, DictCache, _Parsed, _prepare(), __init__() (+25 more)

### Community 1 - "routes/auth.py"
Cohesion: 0.13
Nodes (15): auth_status(), clear_session_cookie(), login(), logout(), logout_all(), me(), register(), set_session_cookie() (+7 more)

### Community 2 - "Curated Space — Backend + ML Build Brief (for the coding agent)"
Cohesion: 0.11
Nodes (17): 0. Product in one paragraph, 10. Observability, 11. Evaluation (this is what separates a project from a demo), 12. Tests, 13. Milestones (one PR each, in this order), 13a. Demo acceptance and targets, 14. Rules for you, the agent, 1. Decisions already made (do not re-litigate) (+9 more)

### Community 3 - "Storage"
Cohesion: 0.11
Nodes (9): purge_expired_items(), recover_interrupted_items(), create_item(), remove_item(), _write_cache(), Storage, test_skip_is_committed_before_any_recovery_can_see_it(), inspect_first_commit() (+1 more)

### Community 5 - "Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?, Source Nodes

### Community 6 - "dropdown-menu.tsx"
Cohesion: 0.19
Nodes (7): AccountMenu(), DropdownMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator(), DropdownMenuTrigger()

### Community 8 - "useUpload.ts"
Cohesion: 0.10
Nodes (19): looksLikeImage(), readFiles(), UploadSurface(), onDrop(), onPaste(), itemKeys, forgetShare(), rememberShare() (+11 more)

### Community 10 - "ItemDetailDialog.tsx"
Cohesion: 0.11
Nodes (33): EditForm(), Field(), ItemDetailBody(), ItemDetailDialog(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent() (+25 more)

### Community 11 - "schemas/items.py"
Cohesion: 0.17
Nodes (5): AcceptedItem, _as_utc(), ImageInfo, ItemListResponse, ItemPatch

### Community 12 - "deps.py"
Cohesion: 0.21
Nodes (8): get_classifier(), get_current_owner(), get_current_user(), get_extractor(), get_job_runner(), get_pipeline_context(), get_settings_dep(), get_storage()

### Community 13 - "test_classification.py"
Cohesion: 0.12
Nodes (12): build_classifier(), Prediction, ClassifierLoadError, SklearnSvcClassifier, test_build_classifier_falls_back_in_development(), test_build_classifier_refuses_in_production(), test_loads_and_predicts_from_the_configured_path(), test_missing_artifact_raises() (+4 more)

### Community 14 - "services/auth.py"
Cohesion: 0.16
Nodes (16): hash_session_token(), new_session_token(), password_hash_needs_upgrade(), User, authenticate(), _claim_legacy_items(), count_users(), create_session() (+8 more)

### Community 20 - "model_card.py"
Cohesion: 0.17
Nodes (11): test_abstains_on_ambiguous_text_and_returns_no_labels(), test_development_warns_instead_of_refusing(), test_model_card_roundtrips(), test_production_refuses_a_sklearn_version_mismatch(), test_shipped_card_records_unvalidated_threshold(), main(), card_path_for(), ClassMetrics (+3 more)

### Community 22 - "dataset.py"
Cohesion: 0.08
Nodes (20): test_legacy_taxonomy_has_eight_unique_labels(), test_realistic_eval_is_not_the_legacy_taxonomy(), test_taxonomy_rejects_duplicate_labels(), test_taxonomy_rejects_missing_version(), synthetic_set(), test_folder_without_a_label_file_is_refused(), test_label_template_leaves_the_label_column_blank(), test_label_template_refuses_to_overwrite_existing_labels() (+12 more)

### Community 24 - "Human-labeled holdout"
Cohesion: 0.40
Nodes (4): Expected format, Human-labeled holdout, Size, What becomes possible once this exists

### Community 25 - "intelligence.py"
Cohesion: 0.17
Nodes (14): get_embedding_provider(), agent(), agent_stream(), AgentResponse, ask(), AskRequest, AskResponse, _history_text() (+6 more)

### Community 26 - "build_text"
Cohesion: 0.18
Nodes (8): test_build_text_accepts_comma_string_and_missing_fields(), test_build_text_is_deterministic_and_versioned(), test_normalize_tags_drops_empties(), test_raw_dataset_text_uses_the_serving_layout(), test_serving_and_training_agree_on_the_tags_token(), build_text(), normalize_tags(), Decisions and constraints

### Community 27 - "ExtractedMetadata"
Cohesion: 0.07
Nodes (22): cache_key(), lookup(), store(), CacheIdentity, ExtractionResult, MetadataExtractor, build_labeled_schema(), _clean_text() (+14 more)

### Community 28 - "App.tsx"
Cohesion: 0.08
Nodes (37): How sign-in works, The production equivalent, App(), LandingGate(), queryClient, RedirectIfSignedIn(), RequireAccount(), router (+29 more)

### Community 29 - "react"
Cohesion: 0.07
Nodes (18): buttonVariants, Field(), FieldLabel(), FieldSeparator(), fieldVariants, ScrollArea(), ScrollBar(), Separator() (+10 more)

### Community 30 - "runner.py"
Cohesion: 0.07
Nodes (25): test_accuracy_denominator_excludes_unlabeled_rows(), test_accuracy_is_none_when_nothing_is_labeled(), test_an_abstention_is_scored_as_a_miss_not_a_hit(), test_per_class_precision_and_recall(), test_percentiles_are_deterministic(), EvalConfig, EvalItem, agreement() (+17 more)

### Community 31 - "AskPage.tsx"
Cohesion: 0.11
Nodes (23): InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupTextarea(), Textarea(), ChatMessage (+15 more)

### Community 32 - "NotFoundPage.tsx"
Cohesion: 0.49
Nodes (8): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle(), NotFoundPage()

### Community 33 - "GeminiExtractor"
Cohesion: 0.06
Nodes (20): ExtractionError, ModelInput, GeminiExtractor, _CountingExtractor, _good_response(), _rate_limited(), _response(), _server_error() (+12 more)

### Community 34 - "make_image"
Cohesion: 0.06
Nodes (68): AnimatedImageError, AppError, AuthenticationError, BadRequestError, ErrorBody, ErrorResponse, ExtractionUnavailableError, PayloadTooLargeError (+60 more)

### Community 35 - "EmbeddingProvider"
Cohesion: 0.15
Nodes (5): generate(), run_agent(), retrieval(), run_agent_stream(), EmbeddingProvider

### Community 36 - "services/usage.py"
Cohesion: 0.09
Nodes (15): get_usage(), UsageResponse, UsageWindow, TokenUsage, _apply_classification(), _complete(), estimate_cost_usd(), record_cache_hit() (+7 more)

### Community 37 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, class-variance-authority, cmdk, cn, lucide-react, next-themes, radix-ui, react (+6 more)

### Community 38 - "ready"
Cohesion: 0.27
Nodes (8): _auth_status(), _classifier_status(), _database_status(), health(), HealthResponse, ready(), ReadyResponse, _storage_status()

### Community 39 - "report.py"
Cohesion: 0.26
Nodes (7): _agreement_section(), _cache_section(), _fmt(), per_class_table(), _provider_label_section(), render_table(), write_report()

### Community 40 - "pipeline.py"
Cohesion: 0.26
Nodes (9): AnalysisCache, Base, ItemEmbedding, utcnow(), embedding_text(), text_hash(), embed_item(), list_items() (+1 more)

### Community 41 - "typing"
Cohesion: 0.08
Nodes (14): _bootstrap(), build_parser(), _default_report_path(), has_key(), _InMemoryCache, main(), Prepared, _run_one() (+6 more)

### Community 42 - "datasets.py"
Cohesion: 0.23
Nodes (5): test_holdout_is_absent_so_no_quality_claim(), test_holdout_loader_reads_a_supplied_file(), test_labeled_csv_rejects_a_missing_column(), load_holdout(), load_labeled_csv()

### Community 43 - "frontend/package.json"
Cohesion: 0.12
Nodes (15): name, private, type, version, cmdk, openapi-typescript, oxlint, tailwindcss (+7 more)

### Community 44 - "Backend + ML build progress"
Cohesion: 0.17
Nodes (11): Backend + ML build progress, Known gaps in the cost layer, Milestone 10 documentation (2026-10-13), Milestone 11 implementation (2026-10-13), Milestone 2 verification, Milestone 3 verification, Milestone 4 verification, Milestone 5 verification (+3 more)

### Community 45 - "LibraryControls.tsx"
Cohesion: 0.14
Nodes (17): Filters, LabelFilter(), LibraryControls(), LibraryControlsProps, StatusFilter(), Command(), CommandEmpty(), CommandGroup() (+9 more)

### Community 46 - "budget.py"
Cohesion: 0.29
Nodes (5): BudgetDecision, _count_calls(), evaluate_budget(), _sum_cost(), _budget_deferral()

### Community 47 - "sqlalchemy"
Cohesion: 0.08
Nodes (40): _create_items_table(), _create_supporting_tables(), downgrade(), _legacy_key(), _tags(), upgrade(), upgrade(), upgrade() (+32 more)

### Community 48 - "compilerOptions"
Cohesion: 0.08
Nodes (24): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module (+16 more)

### Community 49 - "test_cost_layer.py"
Cohesion: 0.14
Nodes (32): Item, LLMUsage, _finish(), process_item(), _seed_usage(), test_a_blocked_extraction_records_no_cost_row(), test_budget_allows_a_fresh_daily_budget(), test_cache_hit_still_serves_under_a_budget_block() (+24 more)

### Community 50 - "Milestone 6 verification"
Cohesion: 0.33
Nodes (6): Gemini enum labels vs the local classifier, 60 screenshots, Live benchmark, 100 owner screenshots (`sample ss/`), `media_resolution` sweep, 40 screenshots, `gemini-3.5-flash-lite`, Milestone 6 verification, The retry path is now confirmed live, What Milestone 6 could not settle

### Community 51 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 52 - "pathlib"
Cohesion: 0.09
Nodes (16): get_session(), is_sqlite_url(), make_database_url(), normalize_database_url(), resolve_database_url(), build_storage(), LocalDiskStorage, storage_key() (+8 more)

### Community 53 - "Curated Space: external practical walkthrough"
Cohesion: 0.24
Nodes (6): Code map, Curated Space: external practical walkthrough, Keep claims evidence-based, One-minute introduction, Suggested demonstration, Viva questions to prepare

### Community 54 - "routes/items.py"
Cohesion: 0.12
Nodes (11): delete_item(), get_item(), get_item_image(), list_items_route(), _owned_item(), patch_item(), reanalyze_item(), upload_item() (+3 more)

### Community 55 - "test_auth_api.py"
Cohesion: 0.13
Nodes (19): create_database_engine(), create_session_factory(), register(), test_api_key_still_authenticates_without_a_session(), test_auth_status_reports_registration_availability(), test_duplicate_email_is_rejected(), test_expired_session_is_refused_and_cleaned_up(), test_first_account_claims_pre_auth_items() (+11 more)

### Community 56 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, lib, module, moduleDetection, noEmit (+11 more)

### Community 57 - "app/main.py"
Cohesion: 0.10
Nodes (5): RateLimitError, configure_logging(), JsonFormatter, enforce_rate_limit(), FixedWindowRateLimiter

### Community 60 - "Curated Space"
Cohesion: 0.14
Nodes (14): Accounts and authentication, API, Configuration, Cost and provider data handling, Curated Space, Current taxonomy and evaluation, How a screenshot moves through the system, Known limitations (+6 more)

### Community 61 - "Curated Space frontend"
Cohesion: 0.29
Nodes (6): Curated Space frontend, Environment variables, Notes on behaviour, Project layout, Run it, Scripts

### Community 64 - "PipelineContext"
Cohesion: 0.11
Nodes (7): BackgroundJobRunner, JobRunner, recover_recent_claims(), PipelineContext, test_follow_up_only_reclaims_pre_restart_work(), test_worker_crash_makes_item_retryable(), Milestone 8 verification (2026-10-13)

### Community 66 - "core/config.py"
Cohesion: 0.31
Nodes (4): main(), _read_password(), get_settings(), Session

### Community 67 - "vercel.json"
Cohesion: 0.50
Nodes (3): headers, rewrites, $schema

### Community 68 - "select.tsx"
Cohesion: 0.22
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 69 - "LibraryPage.tsx"
Cohesion: 0.09
Nodes (38): ItemCard, ItemCardInner(), MASONRY_CAPTION_PX, MasonryItem(), MasonryItemProps, CardFooter(), InfiniteScrollSentinel(), PendingCard() (+30 more)

### Community 70 - "Curated Space: Technical Project Showcase"
Cohesion: 0.22
Nodes (9): Curated Space: Technical Project Showcase, Evaluation status and limitations, Major design decisions, Portfolio description, Project summary, Resume-ready bullets, What is implemented, Where to explore (+1 more)

### Community 71 - "security.py"
Cohesion: 0.22
Nodes (8): _b64(), dummy_password_hash(), hash_password(), _unb64(), verify_password(), test_dummy_password_hash_is_well_formed_but_never_matches(), test_hash_password_round_trips(), test_verify_password_rejects_a_corrupted_hash()

### Community 72 - "test_intelligence.py"
Cohesion: 0.15
Nodes (16): _add_item(), FakeEmbeddingProvider, test_agent_embed_called_once_for_semantic_route(), embed_text(), __init__(), test_agent_stream_emits_sse_events(), test_agent_stream_no_results(), test_ask_returns_grounded_source() (+8 more)

### Community 73 - "create_app"
Cohesion: 0.12
Nodes (7): create_app(), lifespan(), Classifier, retain_task(), test_app_body_limit_and_cors_allowlist(), 6. Classifier (`services/classification/` + `ml/src/curated_ml`), Milestone status

### Community 74 - ".oxlintrc.json"
Cohesion: 0.29
Nodes (6): overrides, plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 75 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 77 - "Curated Space backend"
Cohesion: 0.25
Nodes (6): Backend and ML build brief, graphify, Accounts and sessions, Curated Space backend, Local commands, Milestone 9 API security and retention

### Community 79 - "manifest.json"
Cohesion: 0.10
Nodes (19): background_color, categories, description, display, icons, name, orientation, files (+11 more)

### Community 80 - "embeddings.py"
Cohesion: 0.21
Nodes (9): AgentState, _retrieve(), cosine_similarity(), _execute_keyword_query(), hybrid_search(), keyword_search(), search_by_meaning(), SearchResult (+1 more)

### Community 96 - "test_google_oauth.py"
Cohesion: 0.14
Nodes (11): google_settings(), test_auth_status_shows_google_enabled(), test_google_callback_creates_user_and_sets_cookie(), test_google_callback_handles_user_denial(), test_google_callback_links_existing_email_account(), test_google_callback_rejects_bad_state(), test_google_callback_rejects_unverified_email(), test_google_callback_respects_registration_closed() (+3 more)

### Community 97 - "Eval harness"
Cohesion: 0.33
Nodes (6): Eval harness, Labeling a set, Layout, Running it, The synthetic set, What the report contains

### Community 98 - "GeminiEmbeddingProvider"
Cohesion: 0.15
Nodes (3): classify_route(), GeminiEmbeddingProvider, needs_query_rewrite()

### Community 99 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, axe-core, openapi-typescript, oxlint, playwright, @types/node, @types/react, @types/react-dom (+3 more)

### Community 100 - "api.ts"
Cohesion: 0.05
Nodes (51): Generated types, ServerStrip(), Verdict, VERDICT_DOT, VERDICT_TEXT, verdictOf(), mapItemsInCache(), TERMINAL (+43 more)

### Community 101 - "evaluate_retrieval.py"
Cohesion: 0.22
Nodes (14): evaluate(), _fts_query(), main(), _rank_keyword(), _read_items(), _read_labels(), evaluate_retrieval(), recall_at() (+6 more)

### Community 102 - "train.py"
Cohesion: 0.21
Nodes (8): file_sha256(), build_text_from_raw(), assert_labels_match_taxonomy(), build_model(), evaluate(), evaluate_holdout(), main(), parse_args()

### Community 103 - "Settings"
Cohesion: 0.07
Nodes (22): Settings, auth_settings(), classifier(), client(), extractor(), FakeClassifier, FakeExtractor, make_client() (+14 more)

### Community 104 - "google_oauth.py"
Cohesion: 0.15
Nodes (6): _callback_uri(), _exchange_code(), _fetch_userinfo(), google_callback(), google_login(), _require_google_configured()

### Community 105 - "ask-audit.cjs"
Cohesion: 0.25
Nodes (5): assert, axe, {chromium}, axe-core, playwright

### Community 106 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, api-types, build, check, dev, lint, preview, typecheck

### Community 110 - "Refined Submission Diagrams (2026-12-02)"
Cohesion: 0.33
Nodes (5): Diagram index, Key source references, Presentation order rationale, Refined Submission Diagrams (2026-12-02), Verification

### Community 111 - "Diagram refresh for submission (2026-11-28)"
Cohesion: 0.33
Nodes (5): Diagram refresh for submission (2026-11-28), Key source references, Rebuilt diagrams, Unchanged, Verification

## Knowledge Gaps
- **9 isolated node(s):** `curated-space-backend`, `tailwindcss`, `@types/node`, `@types/react`, `@types/react-dom` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 789 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Curated Space frontend` connect `Curated Space frontend` to `api.ts`, `App.tsx`?**
  _High betweenness centrality (0.278) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `make_image()` (e.g. with `case_appended_payload()` and `case_budget_guard()`) actually correct?**
  _`make_image()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `curated-space-backend`, `tailwindcss`, `@types/node` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `test_evals.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05734767025089606 - nodes in this community are weakly interconnected._
- **Why does `Curated Space` connect `Curated Space` to `Curated Space: external practical walkthrough`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Are the 37 inferred relationships involving `Settings` (e.g. with `get_current_owner()` and `get_current_user()`) actually correct?**
  _`Settings` has 37 INFERRED edges - model-reasoned connections that need verification._
- **Should `routes/auth.py` be split into smaller, more focused modules?**
  _Cohesion score 0.12912912912912913 - nodes in this community are weakly interconnected._