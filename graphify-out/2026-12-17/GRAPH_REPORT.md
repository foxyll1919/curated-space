# Graph Report - curated-space-main  (2026-12-17)

## Corpus Check
- 339 files · ~1,516,382 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .csv 24, (none) 16, .pkl 6)

## Summary
- 2059 nodes · 5289 edges · 115 communities (79 shown, 36 thin omitted)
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
- react
- RequestSecurityMiddleware
- Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?
- PipelineContext
- README.md
- UploadSurface.tsx
- curated-ml
- ItemDetailDialog.tsx
- ItemPatch
- make_image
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
- cn
- runner.py
- AskPage.tsx
- NotFoundPage.tsx
- GeminiExtractor
- pytest
- EvalConfig
- summarize_usage
- dependencies
- ready
- report.py
- SettingsPage.tsx
- run.py
- ModelInput
- frontend/package.json
- Backend + ML build progress
- LibraryControls.tsx
- budget.py
- run_cases.py
- compilerOptions
- test_cost_layer.py
- Milestone 6 verification
- components.json
- session.py
- Curated Space: external practical walkthrough
- routes/items.py
- test_auth_api.py
- compilerOptions
- app/main.py
- ClassifierStatus
- Curated Space
- Curated Space frontend
- LabeledSet
- jobs.py
- pipeline.py
- bootstrap_user.py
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
- AGENTS.md
- test_gemini_failure_returns_200_with_insufficient_evidence
- manifest.json
- EmbeddingProvider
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
- sqlalchemy
- pathlib
- test_api_security.py
- Settings
- joblib
- scripts
- embeddings.py
- api-types.ts
- Refined Submission Diagrams (2026-12-02)
- Diagram refresh for submission (2026-11-28)
- vite.config.ts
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
10. `Button()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Milestone status` --references--> `Classifier`  [INFERRED]
  PROGRESS.md → backend/app/services/classification/base.py
- `Milestone 7 verification (2026-10-13)` --references--> `read_bounded()`  [INFERRED]
  PROGRESS.md → backend/app/services/image_firewall.py
- `Decisions and constraints` --references--> `build_text()`  [INFERRED]
  PROGRESS.md → ml/src/curated_ml/text.py
- `7. Gemini extraction (`services/extraction/`)` --references--> `error_code()`  [INFERRED]
  build.md → scripts/section5/run_cases.py
- `Local setup on Windows` --references--> `error_code()`  [INFERRED]
  readme.md → scripts/section5/run_cases.py

## Import Cycles
- None detected.

## Communities (115 total, 36 thin omitted)

### Community 0 - "test_evals.py"
Cohesion: 0.07
Nodes (18): estimate_cost_usd(), load_pricing_table(), ModelPrice, PricingTable, DictCache, _Parsed, test_cache_identity_includes_everything_that_changes_the_answer(), test_default_model_is_priced() (+10 more)

### Community 1 - "routes/auth.py"
Cohesion: 0.13
Nodes (15): auth_status(), clear_session_cookie(), login(), logout(), logout_all(), me(), register(), set_session_cookie() (+7 more)

### Community 2 - "Curated Space — Backend + ML Build Brief (for the coding agent)"
Cohesion: 0.12
Nodes (15): 0. Product in one paragraph, 10. Observability, 11. Evaluation (this is what separates a project from a demo), 12. Tests, 13. Milestones (one PR each, in this order), 14. Rules for you, the agent, 1. Decisions already made (do not re-litigate), 2. Checks to run BEFORE writing features (report results in the first PR) (+7 more)

### Community 3 - "react"
Cohesion: 0.09
Nodes (21): App(), Toaster(), TooltipProvider(), AuthProvider(), forgetShare(), rememberShare(), useShareTarget(), UNAUTHORIZED_EVENT (+13 more)

### Community 5 - "Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?, Source Nodes

### Community 6 - "PipelineContext"
Cohesion: 0.25
Nodes (3): BackgroundJobRunner, PipelineContext, Milestone 8 verification (2026-10-13)

### Community 8 - "UploadSurface.tsx"
Cohesion: 0.09
Nodes (20): Field(), FieldLabel(), fieldVariants, Label(), Switch(), JOB_TEXT, looksLikeImage(), readFiles() (+12 more)

### Community 10 - "ItemDetailDialog.tsx"
Cohesion: 0.11
Nodes (33): EditForm(), Field(), ItemDetailBody(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+25 more)

