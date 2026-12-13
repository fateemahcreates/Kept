from rest_framework import serializers

from .models import Memory


class MemorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Memory
        fields = [
            "id",
            "capsule",
            "type",
            "title",
            "story",
            "payload",
            "occurred_on",
            "place_name",
            "order",
            "scene_x",
            "scene_y",
            "scene_depth",
            "scene_scale",
            "object_skin",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_payload(self, value):
        if not isinstance(value, dict):
            raise serializers.ValidationError(
                "Payload must be a JSON object."
            )
        return value

    def validate_scene_scale(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Scene scale must be greater than zero."
            )
        return value