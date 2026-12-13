
import uuid

from django.db import models


class Memory(models.Model):
    """A story, moment, or keepsake belonging to a capsule."""

    class MemoryType(models.TextChoices):
        MEMORY = "memory", "Memory"
        VOICE = "voice", "Voice"
        MOMENT = "moment", "Moment"
        LETTER = "letter", "Letter"
        SOUNDTRACK = "soundtrack", "Soundtrack"
        PLACE = "place", "Place"
        FUTURE_MEMORY = "future_memory", "Future Memory"
        OPEN_WHEN = "open_when", "Open When"

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    capsule = models.ForeignKey(
        "capsules.Capsule",
        on_delete=models.CASCADE,
        related_name="memories",
    )

    type = models.CharField(
        max_length=30,
        choices=MemoryType.choices,
    )
    title = models.CharField(max_length=200)
    story = models.TextField(blank=True)
    payload = models.JSONField(default=dict, blank=True)

    occurred_on = models.DateField(null=True, blank=True)
    place_name = models.CharField(max_length=255, blank=True)

    order = models.PositiveIntegerField(default=0)

    # Position and scale inside the recipient's memory environment.
    scene_x = models.FloatField(default=0.0)
    scene_y = models.FloatField(default=0.0)
    scene_depth = models.FloatField(default=0.0)
    scene_scale = models.FloatField(default=1.0)
    object_skin = models.CharField(max_length=100, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "created_at"]
        indexes = [
            models.Index(fields=["capsule", "order"]),
            models.Index(fields=["type"]),
        ]

    def __str__(self):
        return f"{self.title} ({self.get_type_display()})"
