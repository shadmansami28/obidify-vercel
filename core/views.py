from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import InquiryForm


def home(request):
    if request.method == "POST":
        form = InquiryForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Thanks! We received your request and will reply within 48 hours.")
            return redirect("/#contact")
        messages.error(request, "Please fix the highlighted fields and send again.")
    else:
        form = InquiryForm()
    return render(request, "home.html", {"form": form})