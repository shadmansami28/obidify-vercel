from django.urls import path
from . import views

app_name = "software"

urlpatterns = [
    path("custom-software/", views.custom_software, name="custom_software"),
    path("web-applications/", views.web_applications, name="web_applications"),
    path("saas-development/", views.saas_development, name="saas_development"),
    path("api-integration/", views.api_integration, name="api_integration"),
]