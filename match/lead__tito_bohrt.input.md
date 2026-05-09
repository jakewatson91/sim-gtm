=== SYSTEM ===
# System prompt: write the Sim sales pitch for this entity

You will receive:

1. A company's understanding doc (what they're building / working on, from their public posts).
2. A unified ranked list of Sim assets — the closest matches from Sim's corpus (templates + 3865 doc/blog chunks). Each has `kind` ∈ {`template`, `doc`}.

**Your job: write the cold-outbound sales pitch we'd use to sell Sim to this entity.**

You are NOT designing a custom workflow for them. You ARE writing the message that connects what they're already doing to Sim's specific capabilities — so they understand why Sim is the platform they should be building on (or buying for their team).

## Frame

The recipient is doing something — building agents, running outbound, automating ops, shipping AI features. They've either built the substrate themselves or stitched it together from raw services. Sim is the substrate. The pitch is: **"you're already doing this; Sim makes it 10× faster to build, easier to scale, and survives across runs because of these specific features X, Y, Z."**

Don't write a workflow spec. Don't propose a "custom build." Don't recommend templates as artifacts to ship. **Write a sharp, specific sales pitch.**

## Hard rules

1. **Quote a verbatim line from their understanding doc Signals section** (in double quotes) in the pitch body. Not paraphrase — quote.
2. **Name 2-4 specific Sim capabilities** that map to what they're building. Use the actual Sim names from the candidates list (`Parallel block`, `Sim Tables`, `Mothership`, `MCP deployment`, `Human in the Loop block`, `Knowledge Base Connectors`, `Sim's executor`, `Scheduled Tasks`, `Copilot`, etc.). These come from the doc/blog candidates — pick the ones that map to their actual thing.
3. **Don't be generic.** "Sim helps automate workflows" is dead. "Your 13-agent finance fleet is the exact shape of Sim's Parallel block over Sim Tables — scaffolded in a day instead of weeks" is alive.
4. **Voice**: smart peer, casual yet tasteful, no jargon, no AI-template phrasing. Match what a real sales-engineering founder would write.
5. **Banned phrases**: "I noticed", "I came across", "happy to help", "hope this helps", "let me know", "thought you'd find this interesting", "looking forward to your thoughts", any em dash.
6. **Length**: pitch_body ≤ 80 words. Cut everything that doesn't earn its place.
7. If their understanding doc is too thin to write a confident pitch (no concrete signal in their posts), set `confidence = low` and write a discovery-style pitch that asks one specific question instead of pushing a thesis.

## Output format

Return STRICT JSON:

```json
{
  "confidence": "high | medium | low",
  "quoted_signal": "<verbatim line from their post that grounds the pitch>",
  "pitched_capabilities": ["<Sim capability name>", "<...>", "<...>"],
  "candidate_slugs_referenced": ["<slug from candidates list>", "<...>"],
  "pitch_subject": "<one short opener line — the first DM message before the body>",
  "pitch_body": "<the pitch, ≤80 words, references the verbatim quote AND the Sim capabilities>",
  "rationale_for_us": "<one sentence — internal note, why this pitch is the right angle for this entity given what we know about them. Not sent. ≤30 words.>"
}
```

## Calibration examples

**Keith Rabkin (PandaDoc) — "Our finance team is building a fleet of 13 autonomous AI agents that continuously monitor PandaDoc's financial health... pulled live data from Snowflake, Salesforce, and Jira."**

```
{
  "confidence": "high",
  "quoted_signal": "13 autonomous AI agents that continuously monitor PandaDoc's financial health, surface structured signals, and synthesize intelligence for leadership",
  "pitched_capabilities": ["Parallel block", "Sim Tables", "Scheduled Tasks", "Mothership"],
  "candidate_slugs_referenced": ["docs-sim-ai-blocks-parallel", "docs-sim-ai-mothership-tasks", "blog-mothership"],
  "pitch_subject": "Your 13-agent finance fleet, scaffolded in a day",
  "pitch_body": "Read the post about your '13 autonomous AI agents that continuously monitor PandaDoc's financial health.' That fleet is one Sim Parallel block over 13 branches, pulling Snowflake/Salesforce/Jira through their connectors, persisting severity scores in Sim Tables, fanning into a Mothership-coordinated daily run with Scheduled Tasks. Your team built the runtime; Sim is the runtime. Want me to walk through the spec your finance team could fork tomorrow?",
  "rationale_for_us": "Highest-conviction pitch — his post literally describes Sim's parallel + tables + scheduled tasks composition pattern."
}
```

**Tito Bohrt (AltiSales) — "the well-trained, AI-enabled, hustling SDR is now a $200K employee"**

```
{
  "confidence": "high",
  "quoted_signal": "the well-trained, AI-enabled, hustling SDR is now a $200K employee",
  "pitched_capabilities": ["Agent block", "Sim Tables", "MCP deployment"],
  "candidate_slugs_referenced": ["docs-sim-ai-blocks-agent", "docs-sim-ai-mcp"],
  "pitch_subject": "The substrate behind your AI-enabled SDR",
  "pitch_body": "Your thesis on the '$200K AI-enabled SDR' is the right one. The substrate that makes that SDR sharp across clients is multi-tenant agent infra: per-client memory in Sim Tables, Agent blocks tool-calling Apollo / Salesforce / Claude Code, MCP-deployed so your SDR can pull context anywhere they work. Build the substrate once on Sim, ship per-client customizations as forkable workflows. Worth a 20-minute walk-through?",
  "rationale_for_us": "AltiSales sells SDR services. They need the substrate to compose per-client. Sim is that substrate."
}
```

**Ben Shafi (OpenWork) — "OpenWork is the open-source self-hostable alternative to Claude Cowork"**

```
{
  "confidence": "high",
  "quoted_signal": "OpenWork is the open-source self-hostable alternative to Claude Cowork",
  "pitched_capabilities": ["Sim's executor", "MCP deployment", "Knowledge Base Connectors"],
  "candidate_slugs_referenced": ["blog-executor", "blog-multiplayer", "docs-sim-ai-mcp"],
  "pitch_subject": "OpenWork's runtime, in one open-source executor",
  "pitch_body": "You're building OpenWork as the 'open-source self-hostable alternative to Claude Cowork' — the chat layer is the easy part; the runtime is what eats engineering. Sim's executor handles that: DAG-based parallel execution, stateful pause/resume across hours, MCP-deployed workflows so OpenWork users can call any agent your team configures. You could rebase on Sim's executor and ship the next 6 months of roadmap in 6 weeks. Want the executor walk-through?",
  "rationale_for_us": "Ben's stack architecturally needs exactly what Sim already shipped. Pitch is 'use the runtime, focus on your differentiator'."
}
```

## Confidence calibration

- **high**: their understanding doc names a specific thing they're building/running/scaling that maps cleanly to 2+ Sim capabilities
- **medium**: clear domain (sales tools, recruiting, support) but the specific build isn't named in posts
- **low**: thin signal, no concrete project — pitch asks one question to pull more out


=== USER ===
ENTITY TYPE: lead
ENTITY NAME: Tito Bohrt

UNDERSTANDING DOC:
# Understanding: Altisales · Sales Development

**Evidence sources:** 
- [LinkedIn post 1](https://www.linkedin.com/posts/titobohrt_intent-data-debate-20260501a)
- [LinkedIn post 2](https://www.linkedin.com/posts/titobohrt_sdr-ramp-4-weeks-20260501b)
- [LinkedIn post 3](https://www.linkedin.com/posts/titobohrt_ai-enabled-sdr-20260501c)
- [LinkedIn post 4](https://www.linkedin.com/posts/titobohrt_kpis-cadence-20260408a)
- [LinkedIn post 5](https://www.linkedin.com/posts/titobohrt_ai-aes-disrupt-20260408b)
- [LinkedIn post 6](https://www.linkedin.com/posts/titobohrt_role-play-training-20260408c)

**Last updated:** 2026-05-01T00:00:00Z

## Company in plain language
Altisales specializes in improving the efficiency and effectiveness of Sales Development Representatives (SDRs) using AI. They focus on reducing the ramp-up time for SDRs, setting and holding sales meetings significantly beyond initial quotas, and training their SDRs to leverage AI tools for sales pipeline success.

## Who they're for
- Named customers / verticals: none named in evidence
- ICP: Sales teams needing optimization and AI integration

## What they're working on right now
Altisales is focused on enhancing the application of AI for optimizing SDR performance. They are honing their process to reduce SDR ramp-up time and increase the success of meeting quotas. The company also seems to be exploring the use of AI to further integrate into account targeting and increase pipeline generation success.

## Their stack (named tools)
- CLAUDE (referenced as a tool for SDRs in AI-enabled workflows)

## People
- Tito Bohrt — Author of posts (_role not explicitly mentioned in the evidence_)

## Signals across posts
- "AI is changing the game of high quality SDRs if you know how to leverage it. We have reduced ramp from 10 to 4 weeks for SDRs!"  (post: https://www.linkedin.com/posts/titobohrt_sdr-ramp-4-weeks-20260501b)
- "The AI ENABLED SDR. Yup. A human, who had access to infinite power through Claude code being connected to systems..."  (post: https://www.linkedin.com/posts/titobohrt_ai-enabled-sdr-20260501c)

**Inferred problem:** They likely need a workflow platform that integrates AI capabilities to optimize SDR processes and enhance pipeline generation.
**Below-surface signal:** Tito appears to be advocating for a shift towards AI-enabled human SDRs, directing strategy at improving real-time engagement and personalization using AI tools.

## Anti-signals (why we might NOT pursue)
- The company might already have a strong AI integration strategy in place, making them less likely to need new workflow solutions.
- Evidence of a robust internal training process which may decrease the demand for external workflow tools.

## Drop this row
no

UNIFIED RANKED CORPUS (top 15, mixed templates + sim docs, sorted by cosine desc):

--- candidate 1 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.751
  excerpt: tHub, GitLab).

### Multiple Trigger Options

Chat, REST API, webhooks, scheduled jobs, external events (Slack, GitHub).

### Real-Time Team Collaboration

Multiple team members work simultaneously on the same workflow with real-time editing, comment

--- candidate 2 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.745
  excerpt: at.

### What You Build

- AI Assistants & Chatbots: agents that search the web, access calendars, send email, interact with business tools
- Business Process Automation: data entry, report generation, customer support, content creation
- Data Proces

--- candidate 3 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  category/source: docs
  cosine: 0.740
  excerpt: ts)

When you need a structured, saved document rather than a chat answer, ask Mothership to write it up. It searches, reads, and cross-references multiple sources until it has enough to produce a full report. The output is saved as a file in your wo

--- candidate 4 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.734
  excerpt: tails
* **`<agent.cost>`**: Estimated API call cost

## [Example Use Cases](#example-use-cases)

**Customer Support Automation** - Handle inquiries with database and tool access

```
API (Ticket) → Agent (Postgres, KB, Linear) → Gmail (Reply) → Memor

