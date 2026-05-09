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
ENTITY NAME: Ben Shafi

UNDERSTANDING DOC:
# Understanding: OpenWork.ai · AI Software

**Evidence sources:** 
- https://www.linkedin.com/posts/benshafi_openwork-enterprise-20260508
- https://www.linkedin.com/posts/benshafi_shaders-pricing-20260408a
- https://www.linkedin.com/posts/benshafi_litellm-azure-20260408b
- https://www.linkedin.com/posts/benshafi_why-openwork-20260408c
- https://www.linkedin.com/posts/benshafi_openwork-share-20260408d
- https://www.linkedin.com/posts/benshafi_yc-rejection-20260408e
- https://www.linkedin.com/posts/benshafi_openwork-look-20260408f
- https://www.linkedin.com/posts/benshafi_yc-p26-announcement-20260408g
- https://www.linkedin.com/posts/benshafi_landing-page-20260408h

**Last updated:** 2026-05-08T00:00:00Z

## Company in plain language
OpenWork.ai provides an enterprise platform that allows organizations to use AI tools beyond technical teams. The company offers a desktop application that non-technical employees can use like chat software to automate tasks and workflows. Additionally, the platform includes a cloud management layer for configuring AI skills and tools, allowing enterprises to maintain system customization and compliance.

## Who they're for
- Named customers / verticals: none named in evidence
- ICP: Enterprise companies looking to deploy AI across their organization, especially beyond technical teams.

## What they're working on right now
OpenWork.ai is in a phase of growth and development; they have recently become part of the Y Combinator program (YC P26), are reworking their landing page, and are hiring for front-end and full-stack engineering roles. They have also recently introduced OpenWork Share, a feature to easily share skills. OpenWork.ai is also emphasizing integrating their service with existing LLM providers like LiteLLM, Azure, and ChatGPT.

## Their stack (named tools)
- LiteLLM
- Azure
- ChatGPT
- Claude Cowork (as a referential alternative)

