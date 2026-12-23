from django.db import models
from software.models import ServiceRequest


class AIRequest(models.Model):
    PAGES = [
        ("ai-chatbots", "AI Chatbots"),
        ("ai-agents", "AI Agents"),
        ("llm-app-development", "LLM App Development"),
        ("computer-vision", "Computer Vision"),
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