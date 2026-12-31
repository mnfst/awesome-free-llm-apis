# Inference Providers - Setup Guides

Third-party platforms that host open-weight models from various sources.

<!-- Generated from data.json by scripts/generate-skill.js (data last updated 2026-12-31). Do not edit by hand. -->

## AxForge 🇮🇪

Permanent free tier: 3M tokens every 30 days, shared across models, after a card check (nothing charged). Open models hosted in the EU (Stockholm, Sweden). OpenAI SDK-compatible.

**Notes:** AxForge's free tier: every new account gets 3M tokens every 30 days, counted across all its serverless models, after a card check: a card is required but nothing is charged ([pricing](https://axforge.ai/pricing/)). After that, calls are paid from a prepaid balance. `qwen3.8-27b` serves up to 16 concurrent sequences, then requests queue. Hosted on AxForge's own hardware in Stockholm, Sweden; prompts and completions are not stored, not logged and never used for training.

**Get a key:** https://console.axforge.ai/

**OpenAI-compatible base URL:** `https://api.axforge.ai/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `qwen3.8-27b` | 262K | Text + Vision | 3M tokens/30 days (shared) |
| `qwen3.8-flash-next` | 500K | Text + Vision | 3M tokens/30 days (shared) |
| `glm-5.3-flash` | 500K | Text + Vision | 3M tokens/30 days (shared) |
| `mimo-v2.6-flash` | 262K | Text + Vision | 3M tokens/30 days (shared) |

### Environment variable

```bash
export AXFORGE_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["AXFORGE_API_KEY"],
    base_url="https://api.axforge.ai/v1",
)

response = client.chat.completions.create(
    model="qwen3.8-27b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.axforge.ai/v1/chat/completions \
  -H "Authorization: Bearer $AXFORGE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "qwen3.8-27b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## CLōD 🇨🇦

Permanent free tier, no credit card: 50 requests and 200K tokens per day, shared across the free text models. Open models hosted on CLōD's own infrastructure. OpenAI SDK-compatible.

**Notes:** CLōD's free allowance is shared across all free text models (marked Free on the [models page](https://app.clod.io/models)). Each free request is capped at 8,000 input and 2,000 output tokens, free requests are never charged, and past the limit the API returns an error rather than a paid response. The same key also gets 3 free videos and 5 free images a day, plus 5 free premium images per lifetime. Other models need prepaid credit, with top-ups from $5. Zero data retention and no training on customer data ([pricing](https://clod.io/pricing)).

**Get a key:** https://app.clod.io

**OpenAI-compatible base URL:** `https://api.clod.io/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `clod/gemma-4-31b-it` | 256K | Text + Image | 50 RPD, 200K TPD (shared) |
| `clod/qwen3p5-9b` | 262K | Text + Image | 50 RPD, 200K TPD (shared) |
| `clod/trinity-mini` | 128K | Text (reasoning) | 50 RPD, 200K TPD (shared) |

### Environment variable

```bash
export CLOD_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["CLOD_API_KEY"],
    base_url="https://api.clod.io/v1",
)

