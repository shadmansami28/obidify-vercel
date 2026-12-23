from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import ServiceRequestForm


def _render_page(request, slug, template):
    if request.method == "POST":
        form = ServiceRequestForm(request.POST)
        if form.is_valid():
            obj = form.save(commit=False)
            obj.page = slug
            obj.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = ServiceRequestForm()
    return render(request, template, {"form": form})


def custom_software(request):
    return _render_page(request, "custom-software", "software/custom_software.html")


def web_applications(request):
    return _render_page(request, "web-applications", "software/web_applications.html")


def saas_development(request):
    return _render_page(request, "saas-development", "software/saas_development.html")


def api_integration(request):
    return _render_page(request, "api-integration", "software/api_integration.html")