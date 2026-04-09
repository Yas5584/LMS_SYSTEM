from django.db import models

class DemoRequest(models.Model):
    role = models.CharField(max_length=100)
    interest = models.CharField(max_length=200)
    enrollment_capacity = models.CharField(max_length=50)
    email = models.EmailField()
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    organization_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    state_region = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name} - {self.organization_name}"

