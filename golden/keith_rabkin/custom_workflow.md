# Custom workflow — Keith Rabkin · "13 finance agents" hero example

**The post that triggered this** (LinkedIn, 2026-05-01, intent_score 4/10 — would have triggered higher with a tuned scorer):

> "Our finance team is building a fleet of 13 autonomous AI agents that continuously monitor PandaDoc's financial health, surface structured signals, and synthesize intelligence for leadership. Every morning, before anyone opens their laptop, the agents have already pulled live data from Snowflake, Salesforce, and Jira. They've scanned MRR movement, flagged churn spikes, caught overdue invoices, tracked large bookings, and checked forecast accuracy. Every signal comes with a severity score, a confidence rating, and a named owner."

## Why we don't ship a template here

Cosine match against the 82 indexed Sim templates returned "Slack knowledge search" (0.665) and "Multi-source knowledge hub" (0.647). Neither fits — Keith isn't asking for knowledge retrieval; he's describing an autonomous-monitoring + parallel-agents + signal-synthesis pattern. Our LLM-reasoning step correctly flagged the cosine top-1 as a poor fit.

This is the case where **template matching loses to a custom build.** The honest demo answer: cosine narrows from 82 → 5 templates, LLM reasoning rejects when the fit is wrong, and at that point a human commissions a custom workflow.

## What we'd ship Keith

A Mothership prompt that mirrors his architecture — paste into Sim and it scaffolds the actual fleet. The capability stack is exactly what Sim differentiates on (parallel branching, persistent memory, adaptive routing).

---

## Mothership prompt — `PandaDoc Finance Signal Fleet`

Build me a workflow called **"Finance Signal Fleet"** that mirrors what Keith Rabkin described publicly: 13 autonomous agents running every morning, pulling live data from finance / sales / engineering systems, scoring each signal, and only escalating to humans when severity warrants.

**Tables to create (persistent memory):**
- `signal_runs` — columns: run_id (text), agent_name (text), severity (number), confidence (number), source_system (text), payload_json (text), owner (text), routed_to (text), suppressed (boolean), created_at (date)
- `signal_lessons` — columns: agent_name (text), lesson (text), example_run_id (text), captured_at (date)
- `forecast_baseline` — columns: month (text), metric (text), expected (number), actual (number), variance_pct (number)