response = client.chat.completions.create(
    model="clod/gemma-4-31b-it",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.clod.io/v1/chat/completions \
  -H "Authorization: Bearer $CLOD_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "clod/gemma-4-31b-it", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Cloudflare Workers AI 🇺🇸

10,000 Neurons/day free, no credit card required. 60+ models available on the free tier.

**Notes:** The 10,000 free Neurons are shared across all Workers AI usage, not per model, and all limits reset daily at 00:00 UTC. Going over does not bill you, the request fails. Seven models are excluded from Workers Free billing and need the Workers Paid plan or prepaid AI Gateway credits: `@cf/moonshotai/kimi-k2.6`, `@cf/moonshotai/kimi-k2.7-code`, `@cf/zai-org/glm-5.2`, `@cf/zai-org/glm-5.3`, `@cf/zai-org/glm-5.3-flash`, `@cf/deepseek-ai/deepseek-v4-flash-0731`, `@cf/deepseek-ai/deepseek-v4-pro-0813` ([pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)).

**Get a key:** https://dash.cloudflare.com/profile/api-tokens

**OpenAI-compatible base URL:** `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1`
(native API: `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run`)

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | 24K | Text | 10K neurons/day (shared) |
| `@cf/meta/llama-4-scout-17b-16e-instruct` | 131K | Multimodal | 10K neurons/day (shared) |
| `@cf/openai/gpt-oss-120b` | 128K | Text | 10K neurons/day (shared) |
| `@cf/google/gemma-4-26b-a4b-it` | 256K | Text + Vision | 10K neurons/day (shared) |
| `@cf/zai-org/glm-4.7-flash` | 131K | Text | 10K neurons/day (shared) |
| `@cf/mistralai/mistral-small-3.1-24b-instruct` | 128K | Text + Vision | 10K neurons/day (shared) |
| + 55 more models | Varies | Text, Image, Audio, Embeddings | 10K neurons/day (shared) |

### Environment variable

```bash
export CF_API_TOKEN="your-key-here"
export CF_ACCOUNT_ID="your-account-id"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["CF_API_TOKEN"],
    base_url=f"https://api.cloudflare.com/client/v4/accounts/{os.environ['CF_ACCOUNT_ID']}/ai/v1",
)

response = client.chat.completions.create(
    model="@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT_ID/ai/v1/chat/completions \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"model": "@cf/meta/llama-3.3-70b-instruct-fp8-fast", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## FLOPMesh 🇺🇸

Free tier served across calibrated GPUs on the FLOP decentralized network. No credit card, phone, or email required — mint a key directly via `POST https://api.flopmesh.com/v1/free/keys` (up to 3 keys/24h per IP). 30 RPM and 4 concurrent requests per key. Model lineup follows live network capacity — current list at `/v1/models`.

**Get a key:** https://flopmesh.com/broker

**OpenAI-compatible base URL:** `https://api.flopmesh.com/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `qwen/qwen3-14b` | 40K | Text (reasoning) | 30 RPM, 4 concurrent |
| `qwen/qwen3-32b-fp8` | 16K | Text (reasoning) | 30 RPM, 4 concurrent |
| `qwen/qwen2.5-14b-instruct` | 32K | Text | 30 RPM, 4 concurrent |
| `qwen/qwen3-4b` | 40K | Text | 30 RPM, 4 concurrent |

### Environment variable

```bash
export FLOPMESH_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["FLOPMESH_API_KEY"],
    base_url="https://api.flopmesh.com/v1",
)

