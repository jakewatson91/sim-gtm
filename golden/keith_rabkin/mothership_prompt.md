# Customer Agent Feedback Workflow

This workflow collects feedback from AI customer agents, analyzes comments, and updates product strategy documents accordingly.

## Sim Tables to create

- `customer_agents` — columns: agent_id (text), name (text), persona_description (text), last_comment (text), feedback_date (date)
  - Seed: 10 rows of synthetic customer agent data with varying persona_descriptions, names from a faker-style dataset, feedback_dates spanning the last 14 days.
- `product_feedback` — columns: feedback_id (text), agent_id (text), comment (text), actionable_item (boolean), processed (boolean), created_at (date)
  - Seed: 15 rows of feedback with some actionable_items as true, created_at dates within the last 7 days.

## Trigger

Scheduled Task with cron: `0 9 * * MON` (Every Monday at 9 AM)

## Flow

1. **Sim Tables read**:
   - Read from the `customer_agents` table to get all agents and their last comments.
  
2. **Parallel**:
   - **Branch 1: Comment Analyzer**:
     - **Agent block (claude-sonnet-4-6)** with system prompt: "Analyze the following comment from a customer agent. Determine if it's actionable for product improvement. Provide a brief summary."
     - Reads `last_comment` and writes results back to the `product_feedback` table.
   - **Branch 2: Feedback Collector**:
     - **Function block**: 
       ```python
       for agent in get_table_rows("customer_agents"):
           if agent["last_comment"]:
               insert_into_table("product_feedback", {
                   "agent_id": agent["agent_id"],
                   "comment": agent["last_comment"],
                   "actionable_item": is_actionable(agent["last_comment"]),
                   "processed": False,
                   "created_at": current_date()
               })
       ```
       **REPLACE FOR PRODUCTION:** Insert a Sim's Knowledge Base tool to integrate processed feedback directly into the central product strategy document.
  
3. **Condition**:
   - Check if there are any new actionable feedback items in `product_feedback` table where `processed` is false.
   - **If True**: Notify product team via **Slack tool** with collected actionable comments.
   - **If False**: End workflow with no action needed.

## Test trigger

Manually mark one `processed` flag as false in the `product_feedback` table and execute the Scheduled Task to observe Slack notifications with actionable feedback.

## Credentials needed (production swap-in only)

- PandaDoc API
- Slack workspace credentials for notifications