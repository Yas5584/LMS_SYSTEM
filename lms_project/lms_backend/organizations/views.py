from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Organization, Membership


class CreateOrganizationView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        name = request.data.get("name")

        org = Organization.objects.create(
            name=name,
            created_by=request.user
        )

        Membership.objects.create(
            user=request.user,
            organization=org,
            role="OWNER"
        )

        return Response({"message": "Organization created"})