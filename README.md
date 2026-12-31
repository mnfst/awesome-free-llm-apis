<h1 align="center">
	<a href="https://github.com/mnfst/awesome-free-llm-apis">
		<img src="media/awesome-free-llm-apis.png" width="500" alt="Awesome Free LLM APIs">
	</a>
</h1>

<p align="center">
	<a href="https://awesome.re">
		<img src="https://awesome.re/badge-flat2.svg" alt="Awesome">
	</a>
</p>

<p align="center">LLM APIs with permanent free tiers for text inference.</p>

<p align="center"><sub>Most providers offer an OpenAI-compatible endpoint. Native and compatible base URLs can differ. Each link points to the provider's API key page.</sub></p>

<p align="center"><sub>All of those free LLM APIs are available at <a href="https://manifest.build">manifest.build</a> - make reliable agents.</sub></p>

<hr>

<p align="center">This list stays free and up to date thanks to these wonderful sponsors.</p>

<h3 align="center">Diamond sponsor</h3>

<table align="center">
	<tr>
		<td align="center" width="400">
			<a href="https://opencollective.com/awesome-free-llm-apis/contribute/diamond-108339">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/diamond-slot-dark.svg">
					<img src="media/diamond-slot-light.svg" width="224" alt="Your logo here">
				</picture>
			</a>
		</td>
	</tr>
</table>

<h3 align="center">Gold sponsors</h3>

<table align="center">
	<tr>
		<td align="center" width="400">
			<a href="https://go.manifest.build/byteful">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/byteful-logo.svg">
					<img src="media/byteful-logo.svg" width="224" alt="Byteful">
				</picture>
			</a>
			<br>
			<sub>Byteful supplies ethical residential, mobile, ISP, and datacenter proxies, plus scraping and AI automation tools.</sub>
		</td>
		<td align="center" width="400">
			<a href="https://go.manifest.build/mozhenzhen">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/mozhenzhen-logo-dark.png">
					<img src="media/mozhenzhen-logo-light.png" width="224" alt="Mozhenzhen">
				</picture>
			</a>
			<br>
			<sub>Compare AI prices & verify models free</sub>
		</td>
	</tr>
	<tr></tr>
	<tr>
		<td align="center" width="400">
			<a href="https://go.manifest.build/scrapely">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/scrapely-logo-dark.png">
					<img src="media/scrapely-logo-light.png" width="224" alt="Scrape.ly">
				</picture>
			</a>
			<br>
			<sub>Scrape.ly: web scraping and live web data for AI agents, via MCP or API.</sub>
		</td>
		<td align="center" width="400">
			<a href="https://opencollective.com/awesome-free-llm-apis/contribute/gold-sponsor-107646">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/sponsor-slot-dark.svg">
					<img src="media/sponsor-slot-light.svg" width="224" alt="Your logo here">
				</picture>
			</a>
		</td>
	</tr>
</table>

<h3 align="center">Sponsors</h3>

<table align="center">
	<tr>
		<td align="center" width="300">
			<a href="https://go.manifest.build/weflayr">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/weflayr-logo-dark.svg">
					<img src="media/weflayr-logo-light.svg" width="180" alt="Weflayr">
				</picture>
			</a>
		</td>
		<td align="center" width="300">
			<a href="https://go.manifest.build/codingpass">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/codingpass-logo-dark.svg">
					<img src="media/codingpass-logo-light.svg" width="180" alt="CodingPass">
				</picture>
			</a>
		</td>
		<td align="center" width="300">
			<a href="https://go.manifest.build/testmu">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/testmu-logo-dark.svg">
					<img src="media/testmu-logo-light.svg" width="180" alt="TestMu AI">
				</picture>
			</a>
		</td>
		<td align="center" width="300">
			<a href="https://go.manifest.build/proxyseller">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/proxy-seller-logo-dark.png">
					<img src="media/proxy-seller-logo-light.png" width="180" alt="Proxy-Seller">
				</picture>
			</a>
		</td>
	</tr>
	<tr></tr>
	<tr>
		<td align="center" width="300">
			<a href="https://go.manifest.build/llm-shutdowns">
				<picture>
					<source media="(prefers-color-scheme: dark)" srcset="media/llm-shutdowns-logo-dark.png">
					<img src="media/llm-shutdowns-logo-light.png" width="180" alt="LLM Shutdowns">
				</picture>
			</a>
		</td>
		<td width="300"></td>
		<td width="300"></td>
		<td width="300"></td>
	</tr>
</table>

<p align="center"><sub>200,000 views a month from developers · <a href="https://opencollective.com/awesome-free-llm-apis">Become a sponsor</a></sub></p>

<hr>

## Contents

