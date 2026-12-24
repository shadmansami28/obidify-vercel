from django.urls import path
from . import views

app_name = "webdev"

urlpatterns = [
    path("wordpress/", views.wordpress, name="wordpress"),
    path("shopify-ecommerce/", views.shopify_ecommerce, name="shopify_ecommerce"),
    path("webflow-framer/", views.webflow_framer, name="webflow_framer"),
    path("website-redesign/", views.website_redesign, name="website_redesign"),
]