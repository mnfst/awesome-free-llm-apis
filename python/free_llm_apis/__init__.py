"""LLM APIs with a permanent free tier.

The data comes from https://github.com/mnfst/awesome-free-llm-apis.
"""

import json
import urllib.request
from importlib import resources

__all__ = ["load", "providers", "models", "find", "SOURCE_URL"]

SOURCE_URL = "https://raw.githubusercontent.com/mnfst/awesome-free-llm-apis/main/data.json"


def load(latest=False, timeout=10):
	"""Return the full data set.

	The package ships a copy of the list. Pass ``latest=True`` to read the
	current list from GitHub instead; the bundled copy is used if that fails.
	"""
	if latest:
		try:
			with urllib.request.urlopen(SOURCE_URL, timeout=timeout) as response:
				return json.load(response)
		except (OSError, ValueError):
			pass
	text = resources.files(__name__).joinpath("data.json").read_text(encoding="utf-8")
	return json.loads(text)


def providers(latest=False):
	"""Return the list of providers, each with its models."""
	return load(latest)["providers"]


def models(latest=False):
	"""Return one row per model, with the provider name and base URL."""
	rows = []
	for provider in providers(latest):
		for model in provider.get("models", []):
			rows.append({
				"provider": provider["name"],
				"baseUrl": provider.get("baseUrl"),
				**model,
			})
	return rows


def find(text, latest=False):
	"""Return the model rows whose provider, id or modality contains ``text``."""
	needle = text.lower()
	return [
		row for row in models(latest)
		if needle in " ".join(str(row.get(key, "")) for key in ("provider", "id", "name", "modality")).lower()
	]
