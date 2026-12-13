from rest_framework import permissions, viewsets
from rest_framework.exceptions import NotFound

from apps.memories.models import Memory
from apps.memories.serializers import MemorySerializer


class MemoryViewSet(viewsets.ModelViewSet):
    serializer_class = MemorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Memory.objects.filter(
            capsule__owner=self.request.user
        ).select_related("capsule")

    def perform_create(self, serializer):
        capsule = serializer.validated_data["capsule"]

        if capsule.owner_id != self.request.user.id:
            raise NotFound("Capsule not found.")

        serializer.save()

    def perform_update(self, serializer):
        capsule = serializer.validated_data.get(
            "capsule",
            serializer.instance.capsule,
        )

        if capsule.owner_id != self.request.user.id:
            raise NotFound("Capsule not found.")

        serializer.save()