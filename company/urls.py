from django.urls import path
from . import views

app_name = "company"

urlpatterns = [
    path("about/", views.about, name="about"),
    path("resources/", views.resources, name="resources"),
    path("resources/<slug:slug>/", views.resource_detail, name="resource_detail"),
    path("subscribe/", views.subscribe, name="subscribe"),
    path("contact/", views.contact, name="contact"),
    path("work/", views.work, name="work"),
]