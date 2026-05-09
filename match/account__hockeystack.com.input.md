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
ENTITY TYPE: account
ENTITY NAME: HockeyStack

UNDERSTANDING DOC:
# Understanding: HockeyStack · hockeystack.com

**Evidence sources:** 
- https://website.informer.com/hockeystack.com
- https://www.productanalyticstools.com/hockeystack
- https://www.thesaasnews.com/news/hockeystack-secures-new-funding
- https://www.contentgrip.com/hockeystack-50m-revenue-agents/
- https://www.uxc.news/p/fintech-startup-raises-30m-to-power-ai-driven-personal-finance
- https://cryptobriefing.com/hockeystack-ai-revenue-agents/
- https://www.menlotimes.com/post/hockeystack-is-building-revenue-agents-for-the-enterprise
- https://venturenetwork.net/blog/ai-powered-revenue-agents-platform-developer-hockeystack-raises-50-million-in-funding
- https://inforcapital.com/news/hockeystack-pulls-in-50m-funding/
- https://venturecapital.com/headlines/funding-events/hockeystack-introduces-enterprise-revenue-agents-and-secures-new-funding-v1
- https://www.valuethemarkets.com/cryptocurrency/news/hockeystack-secures-over-50-million-to-revolutionize-sales-processes-with-ai-revenue-agents
- https://startuprise.io/hockeystack-closes-funding-total-funding-reaches-over-50m/
- https://raising.fi/news/hockeystack-undisclosed-april-2026
- https://www.cbinsights.com/company/hockeystack
- https://www.prnewswire.com/news-releases/hockeystack-raises-50m-to-build-revenue-agents-for-the-enterprise-302742217.html
- https://www.hockeystack.com/blog-posts/hockeystack-raises-50m-to-build-revenue-agents-for-the-enterprise
- https://ventureburn.com/hockeystack-raises-50m-revenue-agents-expansion/?amp=1
- https://pulse2.com/hockeystack-50-million-raised-to-launch-ai-powered-revenue-agents-platform-for-enterprises/
- https://finance.klea.news/hockeystack-secures-50-million-funding-for-revenue-agents-platform/
- https://salestechstar.com/price-optimization-revenue-management/hockeystack-raises-50m-to-build-revenue-agents-for-the-enterprise/

**Last updated:** 2026-05-03T00:00:00.000Z

## Company in plain language
HockeyStack provides an AI-powered platform designed to enhance the sales capabilities of enterprise teams. The platform aggregates data from CRM, marketing, and sales systems to create comprehensive insights, supporting B2B companies in understanding and improving their revenue generation processes. Their latest innovation, "Revenue Agents," are AI-driven tools meant to streamline and automate decision-making and sales execution tasks.

## Who they're for
- Named customers / verticals: Microsoft, New Relic, Harvey, Outreach, ActiveCampaign, 8x8
- ICP: B2B enterprise revenue teams

## What they're working on right now
HockeyStack has recently secured over $50 million in funding to enhance their "Revenue Agents" platform. They are focusing on accelerating product development and expanding their capabilities in prospecting, new business development, and account management. They are also scaling their team across multiple departments including engineering and marketing.

## Their stack (named tools)
- CloudFlare (hosting)
- AI assistant named Odin
- Proprietary machine learning model called Blueprint

## People
- Buğra Gündüz — CEO
- Emir Atli — Co-founder
- Arda Bulut — Co-founder

## Signals across posts
- "AI-powered B2B Revenue Data Platform unifying marketing, product, and sales data, bridging PLG and sales led with attribution and AI predictive insights." (post: https://website.informer.com/hockeystack.com)
- "HockeyStack is a comprehensive revenue acceleration platform specifically designed for B2B companies to connect marketing activities directly to revenue outcomes through advanced attribution modeling and AI-powered analytics." (post: https://www.productanalyticstools.com/hockeystack)

**Inferred problem:** Efficiently managing and improving the revenue generation processes for enterprise teams by leveraging AI and comprehensive data integration.
**Below-surface signal:** The focus on AI-powered decision-making suggests the company may interest in reducing reliance on traditional CRM systems in favor of more dynamic and real-time systems.

## Anti-signals (why we might NOT pursue)
- None observed

## Drop this row
no

UNIFIED RANKED CORPUS (top 15, mixed templates + sim docs, sorted by cosine desc):

--- candidate 1 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.730
  excerpt: # OpenAI AgentKit vs n8n vs Sim

OpenAI just released AgentKit for building AI agents. How does it compare to workflow automation platforms like n8n and purpose-built AI agent builders like Sim?

Oct 6, 2025 · Emir Karabeg

## OpenAI AgentKit

A set 

--- candidate 2 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.725
  excerpt:   "required": ["sentiment", "confidence"]
  }
}
```

This configuration constrains the model's output to comply with the specified schema, preventing free-form text responses and ensuring structured data generation.

### [Accessing Results](#accessin

--- candidate 3 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  category/source: docs
  cosine: 0.724
  excerpt: Copy page

# Research

Ask Mothership to research anything — it searches, reads, and synthesizes from the web.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/mothership/research-agent.mp4)

Ask Mothership to research anything and it figu

--- candidate 4 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.724
  excerpt: at.

### What You Build

- AI Assistants & Chatbots: agents that search the web, access calendars, send email, interact with business tools
- Business Process Automation: data entry, report generation, customer support, content creation
- Data Proces

--- candidate 5 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  category/source: docs
  cosine: 0.719
  excerpt: ts)

When you need a structured, saved document rather than a chat answer, ask Mothership to write it up. It searches, reads, and cross-references multiple sources until it has enough to produce a full report. The output is saved as a file in your wo

--- candidate 6 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.715
  excerpt: tHub, GitLab).

### Multiple Trigger Options

Chat, REST API, webhooks, scheduled jobs, external events (Slack, GitHub).

### Real-Time Team Collaboration

Multiple team members work simultaneously on the same workflow with real-time editing, comment

--- candidate 7 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.709
  excerpt: tails
* **`<agent.cost>`**: Estimated API call cost

## [Example Use Cases](#example-use-cases)

**Customer Support Automation** - Handle inquiries with database and tool access

```
API (Ticket) → Agent (Postgres, KB, Linear) → Gmail (Reply) → Memor

