# Decision Log

ADR-style log of key calls made during the v0.4 design conversation on 2026-05-07. Format per entry: context, options considered, decision, rationale, rejected alternatives.

The point of this file is so that a future agent session (or Jake the next morning) can see *why* each call was made, not just what the spec says. Spec docs (`workflow_generator_prompt.md`, `future_directions.md`) tell you the *what*. This file tells you the *why* and what we explicitly ruled out.

---

## ADR-001 — Deliverable is a working Sim workflow, not a deck

**Context:** Multiple deliverable shapes were possible — pitch deck, deck + live demo, prototype + narrative, working artifact only.

**Decision:** A working Sim workflow Jake walks in and runs live. No deck. 60-second verbal open + live walkthrough.

**Rationale:** Every other GTM Engineer candidate will pitch a deck. Building the engine itself is the differentiator. The interview is for a GTM Engineering role — the bar is "build, don't pitch."

**Rejected:** Channel-scorecard deck (too generic), deck + demo hybrid (split focus, weaker on both axes).

---

## ADR-002 — Primary play: YC-CEO outbound with starter-kit artifact

**Context:** Cycled through many candidate plays before landing.

**Decision:** Trigger on YC company events (launches, raises, hires, founder posts). Generate a "starter kit" of 1-3 custom Sim workflows that replace ~$400-1500/mo of GTM SaaS the CEO was about to buy. Cold email to CEO with kit + free credits offer.

**Rationale:** Long-tail-of-unicorns expansion economics. Recursive narrative ("we got installed before HubSpot did"). No buying committee (CEO is the buyer). Tool-replacement story is sharper than tool-integration story for early-stage. ICP filter excludes companies that already adopted HubSpot/Salesforce.

**Rejected (and why):**
- *OSS Deanonymization* — generic, doesn't pull on Sim's wedge, demo would be a CSV
- *Workflow Replay agent* (vision → workflow) — too risky to ship in 8h, vision-model brittleness
- *Forkable workflow library* — too similar to existing Sim templates page
- *Series-A bait* (custom agent per funding announcement) — uncreative, not differentiated
- *Community signal engine* (drafts queued for human posting) — fine but doesn't stand out
- *Zapier-migration agent* — low-hanging fruit, Jake explicit "every other candidate will pitch this"
- *Mid-market GTM-Engineer ICP* — recursive resonance is good but dilutes vs YC simplicity; moved to `future_directions.md`
- *Dual-ICP (mid-market + YC)* — Jake explicit: "focus on ONE ICP" for demo simplicity

---

## ADR-003 — Customization is per-person LLM-generated, NOT template-library

**Context:** Two ways to scale per-prospect customization — (a) curated library of N archetypes with bandit picking which to send, or (b) LLM generates a unique workflow per prospect from scratch.

**Decision:** Per-person LLM-generated from scratch. No template library.

**Rationale:** Jake explicit: "a key part of this is the customization PER PERSON. Not based on a database of template workflows." Template library dilutes the wedge — each artifact should feel uniquely built for the recipient.

**Rejected:** Library + bandit-picks-template approach. Originally drafted in v0.1 as a "v0.3 future iteration"; corrected.

---

## ADR-004 — Bandit operates on offers, not on workflows or generation parameters

**Context:** Where does Thompson sampling fit when generation is per-person LLM-driven?

**Decision:** Bandit dimensions are the OFFER attached to the cold email — credit_amount × framing × cta_structure × channel × timing. Generation is fully custom per-prospect, independent of bandit. Reward signals: reply / fork / activate / paid (cascading weights).

**Rationale:** Jake explicit suggestion: "could be Thompson sampling using different offers." Offers are clean, observable, low-cardinality. Generation conditioning would be a bandit-on-bandit and dilute interpretability. Sample requirements: ~200/cell, ~16-20K total sends to converge across all dims.

