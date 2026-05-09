# Sim — Autonomous Outbound Engine

A scientific approach to unlock $1-7M+ in net-new Sim revenue in 2026 by
rebuilding outbound as an LLM-native CRM where the prospect is a 384-dim
vector and Sim's product is 3947 chunks in the same vector space.

**No SDRs in the loop. No human writes a single message.** The engine
targets, composes, sends, learns. Humans appear only as monitors and
high-stakes reviewers.

```bash
python -m scripts.p2.demo               # full walkthrough (~5 min)
python -m scripts.p2.demo --fast        # no pauses
```

The rest of this README is the demo output rendered as documentation. Run
the demo for a live, paced version on real prospect data.

---

## The pipeline

```
INGEST     →  pull public posts (LinkedIn, X, podcasts, news)
                    ↓
UNDERSTAND →  per-entity comprehension doc + 384-dim embedding
                    ↓
SCORE      →  per-post score = mean top-5 cosine to Sim corpus (deterministic, 0-10)
                    ↓
CLASSIFY   →  decision urgency × themes × note hook (action-shape selector)
                    ↓
MATCH      →  cosine in shared vector space → top Sim primitive per entity
                    ↓
TRIGGERS   →  fire on threshold crossings (per-post intent ≥9 OR cumulative ≥18)
                    ↓
GENERATE   →  Mothership prompt composed on-demand, Thompson-sampled composition
                    ↓
SEND       →  outbound channel + timing Thompson-sampled per ICP segment
                    ↓
EXPERIMENTS  9 pre-registered multi-arm experiments update posteriors from outcomes
```

Source of truth: `scripts/.cache/crm.sqlite` with tables for accounts,
leads, posts, templates, matches, triggers, decisions, experiments.

---

## Stage 1 — INGEST

Pull public posts from LinkedIn, X, podcasts, news.

```
✓ Pulled 104 posts across 7 leads + 7 accounts

Channel distribution:
  · news        65 posts
  · linkedin    35 posts
  · x            3 posts
  · podcast      1 posts
```

Sample post (verbatim from the live CRM):

> _from `benshafi` · channel `linkedin` · 2026-05-08_
>
> "Most AI tools are still built for technical teams. But the biggest
> opportunity in enterprise AI isn't just helping engineers write code —
> it's helping the rest of the org actually get work done."

---

## Stage 2 — UNDERSTAND

Synthesize a comprehension doc per entity (what they're building, role,
stage), then embed the doc in 384-dim space using `BAAI/bge-small-en-v1.5`.
**Same model + same space as Sim's corpus chunks** — cosine similarity
directly compares them.

| Lead | Alignment | Doc size |
|---|---|---|
| Ben Shafi | 0.798 | 2905 chars |
| Rihab L | 0.758 | 3065 chars |
| Emir Atli | 0.747 | 2608 chars |
| Tito Bohrt | 0.740 | 2745 chars |
| Keith Rabkin | 0.734 | 2515 chars |
| Maria Lin | 0.704 | 2259 chars |
| Doug Halverson | 0.622 | 2495 chars |

The hero entity throughout this walkthrough is **Keith Rabkin (CEO,
PandaDoc)**. Excerpt of his synthesized understanding doc:

> **Company in plain language:** PandaDoc provides digital document
> management solutions that enable users to create, send, and sign
> documents... recently enhanced its capabilities by integrating with
> ChatGPT to allow users to manage documents directly within
> conversations.
>
> **What they're working on right now:** PandaDoc is focused on expanding
> functionality within the ChatGPT ecosystem... and employing AI agents
> for internal operations like financial monitoring and sales strategies.
>
> **Their stack (named tools):** ChatGPT, OpenAI Workspace, Snowflake,
> Salesforce, Jira

Full doc: `understand/lead__keith_rabkin.md`.

---

## Stage 3 — SCORE

Per-post intent score is **deterministic** — mean of top-5 cosines between
the post embedding and Sim's corpus chunks, calibrated 0-10. The LLM is
still called per post to write a rationale (verbatim quote, inferred
problem) for the audit trail, but does NOT decide the score.

Top-5 of Keith Rabkin's posts:

```
████████░░  8/10   2026-05-05  We just changed how we collect feedback to build b…
████████░░  8/10   2026-05-01  The finance function at most SaaS companies is abo…
████████░░  8/10   2026-04-24  I got the same Slack message three times in one we…
███████░░░  7/10   2026-05-07  PandaDoc is now live in the ChatGPT App marketplac…
███████░░░  7/10   2026-04-17  We're running an experiment right now that I think…
```

Top corpus matches for the highest-scoring post (the customer-feedback
agents one):

