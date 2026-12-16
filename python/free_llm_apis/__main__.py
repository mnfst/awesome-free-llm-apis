import argparse
import json

from . import find, models, providers


def main():
	parser = argparse.ArgumentParser(
		prog="free-llm-apis",
		description="List LLM APIs with a permanent free tier.",
	)
	parser.add_argument("search", nargs="?", help="filter models by provider, id or modality")
	parser.add_argument("--providers", action="store_true", help="list providers instead of models")
	parser.add_argument("--latest", action="store_true", help="read the current list from GitHub")
	parser.add_argument("--json", action="store_true", help="print JSON")
	args = parser.parse_args()

	if args.providers:
		rows = [
			{"provider": p["name"], "baseUrl": p.get("baseUrl"), "keyUrl": p.get("url"), "models": len(p.get("models", []))}
			for p in providers(args.latest)
		]
		columns = ["provider", "models", "baseUrl"]
	else:
		rows = find(args.search, args.latest) if args.search else models(args.latest)
		columns = ["provider", "id", "context", "rateLimit"]

	if args.json:
		print(json.dumps(rows, indent=2, ensure_ascii=False))
		return
	for row in rows:
		print("\t".join(str(row.get(column, "")) for column in columns))


if __name__ == "__main__":
	main()
