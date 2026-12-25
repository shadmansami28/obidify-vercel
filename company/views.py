from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.views.decorators.http import require_POST

from .forms import ContactForm, SubscribeForm
from .models import Project, Resource, Subscriber, TeamMember


def about(request):
    team = TeamMember.objects.filter(is_active=True)
    return render(request, "company/about.html", {"team": team})


def resources(request):
    current = request.GET.get("category", "")
    items = Resource.objects.filter(published=True)
    if current in dict(Resource.CATEGORIES):
        items = items.filter(category=current)
    else:
        current = ""
    return render(request, "company/resources.html", {
        "items": items,
        "categories": Resource.CATEGORIES,
        "current": current,
        "form": SubscribeForm(),
    })


def resource_detail(request, slug):
    item = get_object_or_404(Resource, slug=slug, published=True)
    related = Resource.objects.filter(published=True, category=item.category).exclude(pk=item.pk)[:3]
    return render(request, "company/resource_detail.html", {"item": item, "related": related})


@require_POST
def subscribe(request):
    form = SubscribeForm(request.POST)
    if form.is_valid():
        Subscriber.objects.get_or_create(email=form.cleaned_data["email"].lower())
        messages.success(request, "You are subscribed. Thank you!")
    else:
        messages.error(request, "Please enter a valid email address.")
    return redirect(reverse("company:resources") + "#newsletter")


def contact(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Thanks! Your message is in. We will reply within 48 hours.")
            return redirect(f"{request.path}#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = ContactForm()
    return render(request, "company/contact.html", {"form": form})


def work(request):
    projects = Project.objects.filter(published=True)
    techs = sorted({t for p in projects for t in p.tech_list}, key=str.lower)
    projects = Project.objects.filter(published=True).prefetch_related("images")
    return render(request, "company/work.html", {"projects": projects, "techs": techs})