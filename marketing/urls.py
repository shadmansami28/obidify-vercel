from django.urls import path
from . import views

app_name = "marketing"

urlpatterns = [
    path("seo/", views.seo, name="seo"),
    path("google-ads/", views.google_ads, name="google_ads"),
    path("meta-ads/", views.meta_ads, name="meta_ads"),
    path("social-media-marketing/", views.social_media, name="social_media"),
    path("email-marketing/", views.email_marketing, name="email_marketing"),
]