## People
- Ben Shafi — Role unspecified — [benshafi](https://www.linkedin.com/posts/benshafi_openwork-enterprise-20260508)

## Signals across posts
- "Most AI tools are still built for technical teams. But the biggest opportunity in enterprise AI isn't just helping engineers write code — it's helping the rest of the org actually get work done." (post: https://www.linkedin.com/posts/benshafi_openwork-enterprise-20260508)
- "OpenWork is the open-source alternative to Claude Cowork." (post: https://www.linkedin.com/posts/benshafi_yc-p26-announcement-20260408g)

**Inferred problem:** OpenWork.ai likely needs a workflow platform that assists in scaling their offering across non-technical teams in large enterprises, focusing on compliance and customization.
**Below-surface signal:** The involvement in Y Combinator indicates a focus on scaling and potentially looking for strategic investment to support this growth.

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
  cosine: 0.827
  excerpt: at.

### What You Build

- AI Assistants & Chatbots: agents that search the web, access calendars, send email, interact with business tools
- Business Process Automation: data entry, report generation, customer support, content creation
- Data Proces

--- candidate 2 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.806
  excerpt: tHub, GitLab).

### Multiple Trigger Options

Chat, REST API, webhooks, scheduled jobs, external events (Slack, GitHub).

### Real-Time Team Collaboration

Multiple team members work simultaneously on the same workflow with real-time editing, comment

--- candidate 3 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.790
  excerpt: # OpenAI AgentKit vs n8n vs Sim

OpenAI just released AgentKit for building AI agents. How does it compare to workflow automation platforms like n8n and purpose-built AI agent builders like Sim?

Oct 6, 2025 · Emir Karabeg

## OpenAI AgentKit

A set 

--- candidate 4 ---
  kind: doc
  id: blog-v0-5
  name: blog-v0-5
  category/source: blog
  cosine: 0.784
  excerpt: nt blocks** support workflows-as-tools, knowledge base queries, and custom JS/Python functions. **Subflows** group blocks for organization. **Routers** enable conditional branching with visible reasoning in execution logs.

## Model Providers

14 pro

--- candidate 5 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  category/source: blog
  cosine: 0.780
  excerpt: al workflow automation and service integration, data sync between business tools, event-driven automation, simple AI-enhanced automations.

**Limitations**: no SDK to build workflows programmatically; not fully open-source (fair-use license); 14-day 

--- candidate 6 ---
  kind: doc
  id: docs-sim-ai-blocks
  name: docs-sim-ai-blocks
  category/source: docs
  cosine: 0.780
  excerpt: Copy page

# Overview

The building components of your AI workflows

Blocks are the building components you connect together to create AI workflows. Think of them as specialized modules that each handle a specific task—from chatting with AI models to

--- candidate 7 ---
  kind: doc
  id: docs-sim-ai-root
  name: docs-sim-ai-root
  category/source: docs
  cosine: 0.767
  excerpt: Copy page

# Introduction

Sim is the open-source AI workspace where teams build, deploy, and manage AI agents. Create agents visually with the workflow builder, conversationally through Mothership, or programmatically with the API. Connect AI models

--- candidate 8 ---
  kind: doc
  id: docs-sim-ai-introduction
  name: docs-sim-ai-introduction
  category/source: docs
  cosine: 0.767
  excerpt: Copy page

# Introduction

Sim is the open-source AI workspace where teams build, deploy, and manage AI agents. Create agents visually with the workflow builder, conversationally through Mothership, or programmatically with the API. Connect AI models

--- candidate 9 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.756
  excerpt: red and used for authentication.

### [Tools](#tools)

Extend agent capabilities with external integrations. Select from 60+ pre-built tools or define custom functions.

**Available Categories:**

* **Communication**: Gmail, Slack, Telegram, WhatsApp

--- candidate 10 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.755
  excerpt: tails
* **`<agent.cost>`**: Estimated API call cost

## [Example Use Cases](#example-use-cases)

**Customer Support Automation** - Handle inquiries with database and tool access

```
API (Ticket) → Agent (Postgres, KB, Linear) → Gmail (Reply) → Memor

--- candidate 11 ---
  kind: doc
  id: blog-enterprise
  name: blog-enterprise
  category/source: blog
  cosine: 0.753
  excerpt: stomer data, internal documents, proprietary business logic; with BYOK you maintain a direct relationship with your model provider. A healthcare org can use Azure OpenAI with their BAA-covered subscription. A financial firm can route through their ap

--- candidate 12 ---
  kind: doc
  id: blog-enterprise
  name: blog-enterprise
  category/source: blog
  cosine: 0.751
  excerpt: # Sim for Enterprise

Access control, BYOK, self-hosted deployments, on-prem Copilot, SSO & SAML, whitelabeling, Admin API, and flexible data retention—enterprise features for teams with strict security and compliance requirements.

Feb 11, 2026

## 

--- candidate 13 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  category/source: docs
  cosine: 0.744
  excerpt:  execution

### [Model Selection](#model-selection)

The Agent block supports multiple LLM providers through a unified inference interface. Available models include:

* **OpenAI**: GPT-5.1, GPT-5, GPT-4o, o1, o3, o4-mini, gpt-4.1
* **Anthropic**: Cla

--- candidate 14 ---
  kind: doc
  id: docs-sim-ai-root
  name: docs-sim-ai-root
  category/source: docs
  cosine: 0.743
  excerpt: nts, implement sophisticated business logic, and build event-driven automation systems.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/introduction/chat-workflow.mp4)

## [How It Works](#how-it-works)

**Visual Workflow Builder**  
Desig

--- candidate 15 ---
  kind: doc
  id: docs-sim-ai-introduction
  name: docs-sim-ai-introduction
  category/source: docs
  cosine: 0.743
  excerpt: nts, implement sophisticated business logic, and build event-driven automation systems.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/introduction/chat-workflow.mp4)

## [How It Works](#how-it-works)

**Visual Workflow Builder**  
Desig

DECISION GUARDRAILS (you may override with explicit reasoning):
  - ship_template:  top-1 is a TEMPLATE with cosine >= 0.7 AND fit=good
  - custom_workflow_with_template:  a template at >= 0.6 that needs adaptation, plus relevant doc primitives in the list
  - full_custom_workflow:  no template fits, but >=2 doc chunks at >= 0.62
  - just_a_note:  nothing above 0.55, OR top hits are off-topic — send a contextual reply only, no shipping artifact