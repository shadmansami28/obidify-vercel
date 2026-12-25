from django.contrib import admin
from django.utils.html import format_html

from .models import ContactMessage, Project, ProjectImage, Resource, Subscriber, TeamMember

class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 3
    fields = ("image", "preview", "order")
    readonly_fields = ("preview",)
    verbose_name = "extra photo"
    verbose_name_plural = "Extra photos (only shown in the details pop-up)"

    @admin.display(description="Preview")
    def preview(self, obj):
        if obj.pk and obj.image:
            return format_html('<img src="{}" style="width:96px;height:60px;object-fit:cover;border-radius:6px">', obj.image.url)
        return "–"
@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("thumb", "name", "order", "published", "created_at")
    list_display_links = ("thumb", "name")
    list_editable = ("order", "published")
    list_filter = ("published",)
    inlines = [ProjectImageInline]
    search_fields = ("name", "description", "technologies")
    readonly_fields = ("preview",)
    fields = ("name", "image", "preview", "description", "technologies", "order", "published")

    @admin.display(description="Image")
    def thumb(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="width:72px;height:45px;object-fit:cover;border-radius:6px">', obj.image.url)
        return "–"

    @admin.display(description="Preview")
    def preview(self, obj):
        if obj.pk and obj.image:
            return format_html('<img src="{}" style="max-width:360px;border-radius:8px">', obj.image.url)
        return "Upload an image and save to see a preview."


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ("name", "role", "order", "is_active")
    list_editable = ("order", "is_active")


@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "published", "created_at")
    list_filter = ("category", "published")
    list_editable = ("published",)
    search_fields = ("title", "summary", "content")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "topic", "created_at", "handled")
    list_filter = ("topic", "handled", "created_at")
    list_editable = ("handled",)
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)


@admin.register(Subscriber)
class SubscriberAdmin(admin.ModelAdmin):
    list_display = ("email", "created_at")
    search_fields = ("email",)