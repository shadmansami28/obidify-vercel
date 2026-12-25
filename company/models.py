from django.db import models
from django.urls import reverse
from django.utils import timezone


class TeamMember(models.Model):
    name = models.CharField(max_length=80)
    role = models.CharField(max_length=80)
    bio = models.CharField(max_length=200, blank=True)
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers appear first")
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self):
        return f"{self.name} – {self.role}"

    @property
    def initials(self):
        return "".join(p[0] for p in self.name.split()[:2]).upper()


class ContactMessage(models.Model):
    TOPICS = [
        ("project", "Start a project"),
        ("quote", "Ask for a quote"),
        ("support", "Support"),
        ("partner", "Partnership"),
        ("other", "Something else"),
    ]
    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    topic = models.CharField(max_length=20, choices=TOPICS)
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} – {self.get_topic_display()}"


class Resource(models.Model):
    CATEGORIES = [
        ("guides", "Guides"),
        ("ai", "AI & Automation"),
        ("web", "Web & Software"),
        ("marketing", "Marketing"),
    ]
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=20, choices=CATEGORIES)
    summary = models.CharField(max_length=300)
    content = models.TextField(help_text="Separate paragraphs with a blank line.")
    read_minutes = models.PositiveSmallIntegerField(default=5)
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return reverse("company:resource_detail", args=[self.slug])


class Subscriber(models.Model):
    email = models.EmailField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.email


class Project(models.Model):
    name = models.CharField(max_length=120)
    image = models.ImageField(upload_to="projects/", help_text="Best size: 1600 x 1000 pixels (16:10). Keep it under 1 MB.")
    description = models.TextField(max_length=400, help_text="2 to 3 short sentences.")
    technologies = models.CharField(max_length=300, help_text="Separate with commas. Example: Django, React, PostgreSQL")
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers appear first. Projects with the same number show newest first.")
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.name

    @property
    def tech_list(self):
        return [t.strip() for t in self.technologies.split(",") if t.strip()]

class ProjectImage(models.Model):
    project = models.ForeignKey(Project, related_name="images", on_delete=models.CASCADE)
    image = models.ImageField(upload_to="projects/gallery/", help_text="Best size: 1600 x 1000 pixels (16:10). Keep it under 1 MB.")
    order = models.PositiveSmallIntegerField(default=0, help_text="Lower numbers appear first.")

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.project.name}, photo {self.pk}"