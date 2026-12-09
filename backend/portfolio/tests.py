from django.test import TestCase
from rest_framework.test import APIClient

from .models import ContactMessage


class PortfolioApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_portfolio_endpoint_returns_profile_and_projects(self):
        response = self.client.get("/api/portfolio/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["name"], "Fredrick Ogbodo Nnamdi")
        self.assertEqual(len(response.data["projects"]), 2)
        self.assertEqual(len(response.data["experience"]), 8)

    def test_contact_endpoint_saves_valid_submission(self):
        response = self.client.post(
            "/api/contact/",
            {
                "name": "Ada Example",
                "email": "ada@example.com",
                "message": "I'd like to discuss a project.",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_endpoint_rejects_invalid_email(self):
        response = self.client.post(
            "/api/contact/",
            {"name": "Ada", "email": "not-an-email", "message": "Hello."},
            format="json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)