### Community 12 - "make_image"
Cohesion: 0.14
Nodes (29): make_image(), test_retry_after_lost_response_reuses_item(), save(), test_usage_endpoint_counts_a_cache_hit(), test_usage_endpoint_counts_a_real_upload(), test_analysis_disabled_defers_the_item(), test_delete_item_removes_blob_and_only_unreferenced_cache(), test_item_image_hides_missing_and_owner_bound_items() (+21 more)

### Community 13 - "test_classification.py"
Cohesion: 0.11
Nodes (14): build_classifier(), Prediction, ClassifierLoadError, SklearnSvcClassifier, UnavailableClassifier, test_build_classifier_falls_back_in_development(), test_build_classifier_refuses_in_production(), test_loads_and_predicts_from_the_configured_path() (+6 more)

### Community 14 - "services/auth.py"
Cohesion: 0.18
Nodes (11): hash_session_token(), new_session_token(), Session, User, _claim_legacy_items(), count_users(), create_session(), find_or_create_google_user() (+3 more)

### Community 20 - "model_card.py"
Cohesion: 0.21
Nodes (10): test_abstains_on_ambiguous_text_and_returns_no_labels(), test_development_warns_instead_of_refusing(), test_model_card_roundtrips(), test_production_refuses_a_sklearn_version_mismatch(), test_shipped_card_records_unvalidated_threshold(), card_path_for(), ClassMetrics, ModelCard (+2 more)

### Community 22 - "dataset.py"
Cohesion: 0.10
Nodes (16): test_legacy_taxonomy_has_eight_unique_labels(), synthetic_set(), test_folder_without_a_label_file_is_refused(), test_label_template_leaves_the_label_column_blank(), test_label_template_refuses_to_overwrite_existing_labels(), test_loader_rejects_a_gold_label_outside_the_taxonomy(), test_loader_rejects_a_row_pointing_at_a_missing_file(), EvalSetError (+8 more)

### Community 24 - "Human-labeled holdout"
Cohesion: 0.40
Nodes (4): Expected format, Human-labeled holdout, Size, What becomes possible once this exists

### Community 25 - "intelligence.py"
Cohesion: 0.17
Nodes (14): get_embedding_provider(), agent(), agent_stream(), AgentResponse, ask(), AskRequest, AskResponse, _history_text() (+6 more)

### Community 26 - "build_text"
Cohesion: 0.19
Nodes (8): test_build_text_accepts_comma_string_and_missing_fields(), test_build_text_is_deterministic_and_versioned(), test_normalize_tags_drops_empties(), test_raw_dataset_text_uses_the_serving_layout(), test_serving_and_training_agree_on_the_tags_token(), build_text(), build_text_from_raw(), normalize_tags()

### Community 27 - "ExtractedMetadata"
Cohesion: 0.10
Nodes (16): ExtractionResult, MetadataExtractor, build_labeled_schema(), _clean_text(), ExtractedMetadata, sanitize_metadata(), validate_labels(), test_labeled_schema_enum_is_built_from_the_taxonomy() (+8 more)

### Community 28 - "App.tsx"
Cohesion: 0.10
Nodes (31): LandingGate(), queryClient, RedirectIfSignedIn(), RequireAccount(), router, SignedInShell(), AppShell(), NAV (+23 more)

### Community 29 - "cn"
Cohesion: 0.12
Nodes (20): Badge(), badgeVariants, InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput() (+12 more)

### Community 30 - "runner.py"
Cohesion: 0.09
Nodes (22): test_accuracy_denominator_excludes_unlabeled_rows(), test_accuracy_is_none_when_nothing_is_labeled(), test_an_abstention_is_scored_as_a_miss_not_a_hit(), test_per_class_precision_and_recall(), agreement(), ClassScore, CostMetrics, LabelMetrics (+14 more)

### Community 31 - "AskPage.tsx"
Cohesion: 0.17
Nodes (16): ChatMessage, Conversation, getStorageKey(), loadConversations(), saveConversations(), uid(), useConversations(), AskSource (+8 more)

### Community 32 - "NotFoundPage.tsx"
Cohesion: 0.49
Nodes (8): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle(), NotFoundPage()

### Community 33 - "GeminiExtractor"
Cohesion: 0.09
Nodes (4): ExtractionUnavailableError, GeminiExtractor, test_labeled_extractor_reads_and_validates_the_provider_label(), test_blocked_and_truncated_responses_map_to_error_codes()

### Community 34 - "pytest"
Cohesion: 0.06
Nodes (49): AnimatedImageError, ErrorBody, ErrorResponse, PayloadTooLargeError, TooManyPixelsError, UnprocessableImageError, UnsupportedMediaTypeError, _downscale() (+41 more)

