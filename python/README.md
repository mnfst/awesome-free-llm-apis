# free-llm-apis

LLM APIs with a permanent free tier, as Python data and a command line tool.

The data is the [Awesome Free LLM APIs](https://github.com/mnfst/awesome-free-llm-apis) list: providers, models, context windows, rate limits and OpenAI-compatible base URLs. Trial credits and time-limited promos are not listed.

## Install

```bash
pip install free-llm-apis
```

## Command line

```bash
free-llm-apis                 # every free model
free-llm-apis groq            # models whose provider, id or modality contains "groq"
free-llm-apis --providers     # providers and their base URLs
free-llm-apis vision --json   # JSON output
free-llm-apis --latest        # read the current list from GitHub
```

## Python

```python
import free_llm_apis

for provider in free_llm_apis.providers():
    print(provider["name"], provider["baseUrl"])

rows = free_llm_apis.find("gemini")
print(rows[0]["id"], rows[0]["rateLimit"])
```

The package ships a copy of the list. `latest=True` reads the current `data.json` from GitHub and falls back to the bundled copy.

## License

CC0-1.0. Limits change often: check the provider's own page before you rely on a number.