response = client.chat.completions.create(
    model="qwen/qwen3-14b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.flopmesh.com/v1/chat/completions \
  -H "Authorization: Bearer $FLOPMESH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "qwen/qwen3-14b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## deRouter 🇺🇸

Free messages with no key, no account and no card: 10 a day and 6 a minute per IP address, on the default model only, with answers up to 1,024 tokens. All visitors without a key share one daily budget, so the free messages can run out earlier. A router for about 560 models of other suppliers; the free model is an open-weight Gemma 4 31B build that deRouter pays Chutes to serve. OpenAI SDK-compatible.

**Notes:** Send no Authorization header to use the free messages: a request with any other value than a deRouter key is refused with 401, and every other model answers that it needs a key. The day starts at 00:00 UTC, and `GET https://api.derouter.app/v1/anonymous` shows how many free messages are left. Web search is not part of the free use ([free use](https://derouter.app/docs#free)). If Chutes fails before the first word, deRouter answers with a backup model in this order: Dolphin Mistral 24B, Cydonia 24B, Mistral Small 3.2 24B, and names it in the `model` field of the answer ([backup models](https://derouter.app/docs#backup)). A new account gets $0.10 of credit once; all other use is paid in SOL or USDC at the supplier's price plus 5%. The [terms](https://derouter.app/terms) say that the free limits can change and that free use can end at any time.

**Get a key:** https://derouter.app/app/#/keys (optional: free models work without a key)

**OpenAI-compatible base URL:** `https://api.derouter.app/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `coder3101/gemma-4-31B-it-heretic-TEE` | 131K | Text + Image | 6 RPM, 10 RPD (per IP, shared daily budget) |

### Environment variable

```bash
export DEROUTER_API_KEY="your-key-here"
```

### Usage example

```python
import os
import requests

# Without a key, send no Authorization header: the anonymous tier rejects any Bearer value.
key = os.environ.get("DEROUTER_API_KEY")
headers = {"Authorization": f"Bearer {key}"} if key else {}

response = requests.post(
    "https://api.derouter.app/v1/chat/completions",
    headers=headers,
    json={"model": "coder3101/gemma-4-31B-it-heretic-TEE", "messages": [{"role": "user", "content": "Say hello in one sentence."}]},
)
print(response.json()["choices"][0]["message"]["content"])
```

With a key, the OpenAI SDK works as for any other provider.

### Quick test

```bash
curl -s https://api.derouter.app/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model": "coder3101/gemma-4-31B-it-heretic-TEE", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## dl.new 🇺🇸

Permanent free tier, no credit card: 10M DeepSeek V4.1 Flash tokens/week (95.5% caching applied) with a GitHub sign-in (account-age check, one free account per person). Flat-rate router for coding agents; the same key works on OpenAI- and Anthropic-compatible endpoints.

**Notes:** dl.new counts cached input at 2% of a token and fresh input and output in full; the 10M figure assumes a typical coding-agent session with 95.5% of input cached, so sessions with fewer cache hits get fewer tokens. The week resets every Monday at 00:00 UTC; when it is spent, requests pause until the reset, with no overage charges. An Anthropic-style endpoint is at `https://api.dl.new/anthropic` for Claude Code and the Anthropic SDK. Paid plans (from $3/month) add Kimi K3.1, Hy4 Flash and GLM 5.3 Flash. Details on the [free plan page](https://dl.new/free).

**Get a key:** https://dl.new/keys

**OpenAI-compatible base URL:** `https://api.dl.new/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `deepseek/deepseek-v4.1-flash-1214` | 1M | Text (reasoning) | 10M tokens/week |

### Environment variable

```bash
export DL_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["DL_API_KEY"],
    base_url="https://api.dl.new/v1",
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash-1214",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.dl.new/v1/chat/completions \
  -H "Authorization: Bearer $DL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "deepseek/deepseek-v4.1-flash-1214", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Gonka Broker 🇺🇸

Permanent free tier, no credit card required; phone verification required. ~1M tokens/month (shared, varies by model), resets monthly. Model lineup rotates with network governance — live list at /v1/models.

**Notes:** The free grant is issued only after SMS verification with a real (non-VoIP) phone number, one grant per number ([billing docs](https://docs.gonkabroker.com/guides/billing-and-deposits/)). Unused free tokens do not carry over to the next month. The grant is sized as at least 1M tokens of the most expensive model; cheaper models stretch further (e.g. ~6M tokens for BGE-M3) ([free tier page](https://gonkabroker.com/free-llm-api/)). While running on free-tier funds only, requests are capped at a lower rate; the current cap is returned as `maxRpm` by `/test-auth` ([limits](https://docs.gonkabroker.com/reference/limits-and-quotas/)).

**Get a key:** https://app.gonkabroker.com/signup

**OpenAI-compatible base URL:** `https://proxy.gonkabroker.com/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `MiniMaxAI/MiniMax-M2.7` | 200K | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `deepseek-ai/DeepSeek-V4-Flash-0731` | 400K | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `zai-org/GLM-5.3-Flash` | 400K | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `BAAI/bge-m3` | 8K | Embeddings | ~1M tokens/month (shared, varies by model) |

### Environment variable

```bash
export GONKA_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["GONKA_API_KEY"],
    base_url="https://proxy.gonkabroker.com/v1",
)

response = client.chat.completions.create(
    model="MiniMaxAI/MiniMax-M2.7",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://proxy.gonkabroker.com/v1/chat/completions \
  -H "Authorization: Bearer $GONKA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "MiniMaxAI/MiniMax-M2.7", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Groq 🇺🇸

Free tier, no credit card. Ultra-fast LPU inference.

**Notes:** Groq shut down qwen/qwen3.6-27b on September 14, 2026 (replaced by qwen/qwen3.8-27b) and groq/compound and groq/compound-mini on September 21, 2026 ([deprecations](https://console.groq.com/docs/deprecations)). Free-plan limits vary by model; the chat models listed get 10 RPM, 100 RPD, 8,000 TPM, and 200,000 TPD on the official [Free Plan Limits](https://console.groq.com/docs/rate-limits) table. Exact organization limits are on the account limits page.

**Get a key:** https://console.groq.com/keys

**OpenAI-compatible base URL:** `https://api.groq.com/openai/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `openai/gpt-oss-120b` | 131K | Text | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |
| `openai/gpt-oss-20b` | 131K | Text | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |
| `qwen/qwen3.8-27b` | 131K | Text + Image | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |

### Environment variable

```bash
export GROQ_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["GROQ_API_KEY"],
    base_url="https://api.groq.com/openai/v1",
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.groq.com/openai/v1/chat/completions \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-120b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## InferDex 🇺🇸

Permanent free models with no credit card required (email verification only). 100M tokens/day and 1 concurrent request on free models (3 concurrent after $5 deposit). OpenAI, Anthropic, and Gemini compatible API.

**Notes:** The free model `inferdex/muse-ember-1.1:free` requires email verification and no credit card, with a 100,000,000 tokens/day allowance and 1 concurrent request (3 concurrent once account deposits reach $5). Promotional zero-cost models and 120+ pay-as-you-go marketplace models are also listed on the [models page](https://inferdex.dev/models). See the [documentation](https://inferdex.dev/docs) for OpenAI, Anthropic, and Gemini wire compatibility.

**Get a key:** https://inferdex.dev/signup

**OpenAI-compatible base URL:** `https://inferdex.dev/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `inferdex/muse-ember-1.1:free` | 1M | Text (reasoning) | 100M TPD, 1 concurrent |

### Environment variable

```bash
export INFERDEX_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["INFERDEX_API_KEY"],
    base_url="https://inferdex.dev/v1",
)

response = client.chat.completions.create(
    model="inferdex/muse-ember-1.1:free",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://inferdex.dev/v1/chat/completions \
  -H "Authorization: Bearer $INFERDEX_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "inferdex/muse-ember-1.1:free", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Inpherio 🇬🇧

Permanent free tier, no credit card: an account with a verified email and two-factor sign-in (2FA) can call the models marked Free*, up to 25 free calls a day across them. A UK marketplace where independent hosts serve open models on their own GPUs and Macs. OpenAI SDK-compatible.

**Notes:** Inpherio's free use: an account needs a verified email address and two-factor sign-in (2FA); no card or credit (accounts that have topped up don't need 2FA). Free use is for one account per person and one per device: email aliases count as the same address, disposable email sign-ups are refused, and accounts created from a VPN, cloud server or hosting network get no free models. Each free model has its own hourly limit and reply cap, shown on its model page; across all free models an account gets up to 25 free calls and 20,000 tokens a day, one free request at a time, with prompts up to about 4,000 tokens. While an account has credit, its free limits are 3 times larger. The limits are on the [free models page](https://inpherio.co.uk/free-models) and each model page (e.g. [gemma4:e4b](https://inpherio.co.uk/models/gemma4:e4b)); full rules in the [free usage terms](https://inpherio.co.uk/free-terms). Past a limit a call is billed at the model's listed price if the account has credit, and refused otherwise. Every free request is screened by a safety classifier first. Requests run on independent hosts' machines, so free models can be busy or briefly unavailable, and which models are free can change.

**Get a key:** https://inpherio.co.uk/register

**OpenAI-compatible base URL:** `https://inpherio.co.uk/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `gemma4:e4b` | 131K | Text + Vision | 15 requests/hour, 25 RPD (shared) |
| `qwen3.5:2b` | 262K | Text + Vision | 8 requests/hour, 25 RPD (shared) |
| `qwen3.5:0.8b` | 262K | Text + Vision | 10 requests/hour, 25 RPD (shared) |
| `granite3.3:2b` | 131K | Text | 8 requests/hour, 25 RPD (shared) |

### Environment variable

```bash
export INPHERIO_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["INPHERIO_API_KEY"],
    base_url="https://inpherio.co.uk/v1",
)

response = client.chat.completions.create(
    model="gemma4:e4b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://inpherio.co.uk/v1/chat/completions \
  -H "Authorization: Bearer $INPHERIO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "gemma4:e4b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Kilo Code 🇺🇸

Free models with no credit card and no API key required. `kilo-auto/free` auto-router dynamically routes to models in the free pool.

**Notes:** Kilo Code's free pool changes frequently, and the /api/gateway/models catalog can lag what is actually served: probe results have confirmed models absent from the catalog still answering. Rows through liquid/lfm-2.5-2.6b:free answered a live request between 2026-08-19 and 2026-08-21; the rows after it were added on 2026-10-05, 2026-10-23 and 2026-10-25 from the catalog, where they are priced at $0, and have not been probed. Free models are reachable with no API key. They share a request allowance counted per IP, and Kilo no longer publishes its size ([usage and billing](https://kilo.ai/docs/gateway/usage-and-billing)). The kilo-auto/free router picks a model from the free pool, and Kilo's docs warn it "may route your requests to providers that log prompts and outputs". The NVIDIA free endpoints carry NVIDIA's own condition, quoted on Kilo's [models page](https://kilo.ai/docs/gateway/models-and-providers): "Trial use only - do not submit personal or confidential data. Your use is logged for security purposes and to improve NVIDIA products and services."

**Get a key:** https://app.kilo.ai/profile (optional: free models work without a key)

**OpenAI-compatible base URL:** `https://api.kilo.ai/api/gateway`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256K | Multimodal | — |
| `openrouter/free` | Varies | Text | — |
| `nvidia/nemotron-3.5-lightning:free` | 1M | Text | — |
| `kilo-auto/free` | 256K | Text | — |
| `nvidia/nemotron-3.5-super-vl:free` | 1M | Multimodal | — |
| `stealth/glyph-cluster` | 256K | Text (code) | — |

### Environment variable

```bash
export KILO_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ.get("KILO_API_KEY", "anonymous"),
    base_url="https://api.kilo.ai/api/gateway",
)

response = client.chat.completions.create(
    model="nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.kilo.ai/api/gateway/chat/completions \
  -H "Authorization: Bearer anonymous" \
  -H "Content-Type: application/json" \
  -d '{"model": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## LLM7.io 🇬🇧

API gateway whose `turbo` models answer with no key and no account. LLM7 no longer documents this free access or its limits, so it can end without notice.

**Notes:** LLM7.io rotates its catalog frequently, so the model list changes between checks. Its docs no longer describe a free tier or publish rate limits, and the [model catalog](https://api.llm7.io/v1/models) lists per-token prices for `turbo` models, which apply to keys from dash.llm7.io. Requests with no key still answer on the `turbo` models: confirmed by live request on 2026-11-19 and checked daily since.

**Get a key:** https://token.llm7.io (optional: free models work without a key)

**OpenAI-compatible base URL:** `https://api.llm7.io/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `gpt-oss:20b` | 128K | Text | Not published |

### Environment variable

```bash
export LLM7_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ.get("LLM7_API_KEY", "none"),
    base_url="https://api.llm7.io/v1",
)

response = client.chat.completions.create(
    model="gpt-oss:20b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.llm7.io/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model": "gpt-oss:20b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## ModelScope 🇨🇳

Free API-Inference for registered users. Requires Alibaba Cloud account binding + real-name verification.

**Notes:** API-Inference is free for registered users. Current published limits are 2,000 requests/day per user (total across models), with per-model daily quotas dynamically adjusted and capped at 500; concurrency is also dynamically rate-limited. Requires Alibaba Cloud account binding and real-name verification ([limits](https://modelscope.cn/docs/model-service/API-Inference/limits), [intro](https://modelscope.cn/docs/model-service/API-Inference/intro)). This entry is based on ModelScope's documentation. It cannot be tested from outside mainland China.

**Get a key:** https://modelscope.cn/my/myaccesstoken

**OpenAI-compatible base URL:** `https://api-inference.modelscope.cn/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `Qwen/Qwen3.5-35B-A3B` | 256K | Text | 2,000 RPD total; <=500 RPD/model (dynamic) |
| `Qwen/Qwen3.5-27B` | 256K | Text | 2,000 RPD total; <=500 RPD/model (dynamic) |
| + API-Inference-enabled models | Varies | LLM, MLLM | Dynamic quotas + dynamic concurrency |

### Environment variable

```bash
export MODELSCOPE_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MODELSCOPE_API_KEY"],
    base_url="https://api-inference.modelscope.cn/v1",
)

response = client.chat.completions.create(
    model="Qwen/Qwen3.5-35B-A3B",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api-inference.modelscope.cn/v1/chat/completions \
  -H "Authorization: Bearer $MODELSCOPE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "Qwen/Qwen3.5-35B-A3B", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## NVIDIA NIM 🇺🇸

Free with NVIDIA Developer Program membership. 100+ models. Rate-limited per model.

**Notes:** NVIDIA does not publish a public RPM/RPD table for hosted NIM endpoints. The official FAQ says the rate of requests varies per model and may vary with the number of concurrent users, and that you should check your account at build.nvidia.com ([NIM FAQ](https://forums.developer.nvidia.com/t/nvidia-nim-faq/300317)). Hosted endpoints are for prototyping, research, development, and testing; production use requires an NVIDIA AI Enterprise license.

**Get a key:** https://build.nvidia.com/models

**OpenAI-compatible base URL:** `https://integrate.api.nvidia.com/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `nvidia/nemotron-3-ultra-550b-a55b` | 1M | Text | — |
| `moonshotai/kimi-k3.1-pro` | — | Text | — |
| + 31 more models | Varies | Text, Image, Video, Speech, Embeddings | — |

### Environment variable

```bash
export NVIDIA_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["NVIDIA_API_KEY"],
    base_url="https://integrate.api.nvidia.com/v1",
)

response = client.chat.completions.create(
    model="nvidia/nemotron-3-ultra-550b-a55b",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://integrate.api.nvidia.com/v1/chat/completions \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "nvidia/nemotron-3-ultra-550b-a55b", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## OpenRouter 🇺🇸

17 free models (marked with `:free` suffix). OpenAI SDK-compatible.

**Notes:** Free models allow 20 requests per minute and 50 requests per day, counted across all free models. Accounts that bought at least 10 credits get 1,000 requests per day ([limits](https://openrouter.ai/docs/api-reference/limits)). OpenRouter also offers a [Free Models Router](https://openrouter.ai/docs/guides/routing/routers/free-router) (`openrouter/free`) and [model fallbacks](https://openrouter.ai/docs/guides/routing/model-fallbacks) for chaining models in priority order. Free providers may log prompts for training.

**Get a key:** https://openrouter.ai/keys

**OpenAI-compatible base URL:** `https://openrouter.ai/api/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `google/gemma-4-26b-a4b-it:free` | 262K | Text + Image + Video | 20 RPM, 50 RPD |
| `google/gemma-4-31b-it:free` | 262K | Text + Image + Video | 20 RPM, 50 RPD |
| `nvidia/nemotron-3.5-lightning:free` | 1M | Text | 20 RPM, 50 RPD |
| `nvidia/nemotron-3-ultra-550b-a55b:free` | 1M | Text | 20 RPM, 50 RPD |
| `nvidia/nemotron-3.5-super-vl:free` | 1M | Text + Image + Video | 20 RPM, 50 RPD |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256K | Text + Image + Audio + Video | 20 RPM, 50 RPD |

### Environment variable

```bash
export OPENROUTER_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["OPENROUTER_API_KEY"],
    base_url="https://openrouter.ai/api/v1",
)

response = client.chat.completions.create(
    model="google/gemma-4-26b-a4b-it:free",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://openrouter.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "google/gemma-4-26b-a4b-it:free", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## OVHcloud AI Endpoints 🇫🇷

Free anonymous tier (no API key, no signup): 2 RPM per IP per model. 20+ open-weight models hosted in EU. OpenAI SDK-compatible.

**Notes:** OVHcloud AI Endpoints offers a permanent free anonymous tier (2 requests per minute per IP, per model) with no signup or API key required. Higher rate limits (400 RPM per Public Cloud project per model) require an API key and are billed pay-as-you-go per token; new Public Cloud accounts get up to $200 in free trial credits. Models are hosted in EU data centers. The catalog lists an end of life on November 4, 2026 for Mistral-Small-3.2-24B-Instruct-2506 and Mistral-Nemo-Instruct-2407.

**Get a key:** https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/ (optional: free models work without a key)

**OpenAI-compatible base URL:** `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `Qwen3.5-397B-A17B` | 262K | Text + Vision | 2 RPM (anonymous) |
| `gpt-oss-120b` | 131K | Text | 2 RPM (anonymous) |
| `gpt-oss-20b` | 131K | Text | 2 RPM (anonymous) |
| `Meta-Llama-3_3-70B-Instruct` | 131K | Text | 2 RPM (anonymous) |
| `Qwen3.8-27B` | 262K | Text + Vision | 2 RPM (anonymous) |
| `Qwen3.6-27B` | 262K | Text + Vision | 2 RPM (anonymous) |
| `Qwen3.5-9B` | 262K | Text + Vision | 2 RPM (anonymous) |
| `Qwen2.5-VL-72B-Instruct` | 32K | Text + Vision | 2 RPM (anonymous) |
| `Mistral-Small-3.2-24B-Instruct-2506` | 128K | Text + Vision | 2 RPM (anonymous) |

### Environment variable

```bash
export OVH_API_KEY="your-key-here"
```

### Usage example

```python
import os
import requests

# Without a key, send no Authorization header: the anonymous tier rejects any Bearer value.
key = os.environ.get("OVH_API_KEY")
headers = {"Authorization": f"Bearer {key}"} if key else {}

response = requests.post(
    "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
    headers=headers,
    json={"model": "Qwen3.5-397B-A17B", "messages": [{"role": "user", "content": "Say hello in one sentence."}]},
)
print(response.json()["choices"][0]["message"]["content"])
```

With a key, the OpenAI SDK works as for any other provider.

### Quick test

```bash
curl -s https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model": "Qwen3.5-397B-A17B", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Runcrate 🇺🇸

Free usage on five open models with a GitHub sign-in, no credit card required (the no-card free usage applies to GitHub sign-ins only; a Google sign-up needs a card on file). One allowance per GitHub account at least 30 days old, limited per week (resets every Monday).

**Notes:** Runcrate's free usage is the workspace's: every key and member of the workspace shares it. It is counted by the week, which resets every Monday, and free requests stop until it resets when it runs out. The API keys page shows how much is used and when it resets. The no-card free usage applies to GitHub sign-ins only; with a Google sign-up a card on file is needed to use free models. Past the free usage, requests stop unless the workspace has added credit. Details on the [free inference page](https://www.runcrate.ai/inference/free).

**Get a key:** https://www.runcrate.ai/dashboard/api-keys

**OpenAI-compatible base URL:** `https://api.runcrate.ai/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `deepseek-ai/DeepSeek-V4.1-Flash` | 1M | Text + Image | Weekly allowance (shared) |
| `zai-org/GLM-5.3-Flash` | 1M | Text + Image | Weekly allowance (shared) |
| `zai-org/GLM-5.3` | 1M | Text (reasoning) | Weekly allowance (shared) |
| `Qwen/Qwen3.8-Flash` | 1M | Text (reasoning) | Weekly allowance (shared) |
| `openai/gpt-oss-120b` | 131K | Text (reasoning) | Weekly allowance (shared) |

### Environment variable

```bash
export RUNCRATE_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["RUNCRATE_API_KEY"],
    base_url="https://api.runcrate.ai/v1",
)

response = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-V4.1-Flash",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.runcrate.ai/v1/chat/completions \
  -H "Authorization: Bearer $RUNCRATE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "deepseek-ai/DeepSeek-V4.1-Flash", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## SiliconFlow 🇨🇳

Permanently free models, no credit card required. Identity verification required. 100+ models in the catalog, most of them paid.

**Notes:** SiliconFlow requires real-name identity verification to use free models (effective May 15, 2026, per the [release notes](https://api-docs.siliconflow.cn/docs/release-notes/overview)). Verification supports mainland-Chinese documents; international users must contact support. This entry is based on SiliconFlow's [pricing page](https://siliconflow.cn/pricing), which marks these models free. It cannot be tested from outside mainland China.

**Get a key:** https://cloud.siliconflow.cn/account/ak

**OpenAI-compatible base URL:** `https://api.siliconflow.cn/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `tencent/Hunyuan-MT-7B` | — | Text | — |

### Environment variable

```bash
export SILICONFLOW_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["SILICONFLOW_API_KEY"],
    base_url="https://api.siliconflow.cn/v1",
)

response = client.chat.completions.create(
    model="tencent/Hunyuan-MT-7B",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://api.siliconflow.cn/v1/chat/completions \
  -H "Authorization: Bearer $SILICONFLOW_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "tencent/Hunyuan-MT-7B", "messages": [{"role": "user", "content": "Say hello"}]}'
```

---

## Vaaya 🇺🇸

Permanent free tier, no credit card. 200,000 tokens/day and 30 RPM per account on open-weight models, plus 1,000,000 embedding tokens/day. Sign-up needs a GitHub account at least 90 days old.

**Notes:** The token allowance is counted per account across all free models and resets at midnight IST (18:30 UTC). `vaaya/free` points to `openai/gpt-oss-120b:free` and falls back to `deepseek/deepseek-v4-flash:free` when it is busy. Paid models on the same key (Claude, GPT, Gemini) need prepaid credit. Prompts are not used to train models ([free LLM API page](https://vaaya.ai/free-llm-api)). The same key also gets free embeddings (Qwen3 Embedding 8B, 1,000,000 tokens a day, separate from the chat allowance), speech (Kokoro 82M, 5,000 characters a day) and transcription (Whisper Large v3 Turbo, 30 minutes a day).

**Get a key:** https://vaaya.ai/free-llm-api/key

**OpenAI-compatible base URL:** `https://vaaya.ai/api/llm/v1`

### Models

| Model ID | Context | Modality | Rate limit |
| --- | --- | --- | --- |
| `openai/gpt-oss-120b:free` | 131K | Text (reasoning) | 30 RPM, 200,000 TPD |
| `deepseek/deepseek-v4-flash:free` | 1M | Text (reasoning) | 30 RPM, 200,000 TPD |
| `google/gemma-4-26b-a4b-it:free` | 262K | Text + Image | 30 RPM, 200,000 TPD |
| `openai/gpt-oss-20b:free` | 131K | Text (reasoning) | 30 RPM, 200,000 TPD |
| `qwen/qwen3-embedding-8b:free` | 8K | Embeddings | 30 RPM per account (shared), 1,000,000 TPD |

### Environment variable

```bash
export VAAYA_API_KEY="your-key-here"
```

### Usage example

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["VAAYA_API_KEY"],
    base_url="https://vaaya.ai/api/llm/v1",
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b:free",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)
print(response.choices[0].message.content)
```

### Quick test

```bash
curl -s https://vaaya.ai/api/llm/v1/chat/completions \
  -H "Authorization: Bearer $VAAYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-120b:free", "messages": [{"role": "user", "content": "Say hello"}]}'
```
