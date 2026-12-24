from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import WebDevRequestForm


def _render_page(request, slug, template):
    if request.method == "POST":
        form = WebDevRequestForm(request.POST)
        if form.is_valid():
            obj = form.save(commit=False)
            obj.page = slug
            obj.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = WebDevRequestForm()
    return render(request, template, {"form": form})


def wordpress(request):
    return _render_page(request, "wordpress", "webdev/wordpress.html")


def shopify_ecommerce(request):
    return _render_page(request, "shopify-ecommerce", "webdev/shopify_ecommerce.html")


def webflow_framer(request):
    return _render_page(request, "webflow-framer", "webdev/webflow_framer.html")


def website_redesign(request):
    return _render_page(request, "website-redesign", "webdev/website_redesign.html")