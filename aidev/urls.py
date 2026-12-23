from django.urls import path
from . import views

app_name = "aidev"

urlpatterns = [
    path("ai-chatbots/", views.ai_chatbots, name="ai_chatbots"),
    path("ai-agents/", views.ai_agents, name="ai_agents"),
    path("llm-app-development/", views.llm_app_development, name="llm_app_development"),
    path("computer-vision/", views.computer_vision, name="computer_vision"),
]