--- candidate 8 ---
  kind: doc
  id: docs-sim-ai-execution-costs
  name: docs-sim-ai-execution-costs
  category/source: docs
  cosine: 0.706
  excerpt: 1M tokens |
| Search | $0.20 per 1M tokens (minimum 10K tokens) |

**Google Cloud** - Translate, Maps, PageSpeed, and Books APIs

| Operation | Cost |
| --- | --- |
| Translate / Detect | $0.00002 per character |
| Maps (Geocode, Directions, Distance

--- candidate 9 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.705
  excerpt: Copy page

# Agent

The Agent block connects your workflow to Large Language Models (LLMs). It processes natural language inputs, calls external tools, and generates structured or unstructured outputs.

![Agent Block Configuration](/static/blocks/age

--- candidate 10 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.697
  excerpt:  execution

### [Model Selection](#model-selection)

The Agent block supports multiple LLM providers through a unified inference interface. Available models include:

* **OpenAI**: GPT-5.1, GPT-5, GPT-4o, o1, o3, o4-mini, gpt-4.1
* **Anthropic**: Cla

--- candidate 11 ---
  kind: doc
  id: blog-v0-5
  name: blog-v0-5
  category/source: blog
  cosine: 0.694
  excerpt: nt blocks** support workflows-as-tools, knowledge base queries, and custom JS/Python functions. **Subflows** group blocks for organization. **Routers** enable conditional branching with visible reasoning in execution logs.

## Model Providers

14 pro

--- candidate 12 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.694
  excerpt: red and used for authentication.

### [Tools](#tools)

Extend agent capabilities with external integrations. Select from 60+ pre-built tools or define custom functions.

**Available Categories:**

* **Communication**: Gmail, Slack, Telegram, WhatsApp

--- candidate 13 ---
  kind: doc
  id: docs-sim-ai-mothership-tables
  name: docs-sim-ai-mothership-tables
  category/source: docs
  cosine: 0.693
  excerpt: s in the leads table have status 'qualified'?"
* "Show me all records from the past 7 days where score is above 0.8"
* "What are the top 5 most common error messages in the failures table?"
* "Are there any duplicate emails in the contacts table?"
* 

--- candidate 14 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.692
  excerpt: mon Questions

What LLM providers does the Agent block support?

The Agent block supports OpenAI, Anthropic, Google (Gemini), xAI (Grok), DeepSeek, Groq, Cerebras, Azure OpenAI, Azure Anthropic, Google Vertex AI, AWS Bedrock, OpenRouter, and local mo

--- candidate 15 ---
  kind: doc
  id: docs-sim-ai-blocks-router
  name: docs-sim-ai-blocks-router
  category/source: docs
  cosine: 0.688
  excerpt:  of:

* **Route Title**: A name for the route (e.g., "Sales", "Support", "Technical")
* **Route Description**: A clear description of when this route should be selected (e.g., "Route here when the query is about pricing, purchasing, or sales inquirie

DECISION GUARDRAILS (you may override with explicit reasoning):
  - ship_template:  top-1 is a TEMPLATE with cosine >= 0.7 AND fit=good
  - custom_workflow_with_template:  a template at >= 0.6 that needs adaptation, plus relevant doc primitives in the list
  - full_custom_workflow:  no template fits, but >=2 doc chunks at >= 0.62
  - just_a_note:  nothing above 0.55, OR top hits are off-topic — send a contextual reply only, no shipping artifact