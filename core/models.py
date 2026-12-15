from django.db import models


class Inquiry(models.Model):
    SERVICES = [
        ("web", "Web development"),
        ("software", "Software development"),
        ("ai", "AI development"),
        ("automation", "AI automation"),
        ("marketing", "Digital marketing (SEO, Google Ads, Meta Ads)"),
        ("other", "Something else"),
    ]
    name = models.CharField(max_length=120)
    email = models.EmailField()
    service = models.CharField(max_length=20, choices=SERVICES)
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "inquiries"

    def __str__(self):
        return f"{self.name} – {self.get_service_display()}"