- `[doc] docs-sim-ai-blocks-agent` (cosine 0.776) — Sim's Agent block doc
- (post embedding pulled from `posts.embedding` BLOB column; computed
  against all 3947 chunks of the Sim corpus)

The score is a vector dot product. Reproducible; explainable; no LLM
"vibes."

---

## Stage 4 — CLASSIFY

Decision urgency drives **action shape**, not targeting. Targeting is
already handled by alignment + cumulative.

| Lead | Urgency | Top theme |
|---|---|---|
| Keith Rabkin | 🚧 `active_build` | agentic infrastructure for AI-driven ops |
| Rihab L | 🚧 `active_build` | AI agents for staffing |
| Emir Atli | 🚧 `active_build` | AI-powered revenue optimization |
| Ben Shafi | 📋 `building_soon` | enterprise AI for non-technical teams |
| Tito Bohrt | 💭 `philosophical` | AI-enabled SDR motion |
| Maria Lin | 💤 `quiet` | indie game development |
| Doug Halverson | 💤 `quiet` | real estate market updates |

Action shape per urgency:

- `active_build` → ship Mothership prompt (runnable workflow)
- `building_soon` → workflow OR substantive note
- `philosophical` → discovery question on their thesis
- `quiet` → no outreach

---

## Stage 5 — MATCH

Cosine match: entity understanding + posts vs Sim's corpus → top primitives.
These are the Sim building-blocks the engine will use to compose the
prospect's workflow.

Top Sim primitives for Keith Rabkin (cosine to his understanding embedding):

```
███████          0.747  [doc]  blog-openai-vs-n8n-vs-sim
███████          0.742  [doc]  docs-sim-ai-mothership-research
███████          0.737  [doc]  docs-sim-ai-knowledgebase
██████           0.723  [doc]  docs-sim-ai-knowledgebase
██████           0.720  [doc]  docs-sim-ai-blocks-agent
██████           0.716  [doc]  docs-sim-ai-mothership
```

---

## Stage 6 — TRIGGERS

Fire on threshold crossings — per-post intent ≥9 OR cumulative ≥18 in a
14-day window. The engine queues the next action automatically; no human
review for non-high-stakes accounts.

```
🔔  2026-04-19  OpenWork           individual_signal     intent_score=9/10 in last 72h
🔔  2026-04-17  PandaDoc           long_term_threshold   Cumulative score 28.4 crossed 18.0
🔔  2026-04-15  HockeyStack        long_term_threshold   Cumulative score 52.9 crossed 18.0
🔔  2026-04-14  OpenWork           individual_signal     intent_score=9/10 in last 72h
🔔  2026-04-12  OpenWork           individual_signal     intent_score=9/10 in last 72h
🔔  2026-04-08  OpenWork           long_term_threshold   Cumulative score 40.7 crossed 18.0
🔔  2026-04-08  Ben Shafi          long_term_threshold   Cumulative score 40.7 crossed 18.0
```

Both thresholds are themselves arms in `cumulative_cutoff` and
`alignment_cutoff` experiments (see Stage 9). The bandit retunes them
once outcomes flow back.

---

## Stage 7 — GENERATE

When a trigger fires, the engine composes a Mothership prompt:

