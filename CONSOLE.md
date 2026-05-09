# CONSOLE — pipeline state

_Last rendered: 2026-05-08T18:42:07.905116+00:00_

**CRM:** 7 accounts · 7 leads · 104 posts (104 scored) · 82 templates · 7 triggers fired (7 pending) · 181 decisions logged

---

## 1. Leads + Accounts

_Sorted by (alignment desc, cumulative desc). Two targeting axes: alignment_
_(entity-level cosine to Sim corpus) + cumulative (decay-weighted post-level cosine)._
_Decision urgency is the action-shape selector — drives WHAT we send when we engage:_
_active_build → ship Mothership prompt; philosophical → discovery note; quiet → drop._

| Type    | Name                       | Align | Cum.   | Urgency           | Posts | Trig | Top theme                              |
|---------|----------------------------|-------|--------|-------------------|-------|------|----------------------------------------|
| lead    | Ben Shafi                  | 0.798 |   0.00 | 📋 building_soon   |    10 |    1 | enterprise AI for non-technical teams  |
| lead    | Rihab L                    | 0.758 |   8.12 | 🚧 active_build    |     7 |    0 | AI agents for staffing                 |
| account | OpenWork                   | 0.751 |   2.21 | 💤 quiet           |    26 |    4 | open-source AI automation tools        |
| lead    | Emir Atli                  | 0.747 |  11.27 | 🚧 active_build    |     4 |    0 | AI-powered revenue optimization        |
| lead    | Tito Bohrt                 | 0.740 |   0.00 | 💭 philosophical   |     6 |    0 | AI-enabled SDR motion                  |
| account | AltiSales                  | 0.740 |   0.00 | 💭 philosophical   |     6 |    0 | AI-enabled SDR motion                  |
| account | Asendia AI                 | 0.739 |   9.57 | 🚧 active_build    |     9 |    0 | AI agents for recruitment automation   |
| lead    | Keith Rabkin               | 0.734 |  13.20 | 🚧 active_build    |     6 |    0 | agentic infrastructure for AI-driven o |
| account | PandaDoc                   | 0.733 |  33.10 | 🚧 active_build    |    35 |    1 | AI-driven sales automation             |
| account | HockeyStack                | 0.724 |   5.27 | 🚧 active_build    |    22 |    1 | AI-powered revenue agents              |
| lead    | Maria Lin                  | 0.704 |   3.86 | 💤 quiet           |     3 |    0 | indie game development                 |
| account | Pixelforge Studios         | 0.691 |   3.86 | 💤 quiet           |     3 |    0 | indie game development                 |
| account | Halverson Realty           | 0.638 |   2.52 | 💤 quiet           |     3 |    0 | real estate market updates in Twin Cit |
| lead    | Doug Halverson             | 0.622 |   2.52 | 💤 quiet           |     3 |    0 | real estate market updates             |

## 2. Trigger inbox (pending)

_7 triggers awaiting action._

| Fired (post-time) | Type                | Entity                       | Evidence post (score) |
|-------------------|---------------------|------------------------------|------------------------|
| 2026-04-19        | individual_signal   | OpenWork                     | https://github.com/dif |
| 2026-04-17        | long_term_threshold | PandaDoc                     | —                      |
| 2026-04-15        | long_term_threshold | HockeyStack                  | —                      |
| 2026-04-14        | individual_signal   | OpenWork                     | https://github.com/dif |
| 2026-04-12        | individual_signal   | OpenWork                     | https://github.com/dif |
| 2026-04-08        | long_term_threshold | OpenWork                     | —                      |
| 2026-04-08        | long_term_threshold | Ben Shafi                    | —                      |

_Trigger cards live at `triggers/<entity_slug>__<ts>__<type>.md`._

## 3. Decision timeline

_Last 30 actions. Newest first._

