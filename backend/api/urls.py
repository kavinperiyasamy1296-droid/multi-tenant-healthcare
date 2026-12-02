from django.urls import path
from .views import health, tenant_info

urlpatterns = [
    path("health/", health, name="health"),
    path("tenant/", tenant_info, name="tenant-info"),
]