1. Picks the **anchor post** — the post most clearly about a system the
   prospect BUILT (sets the workflow's spine)
2. Picks 2-3 **supporting posts** — adjacent concerns from other recent
   posts (sets the workflow's breadth)
3. Pulls the **closest Sim primitives** by cosine
4. **Thompson-samples the composition arm**: `anchor_only` vs
   `anchor_plus_breadth`
5. LLM composes the runnable workflow spec (gpt-4o, ~12-17s, ~7K input
   tokens → ~600 output tokens)

Audit trail per generation: `golden/<lead>/mothership_prompt.input.md`
(full LLM input) + `mothership_prompt.output.json` (tokens, elapsed,
experiment arm chosen).

**Composed artifact for Keith Rabkin** (paste-ready, runs end-to-end on
mock data on day-one fork):

````markdown
# Customer Agent Feedback Workflow

This workflow collects feedback from AI customer agents, analyzes
comments, and updates product strategy documents accordingly.

## Sim Tables to create

- `customer_agents` — columns: agent_id (text), name (text),
  persona_description (text), last_comment (text), feedback_date (date)
  - Seed: 10 rows of synthetic customer agent data with varying
    persona_descriptions, names from a faker-style dataset, feedback_dates
    spanning the last 14 days.
- `product_feedback` — columns: feedback_id (text), agent_id (text),
  comment (text), actionable_item (boolean), processed (boolean),
  created_at (date)
  - Seed: 15 rows of feedback with some actionable_items as true,
    created_at dates within the last 7 days.

## Trigger

Scheduled Task with cron: `0 9 * * MON` (Every Monday at 9 AM)

## Flow

1. **Sim Tables read**: Read from `customer_agents` to get all agents
   and their last comments.

2. **Parallel**:
   - **Branch 1: Comment Analyzer** — Agent block (claude-sonnet-4-6)
     with system prompt: "Analyze the following comment from a customer
     agent. Determine if it's actionable for product improvement."
   - **Branch 2: Feedback Collector** — Function block iterates rows,
     classifies, writes to `product_feedback`.

3. **Condition**: If new actionable feedback exists → notify product
   team via Slack tool.

## Test trigger

Manually mark one `processed` flag as false in `product_feedback` and
execute the Scheduled Task to observe Slack notifications.
````

Full prompt: `golden/keith_rabkin/mothership_prompt.md`.

---

## Stage 8 — SEND

The engine ships autonomously. Channel + touch timing Thompson-sampled
per ICP segment. Opener pulled from the classifier's `note_hook` field.
Fork link auto-attached.

```
┌──────────────────────────────────────────────────────────────────────┐
│ To: Keith Rabkin
│ Channel: linkedin  (Thompson-sampled)
│ Touch: day_0  (Thompson-sampled)
├──────────────────────────────────────────────────────────────────────┤
│ Read your 'Jira-narrative roadmap tool', 'BDR AI queues', and '13-
│ agent finance fleet' posts. You've launched four significant internal
│ AI systems in the last month. What's the most complex challenge you've
│ faced when integrating them into existing workflows?
│
│ Built this in Sim — fork link runs immediately on mock data:
│ sim.ai/fork/abc123
└──────────────────────────────────────────────────────────────────────┘
```

The engine tracks: `delivered → opened → replied → fork_clicked →
activated → paid`. Each event flows back as posterior updates to the
experiments that ran on this send.

The conversion event we measure is **fork-clicked + activated**, not
"reply." That's a much sharper signal of intent than any email open.

---

## Stage 9 — EXPERIMENTS

Every pipeline decision is a pre-registered multi-arm experiment.
Thompson sampling allocates between arms; outcomes update posteriors;
underperforming arms auto-shut against pre-registered kill criteria.

| Experiment | Layer | Arms | Default |
|---|---|---|---|
| `alignment_cutoff` | targeting | 3 | — |
| `cumulative_cutoff` | targeting | 3 | 18 |
| `action_shape_per_urgency` | action_selection | 7 (per-segment) | — |
| `prompt_composition` | action_selection | 2 | `anchor_plus_breadth` |
| `touch_dimensions` | outreach | 16 (5-dim joint) | — |
| `multi_touch_cadence` | outreach | 3 | — |
| `post_score_formula` | calibration | 4 | `mean_top5` |
| `decay_half_life` | calibration | 3 | 7 |
| `corpus_filter_strategy` | corpus | 3 | `mention_filter_plus_arch_boost` |

**Thompson sampling in concrete terms:** for each arm, keep two numbers,
α and β (both start at 1). When the system needs to decide, draw a single
random number from each arm's `Beta(α, β)` and pick the highest. Observe
the outcome. Update: success → α += 1, failure → β += 1. The randomness
IS the explore-vs-exploit balance. No hyperparameters to tune.

After 1-2K touches per ICP segment, posteriors converge → the system has
empirically found the best arms per segment without any human tuning.
The playbook is an **output** of the system, not an input.

Today posteriors are at `α=1, β=1` (uninformative priors). Once outreach
runs, every event updates a posterior automatically.

Full experiment register: `config/experiments.yaml`.

---

## Stage 10 — DASHBOARD

The audit surface — what a human sees if they monitor the engine. Sorted
by `(alignment desc, cumulative desc)`. Two targeting axes; urgency is a
column for action-shape selection.

| Type | Name | Align | Cum. | Urgency | Posts | Trig | Top theme |
|---|---|---|---|---|---|---|---|
| lead | Ben Shafi | 0.798 | 0.00 | 📋 building_soon | 10 | 1 | enterprise AI for non-technical teams |
| lead | Rihab L | 0.758 | 8.12 | 🚧 active_build | 7 | 0 | AI agents for staffing |
| account | OpenWork | 0.751 | 2.21 | 💤 quiet | 26 | 4 | open-source AI automation tools |
| lead | Emir Atli | 0.747 | 11.27 | 🚧 active_build | 4 | 0 | AI-powered revenue optimization |
| lead | Tito Bohrt | 0.740 | 0.00 | 💭 philosophical | 6 | 0 | AI-enabled SDR motion |
| account | AltiSales | 0.740 | 0.00 | 💭 philosophical | 6 | 0 | AI-enabled SDR motion |
| account | Asendia AI | 0.739 | 9.57 | 🚧 active_build | 9 | 0 | AI agents for recruitment automation |
| lead | Keith Rabkin | 0.734 | 13.20 | 🚧 active_build | 6 | 0 | agentic infrastructure for AI-driven ops |
| account | PandaDoc | 0.733 | 33.10 | 🚧 active_build | 35 | 1 | AI-driven sales automation |
| account | HockeyStack | 0.724 | 5.27 | 🚧 active_build | 22 | 1 | AI-powered revenue agents |
| lead | Maria Lin | 0.704 | 3.86 | 💤 quiet | 3 | 0 | indie game development |
| account | Pixelforge Studios | 0.691 | 3.86 | 💤 quiet | 3 | 0 | indie game development |
| account | Halverson Realty | 0.638 | 2.52 | 💤 quiet | 3 | 0 | real estate market updates |

The contrast entities at the bottom (Pixelforge Studios = indie game,
Halverson Realty = real estate) prove the targeting discriminates.
Vocabulary overlap with agentic posts is not enough — alignment + urgency
correctly tag them out.

Live snapshot: `CONSOLE.md` (auto-rendered from SQLite).

---

## Stage 11 — REVENUE

**ACV anchors:**

- **YC companies (early-stage):** 5 users at $500/mo total ≈ $100/user → **$6K ACV**
- **Mid-market orgs:** 50 users × $100/user/mo = $5K/mo → **$60K ACV**

**Combined Year-1 (10K YC + 5K mid-market touches/yr, +30% expansion):**

| Scenario | YC | Mid-market | New ARR | + 30% exp | **Y1 total** |
|---|---|---|---|---|---|
| Conservative | $54K | $120K | $174K | $52K | **$226K** |
| Mid | $204K | $600K | $804K | $241K | **$1.05M** |
| Aggressive | $600K | $2.1M | $2.7M | $810K | **$3.51M** |

**Scale-up (2× volume — 25K YC + 10K mid-market/yr):**

| Scenario | Y1 total |
|---|---|
| Conservative | **$488K** |
| Mid | **$2.22M** |
| Aggressive | **$7.41M** |

Year-2 NRR on the YC cohort hits 130-150% as those companies scale.
Mid-market is the Y1 ARR engine; YC is the Y2 multiplier.

---

## Setup

```bash
# Python env
python -m venv .venv
source .venv/bin/activate
pip install -r scripts/requirements.txt

# API keys (in .env)
OPENAI_API_KEY=sk-...
EXA_API_KEY=...

# Initialize CRM + experiments
python -m scripts.p2.crm --reset
python -m scripts.p2.experiments init

# Index Sim's corpus (templates + blog/docs)
python -m scripts.p2.index_templates sim_templates.json
python -m scripts.p2.ingest_sim_blog

# Run the pipeline
python -m scripts.p2.ingest_manual           # load curated founder posts
python -m scripts.p2.curate                   # Exa-scrape company news + jobs
python -m scripts.p2.understand               # comprehension + embedding per entity
python -m scripts.p2.score                    # per-post deterministic intent score
python -m scripts.p2.classify_icp             # decision urgency × themes × note hook
python -m scripts.p2.match                    # entity → top Sim primitives
python -m scripts.p2.replay --reset           # chronological replay + fire triggers
python -m scripts.p2.generate_workflow --all-leads
                                                # Mothership prompt per qualifying lead
python -m scripts.p2.console                   # render CRM snapshot
python -m scripts.p2.demo                      # the demo
```

## Repo layout

```
scripts/p2/
├── crm.py               # SQLite schema + helpers
├── ingest_manual.py     # load curated founder posts from JSON
├── curate.py            # Exa-scrape company news + LinkedIn jobs
├── understand.py        # synthesize comprehension doc + embed
├── score.py             # per-post deterministic cosine scoring
├── classify_icp.py      # decision urgency + themes + note hook
├── match.py             # entity → top Sim primitives by cosine
├── triggers.py          # threshold-crossing logic (per-post + cumulative)
├── replay.py            # chronological tick-by-tick replay
├── generate_workflow.py # Mothership prompt composition (anchor + breadth)
├── experiments.py       # Beta-Bernoulli posteriors + Thompson sampling
├── console.py           # render CONSOLE.md from SQLite
├── demo.py              # the live demo runner

config/
├── golden_leads.yaml    # the 7 demo leads + 7 accounts
└── experiments.yaml     # 9 pre-registered experiments

prompts/                  # editable system prompts per pipeline step
golden/                   # per-lead artifacts (Mothership prompts, audit trails)
understand/               # per-entity synthesized comprehension docs
match/                    # per-entity match cards
replay/                   # per-entity timelines
triggers/                 # one file per fired trigger
```
