from django.db import models


class ServiceRequest(models.Model):
    PAGES = [
        ("custom-software", "Custom Software"),
        ("web-applications", "Web Applications"),
        ("saas-development", "SaaS Development"),
        ("api-integration", "API Integration"),
    ]
    BUDGETS = [
        ("<2k", "Under $2,000"),
        ("2-5k", "$2,000 – $5,000"),
        ("5-15k", "$5,000 – $15,000"),
        ("15k+", "$15,000+"),
        ("unsure", "Not sure yet"),
    ]
    page = models.CharField(max_length=30, choices=PAGES)
    name = models.CharField(max_length=120)
    email = models.EmailField()
    budget = models.CharField(max_length=10, choices=BUDGETS)
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} – {self.get_page_display()}"