### Community 35 - "EvalConfig"
Cohesion: 0.10
Nodes (18): _run(), StubClassifier, test_a_failing_item_is_a_data_point_not_a_crash(), test_a_second_pass_over_the_same_pixels_makes_no_provider_call(), test_provider_label_and_classifier_label_agreement_is_reported(), test_report_carries_the_provenance_a_reader_needs(), test_report_flags_a_synthetic_set_loudly(), test_report_is_json_serializable_and_holds_no_metadata() (+10 more)

### Community 36 - "summarize_usage"
Cohesion: 0.12
Nodes (11): Accounts and sessions, Curated Space backend, Local commands, Milestone 9 API security and retention, get_usage(), UsageResponse, UsageWindow, summarize_usage() (+3 more)

### Community 37 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, class-variance-authority, cmdk, cn, lucide-react, next-themes, radix-ui, react (+6 more)

### Community 38 - "ready"
Cohesion: 0.19
Nodes (12): _auth_status(), _classifier_status(), _database_status(), health(), HealthResponse, ready(), ReadyResponse, _storage_status() (+4 more)

### Community 39 - "report.py"
Cohesion: 0.32
Nodes (7): _agreement_section(), _cache_section(), _fmt(), per_class_table(), _provider_label_section(), render_table(), write_report()

### Community 40 - "SettingsPage.tsx"
Cohesion: 0.25
Nodes (12): Alert(), AlertDescription(), AlertTitle(), alertVariants, Skeleton(), COST, formatCost(), formatDate() (+4 more)

### Community 41 - "run.py"
Cohesion: 0.09
Nodes (14): _prepare(), __init__(), _bootstrap(), build_parser(), _default_report_path(), has_key(), _InMemoryCache, main() (+6 more)

### Community 42 - "ModelInput"
Cohesion: 0.17
Nodes (16): ModelInput, _CountingExtractor, _good_response(), _rate_limited(), _response(), _server_error(), test_400_is_not_retried(), test_429_then_success_is_retried() (+8 more)

### Community 43 - "frontend/package.json"
Cohesion: 0.12
Nodes (15): name, private, type, version, axe-core, cmdk, next-themes, openapi-typescript (+7 more)

### Community 44 - "Backend + ML build progress"
Cohesion: 0.15
Nodes (12): Backend + ML build progress, Decisions and constraints, Known gaps in the cost layer, Milestone 10 documentation (2026-10-13), Milestone 11 implementation (2026-10-13), Milestone 2 verification, Milestone 3 verification, Milestone 4 verification (+4 more)

### Community 45 - "LibraryControls.tsx"
Cohesion: 0.10
Nodes (24): AccountMenu(), Filters, LabelFilter(), LibraryControls(), LibraryControlsProps, StatusFilter(), Command(), CommandEmpty() (+16 more)

### Community 46 - "budget.py"
Cohesion: 0.29
Nodes (5): BudgetDecision, _count_calls(), evaluate_budget(), _sum_cost(), _budget_deferral()

### Community 47 - "run_cases.py"
Cohesion: 0.21
Nodes (28): case_animated_gif(), case_animated_webp(), case_appended_payload(), case_budget_guard(), case_cross_user_exfiltration(), case_empty_file(), case_fake_jpeg(), case_gps_exif_stripped() (+20 more)

### Community 48 - "compilerOptions"
Cohesion: 0.08
Nodes (24): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module (+16 more)

### Community 49 - "test_cost_layer.py"
Cohesion: 0.14
Nodes (33): ExtractionError, Item, LLMUsage, _finish(), process_item(), _seed_usage(), test_a_blocked_extraction_records_no_cost_row(), test_budget_allows_a_fresh_daily_budget() (+25 more)

### Community 50 - "Milestone 6 verification"
Cohesion: 0.33
Nodes (6): Gemini enum labels vs the local classifier, 60 screenshots, Live benchmark, 100 owner screenshots (`sample ss/`), `media_resolution` sweep, 40 screenshots, `gemini-3.5-flash-lite`, Milestone 6 verification, The retry path is now confirmed live, What Milestone 6 could not settle

### Community 51 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 52 - "session.py"
Cohesion: 0.09
Nodes (14): get_session(), is_sqlite_url(), make_database_url(), normalize_database_url(), resolve_database_url(), LocalDiskStorage, storage_key(), SupabaseStorage (+6 more)

