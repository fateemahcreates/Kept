
from rest_framework import generics, permissions

from .models import Theme
from .serializers import ThemeSerializer


class ThemeListAPIView(generics.ListAPIView):
    queryset = Theme.objects.all()
    serializer_class = ThemeSerializer
    permission_classes = [permissions.IsAuthenticated]