- [Provider APIs](#provider-apis)
- [Inference providers](#inference-providers)
- [Glossary](#glossary)
- [Agent skill](#agent-skill)

## Provider APIs

APIs run by the companies that train or fine-tune the models themselves.

### [Aion Labs](https://go.manifest.build/aion-labs) 🇮🇱

Permanent free tier. API access requires verifying a payment card, which is never charged. 15 RPM, 20K tokens/day. Specialized for roleplay and storytelling.

Base URL: `https://api.aionlabs.ai/v1`

| Model Name                       | Context | Max Output | Modality         | Rate Limit      |
| -------------------------------- | ------- | ---------- | ---------------- | --------------- |
| `aion-labs/aion-2.0`             | 128K    | 32K        | Text (reasoning) | 15 RPM, 20K TPD |
| `aion-labs/aion-rp-llama-3.1-8b` | 32K     | 32K        | Text             | 15 RPM, 20K TPD |
| `aion-labs/aion-3.0`             | 128K    | 32K        | Text (reasoning) | 15 RPM, 20K TPD |
| `aion-labs/aion-3.0-mini`        | 128K    | 32K        | Text (reasoning) | 15 RPM, 20K TPD |

### [Cohere](https://go.manifest.build/cohere) 🇨🇦

Free "Trial" API key, no credit card. 1,000 API calls/month. Non-commercial use only.

Native API base URL: `https://api.cohere.com/v2`

OpenAI-compatible base URL: `https://api.cohere.ai/compatibility/v1`

| Model Name          | Context | Max Output | Modality         | Rate Limit |
| ------------------- | ------- | ---------- | ---------------- | ---------- |
| Command A+ (218B)   | 128K    | 64K        | Text + Image     | 20 RPM     |
| Command A (111B)    | 256K    | 8K         | Text             | 20 RPM     |
| Command R+          | 128K    | 4K         | Text             | 20 RPM     |
| Command R           | 128K    | 4K         | Text             | 20 RPM     |
| Command R7B         | 128K    | 4K         | Text             | 20 RPM     |
| Command A Reasoning | 256K    | 32K        | Text (reasoning) | 20 RPM     |
| Command A Translate | 8K      | 8K         | Text             | 20 RPM     |
| Command A Vision    | 128K    | 8K         | Text + Image     | 20 RPM     |
| Command R7B Arabic  | 128K    | ~4K        | Text             | 20 RPM     |
| Aya Expanse 32B     | 128K    | 4K         | Text             | 20 RPM     |
| Aya Vision 32B      | 16K     | 4K         | Text + Image     | 20 RPM     |

### [Google Gemini](https://go.manifest.build/google-gemini) 🇺🇸

Free tier, no credit card. Free-tier prompts may be used by Google to improve products. [^1]

Native API base URL: `https://generativelanguage.googleapis.com/v1beta`

OpenAI-compatible base URL: `https://generativelanguage.googleapis.com/v1beta/openai/`

| Model Name            | Context | Max Output | Modality                     | Rate Limit |
| --------------------- | ------- | ---------- | ---------------------------- | ---------- |
| Gemini 3.8 Flash      | 1M      | 65K        | Text + Image + Audio + Video | —          |
| Gemini 3.6 Flash      | 1M      | 65K        | Text + Image + Audio + Video | —          |
| Gemini 3.5 Flash-Lite | 1M      | 65K        | Text + Image + Audio + Video | —          |
| Gemini 3.1 Flash-Lite | 1M      | 65K        | Text + Image + Audio + Video | —          |
| Gemini 2.5 Flash-Lite | 1M      | 65K        | Text + Image + Audio + Video | —          |
| Gemma 4 31B           | 256K    | 32K        | Text + Image                 | —          |
| Gemma 4 26B A4B       | 256K    | 32K        | Text + Image                 | —          |

### [Z AI (Zhipu AI)](https://go.manifest.build/z-ai-zhipu-ai) 🇨🇳

Permanent free models, no credit card required. [^12]

Base URL: `https://open.bigmodel.cn/api/paas/v4`

| Model Name                           | Context | Max Output | Modality         | Rate Limit           |
| ------------------------------------ | ------- | ---------- | ---------------- | -------------------- |
| GLM-4.7-Flash                        | 200K    | 128K       | Text (reasoning) | 1 concurrent request |
| GLM-4.5-Flash (retirement announced) | 128K    | 96K        | Text (reasoning) | 1 concurrent request |
| GLM-4.6V-Flash                       | 128K    | 32K        | Multimodal       | 1 concurrent request |

## Inference providers

Third-party platforms that host open-weight models from various sources.

### [AxForge](https://go.manifest.build/axforge) 🇮🇪

Permanent free tier: 3M tokens every 30 days, shared across models, after a card check (nothing charged). Open models hosted in the EU (Stockholm, Sweden). OpenAI SDK-compatible. [^16]

Base URL: `https://api.axforge.ai/v1`

| Model Name         | Context | Max Output | Modality      | Rate Limit                 |
| ------------------ | ------- | ---------- | ------------- | -------------------------- |
| qwen3.8-27b        | 262K    | 64K        | Text + Vision | 3M tokens/30 days (shared) |
| qwen3.8-flash-next | 500K    | 64K        | Text + Vision | 3M tokens/30 days (shared) |
| glm-5.3-flash      | 500K    | 64K        | Text + Vision | 3M tokens/30 days (shared) |
| mimo-v2.6-flash    | 262K    | 64K        | Text + Vision | 3M tokens/30 days (shared) |

### [CLōD](https://go.manifest.build/cl-d) 🇨🇦

Permanent free tier, no credit card: 50 requests and 200K tokens per day, shared across the free text models. Open models hosted on CLōD's own infrastructure. OpenAI SDK-compatible. [^20]

Base URL: `https://api.clod.io/v1`

| Model Name            | Context | Max Output | Modality         | Rate Limit                |
| --------------------- | ------- | ---------- | ---------------- | ------------------------- |
| `clod/gemma-4-31b-it` | 256K    | 2K         | Text + Image     | 50 RPD, 200K TPD (shared) |
| `clod/qwen3p5-9b`     | 262K    | 2K         | Text + Image     | 50 RPD, 200K TPD (shared) |
| `clod/trinity-mini`   | 128K    | 2K         | Text (reasoning) | 50 RPD, 200K TPD (shared) |

### [Cloudflare Workers AI](https://go.manifest.build/cloudflare-workers-ai) 🇺🇸

10,000 Neurons/day free, no credit card required. 60+ models available on the free tier. [^11]

Native API base URL: `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run`

OpenAI-compatible base URL: `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1`

| Model Name                                     | Context | Max Output        | Modality                       | Rate Limit               |
| ---------------------------------------------- | ------- | ----------------- | ------------------------------ | ------------------------ |
| `@cf/meta/llama-3.3-70b-instruct-fp8-fast`     | 24K     | Shared w/ context | Text                           | 10K neurons/day (shared) |
| `@cf/meta/llama-4-scout-17b-16e-instruct`      | 131K    | Shared w/ context | Multimodal                     | 10K neurons/day (shared) |
| `@cf/openai/gpt-oss-120b`                      | 128K    | Shared w/ context | Text                           | 10K neurons/day (shared) |
| `@cf/google/gemma-4-26b-a4b-it`                | 256K    | Shared w/ context | Text + Vision                  | 10K neurons/day (shared) |
| `@cf/zai-org/glm-4.7-flash`                    | 131K    | Shared w/ context | Text                           | 10K neurons/day (shared) |
| `@cf/mistralai/mistral-small-3.1-24b-instruct` | 128K    | Shared w/ context | Text + Vision                  | 10K neurons/day (shared) |
| + 55 more models                               | Varies  | Varies            | Text, Image, Audio, Embeddings | 10K neurons/day (shared) |

### [deRouter](https://go.manifest.build/derouter) 🇺🇸

Free messages with no key, no account and no card: 10 a day and 6 a minute per IP address, on the default model only, with answers up to 1,024 tokens. All visitors without a key share one daily budget, so the free messages can run out earlier. A router for about 560 models of other suppliers; the free model is an open-weight Gemma 4 31B build that deRouter pays Chutes to serve. OpenAI SDK-compatible. [^21]

Base URL: `https://api.derouter.app/v1`

| Model Name                             | Context | Max Output | Modality     | Rate Limit                                  |
| -------------------------------------- | ------- | ---------- | ------------ | ------------------------------------------- |
| `coder3101/gemma-4-31B-it-heretic-TEE` | 131K    | 1K         | Text + Image | 6 RPM, 10 RPD (per IP, shared daily budget) |

### [dl.new](https://go.manifest.build/dl-new) 🇺🇸

Permanent free tier, no credit card: 10M DeepSeek V4.1 Flash tokens/week (95.5% caching applied) with a GitHub sign-in (account-age check, one free account per person). Flat-rate router for coding agents; the same key works on OpenAI- and Anthropic-compatible endpoints. [^22]

Base URL: `https://api.dl.new/v1`

| Model Name                          | Context | Max Output | Modality         | Rate Limit      |
| ----------------------------------- | ------- | ---------- | ---------------- | --------------- |
| `deepseek/deepseek-v4.1-flash-1214` | 1M      | 65K        | Text (reasoning) | 10M tokens/week |

### [FLOPMesh](https://go.manifest.build/flopmesh) 🇺🇸

Free tier served across calibrated GPUs on the FLOP decentralized network. No credit card, phone, or email required — mint a key directly via `POST https://api.flopmesh.com/v1/free/keys` (up to 3 keys/24h per IP). 30 RPM and 4 concurrent requests per key. Model lineup follows live network capacity — current list at `/v1/models`.

Base URL: `https://api.flopmesh.com/v1`

| Model Name                  | Context | Max Output | Modality         | Rate Limit           |
| --------------------------- | ------- | ---------- | ---------------- | -------------------- |
| `qwen/qwen3-14b`            | 40K     | 32K        | Text (reasoning) | 30 RPM, 4 concurrent |
| `qwen/qwen3-32b-fp8`        | 16K     | 16K        | Text (reasoning) | 30 RPM, 4 concurrent |
| `qwen/qwen2.5-14b-instruct` | 32K     | 32K        | Text             | 30 RPM, 4 concurrent |
| `qwen/qwen3-4b`             | 40K     | 32K        | Text             | 30 RPM, 4 concurrent |

### [Gonka Broker](https://go.manifest.build/gonka-broker) 🇺🇸

Permanent free tier, no credit card required; phone verification required. ~1M tokens/month (shared, varies by model), resets monthly. Model lineup rotates with network governance — live list at /v1/models. [^14]

Base URL: `https://proxy.gonkabroker.com/v1`

| Model Name                           | Context | Max Output | Modality         | Rate Limit                                 |
| ------------------------------------ | ------- | ---------- | ---------------- | ------------------------------------------ |
| `MiniMaxAI/MiniMax-M2.7`             | 200K    | 16K        | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `deepseek-ai/DeepSeek-V4-Flash-0731` | 400K    | 16K        | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `zai-org/GLM-5.3-Flash`              | 400K    | 16K        | Text (reasoning) | ~1M tokens/month (shared, varies by model) |
| `BAAI/bge-m3`                        | 8K      | —          | Embeddings       | ~1M tokens/month (shared, varies by model) |

### [Groq](https://go.manifest.build/groq) 🇺🇸

Free tier, no credit card. Ultra-fast LPU inference. [^2]

Base URL: `https://api.groq.com/openai/v1`

| Model Name            | Context | Max Output | Modality     | Rate Limit                              |
| --------------------- | ------- | ---------- | ------------ | --------------------------------------- |
| `openai/gpt-oss-120b` | 131K    | 65K        | Text         | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |
| `openai/gpt-oss-20b`  | 131K    | 65K        | Text         | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |
| `qwen/qwen3.8-27b`    | 131K    | 16K        | Text + Image | 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD |

### [InferDex](https://go.manifest.build/inferdex) 🇺🇸

Permanent free models with no credit card required (email verification only). 100M tokens/day and 1 concurrent request on free models (3 concurrent after $5 deposit). OpenAI, Anthropic, and Gemini compatible API. [^23]

Base URL: `https://inferdex.dev/v1`

| Model Name                     | Context | Max Output | Modality         | Rate Limit             |
| ------------------------------ | ------- | ---------- | ---------------- | ---------------------- |
| `inferdex/muse-ember-1.1:free` | 1M      | 65K        | Text (reasoning) | 100M TPD, 1 concurrent |

### [Inpherio](https://go.manifest.build/inpherio) 🇬🇧

Permanent free tier, no credit card: an account with a verified email and two-factor sign-in (2FA) can call the models marked Free*, up to 25 free calls a day across them. A UK marketplace where independent hosts serve open models on their own GPUs and Macs. OpenAI SDK-compatible. [^18]

Base URL: `https://inpherio.co.uk/v1`

| Model Name      | Context | Max Output | Modality      | Rate Limit                        |
| --------------- | ------- | ---------- | ------------- | --------------------------------- |
| `gemma4:e4b`    | 131K    | 1K         | Text + Vision | 15 requests/hour, 25 RPD (shared) |
| `qwen3.5:2b`    | 262K    | 1K         | Text + Vision | 8 requests/hour, 25 RPD (shared)  |
| `qwen3.5:0.8b`  | 262K    | 600        | Text + Vision | 10 requests/hour, 25 RPD (shared) |
| `granite3.3:2b` | 131K    | 400        | Text          | 8 requests/hour, 25 RPD (shared)  |

### [Kilo Code](https://go.manifest.build/kilo-code) 🇺🇸

Free models with no credit card and no API key required. `kilo-auto/free` auto-router dynamically routes to models in the free pool. [^5]

Base URL: `https://api.kilo.ai/api/gateway`

| Model Name                                           | Context | Max Output | Modality    | Rate Limit |
| ---------------------------------------------------- | ------- | ---------- | ----------- | ---------- |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256K    | 65K        | Multimodal  | —          |
| `openrouter/free`                                    | Varies  | Varies     | Text        | —          |
| `nvidia/nemotron-3.5-lightning:free`                 | 1M      | 65K        | Text        | —          |
| `kilo-auto/free`                                     | 256K    | 32K        | Text        | —          |
| `nvidia/nemotron-3.5-super-vl:free`                  | 1M      | 131K       | Multimodal  | —          |
| `stealth/glyph-cluster`                              | 256K    | 256K       | Text (code) | —          |

### [LLM7.io](https://go.manifest.build/llm7-io) 🇬🇧

API gateway whose `turbo` models answer with no key and no account. LLM7 no longer documents this free access or its limits, so it can end without notice. [^10]

Base URL: `https://api.llm7.io/v1`

| Model Name    | Context | Max Output | Modality | Rate Limit    |
| ------------- | ------- | ---------- | -------- | ------------- |
| `gpt-oss:20b` | 128K    | —          | Text     | Not published |

### [ModelScope](https://go.manifest.build/modelscope) 🇨🇳

Free API-Inference for registered users. Requires Alibaba Cloud account binding + real-name verification. [^6]

Base URL: `https://api-inference.modelscope.cn/v1`

| Model Name                     | Context | Max Output | Modality  | Rate Limit                                 |
| ------------------------------ | ------- | ---------- | --------- | ------------------------------------------ |
| `Qwen/Qwen3.5-35B-A3B`         | 256K    | —          | Text      | 2,000 RPD total; <=500 RPD/model (dynamic) |
| `Qwen/Qwen3.5-27B`             | 256K    | —          | Text      | 2,000 RPD total; <=500 RPD/model (dynamic) |
| + API-Inference-enabled models | Varies  | Varies     | LLM, MLLM | Dynamic quotas + dynamic concurrency       |

### [NVIDIA NIM](https://go.manifest.build/nvidia-nim) 🇺🇸

Free with NVIDIA Developer Program membership. 100+ models. Rate-limited per model. [^15]

Base URL: `https://integrate.api.nvidia.com/v1`

| Model Name                          | Context | Max Output | Modality                               | Rate Limit |
| ----------------------------------- | ------- | ---------- | -------------------------------------- | ---------- |
| `nvidia/nemotron-3-ultra-550b-a55b` | 1M      | 262K       | Text                                   | —          |
| `moonshotai/kimi-k3.1-pro`          | —       | —          | Text                                   | —          |
| + 31 more models                    | Varies  | Varies     | Text, Image, Video, Speech, Embeddings | —          |

### [OpenRouter](https://go.manifest.build/openrouter) 🇺🇸

17 free models (marked with `:free` suffix). OpenAI SDK-compatible. [^4]

Base URL: `https://openrouter.ai/api/v1`

| Model Name                                           | Context | Max Output | Modality                     | Rate Limit     |
| ---------------------------------------------------- | ------- | ---------- | ---------------------------- | -------------- |
| `google/gemma-4-26b-a4b-it:free`                     | 262K    | 32K        | Text + Image + Video         | 20 RPM, 50 RPD |
| `google/gemma-4-31b-it:free`                         | 262K    | 32K        | Text + Image + Video         | 20 RPM, 50 RPD |
| `nvidia/nemotron-3.5-lightning:free`                 | 1M      | 65K        | Text                         | 20 RPM, 50 RPD |
| `nvidia/nemotron-3-ultra-550b-a55b:free`             | 1M      | 65K        | Text                         | 20 RPM, 50 RPD |
| `nvidia/nemotron-3.5-super-vl:free`                  | 1M      | 131K       | Text + Image + Video         | 20 RPM, 50 RPD |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256K    | 65K        | Text + Image + Audio + Video | 20 RPM, 50 RPD |

### [OVHcloud AI Endpoints](https://go.manifest.build/ovhcloud-ai-endpoints) 🇫🇷

Free anonymous tier (no API key, no signup): 2 RPM per IP per model. 20+ open-weight models hosted in EU. OpenAI SDK-compatible. [^7]

Base URL: `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1`

| Model Name                     | Context | Max Output | Modality      | Rate Limit        |
| ------------------------------ | ------- | ---------- | ------------- | ----------------- |
| Qwen3.5-397B-A17B              | 262K    | ~32K       | Text + Vision | 2 RPM (anonymous) |
| gpt-oss-120b                   | 131K    | ~32K       | Text          | 2 RPM (anonymous) |
| gpt-oss-20b                    | 131K    | ~8K        | Text          | 2 RPM (anonymous) |
| Meta-Llama-3_3-70B-Instruct    | 131K    | ~4K        | Text          | 2 RPM (anonymous) |
| Qwen3.8-27B                    | 262K    | —          | Text + Vision | 2 RPM (anonymous) |
| Qwen3.6-27B                    | 262K    | ~32K       | Text + Vision | 2 RPM (anonymous) |
| Qwen3.5-9B                     | 262K    | ~8K        | Text + Vision | 2 RPM (anonymous) |
| Qwen2.5-VL-72B-Instruct        | 32K     | ~8K        | Text + Vision | 2 RPM (anonymous) |
| Mistral-Small-3.2-24B-Instruct | 128K    | ~4K        | Text + Vision | 2 RPM (anonymous) |

### [Runcrate](https://go.manifest.build/runcrate) 🇺🇸

Free usage on five open models with a GitHub sign-in, no credit card required (the no-card free usage applies to GitHub sign-ins only; a Google sign-up needs a card on file). One allowance per GitHub account at least 30 days old, limited per week (resets every Monday). [^17]

Base URL: `https://api.runcrate.ai/v1`

| Model Name                        | Context | Max Output | Modality         | Rate Limit                |
| --------------------------------- | ------- | ---------- | ---------------- | ------------------------- |
| `deepseek-ai/DeepSeek-V4.1-Flash` | 1M      | 1M         | Text + Image     | Weekly allowance (shared) |
| `zai-org/GLM-5.3-Flash`           | 1M      | 1M         | Text + Image     | Weekly allowance (shared) |
| `zai-org/GLM-5.3`                 | 1M      | 1M         | Text (reasoning) | Weekly allowance (shared) |
| `Qwen/Qwen3.8-Flash`              | 1M      | 1M         | Text (reasoning) | Weekly allowance (shared) |
| `openai/gpt-oss-120b`             | 131K    | ~118K      | Text (reasoning) | Weekly allowance (shared) |

### [SiliconFlow](https://go.manifest.build/siliconflow) 🇨🇳

Permanently free models, no credit card required. Identity verification required. 100+ models in the catalog, most of them paid. [^9]

Base URL: `https://api.siliconflow.cn/v1`

| Model Name              | Context | Max Output | Modality | Rate Limit |
| ----------------------- | ------- | ---------- | -------- | ---------- |
| `tencent/Hunyuan-MT-7B` | —       | —          | Text     | —          |

### [Vaaya](https://go.manifest.build/vaaya) 🇺🇸

Permanent free tier, no credit card. 200,000 tokens/day and 30 RPM per account on open-weight models, plus 1,000,000 embedding tokens/day. Sign-up needs a GitHub account at least 90 days old. [^19]

Base URL: `https://vaaya.ai/api/llm/v1`

| Model Name                        | Context | Max Output | Modality         | Rate Limit                                 |
| --------------------------------- | ------- | ---------- | ---------------- | ------------------------------------------ |
| `openai/gpt-oss-120b:free`        | 131K    | 8K         | Text (reasoning) | 30 RPM, 200,000 TPD                        |
| `deepseek/deepseek-v4-flash:free` | 1M      | 8K         | Text (reasoning) | 30 RPM, 200,000 TPD                        |
| `google/gemma-4-26b-a4b-it:free`  | 262K    | 8K         | Text + Image     | 30 RPM, 200,000 TPD                        |
| `openai/gpt-oss-20b:free`         | 131K    | 8K         | Text (reasoning) | 30 RPM, 200,000 TPD                        |
| `qwen/qwen3-embedding-8b:free`    | 8K      | —          | Embeddings       | 30 RPM per account (shared), 1,000,000 TPD |

## Glossary

| Abbreviation | Meaning             |
| ------------ | ------------------- |
| **RPM**      | Requests per minute |
| **RPD**      | Requests per day    |
| **TPM**      | Tokens per minute   |
| **TPD**      | Tokens per day      |
| **RPS**      | Requests per second |

## Agent skill

[![skills.sh](https://skills.sh/b/mnfst/awesome-free-llm-apis)](https://skills.sh/mnfst/awesome-free-llm-apis)

This list ships as an agent skill. Your agent picks a free provider with you and sets up the key.

```bash
npx skills add mnfst/awesome-free-llm-apis
```

## Contributing

Know a free tier that's missing? Read the [contributing guide](contributing.md) and open a pull request.

[^1]: The Gemini API free tier is available to developers in the EU, UK, and Switzerland; the [available regions](https://ai.google.dev/gemini-api/docs/available-regions) page lists these regions. The [terms](https://ai.google.dev/gemini-api/terms) still require you to use only Paid Services when you make an API Client available to users in the European Economic Area, Switzerland, or the UK. Google no longer publishes per-model free-tier rate limits; check your quotas in [AI Studio](https://aistudio.google.com/). Free-tier prompts may be used by Google to improve products, except for users in the EEA, Switzerland and the UK, where the paid-services data terms also govern the unpaid quota, so those prompts are not used to improve Google products. `gemini-3.1-flash-lite` is on the [deprecation schedule](https://ai.google.dev/gemini-api/docs/deprecations), with a shutdown date of May 7, 2027 and `gemini-3.5-flash-lite` as its replacement; the row stays because the model is live and free today.
[^2]: Groq shut down qwen/qwen3.6-27b on September 14, 2026 (replaced by qwen/qwen3.8-27b) and groq/compound and groq/compound-mini on September 21, 2026 ([deprecations](https://console.groq.com/docs/deprecations)). Free-plan limits vary by model; the chat models listed get 10 RPM, 100 RPD, 8,000 TPM, and 200,000 TPD on the official [Free Plan Limits](https://console.groq.com/docs/rate-limits) table. Exact organization limits are on the account limits page.
[^4]: Free models allow 20 requests per minute and 50 requests per day, counted across all free models. Accounts that bought at least 10 credits get 1,000 requests per day ([limits](https://openrouter.ai/docs/api-reference/limits)). OpenRouter also offers a [Free Models Router](https://openrouter.ai/docs/guides/routing/routers/free-router) (`openrouter/free`) and [model fallbacks](https://openrouter.ai/docs/guides/routing/model-fallbacks) for chaining models in priority order. Free providers may log prompts for training.
[^5]: Kilo Code's free pool changes frequently, and the /api/gateway/models catalog can lag what is actually served: probe results have confirmed models absent from the catalog still answering. Rows through liquid/lfm-2.5-2.6b:free answered a live request between 2026-08-19 and 2026-08-21; the rows after it were added on 2026-10-05, 2026-10-23 and 2026-10-25 from the catalog, where they are priced at $0, and have not been probed. Free models are reachable with no API key. They share a request allowance counted per IP, and Kilo no longer publishes its size ([usage and billing](https://kilo.ai/docs/gateway/usage-and-billing)). The kilo-auto/free router picks a model from the free pool, and Kilo's docs warn it "may route your requests to providers that log prompts and outputs". The NVIDIA free endpoints carry NVIDIA's own condition, quoted on Kilo's [models page](https://kilo.ai/docs/gateway/models-and-providers): "Trial use only - do not submit personal or confidential data. Your use is logged for security purposes and to improve NVIDIA products and services."
[^6]: API-Inference is free for registered users. Current published limits are 2,000 requests/day per user (total across models), with per-model daily quotas dynamically adjusted and capped at 500; concurrency is also dynamically rate-limited. Requires Alibaba Cloud account binding and real-name verification ([limits](https://modelscope.cn/docs/model-service/API-Inference/limits), [intro](https://modelscope.cn/docs/model-service/API-Inference/intro)). This entry is based on ModelScope's documentation. It cannot be tested from outside mainland China.
[^7]: OVHcloud AI Endpoints offers a permanent free anonymous tier (2 requests per minute per IP, per model) with no signup or API key required. Higher rate limits (400 RPM per Public Cloud project per model) require an API key and are billed pay-as-you-go per token; new Public Cloud accounts get up to $200 in free trial credits. Models are hosted in EU data centers. The catalog lists an end of life on November 4, 2026 for Mistral-Small-3.2-24B-Instruct-2506 and Mistral-Nemo-Instruct-2407.
[^9]: SiliconFlow requires real-name identity verification to use free models (effective May 15, 2026, per the [release notes](https://api-docs.siliconflow.cn/docs/release-notes/overview)). Verification supports mainland-Chinese documents; international users must contact support. This entry is based on SiliconFlow's [pricing page](https://siliconflow.cn/pricing), which marks these models free. It cannot be tested from outside mainland China.
[^10]: LLM7.io rotates its catalog frequently, so the model list changes between checks. Its docs no longer describe a free tier or publish rate limits, and the [model catalog](https://api.llm7.io/v1/models) lists per-token prices for `turbo` models, which apply to keys from dash.llm7.io. Requests with no key still answer on the `turbo` models: confirmed by live request on 2026-11-19 and checked daily since.
[^11]: The 10,000 free Neurons are shared across all Workers AI usage, not per model, and all limits reset daily at 00:00 UTC. Going over does not bill you, the request fails. Seven models are excluded from Workers Free billing and need the Workers Paid plan or prepaid AI Gateway credits: `@cf/moonshotai/kimi-k2.6`, `@cf/moonshotai/kimi-k2.7-code`, `@cf/zai-org/glm-5.2`, `@cf/zai-org/glm-5.3`, `@cf/zai-org/glm-5.3-flash`, `@cf/deepseek-ai/deepseek-v4-flash-0731`, `@cf/deepseek-ai/deepseek-v4-pro-0813` ([pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)).
[^12]: Registration accepts overseas phone numbers ([registration FAQ](https://docs.bigmodel.cn/cn/faq/registration-login.md)) and the chat API does not require real-name verification: 目前调用 API 并不强制要求实名认证 ([authentication FAQ](https://docs.bigmodel.cn/cn/faq/authentication-issues.md)). The Batch API does require it ([batch FAQ](https://docs.bigmodel.cn/cn/faq/batch-api-issues.md)). The same free models are served from the international platform at `https://api.z.ai/api/paas/v4` ([endpoint](https://docs.z.ai/guides/develop/http/introduction)), where GLM-4.7-Flash, GLM-4.5-Flash and GLM-4.6V-Flash are all priced Free ([pricing](https://docs.z.ai/guides/overview/pricing.md)). Z AI has announced that GLM-4.5-Flash will be retired and its requests auto-routed to GLM-4.7-Flash ([model page](https://docs.bigmodel.cn/cn/guide/models/free/glm-4.5-flash.md)); the announced date has already passed while the model is still catalogued and still priced Free, so treat that row as living on borrowed time.
[^14]: The free grant is issued only after SMS verification with a real (non-VoIP) phone number, one grant per number ([billing docs](https://docs.gonkabroker.com/guides/billing-and-deposits/)). Unused free tokens do not carry over to the next month. The grant is sized as at least 1M tokens of the most expensive model; cheaper models stretch further (e.g. ~6M tokens for BGE-M3) ([free tier page](https://gonkabroker.com/free-llm-api/)). While running on free-tier funds only, requests are capped at a lower rate; the current cap is returned as `maxRpm` by `/test-auth` ([limits](https://docs.gonkabroker.com/reference/limits-and-quotas/)).
[^15]: NVIDIA does not publish a public RPM/RPD table for hosted NIM endpoints. The official FAQ says the rate of requests varies per model and may vary with the number of concurrent users, and that you should check your account at build.nvidia.com ([NIM FAQ](https://forums.developer.nvidia.com/t/nvidia-nim-faq/300317)). Hosted endpoints are for prototyping, research, development, and testing; production use requires an NVIDIA AI Enterprise license.
[^16]: AxForge's free tier: every new account gets 3M tokens every 30 days, counted across all its serverless models, after a card check: a card is required but nothing is charged ([pricing](https://axforge.ai/pricing/)). After that, calls are paid from a prepaid balance. `qwen3.8-27b` serves up to 16 concurrent sequences, then requests queue. Hosted on AxForge's own hardware in Stockholm, Sweden; prompts and completions are not stored, not logged and never used for training.
[^17]: Runcrate's free usage is the workspace's: every key and member of the workspace shares it. It is counted by the week, which resets every Monday, and free requests stop until it resets when it runs out. The API keys page shows how much is used and when it resets. The no-card free usage applies to GitHub sign-ins only; with a Google sign-up a card on file is needed to use free models. Past the free usage, requests stop unless the workspace has added credit. Details on the [free inference page](https://www.runcrate.ai/inference/free).
[^18]: Inpherio's free use: an account needs a verified email address and two-factor sign-in (2FA); no card or credit (accounts that have topped up don't need 2FA). Free use is for one account per person and one per device: email aliases count as the same address, disposable email sign-ups are refused, and accounts created from a VPN, cloud server or hosting network get no free models. Each free model has its own hourly limit and reply cap, shown on its model page; across all free models an account gets up to 25 free calls and 20,000 tokens a day, one free request at a time, with prompts up to about 4,000 tokens. While an account has credit, its free limits are 3 times larger. The limits are on the [free models page](https://inpherio.co.uk/free-models) and each model page (e.g. [gemma4:e4b](https://inpherio.co.uk/models/gemma4:e4b)); full rules in the [free usage terms](https://inpherio.co.uk/free-terms). Past a limit a call is billed at the model's listed price if the account has credit, and refused otherwise. Every free request is screened by a safety classifier first. Requests run on independent hosts' machines, so free models can be busy or briefly unavailable, and which models are free can change.
[^19]: The token allowance is counted per account across all free models and resets at midnight IST (18:30 UTC). `vaaya/free` points to `openai/gpt-oss-120b:free` and falls back to `deepseek/deepseek-v4-flash:free` when it is busy. Paid models on the same key (Claude, GPT, Gemini) need prepaid credit. Prompts are not used to train models ([free LLM API page](https://vaaya.ai/free-llm-api)). The same key also gets free embeddings (Qwen3 Embedding 8B, 1,000,000 tokens a day, separate from the chat allowance), speech (Kokoro 82M, 5,000 characters a day) and transcription (Whisper Large v3 Turbo, 30 minutes a day).
[^20]: CLōD's free allowance is shared across all free text models (marked Free on the [models page](https://app.clod.io/models)). Each free request is capped at 8,000 input and 2,000 output tokens, free requests are never charged, and past the limit the API returns an error rather than a paid response. The same key also gets 3 free videos and 5 free images a day, plus 5 free premium images per lifetime. Other models need prepaid credit, with top-ups from $5. Zero data retention and no training on customer data ([pricing](https://clod.io/pricing)).
[^21]: Send no Authorization header to use the free messages: a request with any other value than a deRouter key is refused with 401, and every other model answers that it needs a key. The day starts at 00:00 UTC, and `GET https://api.derouter.app/v1/anonymous` shows how many free messages are left. Web search is not part of the free use ([free use](https://derouter.app/docs#free)). If Chutes fails before the first word, deRouter answers with a backup model in this order: Dolphin Mistral 24B, Cydonia 24B, Mistral Small 3.2 24B, and names it in the `model` field of the answer ([backup models](https://derouter.app/docs#backup)). A new account gets $0.10 of credit once; all other use is paid in SOL or USDC at the supplier's price plus 5%. The [terms](https://derouter.app/terms) say that the free limits can change and that free use can end at any time.
[^22]: dl.new counts cached input at 2% of a token and fresh input and output in full; the 10M figure assumes a typical coding-agent session with 95.5% of input cached, so sessions with fewer cache hits get fewer tokens. The week resets every Monday at 00:00 UTC; when it is spent, requests pause until the reset, with no overage charges. An Anthropic-style endpoint is at `https://api.dl.new/anthropic` for Claude Code and the Anthropic SDK. Paid plans (from $3/month) add Kimi K3.1, Hy4 Flash and GLM 5.3 Flash. Details on the [free plan page](https://dl.new/free).
[^23]: The free model `inferdex/muse-ember-1.1:free` requires email verification and no credit card, with a 100,000,000 tokens/day allowance and 1 concurrent request (3 concurrent once account deposits reach $5). Promotional zero-cost models and 120+ pay-as-you-go marketplace models are also listed on the [models page](https://inferdex.dev/models). See the [documentation](https://inferdex.dev/docs) for OpenAI, Anthropic, and Gemini wire compatibility.
