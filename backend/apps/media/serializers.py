from rest_framework import serializers

from .models import MediaAsset


class MediaAssetSerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaAsset
        fields = [
            "id",
            "file",
            "media_type",
            "original_filename",
            "mime_type",
            "file_size",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "original_filename",
            "mime_type",
            "file_size",
            "created_at",
        ]