### Community 53 - "Curated Space: external practical walkthrough"
Cohesion: 0.33
Nodes (6): Code map, Curated Space: external practical walkthrough, Keep claims evidence-based, One-minute introduction, Suggested demonstration, Viva questions to prepare

### Community 54 - "routes/items.py"
Cohesion: 0.09
Nodes (20): get_job_runner(), get_storage(), delete_item(), get_item(), get_item_image(), list_items_route(), _owned_item(), patch_item() (+12 more)

### Community 55 - "test_auth_api.py"
Cohesion: 0.13
Nodes (19): create_database_engine(), create_session_factory(), register(), test_api_key_still_authenticates_without_a_session(), test_auth_status_reports_registration_availability(), test_duplicate_email_is_rejected(), test_expired_session_is_refused_and_cleaned_up(), test_first_account_claims_pre_auth_items() (+11 more)

### Community 56 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, lib, module, moduleDetection, noEmit (+11 more)

### Community 57 - "app/main.py"
Cohesion: 0.08
Nodes (5): AppError, RateLimitError, configure_logging(), JsonFormatter, FixedWindowRateLimiter

### Community 60 - "Curated Space"
Cohesion: 0.15
Nodes (13): Accounts and authentication, Configuration, Cost and provider data handling, Curated Space, Current taxonomy and evaluation, How a screenshot moves through the system, Known limitations, Local data, deletion and retention (+5 more)

### Community 61 - "Curated Space frontend"
Cohesion: 0.22
Nodes (8): Curated Space frontend, Environment variables, How sign-in works, Notes on behaviour, Project layout, Run it, Scripts, The production equivalent

### Community 63 - "LabeledSet"
Cohesion: 0.16
Nodes (3): EvalItem, LabeledSet, summarize()

### Community 64 - "jobs.py"
Cohesion: 0.15
Nodes (5): recover_interrupted_items(), recover_recent_claims(), test_follow_up_only_reclaims_pre_restart_work(), test_recovery_resets_only_stale_processing_and_returns_pending_ids(), test_worker_crash_makes_item_retryable()

### Community 65 - "pipeline.py"
Cohesion: 0.08
Nodes (19): AnalysisCache, Base, utcnow(), cache_key(), lookup(), store(), CacheIdentity, TokenUsage (+11 more)

### Community 66 - "bootstrap_user.py"
Cohesion: 0.29
Nodes (8): main(), _read_password(), get_settings(), hash_password(), create_user(), find_user(), _is_plausible_email(), normalize_email()

### Community 67 - "vercel.json"
Cohesion: 0.50
Nodes (3): headers, rewrites, $schema

### Community 68 - "select.tsx"
Cohesion: 0.22
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 69 - "LibraryPage.tsx"
Cohesion: 0.14
Nodes (24): ItemCard, ItemCardInner(), MASONRY_CAPTION_PX, MasonryItem(), MasonryItemProps, CardFooter(), InfiniteScrollSentinel(), PendingCard() (+16 more)

### Community 70 - "Curated Space: Technical Project Showcase"
Cohesion: 0.22
Nodes (9): Curated Space: Technical Project Showcase, Evaluation status and limitations, Major design decisions, Portfolio description, Project summary, Resume-ready bullets, What is implemented, Where to explore (+1 more)

### Community 71 - "security.py"
Cohesion: 0.13
Nodes (11): get_current_owner(), AuthenticationError, _b64(), dummy_password_hash(), password_hash_needs_upgrade(), _unb64(), verify_password(), authenticate() (+3 more)

### Community 72 - "test_intelligence.py"
Cohesion: 0.14
Nodes (21): ItemEmbedding, embedding_text(), text_hash(), embed_item(), _add_item(), FakeEmbeddingProvider, test_agent_embed_called_once_for_semantic_route(), embed_text() (+13 more)

### Community 73 - "create_app"
Cohesion: 0.08
Nodes (10): create_app(), lifespan(), Classifier, purge_expired_items(), retain_task(), list_items(), remove_item(), Storage (+2 more)

### Community 74 - ".oxlintrc.json"
Cohesion: 0.29
Nodes (6): overrides, plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 75 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 79 - "manifest.json"
Cohesion: 0.10
Nodes (19): background_color, categories, description, display, icons, name, orientation, files (+11 more)

### Community 80 - "EmbeddingProvider"
Cohesion: 0.12
Nodes (13): generate(), AgentState, _retrieve(), run_agent(), retrieval(), run_agent_stream(), EmbeddingProvider, _execute_keyword_query() (+5 more)

