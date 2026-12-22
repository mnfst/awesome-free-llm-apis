---
name: free-llm-apis
description: Guide users through obtaining and configuring free API keys for LLM providers. Use when the user wants to set up a free LLM API, get a free API key, connect to a free model provider, configure an OpenAI-compatible endpoint at no cost, or asks about free tiers for AI models. Triggers on "free API key", "free LLM", "set up Gemini/Groq/etc.", "which free provider", "how to get an API key", "free model access", "configure LLM for free".
---

# Free LLM API Setup

Help users pick a free LLM provider and configure their API key. Every provider here has a permanent free tier, no credit card needed.

## Provider Selection

Ask the user what matters most, then recommend accordingly:

| Priority | Best picks |
|---|---|
| Fastest inference | Groq (LPU hardware; 100 RPD per free model) |
| Largest model selection | NVIDIA NIM (100+ models), Cloudflare Workers AI (60+), Kilo Code, OpenRouter (`:free` models) |
| Strongest proprietary models | Google Gemini, Cohere (non-commercial only) |
| Free frontier open-weight models | OpenRouter (`:free` models), Kilo Code, NVIDIA NIM |
| European provider / EU hosting | OVHcloud AI Endpoints (FR, EU data centers), LLM7.io (UK) |
| No signup or key required | OVHcloud AI Endpoints (2 RPM/IP), Kilo Code (200 req/hr/IP), LLM7.io (anonymous tier) |
| Privacy-sensitive prompts | Avoid Gemini free tier outside the EEA, Switzerland and the UK, OpenRouter/Kilo free routes, NVIDIA trial endpoints, Inpherio (prompts run on independent hosts' machines) |

### Provider categories

<!-- providers:start -->
**Provider APIs** -- run by the companies that train the models:
- Aion Labs, Cohere, Google Gemini, Z AI (Zhipu AI)
- See [references/provider-apis.md](references/provider-apis.md) for setup instructions.

**Inference providers** -- third-party platforms hosting open-weight models:
- AxForge, CLōD, Cloudflare Workers AI, Gonka Broker, Groq, Inpherio, Kilo Code (no key needed), LLM7.io (no key needed), ModelScope, NVIDIA NIM, OpenRouter, OVHcloud AI Endpoints (no key needed), Runcrate, SiliconFlow, Vaaya
- See [references/inference-providers.md](references/inference-providers.md) for setup instructions.
<!-- providers:end -->

## Workflow

1. Ask what models, rate limits, or features the user cares about. If they already know which provider they want, skip to step 3.
2. Match their priorities against the table above. Suggest 1-2 options with a short reason.
3. Load the right reference file and walk through the setup steps for that provider (API key, code example, env var).
4. Offer a quick test script or curl command so they can confirm the key works.

## Quick Test Template

After setup, use this to verify any provider:

```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["PROVIDER_API_KEY"], base_url="BASE_URL")

response = client.chat.completions.create(
    model="MODEL_NAME",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
    max_tokens=50
)
print(response.choices[0].message.content)
```

Replace BASE_URL and MODEL_NAME with values from the provider's setup guide, and `PROVIDER_API_KEY` with the environment variable named there. The key stays in the environment: never write it in the code or in the chat.

## Key Notes

- All endpoints work with the OpenAI SDK unless noted.
- RPM = requests per minute. RPD = requests per day.
- Google Gemini's free tier works in the EEA, UK, and Switzerland, but its terms require paid services if you ship an app to users there.
- Free tiers, model lists, and limits change often. The reference files are generated from `data.json`; check the provider's own docs before relying on a limit.
- "Limits undocumented" = the provider doesn't publish rate limits.
- The no-key tiers (LLM7.io, Kilo Code, OVHcloud) are limited per IP address, so a shared, NAT or cloud IP often answers `429` or `quota_exceeded` while the same request works from a home connection. Ask for a free key when that happens instead of retrying.
- Don't hardcode API keys. Use environment variables or a secrets manager.

## About

Maintained by [Manifest](https://manifest.build). Source: [mnfst/awesome-free-llm-apis](https://github.com/mnfst/awesome-free-llm-apis).
