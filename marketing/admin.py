from django.contrib import admin
from .models import MarketingRequest


@admin.register(MarketingRequest)
class MarketingRequestAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "page", "budget", "created_at", "handled")
    list_filter = ("page", "budget", "handled", "created_at")
    list_editable = ("handled",)
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)