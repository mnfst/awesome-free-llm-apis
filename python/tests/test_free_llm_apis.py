"""Checks the packaged data.json and the command line tool."""

import json
import subprocess
import sys
import unittest

import free_llm_apis


class TestData(unittest.TestCase):
	def test_every_provider_has_models(self):
		providers = free_llm_apis.providers()
		self.assertGreater(len(providers), 10)
		for provider in providers:
			self.assertTrue(provider["models"], provider["name"])

	def test_models_flatten_with_provider_and_base_url(self):
		rows = free_llm_apis.models()
		self.assertTrue(rows)
		for row in rows:
			self.assertIn("provider", row)
			self.assertIn("baseUrl", row)
			self.assertIn("id", row)

	def test_find_matches_provider_and_modality(self):
		self.assertTrue(free_llm_apis.find("groq"))
		self.assertTrue(free_llm_apis.find("vision"))
		self.assertEqual(free_llm_apis.find("no-such-provider-xyz"), [])

	def test_bundled_data_is_valid_json(self):
		data = free_llm_apis.load()
		json.dumps(data)  # raises if the bundled copy is broken
		self.assertIn("lastUpdated", data)


class TestCommandLine(unittest.TestCase):
	def run_cli(self, *args):
		return subprocess.run(
			[sys.executable, "-m", "free_llm_apis", *args],
			capture_output=True, text=True, check=True,
		).stdout

	def test_lists_providers(self):
		lines = self.run_cli("--providers").strip().splitlines()
		self.assertGreater(len(lines), 10)
		self.assertEqual(len(lines[0].split("\t")), 3)

	def test_json_output_parses(self):
		rows = json.loads(self.run_cli("groq", "--json"))
		self.assertTrue(rows)
		self.assertTrue(all(row["provider"] == "Groq" for row in rows))


if __name__ == "__main__":
	unittest.main()
