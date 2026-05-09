# Completed Log

## 2026-05-07 (evening — pipeline build session)

**KB / RAG layer**
- Built `scripts/ingest_local.py` + `scripts/lookup_sim_docs.py` — local SQLite vector store, BAAI/bge-small-en-v1.5 via fastembed (384-dim, ~70MB, zero API cost). Indexed full Sim corpus: **372 docs, 3839 chunks** (docs.sim.ai + sim.ai/blog + simstudioai/sim README). Sub-10ms cosine search.
- Discovered + documented Sim free-tier KB upload bug: workspace file storage 404s the async chunker (`processingError: "File not found: /api/files/serve/workspace/..."`). Reproducible across multiple uploads. Fallback: local store; production path requires self-hosted Sim or paid tier.

**Canonical schema**
- Created `sim_canonical_schema.ts` — verified `WorkflowState` (editor) + `SerializedWorkflow` (execution) types pulled from OSS source `packages/workflow-types/src/{blocks,workflow}.ts` and `apps/sim/serializer/types.ts`.
- Patched `sim_primitives_cheatsheet.md` with corrections banner (was wrong: blocks-as-array, edges shape, parallel-block-with-inline-branches).
- Added R10 (kill criterion / signal-strength gate) to `workflow_generator_prompt.md §13`.
- Patched §6 to reflect local-SQLite reality (was Sim Tables).

**Generator orchestrator (`scripts/generator.py`)**
- Initial Anthropic-SDK build → blocked by Anthropic billing routing (Claude Code keys vs API credits — see global log).
- Pivoted to OpenAI. Default flipped to `gpt-4o-mini` after gpt-5.5 burned ~$5 on two 8-prospect batches.
- **Builder-tools architecture added** — `set_workflow_metadata`, `add_block`, `add_connection`, `finalize_workflow` as separate tool calls. Composer accumulates them into SerializedWorkflow. Solves the empty-`blocks` failure mode that the single-shot JSON dump approach hit reproducibly (token cap + JSON-prose balance).
- Composer enforces required params per block type (rejects empty params).
- Tested on Caretta (gpt-4o, builder tools): 6 blocks / 5 connections / all params populated / importable.