### Community 96 - "test_google_oauth.py"
Cohesion: 0.14
Nodes (11): google_settings(), test_auth_status_shows_google_enabled(), test_google_callback_creates_user_and_sets_cookie(), test_google_callback_handles_user_denial(), test_google_callback_links_existing_email_account(), test_google_callback_rejects_bad_state(), test_google_callback_rejects_unverified_email(), test_google_callback_respects_registration_closed() (+3 more)

### Community 97 - "Eval harness"
Cohesion: 0.24
Nodes (6): Eval harness, Labeling a set, Layout, Running it, The synthetic set, What the report contains

### Community 99 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, axe-core, openapi-typescript, oxlint, playwright, @types/node, @types/react, @types/react-dom (+3 more)

### Community 100 - "api.ts"
Cohesion: 0.06
Nodes (36): Generated types, ServerStrip(), Verdict, VERDICT_DOT, VERDICT_TEXT, verdictOf(), mapItemsInCache(), TERMINAL (+28 more)

### Community 101 - "sqlalchemy"
Cohesion: 0.06
Nodes (32): evaluate(), _fts_query(), main(), _rank_keyword(), _read_items(), _read_labels(), evaluate_retrieval(), recall_at() (+24 more)

### Community 102 - "pathlib"
Cohesion: 0.13
Nodes (12): test_holdout_is_absent_so_no_quality_claim(), test_holdout_loader_reads_a_supplied_file(), test_labeled_csv_rejects_a_missing_column(), file_sha256(), load_holdout(), load_labeled_csv(), assert_labels_match_taxonomy(), build_model() (+4 more)

### Community 103 - "test_api_security.py"
Cohesion: 0.20
Nodes (6): FakeExtractor, test_other_owner_cannot_read_image_edit_delete_or_reanalyze(), test_skip_analysis_stores_owner_bound_deferred_item_without_provider_call(), test_skip_is_committed_before_any_recovery_can_see_it(), inspect_first_commit(), test_upload_rate_limit_is_enforced_per_key_and_ip()

### Community 104 - "Settings"
Cohesion: 0.09
Nodes (14): get_classifier(), get_current_user(), get_extractor(), get_pipeline_context(), get_settings_dep(), _callback_uri(), _exchange_code(), _fetch_userinfo() (+6 more)

### Community 105 - "joblib"
Cohesion: 0.29
Nodes (3): test_retired_artifact_has_numeric_classes(), test_shipped_artifact_classes_are_label_strings(), main()

### Community 106 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, api-types, build, check, dev, lint, preview, typecheck

### Community 108 - "embeddings.py"
Cohesion: 0.12
Nodes (4): classify_route(), cosine_similarity(), needs_query_rewrite(), UnavailableEmbeddingProvider

### Community 109 - "api-types.ts"
Cohesion: 0.33
Nodes (5): components, $defs, operations, paths, webhooks

### Community 110 - "Refined Submission Diagrams (2026-12-02)"
Cohesion: 0.33
Nodes (5): Diagram index, Key source references, Presentation order rationale, Refined Submission Diagrams (2026-12-02), Verification

### Community 111 - "Diagram refresh for submission (2026-11-28)"
Cohesion: 0.33
Nodes (5): Diagram refresh for submission (2026-11-28), Key source references, Rebuilt diagrams, Unchanged, Verification

### Community 112 - "vite.config.ts"
Cohesion: 0.40
Nodes (3): @tailwindcss/vite, vite, @vitejs/plugin-react

## Knowledge Gaps
- **11 isolated node(s):** `curated-space-backend`, `tailwindcss`, `@types/node`, `@types/react`, `@types/react-dom` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 784 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Curated Space frontend` connect `Curated Space frontend` to `api.ts`?**
  _High betweenness centrality (0.272) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `make_image()` (e.g. with `case_appended_payload()` and `case_budget_guard()`) actually correct?**
  _`make_image()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `curated-space-backend`, `tailwindcss`, `@types/node` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `test_evals.py` be split into smaller, more focused modules?**
  _Cohesion score 0.07112375533428165 - nodes in this community are weakly interconnected._
- **Why does `Curated Space` connect `Curated Space` to `Eval harness`, `ready`?**
  _High betweenness centrality (0.207) - this node is a cross-community bridge._
- **Are the 37 inferred relationships involving `Settings` (e.g. with `get_current_owner()` and `get_current_user()`) actually correct?**
  _`Settings` has 37 INFERRED edges - model-reasoned connections that need verification._
- **Should `routes/auth.py` be split into smaller, more focused modules?**
  _Cohesion score 0.12912912912912913 - nodes in this community are weakly interconnected._