**Rejected:**
- *Bandit on workflows* — incompatible with per-person generation (ADR-003)
- *Bandit on generation meta-parameters* (angle × recipient × channel × CTA × depth × timing) — was an earlier proposal; demoted to future-direction layer (v0.6)
- *A/B testing* — not regret-optimal under non-stationarity (segment drift, market drift)

---

## ADR-005 — Parallelism is a customer value prop, NOT an interview flex

**Context:** I drifted into proposing that we demo Sim's parallelism to the interviewer as a "wow moment." Jake corrected: parallelism is what *the recipient* needs to feel; the interviewer already knows their product is parallel.

**Decision:** Every shipped workflow must showcase ≥2 Sim-only capabilities (from a 7-item catalog), with verbatim "why_zapier_cant" justifications. Required ≥1 from the legible-to-non-technical-buyers tier: {adaptive routing, multi-agent debate, persistent memory across runs}. Parallelism alone is insufficient because it's felt-as-speed, not seen-at-glance.

**Rationale:** Adaptive routing, multi-agent debate, persistent memory across runs are *immediately* legible to a recipient opening the workflow — they see agents disagreeing, see routing decisions explained, see the workflow remember past runs. Parallelism only registers if you're benchmarking.

**Rejected:** Pitching parallelism as the headline wedge. Demoting it to "bonus capability."

---

## ADR-006 — Sim docs: hybrid static cheatsheet + vector RAG inside Sim itself

**Context:** Generator needs grounding in Sim's actual primitives. Static cheatsheet alone misses the long tail; full doc dump bloats every call.

**Decision:** Two layers — (a) ~3K-word static `sim_primitives_cheatsheet.md` always loaded as baseline (covers ~80% of cases), (b) `sim_docs` Sim Table containing chunked + embedded full docs, retrievable via `lookup_sim_docs(query)` function. Daily-scheduled `docs_indexer` Sim workflow refreshes the table.

**Rationale:** Jake suggested vector DB. Building it inside Sim itself (Sim Tables for storage, brute-force cosine similarity in a Function block) is recursive dogfood and demoable. No external vector DB needed for <10K chunks. The indexer workflow is itself a demo asset ("Sim hosts Sim's own knowledge").

**Rejected:**
- *Static cheatsheet only* — long-tail coverage gap
- *External vector DB* (Pinecone, Weaviate) — adds dependency, breaks the "all in Sim" narrative

**Embedding choice:** OpenAI text-embedding-3-small. ~$0.02 to index full docs, ~$0.0001/query. Swappable.

---

## ADR-007 — Vector DB role: idea-to-feature matching, not just lookup-fallback

**Context:** When does the generator query `sim_docs`? Originally framed as "look it up when uncertain about a primitive." Jake reframed: the vector DB is the *matching layer* between brainstormed workflow ideas and Sim's feature space.

**Decision:** Stage 4 of the §5 pipeline runs `lookup_sim_docs` for *every* candidate idea (parallel fan-out). The retrieved chunks reveal which Sim features fit each idea. Stage 5 scores (idea × retrieved-features) pairs to pick the top 1-3 workflows to actually generate.

**Rationale:** Jake explicit: "LLM finds potential workflows based on content extracted from sources, then runs the embedder to find any cool features it can add to the workflow and to decide which idea makes the most sense. Then it moves ahead and builds it." Vector DB earns its keep by selecting workflows AND their feature mix, not just answering edge-case questions.

**Rejected:** "Look up when uncertain" framing. Demoted vector DB to a passive role; we want it active.

---

## ADR-008 — Outreach signal mix: combine job postings + press + founder social, don't pick one

**Context:** Three candidate signal sources for personalization fuel — job postings (company-level, universal coverage), press/news (event-driven), founder social (personal voice).

**Decision:** Combine all three per prospect. Stage 1 of the §5 pipeline fans out across all three streams concurrently and merges into a single `prospect_context` object before ideation.