- `2026-05-08 18:42:07`  **replay**  replayed 104 posts across 14 entities; 7 triggers fired
- `2026-05-08 18:42:07`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:42:07`  **trigger_fired**  long_term_threshold for account pandadoc.com: Cumulative score 28.4 crossed 18.0  [account:pandadoc.com]
- `2026-05-08 18:42:07`  **trigger_fired**  long_term_threshold for account hockeystack.com: Cumulative score 52.9 crossed 18.0  [account:hockeystack.com]
- `2026-05-08 18:42:07`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:42:07`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:42:07`  **trigger_fired**  long_term_threshold for account openwork.ai: Cumulative score 40.7 crossed 18.0  [account:openwork.ai]
- `2026-05-08 18:42:07`  **trigger_fired**  long_term_threshold for lead ben_shafi: Cumulative score 40.7 crossed 18.0  [lead:ben_shafi]
- `2026-05-08 18:42:07`  **classify_icp**  classified 1 entities; 1 active_build
- `2026-05-08 18:42:02`  **classify_icp**  classified 1 entities; 0 active_build
- `2026-05-08 18:41:57`  **classify_icp**  classified 1 entities; 1 active_build
- `2026-05-08 18:41:30`  **classify_icp**  classified 14 entities; 4 active_build
- `2026-05-08 18:25:34`  **replay**  replayed 104 posts across 14 entities; 7 triggers fired
- `2026-05-08 18:25:34`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:25:34`  **trigger_fired**  long_term_threshold for account pandadoc.com: Cumulative score 28.4 crossed 18.0  [account:pandadoc.com]
- `2026-05-08 18:25:34`  **trigger_fired**  long_term_threshold for account hockeystack.com: Cumulative score 52.9 crossed 18.0  [account:hockeystack.com]
- `2026-05-08 18:25:34`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:25:34`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:25:34`  **trigger_fired**  long_term_threshold for account openwork.ai: Cumulative score 40.7 crossed 18.0  [account:openwork.ai]
- `2026-05-08 18:25:34`  **trigger_fired**  long_term_threshold for lead ben_shafi: Cumulative score 40.7 crossed 18.0  [lead:ben_shafi]
- `2026-05-08 18:25:04`  **replay**  replayed 104 posts across 14 entities; 23 triggers fired
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for lead keith_rabkin: Single post intent_score=8/10 in last 72h  [lead:keith_rabkin]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account pandadoc.com: Single post intent_score=8/10 in last 72h  [account:pandadoc.com]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account pandadoc.com: Single post intent_score=8/10 in last 72h  [account:pandadoc.com]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account pandadoc.com: Single post intent_score=8/10 in last 72h  [account:pandadoc.com]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account pandadoc.com: Single post intent_score=8/10 in last 72h  [account:pandadoc.com]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=8/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=9/10 in last 72h  [account:openwork.ai]
- `2026-05-08 18:25:04`  **trigger_fired**  long_term_threshold for account pandadoc.com: Cumulative score 28.4 crossed 18.0  [account:pandadoc.com]
- `2026-05-08 18:25:04`  **trigger_fired**  individual_signal for account openwork.ai: Single post intent_score=8/10 in last 72h  [account:openwork.ai]

## 4. File index

**Where things live:**

| Path                          | What's there                                                |
|-------------------------------|-------------------------------------------------------------|
| `config/golden_leads.yaml`    | The 5 leads + accounts being watched (editable)              |
| `golden/_manual_posts.json`   | Hand-curated founder-voice posts (committable; the truth)    |
| `golden/<lead_id>/posts.json` | Per-lead Exa-scraped news + jobs (auto-curated)              |
| `posts/<channel>/<id>.json`   | Per-post fixture (raw scraped + manual)                       |
| `posts/_inventory.md`         | Channel breakdown of scraped posts                            |
| `understand/<entity_slug>.md` | Comprehension doc per lead/account (editable)                 |
| `score/<entity_slug>.md`      | Per-entity score card with rubric application                  |
| `score/_ranked.md`            | All entities ranked by cumulative score                        |
| `match/<entity_slug>.md`      | Top template matches per entity (editable: confirm/reject)     |
| `match/_inbox.md`             | All entities awaiting your match decision                      |
| `replay/<entity_slug>/timeline.md` | Per-entity chronological replay (the demo asset)         |
| `replay/_summary.md`          | Replay summary across all entities                              |
| `triggers/<entity>__<ts>__<type>.md` | One file per fired trigger                            |
| `prompts/{understand,score,match}.md` | Editable system prompts for each step                  |
| `fewshots/<step>.jsonl`        | User-edit examples that improve next runs                       |
| `scripts/.cache/crm.sqlite`    | THE source of truth: accounts, leads, posts, templates, matches, triggers, decisions |
| `_archive/`                    | Old/dead code from prior approaches                              |

**Pipeline order:**

1. `python -m scripts.p2.crm --reset`        — wipe + rebuild schema
2. `python -m scripts.p2.index_templates sim_templates.json` — load 82 templates
3. `python -m scripts.p2.ingest_manual`      — load curated founder posts
4. `python -m scripts.p2.curate`             — Exa-scrape company news + jobs
5. `python -m scripts.p2.understand`         — comprehend each entity
6. `python -m scripts.p2.score --emit-cards` — score posts + roll up cumulative
7. `python -m scripts.p2.match`              — cosine match against templates
8. `python -m scripts.p2.replay --reset`     — chronological replay + fire triggers
9. `python -m scripts.p2.console`            — render this CONSOLE.md

**Edit + feedback flow:**

- Edit any `<step>/<entity_slug>.md` file directly
- Run `python -m scripts.p2.feedback <step>` to capture diff as fewshots + push to CRM
- For match: edit `**Decision:**` line to `confirm` / `reject` / `override: <template_id>`
- For all steps: change `## Drop this row` to `yes` to mark entity as dropped
