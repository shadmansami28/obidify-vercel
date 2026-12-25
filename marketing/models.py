from django.db import models
from software.models import ServiceRequest


class MarketingRequest(models.Model):
    PAGES = [
        ("seo", "SEO"),
        ("google-ads", "Google Ads"),
        ("meta-ads", "Meta Ads"),
        ("social-media-marketing", "Social Media Marketing"),
        ("email-marketing", "Email Marketing"),
    ]
    page = models.CharField(max_length=30, choices=PAGES)
    name = models.CharField(max_length=120)
    email = models.EmailField()
    budget = models.CharField(max_length=10, choices=ServiceRequest.BUDGETS)
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} – {self.get_page_display()}"