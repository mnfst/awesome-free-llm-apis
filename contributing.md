# Contributing

Thanks for wanting to add to this list!

## How the repo works

`README.md` and the Claude skill's reference files (`free-llm-apis/references/*.md`, plus the provider list in `free-llm-apis/SKILL.md`) are generated from `data.json` by CI. Do not edit them directly; pull requests that only change generated files will be asked to move the change to `data.json`.

To preview locally (Node 20+, no dependencies):

```bash
npm run generate
```

If you add a new provider, also add its env var name (and OpenAI-compatible base URL, if it differs from `baseUrl`) to the `SETUP` map in `scripts/provider-setup.js`.

## Adding a provider

Open a pull request that adds an entry to `data.json`. Your entry should include:

- Provider name and a link to their API key or signup page (`name`, `url`).
- Country flag for where they're headquartered (`country`, `flag`).
- The base URL of the API (`baseUrl`).
- A short factual description stating the free tier and whether a credit card is required (`description`).
- A models array with model id, name, context, max output, modality, and rate limit for each notable model.
- A link in the PR description to the official docs that confirm the free tier and its limits.

## What counts

- Permanent free tiers only. No trial credits, no time-limited promotions, no "free for 90 days."
- No credit card required to sign up.
- The provider must offer a REST API for text/LLM inference (not just a playground or chat UI).
- Each free model is open-weight, trained by the provider, or resold under an agreement the provider states.
- Requests and responses are left untouched: no ads, no sponsored content.

These are fine and never count against an entry: a free tier that can end without notice (the entry leaves the list when it does), non-commercial or other usage restrictions, and models served on a decentralized network.

## What doesn't count

- "$X in free credits" that expire.
- Free tiers that require a credit card on file.
- Providers that only offer free access through a web UI, not an API.
- Services that give away closed frontier models (Claude, GPT, Gemini, Grok) with no stated agreement, and gateways that only relay other vendors' free tiers.
- Services that inject ads or sponsored offers into the conversation.

## How a pull request ends

A pull request that adds a provider gets one answer: merged, or closed with the reason and the page it comes from. Keep it to `data.json`, plus one line in `scripts/provider-setup.js` if the provider needs one.

## Format

Follow the structure of the existing entries in `data.json`: same fields, same notation for sizes (`128K`, `1M`, `~32K`) and rate limits (`30 RPM, 14,400 RPD`), conditions in a numbered footnote.
