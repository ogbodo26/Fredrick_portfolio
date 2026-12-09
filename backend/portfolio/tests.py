from django.test import TestCase
from rest_framework.test import APIClient

from .models import ContactMessage


class PortfolioApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_root_serves_the_frontend_application(self):
        response = self.client.get("/", secure=True)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "text/html")
        self.assertContains(response, '<div id="root"></div>')

    def test_page_routes_support_direct_navigation(self):
        for path in ("/about", "/work", "/experience", "/contact"):
            with self.subTest(path=path):
                response = self.client.get(path, secure=True)

                self.assertEqual(response.status_code, 200)
                self.assertContains(response, '<div id="root"></div>')

    def test_owner_portrait_is_served_as_an_image(self):
        response = self.client.get("/images/fredrick-ogbodo.png", secure=True)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "image/png")
        self.assertGreater(sum(map(len, response.streaming_content)), 0)

    def test_portfolio_endpoint_returns_profile_and_projects(self):
        response = self.client.get("/api/v1/portfolio/", secure=True)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["name"], "Fredrick Ogbodo Nnamdi")
        self.assertEqual(len(response.data["projects"]), 2)
        self.assertEqual(len(response.data["experience"]), 8)

    def test_contact_endpoint_saves_valid_submission(self):
        response = self.client.post(
            "/api/v1/contact/",
            {
                "name": "Ada Example",
                "email": "ada@example.com",
                "message": "I'd like to discuss a project.",
            },
            format="json",
            secure=True,
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_endpoint_rejects_invalid_email(self):
        response = self.client.post(
            "/api/v1/contact/",
            {"name": "Ada", "email": "not-an-email", "message": "Hello."},
            format="json",
            secure=True,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
