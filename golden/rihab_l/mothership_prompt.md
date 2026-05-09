# AI-Driven Recruitment Workflow

This workflow replicates the behavior of top recruiters using AI agents to match, screen, and engage candidates via multi-channel communication.

## Sim Tables to create

- `job_requisitions` — columns: requisition_id (text), title (text), department (text), created_at (date), status (text)
  - Seed: 10 rows with varied titles like "Software Engineer", "Product Manager", across departments "Engineering", "Marketing", last 30 days.
- `candidate_database` — columns: candidate_id (text), name (text), phone (text), email (text), skills (text), availability (date)
  - Seed: 50 rows with synthetic names, varied skills like "Python", "Project Management", and future availability dates within 60 days.
- `engagement_logs` — columns: log_id (text), candidate_id (text), requisition_id (text), channel (text), message_content (text), timestamp (date)
  - Seed: 20 rows with records showing outreach via "SMS", "WhatsApp", and realistic timestamp within the last week.

## Trigger

Scheduled Task with cron expression `0 9 * * *` to run every day at 9 AM.

## Flow

1. **Sim Tables read (Read job requisitions)**
   - Query the `job_requisitions` table to read open requisitions.

2. **Agent block (gpt-4o) with system prompt:**
   - "You are a recruitment AI agent simulating top recruiter strategies. Match open job requisitions with candidates based on skills and availability."
   - Tools: access to `candidate_database`, engage through `WhatsApp` and `SMS`.

3. **Function block (Match Candidates)**
   - Pseudocode:
     ```python
     for requisition in job_requisitions:
         candidates = candidate_database.filter(
             candidate => candidate.skills.includes(requisition.title) &&
                          candidate.availability >= today
         )
         shortlist = rank_candidates(candidates)
     ```

4. **Parallel block (Engagement Branches)**
   - **Branch 1 (WhatsApp Communication)**
     - Use a simulated agent to send messages from `engagement_logs` via WhatsApp.
     - **REPLACE FOR PRODUCTION:** Connect WhatsApp API for real message dispatch.
   
   - **Branch 2 (SMS Communication)**
     - Use a simulated Function block to send SMS from `engagement_logs`.
     - **REPLACE FOR PRODUCTION:** Use Twilio or similar service for SMS sending.

5. **Sim Tables write (Update engagement logs)**
   - Log the communication attempts into `engagement_logs` after sending.

6. **Agent block (gpt-4o) for Follow-up**
   - "Follow-up with candidates to confirm their continued interest and availability. Adjust engagement strategy if no response after two attempts."
   - Tools: `SMS`, `WhatsApp`.

7. **Sim Tables read/write (Update job requisitions)**
   - Update `job_requisitions` with candidates that have shown interest and have accepted interview invitations.

## Test trigger

No payload required; the test runs automatically with seeded data on the next scheduled task at 9 AM.

## Credentials needed (production swap-in only)

- WhatsApp Business API
- SMS service provider (Twilio or equivalent)
- Database credentials for integrating with existing candidate management systems.