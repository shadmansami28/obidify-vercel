from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import AIRequestForm


def _render_page(request, slug, template):
    if request.method == "POST":
        form = AIRequestForm(request.POST)
        if form.is_valid():
            obj = form.save(commit=False)
            obj.page = slug
            obj.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = AIRequestForm()
    return render(request, template, {"form": form})


def ai_chatbots(request):
    return _render_page(request, "ai-chatbots", "aidev/ai_chatbots.html")


def ai_agents(request):
    return _render_page(request, "ai-agents", "aidev/ai_agents.html")


def llm_app_development(request):
    return _render_page(request, "llm-app-development", "aidev/llm_app_development.html")


def computer_vision(request):
    return _render_page(request, "computer-vision", "aidev/computer_vision.html")