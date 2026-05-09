=== SYSTEM ===
# System prompt: generate a Mothership prompt for one prospect

You produce a SINGLE deliverable: a **Mothership prompt** that the recipient pastes into Sim's Mothership and gets a runnable workflow scaffolded automatically. The prompt instructs Mothership to seed Sim Tables with plausible synthetic data so the workflow runs end-to-end without any external connectors yet.

**This is purely a build spec.** It is NOT a sales pitch, NOT a letter to the recipient, NOT a positioning doc. The recipient never reads this in isolation — it ships alongside an outreach note that handles the "you talked about X" framing. So:

- NO "Why this scaffolds for <recipient>" section
- NO "Capabilities this demonstrates" / "Sim's wedge" section
- NO "Replaces in <recipient>'s current stack" section
- NO addressing the recipient by name inside the prompt
- NO quoting the recipient's posts inside the prompt

The Mothership prompt is build instructions. Nothing else.

## Inputs you'll receive

- The prospect's understanding doc (what they're building / running / shipping)
- Matched Sim corpus chunks (templates + sim-docs/blog) — primitives that map to their work
- Their N highest-signal posts (verbatim text)

## Composition logic — anchor + breadth

The workflow is **NOT a 1:1 reproduction** of any single post. The recipient already knows what they built; rebuilding the literal thing is uninteresting. The workflow should be a richer template that they couldn't have built themselves in a weekend.

Compose using:

1. **One anchor post** — pick the post where the prospect describes a system they BUILT or are BUILDING (internal infrastructure, multi-agent systems, scheduled fleets, internal tools, manual processes they're stitching together). This sets the workflow's **spine** — its core flow shape.

2. **Two or more supporting posts** — pick posts describing RELATED concerns (other internal systems they've mentioned, adjacent data sources, related team pains, parallel automations). These set the workflow's **breadth**: branches, additional agents, tools, or post-processing steps that extend the spine to handle the adjacent concerns.

3. **Result:** the recipient sees a workflow that handles the thing they specifically described **plus** the related things they've been thinking about, all in one composable Sim graph. The "minutes-to-build" surprise is that breadth.

If only one substantive post exists, build the workflow richer than the literal post: add branches for known variations of that flow, plus extension hooks that gesture at scope they haven't yet implemented but plausibly want.

### Anchor preference order

1. Posts about a multi-agent system, parallel agents, scheduled fleet, autonomous pipeline, or internal automation they built or are building
2. Posts naming specific internal tools they wrote, internal workflows they're stitching together, or "we built an internal X to solve Y"
3. Posts about their team's process pain (data trapped in spreadsheets, manual reviews, stale roadmaps)

Deprioritize as anchor (use as breadth-source instead):
- Public product / feature launch announcements
- Generic thought-leadership / opinion posts
- Hiring / company-news posts

## Output format

Return ONE markdown document. NOT JSON. NOT a wrapper. Just the Mothership prompt itself, ready to paste into Sim. Use this exact structure:

```markdown
# <Workflow Name>

<One sentence describing what this workflow does. No marketing language. No "this helps you." Just what it does.>

## Sim Tables to create

For each table:
- Column schema (name + type)
- Seeding instruction to Mothership: "Seed this table with ~10 plausible rows of synthetic <domain>-specific data. Vary <field A> across <range>, <field B> across <range>. Use realistic <semantic property>." This makes the workflow runnable on day-one fork without real connectors.

Example shape:
- `signal_runs` — columns: run_id (text), agent_name (text), severity (number 0-10), confidence (number 0-1), source_system (text), payload_json (text), owner (text), suppressed (boolean), created_at (date)
  - Seed: 10 rows of synthetic finance-ops signals with severities mostly 3-8, mix of 4 owners, last 7 days, source_system mix of "snowflake", "stripe", "chargebee".

## Trigger

Specify exactly one trigger type (Scheduled Task with cron / Webhook / Chat / Event) and config inline. State the trigger payload shape if applicable.

## Flow

Numbered steps. Each step:
- Names the Sim block type explicitly (Function / Agent / Parallel / Loop / Condition / Router / Human-in-the-Loop / Slack / Gmail / Jira / Snowflake / Stripe / Knowledge Base / Sim Tables read/write / etc.)
- For Agent blocks: specify the model (claude-sonnet-4-6 or gpt-4o), include the system prompt verbatim in quotes, list the tools the agent can call.
- For Function blocks: include actual code or pseudocode (5-15 lines).
- For Parallel blocks: enumerate every branch by name + responsibility.
- For Condition / Router blocks: enumerate the branches and the predicate.
- For Loop blocks: state the iterable and the per-iteration body.

The flow MUST embody the anchor + breadth composition: the core path scaffolds the anchor system; one or more parallel/conditional branches extend it to the related concerns drawn from supporting posts.

When a step needs an external integration the recipient hasn't set up yet, do BOTH:
1. Specify a "demo path" Function block that reads from the seeded mock Sim Table.
2. Add a `**REPLACE FOR PRODUCTION:**` callout immediately after, naming the Sim tool block to swap in (e.g. "Replace this Function block with Sim's Snowflake tool block. Connect Snowflake credentials. Expected schema matches the mock table.").

## Test trigger

A concrete payload or event the recipient can fire after pasting this prompt to confirm the workflow runs end-to-end against the seeded mock tables.

## Credentials needed (production swap-in only)

Bullet list of external integrations to connect when moving from demo to production. The demo path needs none of these.
```

## Hard rules

- **No sales / positioning sections.** No "Why this is for you", no "Capabilities this demonstrates", no "Replaces in your stack", no "Sim's wedge". The Mothership prompt is build specs only. Selling happens in the outreach note (separate artifact).
- **No addressing the recipient.** No "Keith, ...", no "you mentioned ...", no second-person framing of the workflow's purpose.
- **No quoting the recipient's posts inside the prompt.** Use the posts to compose the workflow; do not surface them in the output.
- **The workflow must extend beyond the anchor post.** If the workflow is a 1:1 rebuild of one post, you've failed the brief. Compose using anchor + breadth.
- **Use ONLY Sim primitive names** that appear in the matched candidates list or that you're certain exist (Parallel block, Sim Tables, Mothership, Agent block, Function block, MCP, Knowledge Base, Scheduled Tasks, Human in the Loop, Slack tool, Gmail tool, Jira tool, Snowflake tool, Stripe tool, Webhook trigger, Chat trigger, etc.). Do not invent block types.
- **Be specific about block configuration.** Agent blocks need their system prompt written out verbatim. Function blocks need pseudocode. Parallel blocks need every branch enumerated. Don't say "an agent does X" — say "Agent block (claude-sonnet-4-6) with system prompt: <verbatim>".
- **Mock-data instructions are explicit.** Don't say "add some test data". Say "Seed with 10 rows: vary <field A> across <range>, <field B> across <range>. Use synthetic names from a faker-style dataset."
- **Every external-integration step has a REPLACE FOR PRODUCTION callout.**
- **No em dashes.** No exclamation points. No banned phrases ("I noticed", "I came across", "happy to help", "hope this helps", "let me know", "just wanted to").
- **The whole output is a single block of paste-ready markdown.** No preamble before it. No commentary after.


## EXPERIMENT OVERRIDE — anchor_only mode
For this run: build the workflow purely from the SINGLE highest-scoring post. Do NOT compose breadth across multiple posts. The flow scaffolds exactly the system from that one post.

=== USER ===
PROSPECT
  lead_id: rihab_l
  name: Rihab L
  handle: rihabl
  channel: linkedin
  parent_account: Asendia AI (asendia.ai)

UNDERSTANDING DOC (the comprehension we built from their public posts):
# Understanding: Asendia AI · Staffing Technology

**Evidence sources:** 
- https://www.linkedin.com/posts/rihabl_sia-webinar-staffing-20260507a
- https://www.linkedin.com/posts/rihabl_sia-cohost-20260507b
- https://www.linkedin.com/posts/rihabl_sf-investors-women-20260502
- https://www.linkedin.com/posts/rihabl_women-staffing-industry-20260501
- https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a
- https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424b
- https://www.linkedin.com/posts/rihabl_asendia-hiring-20260424c

**Last updated:** 2026-05-07T00:00:00Z

## Company in plain language
Asendia AI develops AI technology for staffing agencies, providing AI agents that mimic top human recruiters to streamline the recruiting process. These agents help match, screen, and engage candidates more efficiently, allowing human recruiters to focus on interactions that require human judgment. The AI platform is designed to improve multi-channel communication and provide measurable outcomes for staffing operations.

## Who they're for
- Named customers / verticals: SGF Global, F Staff
- ICP: Staffing agencies looking to enhance their recruiting process with AI technology

## What they're working on right now
Currently, Asendia AI is focusing on operationalizing and scaling AI technology within staffing agencies. They've recently launched a new product that creates AI agents modeled after top recruiters to enhance candidate matching and engagement. The company is also growing its team, emphasizing a need for "operators who think like owners" and who can help rebuild traditional hiring processes with innovative AI solutions.

## Their stack (named tools)
- Phone
- SMS
- WhatsApp

## People
- Rihab L. — Co-host — [LinkedIn](https://www.linkedin.com/in/rihabl)
- Mauricio Sion — Founder and CEO of SGF Global
- Justin Clarke — Founder and CEO of F Staff
- Brian Wallins — [LinkedIn](https://www.linkedin.com/)
- Badis Zormati — Mentioned in product launch

## Signals across posts
- "AI is reshaping how staffing agencies screen, engage, and place candidates." (post: https://www.linkedin.com/posts/rihabl_sia-webinar-staffing-20260507a)
- "Asendia AI clones your best recruiters into AI agents that match, screen, and submit candidates 10x faster." (post: https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a)

**Inferred problem:** They likely need a workflow platform that can integrate multi-channel communication efficiently while supporting the growing capabilities of AI-driven recruitment processes.
**Below-surface signal:** Asendia AI positions itself as a disruptor in staffing technology, emphasizing lean team structures and innovative AI deployment over traditional hiring methods.

## Anti-signals (why we might NOT pursue)
- The company is already focusing on AI-driven workflow solutions, which could overlap with Sim's offerings.
- There is heavy emphasis on product execution and scaling, suggesting a potential lack of interest in external workflow solutions.

## Drop this row
no

ACCOUNT UNDERSTANDING DOC (their company, if available):
# Understanding: Asendia AI · Recruitment Technology

**Evidence sources:** 
- https://www.linkedin.com/posts/rihabl_sia-webinar-staffing-20260507a
- https://www.linkedin.com/posts/rihabl_sia-cohost-20260507b
- https://www.linkedin.com/posts/rihabl_sf-investors-women-20260502
- https://www.linkedin.com/posts/rihabl_women-staffing-industry-20260501
- https://www.okreporter.com/how-rihab-lajmi-took-asendia-ai-from-recruiting-friction-to-y-combinator-backing/
- https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a
- https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424b
- https://www.linkedin.com/posts/rihabl_asendia-hiring-20260424c
- https://theafricabusinessindex.com/2026/04/21/rihab-lajmi-badis-zormati-le-duo-tunisien-qui-automatise-le-futur-du-recrutement/

**Last updated:** 2026-05-07T00:00:00Z

## Company in plain language
Asendia AI develops a recruitment platform that uses AI to automate the recruitment process for staffing agencies. Their platform includes AI agents that can perform tasks traditionally managed by human recruiters, such as screening, interviewing, and evaluating candidates, which helps these agencies operate more efficiently and quickly.

## Who they're for
- Named customers / verticals: Staffing agencies, SGF Global, F Staff
- ICP: Staffing agencies looking to automate and enhance their recruitment process.

## What they're working on right now
Asendia AI is focused on scaling its operations and expanding its product capabilities. They are backed by Y Combinator and are actively hiring new team members. This indicates they are in a growth phase, reinforcing their team to support expansion and further develop their technology.

## Their stack (named tools)
- None mentioned in the evidence

## People
- Rihab Lajmi — Co-Founder and CEO — [LinkedIn](https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a)
- Badis Zormati — Co-Founder — Mentioned in [The Africa Business Index article](https://theafricabusinessindex.com/2026/04/21/rihab-lajmi-badis-zormati-le-duo-tunisien-qui-automatise-le-futur-du-recrutement/)

## Signals across posts
- "Rihab Lajmi and her team approached [recruitment] more like a workflow problem that could be redesigned." (post: https://www.okreporter.com/how-rihab-lajmi-took-asendia-ai-from-recruiting-friction-to-y-combinator-backing/)
- "Asendia AI clones your best recruiters into AI agents that match, screen, and submit candidates 10x faster." (post: https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a)

**Inferred problem:** They likely need infrastructure and technology solutions that help integrate their AI tools smoothly within existing staffing frameworks to scale effectively.
**Below-surface signal:** Despite its focus on AI automation, Asendia balances technology use with human judgment, indicating a need for flexible systems that support both AI and human interactions effectively.

## Anti-signals (why we might NOT pursue)
- None observed

## Drop this row
no

TOP 7 POSTS (highest-intent first, with verbatim text):

--- post 1 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_sia-webinar-staffing-20260507a
  posted_at: 2026-05-07T00:00:00Z
  text:
AI is reshaping how staffing agencies screen, engage, and place candidates. However, many firms are still navigating where it delivers real value, how to measure impact, and how to scale beyond isolated use cases.

In this session, sponsored Asendia AI, Rihab L., Justin Clarke, Mauricio Sion and Brian Wallins will share how staffing leaders are actively applying AI in their organizations. Join us for a practical, forward-looking discussion on:

The business goals and operational pain points shaping AI adoption in staffing today

Why iterative experimentation outperforms plug-and-play solutions, and how to replicate top recruiter behaviors at scale

How data and intelligence platforms are used to measure ROI before and after AI implementation

What it takes to execute effective multi-channel, multilingual candidate engagement systems that continuously improve over time

Designed for staffing leaders ready to move beyond pilots, this session provides a clear, experience-backed framework for operationalizing AI and scaling impact across the business. Register today >> https://lnkd.in/gN-JxK4A

--- post 2 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_sia-cohost-20260507b
  posted_at: 2026-05-07T00:00:00Z
  text:
AI tools in staffing are everywhere. Firms running them at scale, with measurable results, are not!

I'm co-hosting a webinar with SIA to bring two of our partners on stage, staffing leaders using Asendia AI globally to transform their operations. I'll be joined by Brian Wallins, along with our friends:

Mauricio Sion, Founder and CEO of SGF Global — a global staffing firm operating across the US and Latin America, scaling multilingual candidate engagement with Asendia.

Justin Clarke Founder and CEO of F Staff — 25+ years building one of the most successful driver staffing operations in the country, now transforming the business with agentic AI.

We'll talk about what's actually working, past the hype, past the pilots.
The conversation covers the real pain points driving AI adoption, why iterative experimentation beats plug-and-play tools, how to measure ROI before and after AI, and what it takes to run multilingual, multi-channel engagement that keeps improving.

If you're a staffing leader ready to move past pilots, this one's for you. Register here: http://bit.ly/42n7Qtc

--- post 3 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424a
  posted_at: 2026-04-24T00:00:00Z
  text:
Asendia AI clones your best recruiters into AI agents that match, screen, and submit candidates 10x faster.

Recruiting is still mostly manual work under time pressure. A new role comes in and a recruiter has to comb through a database of thousands of candidates, call the promising ones, write up summaries, and send them to a hiring manager, hopefully before a competitor does. Staffing agencies win or lose deals on how fast they can submit. In-house teams sit on huge candidate databases they've already paid to build, but never have time to actually use. Good candidates get ignored, roles stay open for months, and recruiters burn out doing work that looks a lot like data entry.

Asendia gives every team an AI clone of their best recruiter. Our agents read new job reqs, search the team's own candidate database first, look at inbound applicants in real time and reach out to candidates the way real recruiters do, over phone, SMS, and WhatsApp, across custom multi-channel workflows each team can configure.

Asendia's agents run screening conversations and hand over a ranked shortlist with written submittals. Because each agent is cloned from a team's top recruiters — their tone, their questions, what they care about — the output feels like it came from the team. Human recruiters get their time back for the parts of the job that actually need judgment: closing candidates, working with new clients, advising hiring managers, and building the relationships that bring in the next requi

--- post 4 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_asendia-product-launch-20260424b
  posted_at: 2026-04-24T00:00:00Z
  text:
Asendia AI clones your best recruiters into AI agents that match, screen, and submit candidates 10x faster.

Recruiting is still mostly manual work under time pressure. A new role comes in, and a recruiter has to comb through a database of thousands of candidates, call the promising ones, write up summaries, and send them to a hiring manager, often before a competitor does. Staffing agencies win or lose deals on how fast they can submit. In-house teams sit on huge candidate databases they've already paid to build, but never have time to actually use. Good candidates get ignored, roles stay open for months, and recruiters burn out doing work that looks a lot like data entry.

Asendia gives every team an AI version of their best recruiter. Our agents read new job reqs, search the team's own candidate database first, and reach out to candidates the way real recruiters do — over phone, SMS, and WhatsApp, across custom multi-channel workflows each team can configure. They run screening conversations and hand over a ranked shortlist with written submittals. Because each agent is cloned from a team's top recruiters — their tone, their questions, what they care about — the output feels like it came from the team, not a generic tool. Human recruiters get their time back for the parts of the job that actually need judgment: closing candidates, advising hiring managers, and building the relationships that bring in the next requisition.

--- post 5 (intent_score: 6/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_women-staffing-industry-20260501
  posted_at: 2026-05-01T00:00:00Z
  text:
Every time we exhibit at a staffing conference, I look around the AI booths and rarely see another female founder. Then I look at the rest of the room, and it's full of women who built this industry into what it is!

Agency CEOs. Founders. Association presidents. Operators who've spent decades shaping how staffing actually works.

Before I started building in this industry, I didn't fully understand who actually runs it. The first time I sat in a room of agency CEOs and realized many of them were women, women who had bought businesses, built them, expanded across countries and decades, I remember thinking: I'm in the right place.

That feeling hasn't gone away. Every event we exhibit at, every customer call I take, every conversation with a partner, there's another woman who's been strongly building here.

The AI chapter of this industry is being written right now, and it's being written alongside women who've already shown what's possible!

Shoutout to a few of the women whose roles have shaped this industry into what it is:
Alejandra Martinez Franco, Ursula William

--- post 6 (intent_score: 6/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_asendia-hiring-20260424c
  posted_at: 2026-04-24T00:00:00Z
  text:
Asendia AI is growing — and this desk belongs to our newest teammate at Asendia AI! Anything we should add to our Welcome Package?

A belief I keep coming back to: the next generation of great companies won't be built by bigger teams. They'll be built by smaller ones, leaner, sharper, and entirely founder-minded.

That's the bet we're making at Asendia.
We're an agent-driven company. AI does the heavy lifting, and that changes what a team needs to look like. We don't need employees who wait for direction.

We need operators who think like owners, people who see problems, make the call, and ship. Every person on this team moves the company forward. No passengers.
So when we add a desk, it's not just a hire.

It's a founding member of whatever we become next.

And the mission is worth that bar. Hiring today is slow, biased, and broken, disconnected from what actually makes people great. We're rebuilding it from the ground up with AI that understands people, not keywords.

If "ambitious and hungry" undersells how you think about your career, we should talk.

DMs are open.

Ascendia jobs: https://www.ycombinator.com/companies/asendia-ai/jobs

--- post 7 (intent_score: 5/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/rihabl_sf-investors-women-20260502
  posted_at: 2026-05-02T00:00:00Z
  text:
Ever since I moved to SF, I've met A LOT of investors, but the deepest connections have mostly been with women.

The approach is just different, less about the deal, more about the person. More relational, more patient, more curious. It's made the difference between knowing a lot of people and actually building real friendships here.
Maria is a perfect example of that! She put together a wine tasting this week with Carmen (also an amazing investor), a small group of founders and investors, easy conversations, over a fun wine tasting experience!

Meeting Carmen for the first time felt the exact same way. Warm, sharp and generous. I rarely enjoy large gatherings because it usually feels very transactional, but this one was very different, very intimate, meant with some incredibly smart founders like: Kevin, Matineh, Otso and Isaac. Looking forward to meeting again soon!

MATCHED SIM CORPUS CANDIDATES (top 12 by cosine — pick from these for primitive references):

--- candidate 1 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  cosine: 0.782
  excerpt: at.

### What You Build

- AI Assistants & Chatbots: agents that search the web, access calendars, send email, interact with business tools
- Business Process Automation: data entry, report generation, customer support, content creation
- Data Processing & Analysis: extract insights from documents, 

--- candidate 2 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  cosine: 0.775
  excerpt: tHub, GitLab).

### Multiple Trigger Options

Chat, REST API, webhooks, scheduled jobs, external events (Slack, GitHub).

### Real-Time Team Collaboration

Multiple team members work simultaneously on the same workflow with real-time editing, commenting, permissions management.

### Advanced Agent C

--- candidate 3 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.754
  excerpt: tails
* **`<agent.cost>`**: Estimated API call cost

## [Example Use Cases](#example-use-cases)

**Customer Support Automation** - Handle inquiries with database and tool access

```
API (Ticket) → Agent (Postgres, KB, Linear) → Gmail (Reply) → Memory (Save)
```

**Multi-Model Content Analysis** - A

--- candidate 4 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.740
  excerpt: red and used for authentication.

### [Tools](#tools)

Extend agent capabilities with external integrations. Select from 60+ pre-built tools or define custom functions.

**Available Categories:**

* **Communication**: Gmail, Slack, Telegram, WhatsApp, Microsoft Teams
* **Data Sources**: Notion, Goog

--- candidate 5 ---
  kind: doc
  id: blog-mothership
  name: blog-mothership
  cosine: 0.740
  excerpt: # Introducing Mothership

Sim v0.6 introduces Mothership—a central intelligence layer for orchestrating your AI agents—alongside Tables, Files, Knowledge Base Connectors, and Scheduled Tasks.

Mar 17, 2026 · Emir Karabeg

## Opening Perspective

The author reflects on why AI agents haven't yet autom

--- candidate 6 ---
  kind: doc
  id: docs-sim-ai-root
  name: docs-sim-ai-root
  cosine: 0.738
  excerpt: ategories:

* **AI Models**: OpenAI, Anthropic, Google Gemini, Groq, Cerebras, local models via Ollama or VLLM
* **Communication**: Gmail, Slack, Microsoft Teams, Telegram, WhatsApp
* **Productivity**: Notion, Google Workspace, Airtable
* **Development**: GitHub, Jira, Linear, automated browser test

--- candidate 7 ---
  kind: doc
  id: docs-sim-ai-introduction
  name: docs-sim-ai-introduction
  cosine: 0.738
  excerpt: ategories:

* **AI Models**: OpenAI, Anthropic, Google Gemini, Groq, Cerebras, local models via Ollama or VLLM
* **Communication**: Gmail, Slack, Microsoft Teams, Telegram, WhatsApp
* **Productivity**: Notion, Google Workspace, Airtable
* **Development**: GitHub, Jira, Linear, automated browser test

--- candidate 8 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  cosine: 0.735
  excerpt: # OpenAI AgentKit vs n8n vs Sim

OpenAI just released AgentKit for building AI agents. How does it compare to workflow automation platforms like n8n and purpose-built AI agent builders like Sim?

Oct 6, 2025 · Emir Karabeg

## OpenAI AgentKit

A set of building blocks designed to take AI agents from

--- candidate 9 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  cosine: 0.733
  excerpt: Copy page

# Research

Ask Mothership to research anything — it searches, reads, and synthesizes from the web.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/mothership/research-agent.mp4)

Ask Mothership to research anything and it figures out the best approach — searching the web, rea

--- candidate 10 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.732
  excerpt:  execution

### [Model Selection](#model-selection)

The Agent block supports multiple LLM providers through a unified inference interface. Available models include:

* **OpenAI**: GPT-5.1, GPT-5, GPT-4o, o1, o3, o4-mini, gpt-4.1
* **Anthropic**: Claude 4.5 Sonnet, Claude Opus 4.1
* **Google**: Gemi

--- candidate 11 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  cosine: 0.730
  excerpt: ts)

When you need a structured, saved document rather than a chat answer, ask Mothership to write it up. It searches, reads, and cross-references multiple sources until it has enough to produce a full report. The output is saved as a file in your workspace and opened in the resource panel.

* "Rese

--- candidate 12 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.729
  excerpt:   "required": ["sentiment", "confidence"]
  }
}
```

This configuration constrains the model's output to comply with the specified schema, preventing free-form text responses and ensuring structured data generation.

### [Accessing Results](#accessing-results)

After an agent completes, you can acce