**Rationale:** Each stream alone has gaps. Combined ("they're hiring an ops person + just raised + CEO tweeted about onboarding pain") creates 3-source conviction loading that drives sharper ideation. Empirically validated: job postings give ~10 named/parameterizable items per JD (`job_posting_signal_test.md`).

**Rejected:**
- *Job-postings only* — universal but misses voice/intent
- *Founder social only* — sparse coverage (most don't post substantively)
- *Hybrid floor+lift* (mid-market track) — moved to future directions

---

## ADR-009 — Position Sim as "GTM agent infrastructure" for early-stage, NOT "your CRM of record"

**Context:** When pitching tool replacement to YC CEOs, the boldest claim would be "we're your CRM." But Sim isn't a CRM and the claim doesn't survive scrutiny.

**Decision:** Pitch Sim as the GTM **agent infrastructure** layer. Sim Tables hold contacts/deals while the company is <50 people; data exports cleanly when they graduate to a real CRM. Every shipped workflow includes a `graduate_to` pointer (HubSpot, Intercom, Plain, etc).

**Rationale:** Honesty converts. Founders don't want to feel locked in. The graduate_to pointer demonstrates we know our scope and respect theirs. Defensible position.

**Rejected:** "We're your CRM of record" — overclaim, breaks under inspection, creates buyer skepticism.

---

## ADR-010 — Listener-on-public-channels: future direction, not primary

**Context:** Real-time listener that watches public channels (X, LinkedIn, HN, Reddit) for stated problems → vector-search Sim docs → generate matching workflow → reply. Plausibly stronger than YC-CEO play long-term.

**Decision:** Defer to future directions. Mark as ★ highest-conviction next direction. Use as interview pivot if pushed on YC TAM size.

**Rationale:** Three blockers can't be safely solved in 8h: (1) brand-fatal Reddit/LinkedIn auto-posting risk for an AI company, (2) latency calibration, (3) identity resolution on Reddit/HN. Architecture overlaps massively with YC-track (same vector DB, generator, bandit) — adding it later is a new trigger source + recipient resolver, downstream is reused.

**Promotion criteria** (when to make primary): human-in-loop posting infra in place; X-channel pilot >10% reply rate on first 100 quality matches; quality-bar kill-criterion encoded.

**Why interesting:** demand pre-expressed (highest signal), self-marketing flywheel, vector DB applied directly to its strongest job (problem-statement → matching feature).

---

## ADR-011 — Build order: docs_indexer first

**Context:** With ~7-8 hours of build budget, what ships first?

**Decision:** Order is (1) `docs_indexer` Sim workflow, (2) `lookup_sim_docs` retrieval, (3) main outbound pipeline stages 1-10, (4) outcome listener + bandit updater, (5) end-to-end dry-run on one real YC prospect.

**Rationale:** Indexer is a foundation everything depends on (vector DB must exist before generator can RAG). Building it first also validates Sim's real workflow JSON schema against the `sim_primitives_cheatsheet.md` claims — fast feedback on whether the cheatsheet is right.

**Rejected:** Generator-first approach. Would block on uncertain Sim primitives and risk hallucination.

---

## Open meta-questions (deliberately not yet decided)

- **Sim's real workflow JSON schema** — the cheatsheet is a subagent's distillation; needs validation against an actual exported Sim workflow. v0.5 priority.
- **Sim Tables as CRM UI surface** — does Sim render a queryable Tables view, or do we render via run logs / Slack? Affects starter-kit UX claims.
- **Email delivery integration** — Email Bison (already in Sim's stack) vs direct SES vs both?
- **HeyReach for LinkedIn DM channel** — the "channel" bandit arm needs an integration choice.
- **Real-time bandit feedback latency** — replies/forks/activations come on different time horizons; how much do we delay updates?
- **YC alumni warm-intro mechanism** — could be a fourth channel arm; not currently scoped.

---

*Last updated: 2026-05-07 (final v0.4 lock-in before build start)*
