# AI Production Vault (ES / EN)

**Stop wasting hours cleaning generic ChatGPT advice that breaks on real servers.** AI Production Vault is a zero-signup, bilingual (`ES` / `EN`) static library of 12 production-tested technical prompts with strict output contracts, inline `[VARIABLE]` highlighting, and 1-click copy.

Built by Pablo Ian (`github.com/PabloIan92`) from real backend, security, automation, and content-funnel workflows. Runs 100% client-side with zero tracking, zero account wall, and zero credentials required.

- **Live Vault (GitHub Pages):** `https://pabloian92.github.io/ai-production-vault/`
- **Live Free Scanners:** [MCP Trust Lens](https://pabloian92.github.io/mcp-trust-lens/) | [Webhook DLQ Lab](https://pabloian92.github.io/webhook-dlq-shield/) | [Apify MCP Store](https://apify.com/pabloian92)
- **Production Blueprints:** [Webhook DLQ Blueprint ($99) / 72h VPS Install ($499)](https://pablian.gumroad.com/l/dtczmd) | [Supabase RLS Auditor Pro](https://pablian.gumroad.com/l/scdaox)

---

## Quickstart (< 60 Seconds)

Run locally with any static HTTP server (no Node build step, no bundler, no API keys):

```bash
git clone https://github.com/PabloIan92/ai-production-vault.git
cd ai-production-vault/docs
python3 -m http.server 8080
# Open http://localhost:8080 (append ?lang=en or ?lang=es to preset language)
```

### Sample Prompt Catalog Output (`docs/prompts.json`)

```json
{
  "id": "OPS-01",
  "category": "backend-n8n",
  "models": "Claude / DeepSeek / GPT",
  "title": {
    "es": "Diseño de Webhook Idempotente + Dead-Letter Queue (DLQ)",
    "en": "Webhook Idempotency + Dead-Letter Queue (DLQ) Design"
  },
  "returns": {
    "en": "Idempotency schema (SQL/Redis), HMAC verification flow, retry backoff policy, and DLQ replay contract."
  }
}
```

---

## What Is Inside the Free Vault (12 Prompts, 4 Production Domains)

| Domain | Prompt IDs | Concrete Output Contract |
| :--- | :--- | :--- |
| **Faceless YouTube -> Product Funnel** | `YT-01`, `YT-02`, `YT-03` | 3-pillar buyer-intent map, 4-column 35-45s script table, zero-duplication CTR Title/Thumbnail matrix |
| **MCP & AI Agent Security** | `MCP-01`, `MCP-02`, `MCP-03` | File:line capability triage (`ALLOW_SANDBOXED`/`BLOCK`), rug-pull pin diff audit, 4-check false-positive gate |
| **Zero-Loss Backend & n8n** | `OPS-01`, `OPS-02`, `OPS-03` | Raw-byte HMAC + Postgres DLQ DDL, node-by-node n8n P0/P1/P2 audit, multi-tenant Supabase RLS SQL verification |
| **B2B Pain-to-Demo & Evals** | `EVAL-01`, `EVAL-02`, `EVAL-03` | <95-word technical peer proof reply, 5-check anti-slop humanizer scorecard, $0 offline Python pass/fail eval harness |

---

## Transparent Pricing & Value Ladder

No fake countdown timers. No `$7/mo` recurring subscriptions for generic marketing prompts.

| Tier | Price | What You Get | Link |
| :--- | :--- | :--- | :--- |
| **AI Production Vault (Free)** | `$0` forever | 12 bilingual ES/EN production prompts, inline variable filler, 1-click copy, zero login | `docs/index.html` |
| **AI Production Vault Pro** | `$19` one-time | 50+ bilingual technical prompts + deterministic Python/SQL/JSON templates + hardened n8n starter flows | [GUMROAD_PRO_VAULT_LISTING.md](./GUMROAD_PRO_VAULT_LISTING.md) |
| **Supabase RLS Auditor Pro** | `$29` one-time | Automated CI SQL migration auditing and deny-by-default RLS patch generation | [Gumroad](https://pablian.gumroad.com/l/scdaox) |
| **Webhook DLQ Blueprint / 72h Setup** | `$99` / `$499` | Full FastAPI + Postgres idempotency + DLQ replay CLI (or 72h turnkey VPS install) | [Gumroad](https://pablian.gumroad.com/l/dtczmd) |

---

## Privacy, Security & Zero-Credentials Guarantee

- **100% client-side static files:** HTML, CSS, vanilla JS, and `prompts.json`.
- **Zero credentials touched:** No OAuth login, no email wall, no backend database, no analytics pixels.
- **Read-only browser execution:** Placeholder values you type into the variable drawer stay exclusively in local page memory.
- **MIT License:** Fork, self-host on GitHub Pages, or adapt for internal team documentation.

## FAQ

**Do these prompts work with free tiers of Claude, ChatGPT, Gemini, and DeepSeek?**
Yes. Every prompt is plain structured text with explicit output contracts and zero proprietary plugins.

**Why not charge $7/month like mass-market prompt banks?**
A monthly fee for static text prompts rewards filler volume instead of technical accuracy. The core 12 prompts stay free with zero signup; paid kits ship deterministic scripts, SQL tests, and runnable blueprints for a transparent one-time price.

**How do I switch between Spanish and English?**
Click the `ES` / `EN` toggle in the top header, or link directly with `?lang=es` or `?lang=en`.
