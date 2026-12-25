from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import MarketingRequestForm


def _render_page(request, slug, template):
    if request.method == "POST":
        form = MarketingRequestForm(request.POST)
        if form.is_valid():
            obj = form.save(commit=False)
            obj.page = slug
            obj.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = MarketingRequestForm()
    return render(request, template, {"form": form})


def seo(request):
    return _render_page(request, "seo", "marketing/seo.html")


def google_ads(request):
    return _render_page(request, "google-ads", "marketing/google_ads.html")


def meta_ads(request):
    return _render_page(request, "meta-ads", "marketing/meta_ads.html")


def social_media(request):
    return _render_page(request, "social-media-marketing", "marketing/social_media.html")


def email_marketing(request):
    return _render_page(request, "email-marketing", "marketing/email_marketing.html")