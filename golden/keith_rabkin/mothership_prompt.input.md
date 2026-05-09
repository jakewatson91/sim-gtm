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
  lead_id: keith_rabkin
  name: Keith Rabkin
  handle: krabkin
  channel: linkedin
  parent_account: PandaDoc (pandadoc.com)

UNDERSTANDING DOC (the comprehension we built from their public posts):
# Understanding: PandaDoc · Document Management

**Evidence sources:** 
- [Post 1](https://www.linkedin.com/posts/krabkin_pandadoc-chatgpt-app-marketplace-20260507)
- [Post 2](https://www.linkedin.com/posts/krabkin_customer-agents-feedback-20260505)
- [Post 3](https://www.linkedin.com/posts/krabkin_finance-13-agents-20260501a)
- [Post 4](https://www.linkedin.com/posts/krabkin_ceo-clarity-100-days-20260501b)
- [Post 5](https://www.linkedin.com/posts/krabkin_roadmap-jira-narrative-20260424)
- [Post 6](https://www.linkedin.com/posts/krabkin_bdr-ai-queues-20260417)
**Last updated:** 2026-05-07T00:00:00Z

## Company in plain language
PandaDoc provides digital document management solutions that enable users to create, send, and sign documents, such as contracts or proposals, seamlessly through an integrated platform. The company has recently enhanced its capabilities by integrating with ChatGPT to allow users to manage documents directly within conversations without switching tabs.

## Who they're for
- Named customers / verticals: None named in evidence
- ICP: Companies needing efficient document management and signing solutions

## What they're working on right now
PandaDoc is focused on expanding its functionality within the ChatGPT ecosystem, enhancing user experience with frictionless sign-up processes, and developing advanced document editing features directly in ChatGPT. They are also engaging in innovative feedback collection methods to refine their product offerings and employing AI agents for internal operations like financial monitoring and sales strategies.

## Their stack (named tools)
- ChatGPT
- OpenAI Workspace
- Snowflake
- Salesforce
- Jira

## People
- Keith Rabkin — CEO — [LinkedIn](https://www.linkedin.com/in/krabkin)

## Signals across posts
- "PandaDoc is now live in the ChatGPT App marketplace." (post: [Post 1](https://www.linkedin.com/posts/krabkin_pandadoc-chatgpt-app-marketplace-20260507))
- "We built customer agents that can act like customers without the biases of employees putting on a customer hat." (post: [Post 2](https://www.linkedin.com/posts/krabkin_customer-agents-feedback-20260505))

**Inferred problem:** They likely need workflows that help streamline document generation, tracking, and signing within communication platforms.
**Below-surface signal:** They are heavily investing in AI to both streamline their internal processes and enhance their product offering.

## Anti-signals (why we might NOT pursue)
- None observed

## Drop this row
no

ACCOUNT UNDERSTANDING DOC (their company, if available):
# Understanding: PandaDoc · pandadoc.com

**Evidence sources:** 
- https://www.linkedin.com/posts/krabkin_pandadoc-chatgpt-app-marketplace-20260507
- https://salesso.com/blog/how-to-add-date-fields-in-pandadoc-final/
- https://salesso.com/blog/how-to-create-a-fillable-form-in-docusign-final/
- https://www.pandadoc.com/blog/sales-proposal-process-scale/
- https://ustechautomations.com/resources/blog/docusign-vs-pandadoc-consulting-proposals-contracts-2026
- https://axisconsulting.io/pandadoc-pricing-guide/
- https://www.pandadoc.com/careers/director-of-partnerships-us/
- https://linkedin.com/posts/krabkin_customer-agents-feedback-20260505
- https://github.com/PostHog/posthog/pull/55873

**Last updated:** 2023-10-03T10:00:00Z

## Company in plain language
PandaDoc provides software that automates the creation, sharing, and signing of documents such as contracts and proposals. Their platform enables businesses to seamlessly create, send, sign, and track documents. They integrate with other tools and offer features like eSignature, payment collection, and workflow automation to simplify document-related processes for companies.

## Who they're for
- Named customers / verticals: Salesforce, HubSpot, Pipedrive, Stripe, PayPal
- ICP: Companies that need to streamline their document workflows, particularly in sectors like sales, legal, HR, and finance.

## What they're working on right now
PandaDoc recently launched an integration with ChatGPT, allowing users to create and manage documents directly from within the ChatGPT interface. They are expanding their capabilities within the ChatGPT environment and enhancing their product feedback loop through "customer agents" which simulate customer feedback. They are also exploring AI applications for internal process improvements, specifically in finance and product management.

## Their stack (named tools)
- ChatGPT
- Salesforce
- HubSpot
- Pipedrive
- Stripe
- PayPal
- Snowflake
- Jira
- S3

## People
- Mikita Mikado — CEO — https://www.comparably.com/companies/pandadoc-13031/ceo-rating
- Richard Bray — VP of Finance and Operations — https://www.comparably.com/companies/pandadoc-13031/richard-bray
- Nate Gilmore — Chief Revenue Officer — https://www.comparably.com/companies/pandadoc-13031/nate-gilmore

## Signals across posts
- "PandaDoc is now live in the ChatGPT App marketplace." (post: https://www.linkedin.com/posts/krabkin_pandadoc-chatgpt-app-marketplace-20260507)
- "We just changed how we collect feedback to build better products at PandaDoc." (post: https://linkedin.com/posts/krabkin_customer-agents-feedback-20260505)

**Inferred problem:** PandaDoc likely requires an effective workflow platform to integrate their document automation with AI technologies and streamline product feedback and internal finance processes.
**Below-surface signal:** They are heavily investing in AI to improve documentation and organizational processes internally, which indicates a focus on efficiency and innovation.

## Anti-signals (why we might NOT pursue)
- They are already using an advanced stack of integrations, and it might require significant effort to replace existing systems.
- They seem to manage many integrations seamlessly, which might mean they already have sufficient solutions in place.
  
## Drop this row
no

TOP 6 POSTS (highest-intent first, with verbatim text):

--- post 1 (intent_score: 8/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_customer-agents-feedback-20260505
  posted_at: 2026-05-05T00:00:00Z
  text:
We just changed how we collect feedback to build better products at PandaDoc.

We built customer agents that can act like customers without the biases of employees putting on a customer hat. These aren't just the personas you see in a PMM deck, they're agents with names, businesses, daily habits, and strong opinions. We turned them loose on our strategy docs, marketing pages, and product plans.

Once loose, they leave comments and after we review them it enables us to quickly get the perspective of different customers allowing us to ship better.

A few from last week:

One agent represents a 40-person services company owner, who has been with PandaDoc for three years. On a section about our "intelligent workflow engine," she wrote: "I use ChatGPT to write emails sometimes and I have no idea what a workflow engine is."

That one comment made us rewrite how we talk to that segment and explain workflow.

Another agent is a solo RevOps operator at a 200-person company and it flagged a pricing page update: "If I have to explain usage-based billing to my CFO, I lose the deal. Just tell me what it costs."

So clarifying to our team!

I've said this for a long time, but most companies are too close to their own product. We spend all day in the building and know every shortcut, nav setting, and quirk of the product. Most of our customers open the product twice a week and want it to work. Our persona agents hold up a mirror to the product without our biases.

"SMB" is not a persona. A 

--- post 2 (intent_score: 8/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_finance-13-agents-20260501a
  posted_at: 2026-05-01T00:00:00Z
  text:
The finance function at most SaaS companies is about to change more than any other part of the org.

All because of agents. Our finance team is building a fleet of 13 autonomous AI agents that continuously monitor PandaDoc's financial health, surface structured signals, and synthesize intelligence for leadership.

Big words, but this is what that looks like in practice:

Every morning, before anyone opens their laptop, the agents have already pulled live data from Snowflake, Salesforce, and Jira. They've scanned MRR movement, flagged churn spikes, caught overdue invoices, tracked large bookings, and checked forecast accuracy. Every signal comes with a severity score, a confidence rating, and a named owner.

If nothing needs a human decision, the system stays quiet. If something does, it tells our team exactly what and why.

The part I find most interesting is the continuos improvement.

The agents learn and get better over time: An expansion spike in February changes how March gets interpreted. When an operator flags that a signal was noise, that becomes a permanent lesson the agent carries forward.

This whole agent fleet costs less than $5 a day.

The question isn't anymore whether AI agents can do analytical work. It's what human-in-the-loop supervision looks like when you have 15 of them running simultaneously.

That's what we're figuring out now. And I think it's one of the most important operational questions in SaaS for the next two years.

--- post 3 (intent_score: 8/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_roadmap-jira-narrative-20260424
  posted_at: 2026-04-24T00:00:00Z
  text:
I got the same Slack message three times in one week from three different orgs.

"Hey, is the roadmap up to date?"

It wasn't and really it's never fully up-to-date.

Here's the cycle I've watched play out at every product org I've been part of:

A PM spends hours updating a spreadsheet and they present it in a meeting. Leadership asks follow-up questions and the PM has to do another round of manual digging, by the time it's "done," it's already stale.

It's the worst kind of work because it feels productive and yet adds zero customer value.

So our PandaDoc BizOps and product leadership team decided to actually fix it. We built an internal tool that pulls directly from Jira and automatically generates a living, narrative view of what's shipping and why. Don't worry, this isn't another dashboard or "pretty" spreadsheet, this is an actual narrative that combines real Jira data with our product strategy so anyone from our leadership to our customer-facing reps sees the same source of truth.

The first time we used it in an exec review, I was sold.

Nobody asked "is this current?", as the answer was obviously yes. The conversation went straight to strategy and tradeoffs, which is exactly where our time should go.

This is one of the most underrated applications of AI inside a product org. Don't replace your PMs, eliminate the coordination tax so they can spend more time actually shaping the product. If your PMs are spending hours a week maintaining a roadmap instead of building 

--- post 4 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_pandadoc-chatgpt-app-marketplace-20260507
  posted_at: 2026-05-07T00:00:00Z
  text:
PandaDoc is now live in the ChatGPT App marketplace.

You can go from an AI-generated contract, proposal, or NDA to a signed PandaDoc document entirely inside ChatGPT with no copy-paste or tab switching.

You can create a document, add recipients, assign signature fields, send for signature, and track status, all from inside ChatGPT. The PandaDoc editor runs as a native widget right in the conversation so you can view and edit your document without ever opening another tab.

Try it right now: https://lnkd.in/eKqaQ-jC

Here's why I'm excited about this:
More customers than ever are starting their workflow in ChatGPT and we want them to have the easiest experience possible. Now they'll be able to create, send, and sign from where they start.

Being in the marketplace means PandaDoc is right there when you need to turn a draft into a signed agreement. New users can create a free PandaDoc account during the OAuth flow. So it's easier than ever to start with PandaDoc.

How it works:
You prompt ChatGPT to create a document. PandaDoc creates it, auto-places signature fields based on the content, and renders it in an embedded widget right in the conversation. No manual drag-and-drop. Add recipients, send for signature, and the recipient gets the standard PandaDoc signing experience they already know. You can check status and pull up the audit trail with follow-up prompts.

Our team also wants your feedback. Go to ChatGPT, search PandaDoc in Apps, connect your account, and try it.

Wh

--- post 5 (intent_score: 7/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_bdr-ai-queues-20260417
  posted_at: 2026-04-17T00:00:00Z
  text:
We're running an experiment right now that I think every sales leader should steal.

We took one BDR and split his daily outbound into two AI-powered queues. Ten accounts each, head-to-head, with the same volume, using the same rep, and of course over the same time period.

Queue A is intent-based. Every morning it surfaces the 10 highest-scoring untouched accounts from our AEs' books, with companies showing buying signals right now. Each account gets an AI-generated briefing: why now, who to reach, prior PandaDoc history, and a ready-to-use talk track.

Queue B is our own lookalike engine. It looks at every deal we closed in the last 14 days and finds companies that match those winners on industry, size, geo, and buyer profile. Our AI scores each candidate, selects the top targets, and generates personalized outreach grounded in the source deal's actual use case and pain points.

We're testing intent vs. pattern matching. "Who's in-market right now?" vs. "Who looks like the companies we just won?"

What I love about this is that it removes our opinions from the equation entirely. Instead of debating which prioritization model is better in a meeting, we're measuring it. The funnel is fully instrumented: accounts surfaced, briefings opened, outreach sent, replies, meetings booked. Whatever wins, we will scale to the rest of the team.

Sales orgs today are still arguing about account prioritization in a spreadsheet; we're letting two AI engines compete for it.

--- post 6 (intent_score: 6/10, channel: linkedin) ---
  url: https://www.linkedin.com/posts/krabkin_ceo-clarity-100-days-20260501b
  posted_at: 2026-05-01T00:00:00Z
  text:
I've spent most of my career in revenue and operations.

I know how to run a pipeline review, structure a go-to-market motion, and hold a team accountable to a number.

What I underestimated is how much of the CEO job is about clarity.

I've never made ambiguity someone else's problem, but now all ambiguity finds it's way to me. When you're the CEO, ambiguity is always yours to resolve first.

Every team and decision traces back to: Does everyone understand what we're optimizing for and why?

A few things that have sharpened my thinking in the last 100 days:

The highest-leverage thing I do is set context, not strategy. Strategy is only useful if the people executing it understand the reasoning behind it. I spend more time now on the "why" than I ever expected.

Empowering people isn't passive. It requires active clarity. You can't just say "I trust my team" and disappear. You have to constantly make sure they have the context, the resources, and the air cover to actually do their best work. You also have to repeat it alot so it sinks in and permeates mindshare.

I'm lucky to be doing this learning across an incredible team. As CEO spending time going across the org you constantly get to learn skills, new ways of thinking, and perspective from your interactions with a variety of thought partners. I couldn't ask for a better team from my VPs all the way down to the ICs who have taught me so much and the ability to trust them so I can fully focus is something I'm genuinely grat

MATCHED SIM CORPUS CANDIDATES (top 12 by cosine — pick from these for primitive references):

--- candidate 1 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  cosine: 0.747
  excerpt: tHub, GitLab).

### Multiple Trigger Options

Chat, REST API, webhooks, scheduled jobs, external events (Slack, GitHub).

### Real-Time Team Collaboration

Multiple team members work simultaneously on the same workflow with real-time editing, commenting, permissions management.

### Advanced Agent C

--- candidate 2 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  cosine: 0.742
  excerpt: ts)

When you need a structured, saved document rather than a chat answer, ask Mothership to write it up. It searches, reads, and cross-references multiple sources until it has enough to produce a full report. The output is saved as a file in your workspace and opened in the resource panel.

* "Rese

--- candidate 3 ---
  kind: doc
  id: docs-sim-ai-knowledgebase
  name: docs-sim-ai-knowledgebase
  cosine: 0.737
  excerpt:  related terms and concepts

### [Search Capabilities](#search-capabilities)

* **Natural language queries**: Ask questions in plain English
* **Similarity search**: Find conceptually similar content
* **Hybrid search**: Combines vector and traditional keyword search
* **Configurable results**: Cont

--- candidate 4 ---
  kind: doc
  id: docs-sim-ai-knowledgebase
  name: docs-sim-ai-knowledgebase
  cosine: 0.723
  excerpt: wledge Block in Workflows](/static/knowledgebase/knowledgebase-2.png?dpl=dpl_54kAf8Q8W1uL4wYroLo5vfPgvJdR)

### [Knowledge Block Features](#knowledge-block-features)

* **Semantic search**: Find relevant content using natural language queries
* **Context integration**: Automatically include relevant

--- candidate 5 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.720
  excerpt:   "required": ["sentiment", "confidence"]
  }
}
```

This configuration constrains the model's output to comply with the specified schema, preventing free-form text responses and ensuring structured data generation.

### [Accessing Results](#accessing-results)

After an agent completes, you can acce

--- candidate 6 ---
  kind: doc
  id: docs-sim-ai-mothership
  name: docs-sim-ai-mothership
  cosine: 0.716
  excerpt: th every message — all workflows, tables, knowledge bases, files, credentials, jobs, and integrations. This is why you can refer to things by name without specifying IDs or paths:

* "Run the invoice workflow"
* "Add a row to the leads table"
* "Deploy the summarizer as a chat"

No configuration, no

--- candidate 7 ---
  kind: doc
  id: docs-sim-ai-tools-x
  name: docs-sim-ai-tools-x
  cosine: 0.715
  excerpt: being replied to |
| ↳ `publicMetrics` | object | Engagement metrics |
| ↳ `retweetCount` | number | Number of retweets |
| ↳ `replyCount` | number | Number of replies |
| ↳ `likeCount` | number | Number of likes |
| ↳ `quoteCount` | number | Number of quotes |
| `meta` | object | Pagination metadat

--- candidate 8 ---
  kind: doc
  id: docs-sim-ai-mothership-knowledge
  name: docs-sim-ai-mothership-knowledge
  cosine: 0.715
  excerpt: uccess knowledge base"

Mothership processes and indexes each document automatically. Once indexed, the content is searchable by any Agent block that has the knowledge base attached.

## [Querying Knowledge Bases](#querying-knowledge-bases)

Ask Mothership a question and it searches the specified kn

--- candidate 9 ---
  kind: doc
  id: docs-sim-ai-knowledgebase
  name: docs-sim-ai-knowledgebase
  cosine: 0.713
  excerpt: hunked
4. **Explore chunks**: View and edit the processed content
5. **Add to workflows**: Use the Knowledge block to integrate with your AI agents

The knowledgebase transforms your static documents into an intelligent, searchable resource that your AI workflows can leverage for more informed and c

--- candidate 10 ---
  kind: doc
  id: docs-sim-ai-blocks-agent
  name: docs-sim-ai-blocks-agent
  cosine: 0.713
  excerpt: red and used for authentication.

### [Tools](#tools)

Extend agent capabilities with external integrations. Select from 60+ pre-built tools or define custom functions.

**Available Categories:**

* **Communication**: Gmail, Slack, Telegram, WhatsApp, Microsoft Teams
* **Data Sources**: Notion, Goog

--- candidate 11 ---
  kind: doc
  id: docs-sim-ai-mothership-research
  name: docs-sim-ai-mothership-research
  cosine: 0.712
  excerpt: Copy page

# Research

Ask Mothership to research anything — it searches, reads, and synthesizes from the web.

[](https://nnjgp7vypgx4myuq.public.blob.vercel-storage.com/mothership/research-agent.mp4)

Ask Mothership to research anything and it figures out the best approach — searching the web, rea

--- candidate 12 ---
  kind: doc
  id: blog-openai-vs-n8n-vs-sim
  name: blog-openai-vs-n8n-vs-sim
  cosine: 0.710
  excerpt: at.

### What You Build

- AI Assistants & Chatbots: agents that search the web, access calendars, send email, interact with business tools
- Business Process Automation: data entry, report generation, customer support, content creation
- Data Processing & Analysis: extract insights from documents, 
