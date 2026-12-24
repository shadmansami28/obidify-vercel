from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import AutomationRequestForm


def _render_page(request, slug, template):
    if request.method == "POST":
        form = AutomationRequestForm(request.POST)
        if form.is_valid():
            obj = form.save(commit=False)
            obj.page = slug
            obj.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = AutomationRequestForm()
    return render(request, template, {"form": form})


def workflow_automation(request):
    return _render_page(request, "workflow-automation", "automation/workflow_automation.html")


def crm_email_automation(request):
    return _render_page(request, "crm-email-automation", "automation/crm_email_automation.html")


def document_processing(request):
    return _render_page(request, "document-processing", "automation/document_processing.html")


def business_automation(request):
    return _render_page(request, "business-automation", "automation/business_automation.html")