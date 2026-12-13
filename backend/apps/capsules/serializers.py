
from rest_framework import serializers

from .models import Capsule


class CapsuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Capsule
        fields = [
            "id",
            "title",
            "recipient_name",
            "recipient_greeting",
            "occasion",
            "description",
            "cover_media",
            "status",
            "theme",
            "opens_at",
            "first_opened_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "owner",
            "status",
            "first_opened_at",
            "created_at",
            "updated_at",
        ]
        extra_kwargs = {
            "recipient_name": {
                "required": False,
                "allow_blank": True,
            },
        }
