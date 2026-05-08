from django.urls import path
from .views import stream_ai

urlpatterns = [
    path("stream-ai/", stream_ai),
]