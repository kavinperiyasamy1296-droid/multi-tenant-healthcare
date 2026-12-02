from django.utils.deprecation import MiddlewareMixin

class TenantHeaderMiddleware(MiddlewareMixin):
    \"\"\"Demo only: reads tenant ID from a header. Never trust this for real authorization.\"\"\"
    def process_request(self, request):
        request.tenant_id = request.headers.get("X-Tenant-ID", "default")
