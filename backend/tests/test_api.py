import unittest

from fastapi.testclient import TestClient

from app.main import app


class DemoApiTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health(self):
        response = self.client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})

    def test_all_project_endpoints_explicitly_report_pending(self):
        for project_id in ("hospital", "herbs", "commerce", "enterprise", "research"):
            with self.subTest(project_id=project_id):
                response = self.client.post(f"/api/projects/{project_id}/demo", json={"input": "测试问题"})
                self.assertEqual(response.status_code, 501)
                self.assertEqual(response.json()["detail"]["project_id"], project_id)
                self.assertEqual(response.json()["detail"]["code"], "DEMO_NOT_IMPLEMENTED")

    def test_invalid_inputs(self):
        for payload in ({}, {"input": ""}, {"input": "   "}, {"input": "a" * 4001}, {"input": 123}):
            with self.subTest(payload_type=type(payload.get("input"))):
                self.assertEqual(self.client.post("/api/projects/hospital/demo", json=payload).status_code, 422)

    def test_unknown_project_is_not_found(self):
        self.assertEqual(self.client.post("/api/projects/unknown/demo", json={"input": "测试"}).status_code, 404)

    def test_cors_preflight(self):
        response = self.client.options("/api/projects/hospital/demo", headers={
            "Origin": "https://wangyuchang.icu",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["access-control-allow-origin"], "https://wangyuchang.icu")

    def test_unapproved_origin(self):
        response = self.client.options("/api/projects/hospital/demo", headers={
            "Origin": "https://example.com",
            "Access-Control-Request-Method": "POST",
        })
        self.assertNotIn("access-control-allow-origin", response.headers)

    def test_openapi_includes_each_demo_contract(self):
        paths = self.client.get("/api/openapi.json").json()["paths"]
        for project_id in ("hospital", "herbs", "commerce", "enterprise", "research"):
            endpoint = paths[f"/api/projects/{project_id}/demo"]["post"]
            self.assertIn("501", endpoint["responses"])
            self.assertIn("requestBody", endpoint)


if __name__ == "__main__":
    unittest.main()
