# Sim for Enterprise

Access control, BYOK, self-hosted deployments, on-prem Copilot, SSO & SAML, whitelabeling, Admin API, and flexible data retention—enterprise features for teams with strict security and compliance requirements.

Feb 11, 2026

## Access Control

Permission groups let administrators control what features and integrations are available to different teams. Restrictions are enforced at the execution layer, not just UI filtering.

Model provider restrictions: allowlist specific providers while blocking others. A workflow that tries to use an unapproved provider won't execute. Useful when you've negotiated enterprise agreements with specific vendors or need to comply with data residency requirements.

Integration controls: restrict which workflow blocks appear in the editor. Disable the HTTP block to prevent arbitrary external API calls. Block access to integrations that haven't completed your security review.

Platform feature toggles per group: Knowledge Base, MCP Tools, Custom Tools, Invitations.

## Bring Your Own Keys (BYOK)

Configure your own API keys for OpenAI, Anthropic, Google, Azure OpenAI, AWS Bedrock, or any supported provider. Prompts and completions route directly between Sim and that provider—not through Sim's infrastructure. LLM requests contain customer data, internal documents, proprietary business logic; with BYOK you maintain a direct relationship with your model provider. A healthcare org can use Azure OpenAI with their BAA-covered subscription. A financial firm can route through their approved API gateway.

## Self-Hosted Deployments

Run Sim entirely on your infrastructure. Docker Compose or Helm/Kubernetes. Single-node, high-availability multi-replica with HPA, or air-gapped (no external network, pair with Ollama or vLLM for local inference). Enterprise features (access control, SSO, organization management) are enabled via environment variables—no connection to Sim billing required.

## On-Prem Copilot

Copilot, the in-editor AI assistant for building and debugging workflows, can run entirely within your self-hosted deployment using your own LLM keys. Workflow definitions, block configurations, execution traces stay within your infrastructure even when asking Copilot for help.

## SSO & SAML

Integrate with existing identity providers via SAML 2.0 or OIDC. Supports Okta, Azure AD (Entra ID), Google Workspace, OneLogin, Auth0, JumpCloud, Ping Identity, ADFS. New users provisioned on first SSO login from IdP attributes—no invitation emails or manual account creation.

## Whitelabeling

Self-hosted deployments customize via env vars: brand name, logo, theme colors, support links, legal pages.

## Compliance

SOC 2 Type II certification with annual audits covering security, availability, and confidentiality. Configurable data retention. Penetration test reports, architecture documentation, and completed security questionnaires (SIG, CAIQ, custom formats) provided for vendor review.

## Admin API

Manage Sim programmatically. User & organization management, workspace administration, workflow lifecycle (deploy/undeploy, version management). REST + JSON, API key auth scoped to your organization. Build CI/CD pipelines that promote workflows from development to staging to production.

## Import & Export

Workflow export as JSON: block configurations, connections, environment variable references, metadata. Workspace export as ZIP archive (all workflows, folder structure, configuration). Import handles ID remapping. Version history with one-click rollback. Each deployment creates a version snapshot. For teams practicing GitOps: export workflows to repos, deploy via CI/CD using the Admin API.
