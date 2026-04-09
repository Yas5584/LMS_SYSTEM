from rest_framework.permissions import BasePermission
from organizations.models import Membership


class IsOwner(BasePermission):
    def has_permission(self, request, view):
        return Membership.objects.filter(
            user=request.user,
            organization=request.org,
            role="OWNER"
        ).exists()


class IsTeacher(BasePermission):
    def has_permission(self, request, view):
        return Membership.objects.filter(
            user=request.user,
            organization=request.org,
            role="TEACHER"
        ).exists()