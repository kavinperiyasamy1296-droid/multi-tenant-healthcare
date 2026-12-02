from django.http import JsonResponse
from django.views.decorators.http import require_GET

@require_GET
def health(request):
    return JsonResponse({"status": "ok", "service": "healthcare-api"})

@require_GET
def tenant_info(request):
    tenant_id = request.headers.get("X-Tenant-ID", "default")
    if tenant_id not in {"default", "tenant_a", "tenant_b"}:
        return JsonResponse({"error": "Unknown demo tenant"}, status=400)
    return JsonResponse({
        "message": "Healthcare API is running",
        "tenant_id": tenant_id,
        "note": "Demo tenant header only; authentication and tenant authorization are not implemented."
    })