**Trigger:** Schedule cron `0 6 * * 1-5` (6am weekdays, owner's TZ). Each run gets a fresh `run_id`.

**Flow:**

1. **Fetch baseline data** — Function block (Python). Pulls last-30-day baselines from `forecast_baseline` table so each agent has prior context.

2. **Parallel block — 13 agent branches.** This must be a first-class Parallel, not sequential. Each branch is an Agent block (claude-sonnet-4-6, JSON output) with its own tool surface:
   - `mrr_monitor` — Snowflake API → analyze MRR delta vs baseline → emit `{severity, confidence, signal_text, owner: "VP Finance"}`
   - `churn_spike_detector` — Snowflake (subscriptions table) → flag accounts that downgraded/cancelled in last 24h → owner: "VP Customer Success"
   - `overdue_invoice_scanner` — Salesforce + Stripe → list invoices >30 days past due → owner: "AR Lead"
   - `large_bookings_tracker` — Salesforce opportunities → flag any close >$50k closed in last 24h → owner: "VP Sales"
   - `forecast_accuracy_check` — compare last-week forecast to actuals → owner: "Finance Ops"
   - `runway_recompute` — burn vs cash → owner: "CFO"
   - `unit_economics_drift` — CAC, payback, gross margin trends → owner: "VP Finance"
   - `expansion_pipeline_health` — net-new MRR pipeline coverage → owner: "VP CS"
   - `headcount_vs_budget` — Workday or HRIS → flag deviation from plan → owner: "Finops"
   - `sales_compensation_anomaly` — commission spikes/dips → owner: "Comp Lead"
   - `discount_drift` — average discount % moving → owner: "RevOps"
   - `pricing_test_readout` — A/B price experiments → owner: "PM Pricing"
   - `engineering_velocity_vs_revenue` — Jira shipped tickets correlated to MRR per cohort → owner: "VP Eng + VP Finance"

   Each agent's prompt includes the signal_lessons rows for THAT agent_name as in-context fewshots, so the system genuinely improves over time.

3. **Consolidator** — Agent block, claude-sonnet-4-6. Reads all 13 outputs. Multi-agent debate prompt: rank signals by `severity × confidence`, deduplicate when two agents flagged the same root cause, return `{ranked: [...], summary, recommended_human_loop_count}`.

4. **Persist** — Function block writes one row per signal to `signal_runs`.

5. **Adaptive Router** — routes the consolidated output:
   - **No signal above threshold** (severity × confidence < 6) → Function block writes a single "all clear" entry and exits silently. **Critical: don't notify the team if nothing needs them.** This is Keith's "system stays quiet" requirement.
   - **One or more above threshold** → Slack block: post to `#finance-signals` channel with the ranked list, evidence links, and named owners. Use a Human-in-the-Loop block to wait for an emoji ack from the named owner before marking the signal as "acknowledged" in `signal_runs.routed_to`.
   - **Critical signal** (severity ≥ 9) → bypass channel, send DM to CFO directly via Slack DM block.

6. **Lesson capture (async secondary workflow)** — When an operator marks a signal as "noise" (via reaction emoji), a webhook fires a side workflow that writes a row to `signal_lessons` with `lesson: "<the signal pattern>" was noise on <date>`. Next run's agent prompts include this lesson so it's permanently learned.

7. **Daily summary** — Optional: Schedule cron `0 7 * * 1-5` (1 hour after fleet run). Aggregates the morning run into a one-paragraph email digest to leadership distribution list. Uses Variables block for the recipient list so it's editable without re-importing.

**Sim-only capabilities this demonstrates:**

- **Parallel agents (13 concurrent)** — n8n/Zapier are sequential; this is structurally impossible there
- **Persistent memory across runs (`signal_lessons`)** — agents get smarter; Zapier needs Airtable bolt-on
- **Adaptive routing** — the router decides at runtime whether to notify humans (free-form severity reasoning, not pre-coded branches)
- **Multi-agent consensus** — the Consolidator reads all 13 outputs and synthesizes a decision

**Replaces in Keith's stack:**
- Whatever scripts/cron jobs they wrote internally for this (~2-4 weeks of engineering)
- Periodic manual MRR/churn/AR review cadences
- One-off Looker dashboards that no one checks

**Credentials needed:** Snowflake, Salesforce, Stripe, Slack, Jira, Workday/HRIS, optional Looker.

---

## Why this beats the matched template (in honest terms)

- A template is a generic pre-built artifact. Useful when the recipient is asking for the exact thing the template solves.
- Keith isn't asking for knowledge search. He's describing parallel-agent infrastructure that he's already conceptually clear on.
- The right cold artifact for him is a workflow JSON / Mothership prompt that scaffolds his exact architecture so his finance team gets to "running" in hours instead of weeks.
- The pipeline correctly identified Keith as high-signal (cumulative_score 6.49 across 6 founder posts), correctly categorized his domain (`Productivity` cluster matched), and correctly flagged that the cosine-best template was a "poor" fit. The handoff to "build a custom workflow" happens at this exact step in the human-in-the-loop UX.

---

## How to use this in the demo narrative

When walking through the pipeline, on Keith specifically:

1. Show his timeline (`replay/lead__keith_rabkin/timeline.md`) — 6 posts in 14 days, all about agentic AI infra at PandaDoc.
2. Show his match card (`match/lead__keith_rabkin.md`) — top cosines + LLM "good"/"poor" calls.
3. Acknowledge: "the cosine matches are weak here because no template in the library directly addresses 13-agent finance infra. The system flagged this honestly — that's the point of the LLM reasoning step on top of cosine."
4. Show this file (`golden/keith_rabkin/custom_workflow.md`) — "this is what we'd build instead. The Mothership prompt mirrors his exact public architecture, and Sim's parallel + memory + adaptive-routing primitives are the right substrate."
5. Concede: "matching is a starting point. For the long tail of high-signal leads where no template fits, the system queues them for custom build with the comprehension doc as the spec."