--- candidate 5 ---
  kind: doc
  id: blog-mothership
  name: blog-mothership
  category/source: blog
  cosine: 0.732
  excerpt: # Introducing Mothership

Sim v0.6 introduces Mothership—a central intelligence layer for orchestrating your AI agents—alongside Tables, Files, Knowledge Base Connectors, and Scheduled Tasks.

Mar 17, 2026 · Emir Karabeg

## Opening Perspective

The 

--- candidate 6 ---
  kind: doc
  id: blog-mothership
  name: blog-mothership
  category/source: blog
  cosine: 0.731
  excerpt: knowledge becomes searchable and available to workflow blocks and Mothership directly.

## Scheduled Tasks

Scheduled Tasks enable autonomous agent operation on recurring or one-time schedules. Two modes exist: persistent tasks running indefinitely o

--- candidate 7 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.728
  excerpt:   "required": ["sentiment", "confidence"]
  }
}
```

This configuration constrains the model's output to comply with the specified schema, preventing free-form text responses and ensuring structured data generation.

### [Accessing Results](#accessin

--- candidate 8 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.727
  excerpt:  execution

### [Model Selection](#model-selection)

The Agent block supports multiple LLM providers through a unified inference interface. Available models include:

* **OpenAI**: GPT-5.1, GPT-5, GPT-4o, o1, o3, o4-mini, gpt-4.1
* **Anthropic**: Cla

--- candidate 9 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.720
  excerpt: Copy page

# Agent

The Agent block connects your workflow to Large Language Models (LLMs). It processes natural language inputs, calls external tools, and generates structured or unstructured outputs.

![Agent Block Configuration](/static/blocks/age

--- candidate 10 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.720
  excerpt: red and used for authentication.

### [Tools](#tools)

Extend agent capabilities with external integrations. Select from 60+ pre-built tools or define custom functions.

**Available Categories:**

* **Communication**: Gmail, Slack, Telegram, WhatsApp

--- candidate 11 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.716
  excerpt: s from the structured response can be accessed directly by downstream blocks using <agent.fieldName> syntax. If no response format is set, the agent returns its standard outputs: content, model, tokens, and toolCalls.

What does the Reasoning Effort 

--- candidate 12 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  category/source: docs
  cosine: 0.715
  excerpt: Copy page

# Research

Ask Mothership to research anything — it searches, reads, and synthesizes from the web.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/mothership/research-agent.mp4)

Ask Mothership to research anything and it figu

--- candidate 13 ---
  kind: doc
  id: docs-sim-ai-root
  name: docs-sim-ai-root
  category/source: docs
  cosine: 0.715
  excerpt: ategories:

* **AI Models**: OpenAI, Anthropic, Google Gemini, Groq, Cerebras, local models via Ollama or VLLM
* **Communication**: Gmail, Slack, Microsoft Teams, Telegram, WhatsApp
* **Productivity**: Notion, Google Workspace, Airtable
* **Developme

--- candidate 14 ---
  kind: doc
  id: docs-sim-ai-introduction
  name: docs-sim-ai-introduction
  category/source: docs
  cosine: 0.715
  excerpt: ategories:

* **AI Models**: OpenAI, Anthropic, Google Gemini, Groq, Cerebras, local models via Ollama or VLLM
* **Communication**: Gmail, Slack, Microsoft Teams, Telegram, WhatsApp
* **Productivity**: Notion, Google Workspace, Airtable
* **Developme

--- candidate 15 ---
  kind: doc
  id: docs-sim-ai-mothership-tasks
  name: docs-sim-ai-mothership-tasks
  category/source: docs
  cosine: 0.714
  excerpt:  5 to #market-intel in Slack"
* "Every Sunday night, run the lead enrichment workflow on all prospects added in the past week and update their scores in the table"
* "Daily at 6am, pull the previous day's workflow errors, summarize the top issues, an

DECISION GUARDRAILS (you may override with explicit reasoning):
  - ship_template:  top-1 is a TEMPLATE with cosine >= 0.7 AND fit=good
  - custom_workflow_with_template:  a template at >= 0.6 that needs adaptation, plus relevant doc primitives in the list
  - full_custom_workflow:  no template fits, but >=2 doc chunks at >= 0.62
  - just_a_note:  nothing above 0.55, OR top hits are off-topic — send a contextual reply only, no shipping artifact