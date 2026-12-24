from django.db import models
from software.models import ServiceRequest


class WebDevRequest(models.Model):
    PAGES = [
        ("wordpress", "WordPress"),
        ("shopify-ecommerce", "Shopify & eCommerce"),
        ("webflow-framer", "Webflow & Framer"),
        ("website-redesign", "Website Redesign"),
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