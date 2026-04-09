from django.urls import path
from .views import DemoRequestCreateView

urlpatterns = [
    path('demo-request/', DemoRequestCreateView.as_view(), name='demo-request-create'),
]
