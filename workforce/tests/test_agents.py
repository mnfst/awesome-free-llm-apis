import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from workforce import agents

class WorkforceTests(unittest.TestCase):
    def test_seven_distinct_roles(self):
        self.assertEqual(len(agents.ROLES), 7)
        self.assertEqual(set(agents.ROLES), set(agents.START))

    def test_no_arbitrary_network_reads(self):
        for url in ("http://en.wikipedia.org", "https://127.0.0.1/",
                    "https://example.com/", "https://169.254.169.254/"):
            self.assertIn("blocked", agents.docs(url))

    def test_approval_is_required(self):
        with patch.dict("os.environ", {"LLM_APPROVED_FOR_USE": "no"}):
            with self.assertRaises(RuntimeError):
                agents.config()

    def test_init_idempotent(self):
        with tempfile.TemporaryDirectory() as tmp:
            with patch.object(agents, "STATE", Path(tmp)), patch.object(
                    agents, "DB", Path(tmp) / "db.sqlite3"):
                con = agents.db()
                self.assertEqual(len(agents.init(con)), 7)
                self.assertEqual(agents.init(con), [])
                self.assertEqual(len(agents.task_rows(con)), 7)
                con.close()

    def test_only_allowed_json_actions(self):
        self.assertEqual(agents.action_json('{"action":"finish","result":"ok"}')["result"], "ok")
        with self.assertRaises(ValueError):
            agents.action_json('{"action":"shell","command":"rm -rf /"}')

if __name__ == "__main__":
    unittest.main()
