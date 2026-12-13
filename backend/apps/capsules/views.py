from rest_framework import permissions, viewsets

from .models import Capsule
from .serializers import CapsuleSerializer


class CapsuleViewSet(viewsets.ModelViewSet):
    serializer_class = CapsuleSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Capsule.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)