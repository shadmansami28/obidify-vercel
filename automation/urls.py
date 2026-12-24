from django.urls import path
from . import views

app_name = "automation"

urlpatterns = [
    path("workflow-automation/", views.workflow_automation, name="workflow_automation"),
    path("crm-email-automation/", views.crm_email_automation, name="crm_email_automation"),
    path("document-processing/", views.document_processing, name="document_processing"),
    path("business-automation/", views.business_automation, name="business_automation"),
]