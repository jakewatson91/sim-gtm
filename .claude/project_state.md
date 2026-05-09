# Project State

Last Update: 2026-05-07 18:04 EDT (post-session — KB indexed, generator builder-tools architecture working, enricher expanded but unrun)

## Direction (unchanged)

Build a working Sim.ai GTM workflow we walk into the interview and run live — not a deck. Two workflows, both running in Sim itself:

1. **Outbound — hyperpersonalized, parallel-agent demo.** Trigger fires on a fresh signal (YC launch / fundraise / first GTM hire / GTM Engineer JD) → Sim workflow extracts named context + signals → meta-parameter sampler Thompson-samples (angle × recipient × channel × CTA × depth × timing) → generator produces a custom Sim workflow + cold email tailored to that company AND that meta-parameter combo → recipient resolver finds named recipient → email staged with fork link + 6K free credits.
2. **Inbound — referral-promo placement engine + bandit allocator.** *(Deferred — not built this session.)*

Deliverable is the workflow itself, dogfooded in Sim. Interview narrative is a 60-second open + live walkthrough.

## ICP — YC pre-seed/early reaffirmed this session

User locked back to YC W26 cohort: *"I want to keep focusing on the YC orgs to become their entire stack."* GTM Engineer JD trigger remains a valid secondary path; primary is YC events (launch / fundraise / hire announcements).

