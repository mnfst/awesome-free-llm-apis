# seven-agent research workforce — prototype

this is an ADDITION to your fork of mnfst/awesome-free-llm-apis. the original catalogue files are unchanged.

## what is implemented

seven distinct employees: ceo, researcher, developer, designer, legal, marketing and finance. each has its own role prompt and an initial assignment.

features:
- durable sqlite task queue and per-role result memory
- shared provider-catalogue search against the fork's data.json
- official-source research reader with a tight HTTPS host allowlist and no redirects
- internal employee-to-employee delegation (max 2 per task, depth 2, 100-task lifetime cap)
- one openai-compatible cloud-model adapter with explicit approval gate
- local read-only employee dashboard
- CLI to start, inspect, pause or queue tasks
- no package installation required (python 3.11 or newer)

NOT implemented: unattended cloud hosting, discord, telegram, open-ended browser access, code execution, autonomous publishing, autonomous software deployment, customer communication, automatic income, or per-provider token billing checks. the llm can propose code but never runs it.

## first run — safe, no API calls

run from repository root:

    python -m workforce init
    python -m workforce status
    python -m workforce dashboard

open http://127.0.0.1:8765/ to see the seven workers and queued tasks. the dashboard never calls an AI.

## enable real agent work

the repository lists possible free models but DOES NOT verify commercial rights or your age/region eligibility. check the chosen model provider's official terms and quotas. do not paste secret keys into GitHub or chats.

set these ENVIRONMENT VARIABLES locally (using Windows PowerShell, CMD or a local ignored config):

    LLM_BASE_URL=https://oai.endpoints.kepler.ai.cloud.ovh.net/v1
    LLM_MODEL=gpt-oss-20b
    LLM_API_KEY=
    LLM_APPROVED_FOR_USE=yes

the endpoint/model is an illustrative candidate, NOT verified to work currently or to permit your intended commercial use. use a confirmed free-tier model on one of the allowlisted hosts. no payments or paid fallback are built into the app. verifying usage rights is required before enabling.

then, from the repository root:

    python -m workforce run --once
    python -m workforce results
    python -m workforce run --max-tasks 7

one call runs one queue item and can cause multiple LLM requests (up to five). work is sequential; consecutive model requests are spaced at least 35 seconds by default to respect conservative anonymous-tier limits. providers may still impose stricter limits. no automatic retry after API errors.

other commands:

    python -m workforce add researcher "verify the official commercial terms for groq's free API"
    python -m workforce stopall
    python -m workforce resume

stopall prevents any new model request after the current in-flight one; resume only clears the stop marker. the app is NOT an always-on service: running a CLI command, or explicitly deploying a reviewed scheduler, is necessary.

## privacy, safety and tests

local database is in workforce/.state/tasks.sqlite3, excluded by workforce/.gitignore. no secrets or personal files should be shared with these models. developer and designer output proposals only; nothing is executed or published automatically. official-source fetching is constrained; responses can contain untrusted text.

the prototype has not been security-audited or end-to-end tested against a live provider. no assertion of legal or commercial eligibility is made. if the model fails to emit valid JSON, its task can become incomplete; review results.

run tests:

    python -m unittest discover -s workforce/tests -v

this is a runnable foundation for seven AI employees, NOT a completed autonomous company.
