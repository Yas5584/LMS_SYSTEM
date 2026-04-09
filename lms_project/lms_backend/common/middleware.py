from organizations.models import Organization


# class OrganizationMiddleware:
#     def __init__(self, get_response):
#         self.get_response = get_response

#     def __call__(self, request):
#         org_id = request.headers.get("X-ORG-ID")

#         if org_id:
#             try:
#                 request.org = Organization.objects.get(id=org_id)
#             except Organization.DoesNotExist:
#                 request.org = None
#         else:
#             request.org = None

#         return self.get_response(request)

from organizations.models import Organization


class OrganizationMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        org_id = request.headers.get("X-ORG-ID")

        # ✅ FIX: Handle null / undefined / empty
        if org_id and org_id != "null" and org_id != "undefined":
            try:
                request.org = Organization.objects.get(id=int(org_id))
            except (Organization.DoesNotExist, ValueError):
                request.org = None
        else:
            request.org = None

        return self.get_response(request)