# Introducing Mothership

Sim v0.6 introduces Mothership—a central intelligence layer for orchestrating your AI agents—alongside Tables, Files, Knowledge Base Connectors, and Scheduled Tasks.

Mar 17, 2026 · Emir Karabeg

## Opening Perspective

The author reflects on why AI agents haven't yet automated routine business tasks like attending meetings, following up with customers, or managing project progress. While models have demonstrated remarkable capability—particularly in software engineering where performance improved from roughly 5% to 80% on real-world coding challenges—the limitation isn't intelligence but infrastructure.

## Mothership

Mothership functions as a control plane orchestrating the entire workspace. Rather than serving as a conversational chatbot, it manages workflows, tables, knowledge bases, files, and integrations. Users can provide high-level descriptions and have the system execute complete end-to-end operations: "create a CRM table, seed it with existing leads data, build a self-healing sync workflow, and schedule it to run daily."

The system offers capabilities including direct integration calls across 100+ tools, file management, workflow creation and deployment, debugging, report generation, and email-driven automation through an enabled workspace inbox.

## Tables

Tables provide persistent, structured data storage for agent operations. Features include typed columns (string, number, boolean, date, JSON), row manipulation operations, and filtering capabilities. The system supports 10+ workflow operations such as query, insert, upsert, batch insert, update, and delete functions.

This persistent memory layer enables agents to track progress across multiple runs, reference historical data, and build upon previous work rather than starting from scratch.

## Files

The workspace includes a built-in file system supporting various formats: PDFs, spreadsheets, Markdown, JSON, YAML, CSV, HTML, SVG, audio, and video files up to 100MB each. Features include rich previews, in-browser editing with split-view display, and CSV-to-Table import functionality with automatic delimiter detection and type inference.

## Knowledge Base

Knowledge Base Connectors integrate documents from multiple sources including Google Docs, Notion, Confluence, Slack, GitHub, Jira, Linear, HubSpot, Salesforce, Zendesk, Dropbox, OneDrive, Gmail, Discord, and 15+ additional platforms. The system handles fetching, chunking, embedding, and indexing with incremental syncing on schedules.

Processing supports multiple formats and includes OCR for PDFs. The indexed knowledge becomes searchable and available to workflow blocks and Mothership directly.

## Scheduled Tasks

Scheduled Tasks enable autonomous agent operation on recurring or one-time schedules. Two modes exist: persistent tasks running indefinitely on schedule, and until_complete tasks that poll until conditions are met before stopping. Features include cron schedule configuration, 40+ timezone support, and automatic failure tracking that disables tasks after three consecutive failures.

Examples range from daily Gmail checks creating table entries to hourly API polling with Slack notifications and conditional file monitoring with email notifications.

## Integration

These features work together as an integrated system: Mothership queries tables, searches knowledge bases, manages files, calls integrations, and executes scheduled tasks. The platform addresses the core infrastructure gap preventing AI agents from running autonomously in business environments today.
