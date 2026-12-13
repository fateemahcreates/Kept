
from rest_framework import serializers

from .models import Theme


class ThemeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Theme
        fields = [
            "id",
            "name",
            "description",
            "config",
        ]
        read_only_fields = fields