**Enricher (`scripts/enrich_signals.py`)**
- Pivoted from DDG (202'd under modest load) to Exa AI search (free 1K/mo, no CC).
- Strict noise filter: requires canonical domain OR (founder name AND company name) — kills name-collision noise (e.g. "Beacon Health System" hospital vs YC "Beacon Health" startup).
- Added scrub-existing-entries pass (cleans prior-run noise on each rerun).
- Added expanded sources (untested): YC launch-post body fetch, extended site domain probes (`/pricing`, `/integrations`, `/security`, `/trust`, `/changelog`, `/about`, `/team`, `/blog`), Hacker News via Algolia, founder personal X feed.

**Fixtures + run results**
- Built 8 prospect fixtures with intentionally varied signal density (Caretta, Ressl AI, Beacon Health, General Legal, Perfectly, o11, Wayco, ClaimGlide).
- All recipient emails hardcoded to project owner per safety policy.
- Two full 8-prospect runs (gpt-5.5): **5/8 fired, 3 aborted.** Aborts shifted from signal-density (run 1) to ICP-fit/healthcare-PHI (run 2 on enriched fixtures) — kill criterion working as designed.

**Strategic clarifications (locks)**
- Targeting reframed: NOT "what's their pain" — pre-seed has no public process docs. IS "what triggers their stack-decision moment." Stage-appropriate workflows, not pain-specific.
- Hyperpersonalization preserved through builder-tools-per-block, not template library. User reaffirmed: no templates.
- X-listener (public-channel demand harvester) acknowledged as structurally easier-to-target. Deferred to v2.

**Files added this session**
- `sim_canonical_schema.ts`
- `scripts/ingest_local.py`, `scripts/lookup_sim_docs.py`, `scripts/enrich_signals.py`, `scripts/generator.py`, `scripts/ingest_sim_docs.py`
- `prospects/*.json` (8 fixtures + clay_import.csv)
- `mothership_prompts/caretta.md`
- `artifacts/*.json` (test run outputs)

---

## 2026-05-07 (latest) — v0.4 main doc + scope narrowed to YC-only

- **Scope narrowed:** ICP locked as CEOs at YC companies. Mid-market track and all other angles moved to `future_directions.md`. Main doc is now lean.
- **Architecture upgraded:** main doc now includes the full 10-stage pipeline including signal aggregation, ideation, RAG retrieval, scoring, generation, bandit-sampled offer attachment, send queue, outcome listener.
- **Vector DB approach locked:** `sim_docs` Sim Table with embeddings (OpenAI text-embedding-3-small). Daily-scheduled `docs_indexer` workflow runs inside Sim itself — recursive dogfood. The vector DB does idea-to-feature matching, not just lookup-when-uncertain.
- **Scientific approach locked:** Thompson sampling on offers (credit_amount × framing × cta_structure × channel × timing). Phase 1: marginal Thompson per dimension; Phase 2: full joint after 500 prospects. Pre-registered kill criteria at 200 samples/arm.
- **Build order set in §16 of main doc:** docs_indexer → lookup_sim_docs → main pipeline → outcome listener → dry-run on one real YC prospect.
- Created `future_directions.md` listing 10+ deferred angles so they don't clutter the main doc but aren't lost.

## 2026-05-07 (late evening) — Context doc consolidated to v0.2

- Major rewrite of workflow_generator_prompt.md → v0.2. Now the canonical context doc — 13 sections covering: dual-ICP architecture (mid-market + early-stage), Sim-only capabilities catalog with required ≥2 + ≥1 legible-tier rule, tool-elimination map (Tier 1/2/3) with seed-stage savings math, persistent memory schemas (4 Tables: gtm_bandit_posteriors, account_intelligence, company_stack_profile, do_not_contact), bandit meta-parameter inputs, per-prospect input schema, dual output schemas (single_workflow vs starter_kit), 9 hard constraint rules, two worked examples (Cameo mid-market + YC W26 starter-kit).
- Added YC / early-stage track: stage-aware recipient resolver, YC-specific trigger sources (YC directory, launch.yc.com, HN Show, Crunchbase, AngelList, ProductHunt, founder X), founder-as-buyer logic, starter-kit artifact shape with 5 pre-wired workflows + graduate_to pointers.
- Locked tool-elimination positioning: Sim is "GTM agent infrastructure" for early-stage, NOT "your CRM of record" — defensible. Realistic seed-stage Sim default install replaces ~$400-1.5K/mo of SaaS.
- Locked Sim-only capabilities catalog: 7 capabilities ranked by visceral legibility. Required: ≥2 per artifact, ≥1 from {adaptive routing, multi-agent debate, persistent memory across runs}.

## 2026-05-07 (evening) — GTM Engineer ICP + bandit-on-meta-parameters

- ICP pivot: **GTM Engineer** is now primary trigger cohort (recursive: "you're hiring someone to build the engine that just generated this email"). Automation/AI Engineer drops to secondary. Vercel's open GTM Engineer role becomes the leading candidate test prospect.
- **Customization model corrected.** Rejected the drift toward "template library + bandit picks template." Locked: per-person LLM-generated from scratch, no library. Updated workflow_generator_prompt.md v0.3 archetype-library plan removed as deprecated direction.
- **Where the science lives — locked.** Bandit operates on meta-parameters (angle × recipient × channel × CTA × depth × timing), NOT on workflows. Each prospect: Thompson-sample combo → LLM generates fully custom artifact conditioned on combo → observe outcome → update Beta posteriors. The posteriors themselves become the moat over 10K samples.
- Updated project_state.md to reflect both pivots; added bandit dimensions table, anticipated pushback bullets including "why not A/B test" answer.

## 2026-05-07 — Direction lock + signal validation + generator prompt v0.1

- Iterated through and rejected: channel-scorecard deck, OSS Deanon as headline, Workflow Replay agent, forkable workflow library, Series-A bait, community signal engine, Zapier-migration as headline.
- Locked direction: build the GTM workflow itself in Sim, no deck. Two workflows: outbound hyperpersonalized + inbound referral placement engine.
- Locked ICP: companies hiring Automation/AI/Integration Engineers. Trigger = fresh job posting.
- Validated job-posting signal density empirically. Two real scrapes:
  - Cameo Automation Engineer (Greenhouse): named stack (Retool, Zapier, Make), named departments incl. unique "Talent Management" surface, named AI tooling expectations (Claude Code, Cursor), pain phrases verbatim.
  - Turing IT Automation Engineer: named stack (Tines, Okta Workflows, Google Apps Script, Workato), named systems (Okta, Google Workspace, Slack, Zoom, Azure AD), named workflow types (onboarding, offboarding, IAM).
  - Findings: ~10 parameterizable signals per posting; cold-email artifact writes itself from JD alone.
- Locked hybrid signal architecture: JD = floor (universal); individual public footprint = ceiling lift opportunistic. Floor never blocks; lift runs as parallel branch. Bandit measures whether lift > enrichment cost.
- Drafted workflow_generator_prompt.md v0.1: prompt that converts extracted JD signal into a runnable Sim workflow spec. Hard constraints on parallelism justification (`why_parallel`), grounding (`addresses_responsibility`), stack-locking (use named tools), and outreach-angle generation. Worked example: Cameo Talent Booking Triage (parallel content-review || calendar || fan-history), runtime 6s vs 11s sequential.
- Identified blocker: workflow_generator_prompt output JSON schema is generic — needs alignment to Sim.ai's actual workflow file format before tonight's build.

## Files added today
- /Users/jakewatson/src/sim-ai/job_posting_signal_test.md
- /Users/jakewatson/src/sim-ai/workflow_generator_prompt.md
