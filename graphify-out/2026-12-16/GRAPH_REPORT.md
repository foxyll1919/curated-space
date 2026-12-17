# Graph Report - curated-space-main  (2026-12-03)

## Corpus Check
- 338 files · ~1,516,406 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .csv 24, (none) 16, .pkl 6)

## Summary
- 2034 nodes · 5192 edges · 117 communities (84 shown, 33 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 412 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b5f3d5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dataclasses
- login
- Curated Space — Backend + ML Build Brief (for the coding agent)
- RequestSecurityMiddleware
- Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?
- PipelineContext
- README.md
- UploadSurface.tsx
- curated-ml
- ItemDetailDialog.tsx
- upload_item
- LabeledSet
- test_classification.py
- services/auth.py
- model_card.py
- load_set
- _DecisionModel
- Human-labeled holdout
- intelligence.py
- build_text
- ExtractedMetadata
- App.tsx
- react
- runner.py
- LibraryPage.tsx
- NotFoundPage.tsx
- GeminiExtractor
- pytest
- test_evals.py
- routes/usage.py
- frontend/package.json
- ready
- report.py
- AskPage.tsx
- run.py
- test_cost_layer.py
- security.py
- Backend + ML build progress
- LibraryControls.tsx
- LLMUsage
- run_cases.py
- compilerOptions
- Item
- Milestone 6 verification
- components.json
- Settings
- UnavailableEmbeddingProvider
- errors.py
- test_auth_api.py
- compilerOptions
- devDependencies
- Prediction
- LocalDiskStorage
- Curated Space
- scripts
- dropdown-menu.tsx
- app/main.py
- CacheIdentity
- dependencies
- vercel.json
- select.tsx
- api.ts
- pathlib
- deps.py
- test_intelligence.py
- make_image
- .oxlintrc.json
- tsconfig.json
- pipeline.py
- Curated Space backend
- build_report.py
- manifest.json
- retrieval.py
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
- image_firewall.py
- GeminiEmbeddingProvider
- datasets.py
- TokenUsage
- sqlalchemy
- train.py
- create_app
- google_callback
- EmbeddingProvider
- EvalConfig
- test_live_gemini.py
- embeddings.py
- search
- Refined Submission Diagrams (2026-12-02)
- Diagram refresh for submission (2026-11-28)
- FakeClassifier
- api-types.ts
- test_blocked_and_truncated_responses_map_to_error_codes
- sw.js
- package.json

## God Nodes (most connected - your core abstractions)
1. `make_image()` - 73 edges
2. `Settings` - 69 edges
3. `Item` - 63 edges
4. `create_app()` - 51 edges
5. `react` - 45 edges
6. `GeminiExtractor` - 42 edges
7. `process_item()` - 40 edges
8. `ExtractedMetadata` - 39 edges
9. `sanitize_image()` - 36 edges
10. `Button()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `13a. Demo acceptance and targets` --references--> `ready()`  [INFERRED]
  build.md → backend/app/api/routes/health.py
- `API` --references--> `ready()`  [INFERRED]
  readme.md → backend/app/api/routes/health.py
- `Milestone status` --references--> `Classifier`  [INFERRED]
  PROGRESS.md → backend/app/services/classification/base.py
- `Milestone 7 verification (2026-10-13)` --references--> `read_bounded()`  [INFERRED]
  PROGRESS.md → backend/app/services/image_firewall.py
- `7. Gemini extraction (`services/extraction/`)` --references--> `error_code()`  [INFERRED]
  build.md → scripts/section5/run_cases.py

## Import Cycles
- None detected.

## Communities (117 total, 33 thin omitted)

### Community 0 - "dataclasses"
Cohesion: 0.12
Nodes (10): estimate_cost_usd(), load_pricing_table(), ModelPrice, PricingTable, test_default_model_is_priced(), test_every_benchmarked_model_is_priced(), test_known_price_arithmetic(), test_price_table_records_provenance() (+2 more)

### Community 1 - "login"
Cohesion: 0.11
Nodes (16): auth_status(), clear_session_cookie(), login(), logout(), logout_all(), me(), register(), set_session_cookie() (+8 more)

### Community 2 - "Curated Space — Backend + ML Build Brief (for the coding agent)"
Cohesion: 0.11
Nodes (17): 0. Product in one paragraph, 10. Observability, 11. Evaluation (this is what separates a project from a demo), 12. Tests, 13. Milestones (one PR each, in this order), 13a. Demo acceptance and targets, 14. Rules for you, the agent, 1. Decisions already made (do not re-litigate) (+9 more)

### Community 5 - "Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Why does create_item() connect the upload route to the FastAPI routes and database item entity?, Source Nodes

### Community 6 - "PipelineContext"
Cohesion: 0.15
Nodes (6): BackgroundJobRunner, JobRunner, _apply_classification(), _budget_deferral(), PipelineContext, Milestone 8 verification (2026-10-13)

### Community 8 - "UploadSurface.tsx"
Cohesion: 0.15
Nodes (17): Switch(), JOB_TEXT, looksLikeImage(), readFiles(), UploadSurface(), onDrop(), onPaste(), UploadSurfaceProps (+9 more)

### Community 10 - "ItemDetailDialog.tsx"
Cohesion: 0.10
Nodes (34): EditForm(), Field(), ItemDetailBody(), ItemDetailDialog(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent() (+26 more)

### Community 11 - "upload_item"
Cohesion: 0.07
Nodes (15): delete_item(), get_item(), get_item_image(), list_items_route(), _owned_item(), patch_item(), reanalyze_item(), upload_item() (+7 more)

### Community 12 - "LabeledSet"
Cohesion: 0.16
Nodes (3): EvalItem, LabeledSet, summarize()

### Community 13 - "test_classification.py"
Cohesion: 0.14
Nodes (13): build_classifier(), ClassifierLoadError, SklearnSvcClassifier, test_abstains_on_ambiguous_text_and_returns_no_labels(), test_build_classifier_falls_back_in_development(), test_build_classifier_refuses_in_production(), test_development_warns_instead_of_refusing(), test_loads_and_predicts_from_the_configured_path() (+5 more)

### Community 14 - "services/auth.py"
Cohesion: 0.15
Nodes (17): main(), _read_password(), ConflictError, password_hash_needs_upgrade(), Session, User, authenticate(), _claim_legacy_items() (+9 more)

### Community 20 - "model_card.py"
Cohesion: 0.23
Nodes (8): test_model_card_path_sits_next_to_the_artifact(), test_model_card_roundtrips(), test_shipped_card_records_unvalidated_threshold(), card_path_for(), ClassMetrics, ModelCard, read_model_card(), write_model_card()

### Community 22 - "load_set"
Cohesion: 0.11
Nodes (13): synthetic_set(), test_folder_without_a_label_file_is_refused(), test_label_template_leaves_the_label_column_blank(), test_label_template_refuses_to_overwrite_existing_labels(), test_loader_rejects_a_gold_label_outside_the_taxonomy(), test_loader_rejects_a_row_pointing_at_a_missing_file(), test_unlabeled_rows_still_load(), EvalSetError (+5 more)

### Community 24 - "Human-labeled holdout"
Cohesion: 0.40
Nodes (4): Expected format, Human-labeled holdout, Size, What becomes possible once this exists

### Community 25 - "intelligence.py"
Cohesion: 0.27
Nodes (13): get_embedding_provider(), agent(), agent_stream(), AgentResponse, ask(), AskRequest, AskResponse, _history_text() (+5 more)

### Community 26 - "build_text"
Cohesion: 0.24
Nodes (7): test_build_text_accepts_comma_string_and_missing_fields(), test_build_text_is_deterministic_and_versioned(), test_raw_dataset_text_uses_the_serving_layout(), test_serving_and_training_agree_on_the_tags_token(), build_text(), build_text_from_raw(), Decisions and constraints

### Community 27 - "ExtractedMetadata"
Cohesion: 0.10
Nodes (17): cache_key(), lookup(), store(), build_labeled_schema(), _clean_text(), ExtractedMetadata, sanitize_metadata(), _read_cache() (+9 more)

### Community 28 - "App.tsx"
Cohesion: 0.12
Nodes (15): App(), LandingGate(), queryClient, router, Toaster(), TooltipProvider(), isApiError(), container (+7 more)

### Community 29 - "react"
Cohesion: 0.09
Nodes (29): RedirectIfSignedIn(), currentTheme(), Theme, THEME_COLOR, ThemeToggle(), toggle(), buttonVariants, InputGroupAddon() (+21 more)

### Community 30 - "runner.py"
Cohesion: 0.09
Nodes (22): test_accuracy_denominator_excludes_unlabeled_rows(), test_accuracy_is_none_when_nothing_is_labeled(), test_an_abstention_is_scored_as_a_miss_not_a_hit(), test_per_class_precision_and_recall(), agreement(), ClassScore, CostMetrics, LabelMetrics (+14 more)

### Community 31 - "LibraryPage.tsx"
Cohesion: 0.12
Nodes (28): ItemCard, ItemCardInner(), MASONRY_CAPTION_PX, MasonryItem(), MasonryItemProps, CardFooter(), InfiniteScrollSentinel(), PendingCard() (+20 more)

### Community 32 - "NotFoundPage.tsx"
Cohesion: 0.49
Nodes (8): Empty(), EmptyContent(), EmptyDescription(), EmptyHeader(), EmptyMedia(), emptyMediaVariants, EmptyTitle(), NotFoundPage()

### Community 33 - "GeminiExtractor"
Cohesion: 0.09
Nodes (4): ExtractionResult, GeminiExtractor, test_extractor_cache_identity_tracks_the_label_flag(), test_labeled_extractor_reads_and_validates_the_provider_label()

### Community 34 - "pytest"
Cohesion: 0.18
Nodes (26): AnimatedImageError, TooManyPixelsError, UnprocessableImageError, UnsupportedMediaTypeError, _open_image(), prepare_model_input(), sanitize_image(), _settings() (+18 more)

### Community 35 - "test_evals.py"
Cohesion: 0.09
Nodes (23): validate_labels(), DictCache, _Parsed, _run(), StubClassifier, test_a_failing_item_is_a_data_point_not_a_crash(), test_a_second_pass_over_the_same_pixels_makes_no_provider_call(), test_cache_identity_includes_everything_that_changes_the_answer() (+15 more)

### Community 36 - "routes/usage.py"
Cohesion: 0.17
Nodes (5): get_usage(), UsageResponse, UsageWindow, usage_windows(), UsageBucket

### Community 37 - "frontend/package.json"
Cohesion: 0.10
Nodes (19): name, private, type, version, cmdk, lucide-react, next-themes, openapi-typescript (+11 more)

### Community 38 - "ready"
Cohesion: 0.27
Nodes (8): _auth_status(), _classifier_status(), _database_status(), health(), HealthResponse, ready(), ReadyResponse, _storage_status()

### Community 39 - "report.py"
Cohesion: 0.32
Nodes (7): _agreement_section(), _cache_section(), _fmt(), per_class_table(), _provider_label_section(), render_table(), write_report()

### Community 40 - "AskPage.tsx"
Cohesion: 0.13
Nodes (27): Alert(), AlertDescription(), AlertTitle(), alertVariants, ChatMessage, Conversation, getStorageKey(), loadConversations() (+19 more)

### Community 41 - "run.py"
Cohesion: 0.10
Nodes (13): _prepare(), __init__(), _bootstrap(), build_parser(), _default_report_path(), has_key(), _InMemoryCache, main() (+5 more)

### Community 42 - "test_cost_layer.py"
Cohesion: 0.15
Nodes (18): ExtractionError, ModelInput, _CountingExtractor, _good_response(), _rate_limited(), _response(), _server_error(), test_400_is_not_retried() (+10 more)

### Community 43 - "security.py"
Cohesion: 0.17
Nodes (10): _b64(), dummy_password_hash(), hash_password(), hash_session_token(), new_session_token(), _unb64(), verify_password(), test_dummy_password_hash_is_well_formed_but_never_matches() (+2 more)

### Community 44 - "Backend + ML build progress"
Cohesion: 0.14
Nodes (12): Backend + ML build progress, Known gaps in the cost layer, Milestone 10 documentation (2026-10-13), Milestone 11 implementation (2026-10-13), Milestone 2 verification, Milestone 3 verification, Milestone 4 verification, Milestone 5 verification (+4 more)

### Community 45 - "LibraryControls.tsx"
Cohesion: 0.17
Nodes (17): Filters, LabelFilter(), LibraryControls(), LibraryControlsProps, StatusFilter(), Command(), CommandEmpty(), CommandGroup() (+9 more)

### Community 46 - "LLMUsage"
Cohesion: 0.16
Nodes (12): LLMUsage, BudgetDecision, _count_calls(), evaluate_budget(), _sum_cost(), summarize_usage(), _unknown_cost_models(), test_a_blocked_extraction_records_no_cost_row() (+4 more)

### Community 47 - "run_cases.py"
Cohesion: 0.15
Nodes (29): FakeExtractor, case_animated_gif(), case_animated_webp(), case_appended_payload(), case_budget_guard(), case_cross_user_exfiltration(), case_empty_file(), case_fake_jpeg() (+21 more)

### Community 48 - "compilerOptions"
Cohesion: 0.08
Nodes (24): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, jsx, lib, module (+16 more)

### Community 49 - "Item"
Cohesion: 0.18
Nodes (25): Item, _finish(), process_item(), _seed_usage(), test_cache_hit_still_serves_under_a_budget_block(), test_cache_hits_do_not_consume_rate_budget(), test_cache_miss_when_versions_change(), test_daily_cap_defers_the_item() (+17 more)

### Community 50 - "Milestone 6 verification"
Cohesion: 0.33
Nodes (6): Gemini enum labels vs the local classifier, 60 screenshots, Live benchmark, 100 owner screenshots (`sample ss/`), `media_resolution` sweep, 40 screenshots, `gemini-3.5-flash-lite`, Milestone 6 verification, The retry path is now confirmed live, What Milestone 6 could not settle

### Community 51 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 52 - "Settings"
Cohesion: 0.15
Nodes (12): get_settings(), Settings, get_session(), is_sqlite_url(), make_database_url(), normalize_database_url(), resolve_database_url(), record_cache_hit() (+4 more)

### Community 54 - "errors.py"
Cohesion: 0.10
Nodes (12): _exchange_code(), _fetch_userinfo(), _require_google_configured(), AppError, AuthenticationError, BadRequestError, ErrorBody, ErrorResponse (+4 more)

### Community 55 - "test_auth_api.py"
Cohesion: 0.12
Nodes (21): create_database_engine(), create_session_factory(), test_retention_purges_old_rows_and_blobs_but_keeps_recent_items(), register(), test_api_key_still_authenticates_without_a_session(), test_auth_status_reports_registration_availability(), test_duplicate_email_is_rejected(), test_expired_session_is_refused_and_cleaned_up() (+13 more)

### Community 56 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, lib, module, moduleDetection, noEmit (+11 more)

### Community 57 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, openapi-typescript, oxlint, @types/node, @types/react, @types/react-dom, typescript, vite (+1 more)

### Community 58 - "Prediction"
Cohesion: 0.14
Nodes (3): Prediction, ClassifierStatus, UnavailableClassifier

### Community 59 - "LocalDiskStorage"
Cohesion: 0.14
Nodes (6): build_storage(), LocalDiskStorage, storage_key(), SupabaseStorage, test_build_storage_selects_supabase_when_configured(), test_supabase_storage_round_trip_and_health()

### Community 60 - "Curated Space"
Cohesion: 0.07
Nodes (27): Curated Space frontend, Environment variables, How sign-in works, Notes on behaviour, Project layout, Run it, Scripts, The production equivalent (+19 more)

### Community 61 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, api-types, build, check, dev, lint, preview, typecheck

### Community 63 - "dropdown-menu.tsx"
Cohesion: 0.09
Nodes (15): RequireAccount(), AccountMenu(), AppShell(), NAV, DropdownMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel() (+7 more)

### Community 64 - "app/main.py"
Cohesion: 0.11
Nodes (5): lifespan(), purge_expired_items(), recover_interrupted_items(), retain_task(), 6. Classifier (`services/classification/` + `ml/src/curated_ml`)

### Community 65 - "CacheIdentity"
Cohesion: 0.25
Nodes (3): CacheIdentity, test_cache_key_covers_every_version(), identity()

### Community 66 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, class-variance-authority, cmdk, cn, lucide-react, next-themes, radix-ui, react (+6 more)

### Community 67 - "vercel.json"
Cohesion: 0.50
Nodes (3): headers, rewrites, $schema

### Community 68 - "select.tsx"
Cohesion: 0.22
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 69 - "api.ts"
Cohesion: 0.05
Nodes (50): Generated types, ServerStrip(), Verdict, VERDICT_DOT, VERDICT_TEXT, verdictOf(), AuthProvider(), itemKeys (+42 more)

### Community 70 - "pathlib"
Cohesion: 0.11
Nodes (9): test_legacy_taxonomy_has_eight_unique_labels(), test_normalize_tags_drops_empties(), test_realistic_eval_is_not_the_legacy_taxonomy(), test_taxonomy_rejects_duplicate_labels(), test_taxonomy_rejects_missing_version(), _load_from_csv(), load_taxonomy(), Taxonomy (+1 more)

### Community 71 - "deps.py"
Cohesion: 0.12
Nodes (11): get_classifier(), get_current_owner(), get_current_user(), get_extractor(), get_job_runner(), get_pipeline_context(), get_settings_dep(), get_storage() (+3 more)

### Community 72 - "test_intelligence.py"
Cohesion: 0.09
Nodes (17): _add_item(), FakeEmbeddingProvider, test_agent_embed_called_once_for_semantic_route(), embed_text(), __init__(), test_agent_stream_emits_sse_events(), test_agent_stream_error_on_provider_failure(), test_agent_stream_no_results() (+9 more)

### Community 73 - "make_image"
Cohesion: 0.15
Nodes (28): make_image(), test_other_owner_cannot_read_image_edit_delete_or_reanalyze(), test_usage_endpoint_counts_a_cache_hit(), test_usage_endpoint_counts_a_real_upload(), test_analysis_disabled_defers_the_item(), test_delete_item_removes_blob_and_only_unreferenced_cache(), test_item_image_hides_missing_and_owner_bound_items(), test_item_image_returns_sanitized_bytes_and_security_headers() (+20 more)

### Community 74 - ".oxlintrc.json"
Cohesion: 0.29
Nodes (6): overrides, plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 75 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, paths, files, references

### Community 76 - "pipeline.py"
Cohesion: 0.16
Nodes (8): AnalysisCache, Base, ItemEmbedding, utcnow(), create_item(), _embed_item(), list_items(), remove_item()

### Community 77 - "Curated Space backend"
Cohesion: 0.25
Nodes (6): Backend and ML build brief, graphify, Accounts and sessions, Curated Space backend, Local commands, Milestone 9 API security and retention

### Community 78 - "build_report.py"
Cohesion: 0.14
Nodes (9): build_table(), find_paragraph(), find_table_after(), main(), normalize_tblpr(), replace_table(), set_run_font(), set_text() (+1 more)

### Community 79 - "manifest.json"
Cohesion: 0.10
Nodes (19): background_color, categories, description, display, icons, name, orientation, files (+11 more)

### Community 80 - "retrieval.py"
Cohesion: 0.24
Nodes (8): AgentState, run_agent(), retrieval(), _execute_keyword_query(), hybrid_search(), keyword_search(), SearchResult, semantic_search()

### Community 96 - "test_google_oauth.py"
Cohesion: 0.16
Nodes (10): google_settings(), test_auth_status_shows_google_enabled(), test_google_callback_creates_user_and_sets_cookie(), test_google_callback_handles_user_denial(), test_google_callback_links_existing_email_account(), test_google_callback_rejects_bad_state(), test_google_callback_rejects_unverified_email(), test_google_callback_respects_registration_closed() (+2 more)

### Community 97 - "image_firewall.py"
Cohesion: 0.16
Nodes (7): PayloadTooLargeError, _downscale(), _encode(), _normalized(), _pixel_hash(), read_bounded(), SanitizedImage

### Community 98 - "GeminiEmbeddingProvider"
Cohesion: 0.17
Nodes (3): GeminiEmbeddingProvider, needs_query_rewrite(), text_hash()

### Community 99 - "datasets.py"
Cohesion: 0.19
Nodes (7): test_holdout_is_absent_so_no_quality_claim(), test_holdout_loader_reads_a_supplied_file(), test_labeled_csv_rejects_a_missing_column(), file_sha256(), load_holdout(), load_labeled_csv(), evaluate_holdout()

### Community 100 - "TokenUsage"
Cohesion: 0.19
Nodes (6): TokenUsage, _complete(), estimate_cost_usd(), record_usage(), test_estimate_cost_uses_the_price_table(), test_unpriced_model_is_reported_rather_than_silently_free()

### Community 101 - "sqlalchemy"
Cohesion: 0.06
Nodes (28): evaluate(), _fts_query(), main(), _rank_keyword(), _read_items(), _read_labels(), configure_logging(), JsonFormatter (+20 more)

### Community 102 - "train.py"
Cohesion: 0.09
Nodes (8): test_retired_artifact_has_numeric_classes(), test_shipped_artifact_classes_are_label_strings(), main(), assert_labels_match_taxonomy(), build_model(), evaluate(), main(), parse_args()

### Community 103 - "create_app"
Cohesion: 0.09
Nodes (16): create_app(), auth_settings(), classifier(), client(), extractor(), FakeExtractor, make_client(), factory() (+8 more)

### Community 104 - "google_callback"
Cohesion: 0.24
Nodes (3): _callback_uri(), google_callback(), google_login()

### Community 105 - "EmbeddingProvider"
Cohesion: 0.23
Nodes (3): generate(), run_agent_stream(), EmbeddingProvider

### Community 106 - "EvalConfig"
Cohesion: 0.20
Nodes (3): cell_name(), EvalConfig, build_fake_extractor()

### Community 107 - "test_live_gemini.py"
Cohesion: 0.33
Nodes (6): make_settings(), migrated_settings(), migration_config(), _live_settings(), test_live_extraction_returns_validated_metadata(), test_live_upload_reaches_ready()

### Community 108 - "embeddings.py"
Cohesion: 0.22
Nodes (3): classify_route(), cosine_similarity(), embedding_text()

### Community 110 - "Refined Submission Diagrams (2026-12-02)"
Cohesion: 0.33
Nodes (5): Diagram index, Key source references, Presentation order rationale, Refined Submission Diagrams (2026-12-02), Verification

### Community 111 - "Diagram refresh for submission (2026-11-28)"
Cohesion: 0.33
Nodes (5): Diagram refresh for submission (2026-11-28), Key source references, Rebuilt diagrams, Unchanged, Verification

### Community 113 - "api-types.ts"
Cohesion: 0.33
Nodes (5): components, $defs, operations, paths, webhooks

## Knowledge Gaps
- **9 isolated node(s):** `curated-space-backend`, `tailwindcss`, `@types/node`, `@types/react`, `@types/react-dom` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 777 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Curated Space frontend` connect `Curated Space` to `api.ts`?**
  _High betweenness centrality (0.319) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `make_image()` (e.g. with `case_appended_payload()` and `case_budget_guard()`) actually correct?**
  _`make_image()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `curated-space-backend`, `tailwindcss`, `@types/node` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dataclasses` be split into smaller, more focused modules?**
  _Cohesion score 0.12105263157894737 - nodes in this community are weakly interconnected._
- **Why does `error_code()` connect `run_cases.py` to `Curated Space — Backend + ML Build Brief (for the coding agent)`, `Backend + ML build progress`, `Curated Space backend`, `Curated Space`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **Are the 37 inferred relationships involving `Settings` (e.g. with `get_current_owner()` and `get_current_user()`) actually correct?**
  _`Settings` has 37 INFERRED edges - model-reasoned connections that need verification._
- **Should `login` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._