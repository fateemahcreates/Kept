
from django.urls import path

from .views import ThemeListAPIView


urlpatterns = [
    path("themes/", ThemeListAPIView.as_view(), name="theme-list"),
]