**The targeting reframe (this session's key strategic shift):** the question is NOT "what's their pain" — pre-seed companies don't have public process documentation, integration-gap statements, or throughput-tied-to-process signals. The question IS *"what triggers their stack-decision moment."* Stage-appropriate workflows, not pain-specific. Hyperpersonalization comes from naming THEIR product/quote/customer/rebrand history, not from inferring their internal process.

## Customization model — locked (still)

**Per-person, LLM-generated from scratch.** No template library — user reaffirmed this hard during the session. The "builder tools per-block" architecture (below) preserves bespoke generation while solving the previous reliability gap.

## Bandit framing (locked, unbuilt)

Thompson sampling on meta-parameters around the per-person generation, NOT on workflows themselves. Dimensions: outreach angle × recipient role × channel × CTA × personalization depth × timing. After 1-2K prospects → cell-level posteriors. After 10K → posteriors *are* the GTM playbook. Not implemented this session.

## Build state — what works, what's pending

### Working

- **Local Sim docs vector store.** `scripts/.cache/sim_docs.sqlite` — 372 docs / 3839 chunks, full corpus (docs.sim.ai + sim.ai/blog + simstudioai/sim README) embedded with `BAAI/bge-small-en-v1.5` (384-dim, fastembed). Cosine search via `scripts/lookup_sim_docs.py`. Sub-10ms per query.
- **Canonical Sim workflow schema captured** in `sim_canonical_schema.ts` — both `WorkflowState` (editor format) and `SerializedWorkflow` (execution wire format), pulled verbatim from OSS source `packages/workflow-types/src/{blocks,workflow}.ts` and `apps/sim/serializer/types.ts`. Cheatsheet patched with corrections banner (was wrong on blocks-as-array, edges, parallel-block-with-branches).
- **R10 kill criterion** added to `workflow_generator_prompt.md §13` — abort if signal density below floor OR best (idea × feature) score < 6.0/10. Working as designed in test runs.
- **Enricher v2 (`scripts/enrich_signals.py`)** — Exa-AI-based search (replaced DDG which was 202'ing) + strict noise filter (requires founder name AND company name OR canonical domain match). Scrubs prior-run noise. Tonight added: full YC launch-post body fetch, extended site domain probes (`/pricing`, `/integrations`, `/security`, `/trust`, `/changelog`, `/about`, `/team`, `/blog`), Hacker News via Algolia (free), founder personal X feed (broader query). **NOT YET RUN end-to-end after the latest expansions** — user interrupted before validation.
- **8 prospect fixtures** in `prospects/`: Caretta, Ressl AI, Beacon Health, General Legal, Perfectly, o11, Wayco, ClaimGlide. Designed with intentionally varied signal density. Recipient emails hardcoded to project owner per safety constraint.
- **Generator orchestrator (`scripts/generator.py`)** — async, parallel, OpenAI-based (default `gpt-4o-mini` after $5 budget burn on gpt-5.5). **Builder-tools architecture in place:** `set_workflow_metadata`, `add_block`, `add_connection`, `finalize_workflow`. Each block becomes a separate tool call → no token-cap truncation, structured + validatable. Composer enforces required params per block type. Mothership-prompt fallback (`mothership_prompts/caretta.md`) for manual-import path.

### Test runs done

- **Run 1 (gpt-5.5, single-shot JSON dump):** 5/8 fired (Caretta, General Legal, Perfectly, o11, Ressl AI), 3 aborted. Rich ideation, deep cold emails, but EVERY artifact had `blocks: 0` — model ran out of tokens before populating SerializedWorkflow.
- **Run 2 (gpt-5.5 on enriched fixtures):** Same shape. 3 aborts shifted to ICP-fit reasons (healthcare/PHI exclusion).
- **Run 3 (gpt-4o, builder tools, Caretta only):** 6 blocks, 5 connections, all params populated, importable. But ideation regressed (3 generic ideas — "Sales Call Insight Generator") vs gpt-5.5's 6 structurally-distinct ideas. Cheaper model = thinner reasoning. Builder mechanics work; quality contingent on model.

### Pending

- **One Caretta validation run on gpt-5.5 with builder tools** (~$0.50) — proves rich ideation + populated blocks together. Blocked on OpenAI quota top-up.
- **Run expanded enricher end-to-end** on all 8 fixtures — validates new sources (launch body, site probes, HN, personal X).
- **Sim templates extraction** — public page is fully client-rendered; `/api/templates` requires session auth. Deferred until user provides session cookie OR we accept docs-only RAG.
- **Live YC trigger feed** — Crunchbase fundraise / YC launches / LinkedIn announcements. Not wired.
- **Bandit (Thompson on meta-params)** — still future work. Demo can simulate posteriors.

## Architectural decisions made this session

- **Builder-tools per-block beats single-shot JSON dump.** Generator emits the workflow via `add_block`/`add_connection` tool calls, one block at a time. Composer accumulates them. Solves the empty-`blocks` failure mode reproducibly.
- **Sim's free-tier KB upload pipeline is structurally broken.** Workspace file storage 404s the async chunker (reproducible: `processingError: "File not found: /api/files/serve/workspace/..."`). Pivoted to local SQLite + fastembed.
- **Enrichment search backend: Exa over Brave/DDG.** DDG 202s under modest load. Brave requires CC. Exa free tier (1K/mo, no CC) handles our load with semantic + recency-weighted ranking.
- **Noise filter must require domain OR (founder name AND company name).** Founder-name-alone passed too many false positives (e.g., wrong "Mark Pothen" on LinkedIn).
- **X-listener (idea #2) deferred** but acknowledged as structurally easier-to-target — signal IS in the post.

## Files of record

- `workflow_generator_prompt.md` — canonical context doc (§1-§16 + R1-R10 incl. new R10 kill criterion).
- `sim_primitives_cheatsheet.md` — primitive reference (with corrections banner pointing at canonical schema).
- `sim_canonical_schema.ts` — verified WorkflowState + SerializedWorkflow types from OSS.
- `future_directions.md` — out-of-scope angles.
- `scripts/{ingest_local,lookup_sim_docs,enrich_signals,generator}.py` — pipeline.
- `prospects/*.json` — 8 fixtures (Caretta, Ressl AI, Beacon Health, General Legal, Perfectly, o11, Wayco, ClaimGlide) + `clay_import.csv`.
- `mothership_prompts/caretta.md` — manual paste-into-Sim fallback.

## Blockers / open questions

- **OpenAI quota:** burned through ~$5 on two gpt-5.5 batches. Now on gpt-4o-mini. One gpt-5.5 validation run still needed (~$0.50) — wait for top-up.
- **Sim templates surface:** session cookie needed to extract user's templates programmatically. Or accept docs-only RAG.
- **Deeper signal collection:** specific operational pain (manual processes, integration gaps, throughput metrics) is largely unattainable from public scraping for pre-seed YC. Not a fixable enrichment problem — a targeting-cohort problem. Reframed to stack-decision-moment triggers.
- **Bandit unbuilt** — for demo, simulate posteriors on synthetic data per `future_directions.md` advice.

## Next session — clear next steps

1. **Run expanded enricher** on all 8 fixtures. Verify launch-body / site-probe / HN / personal-X signal lands cleanly through noise filter.
2. **Top up OpenAI ($10-20)** → fire single Caretta run on gpt-5.5 with builder tools. Validate rich ideation + populated blocks together = the working pipeline.
3. **Decide on Sim templates** — provide session cookie for extraction, or commit to docs-only RAG with primitive-doc links in cold emails.
4. **Pick the demo prospect** — General Legal looks structurally strongest (full JD body with stack, $11.5M funding, 20+ customers, Casetext lineage). Caretta as backup.
5. **Build outer Sim workflow** — wire trigger feed → enricher → generator → recipient resolver → Email Bison stage. Keep email staged-not-sent. Slack approval gate.
6. **Tomorrow AM:** rehearse 60-second open + 3-4 anticipated pushback questions.

## Anticipated pushback (still relevant)

- "Reply rate prior?" — be honest; asymmetric bet is artifact-vs-meeting-ask conversion mechanic.
- "Bot detection on social channels?" — community surfaces queued for human posting; owned channels auto-publish.
- "Scale to enterprise ACV?" — IC champion via artifact → team plan → enterprise.
- "How long until bandit converges?" — 1-2K samples for cell-level posteriors with reply rates >2%; instrument early-stop.
- "Why not A/B?" — Thompson is regret-optimal under non-stationarity.
- **(NEW) "How do you avoid generic-feeling artifacts at scale?"** — builder-tools architecture per-block + per-prospect bespoke generation, no template library. Hyperpersonalization from named-quote citations (R6).

## Idea backlog

- X-listener (idea #2 — public-channel demand harvester). Deferred. Signal IS in the post; reply with matching Sim primitive.
- MCP-connector flavor of outbound.
- Customer-logo bootstrap for mid-market cohort.
- Auto-publishing to owned channels.
- Find-my-Automation-Engineer prospecting agent.
