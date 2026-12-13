
from django.core.management.base import BaseCommand

from apps.themes.models import Theme


THEMES = [
    {
        "name": "The Keepsake",
        "description": "A warm, tactile world inspired by handwritten letters, ivory paper, and treasured objects.",
        "config": {
            "palette": {
                "background": "#F7F0E6",
                "surface": "#FFF9F1",
                "accent": "#762F3D",
                "text": "#332722",
                "muted": "#9A8276",
            },
            "typography": "warm-editorial",
            "texture": "tactile-paper",
            "photography": "warm-cinematic",
            "character": "keeper",
        },
    },
    {
        "name": "Golden Hour",
        "description": "A sunlit atmosphere of amber light, soft shadows, and nostalgic photographs.",
        "config": {
            "palette": {
                "background": "#F5E7CF",
                "surface": "#FFF5E4",
                "accent": "#A95F35",
                "text": "#392B22",
                "muted": "#9D8064",
            },
            "typography": "expressive-editorial",
            "texture": "fine-film-grain",
            "photography": "golden-hour",
        },
    },
    {
        "name": "The Archive",
        "description": "A personal archive of photographs, fragments, and stories worth returning to.",
        "config": {
            "palette": {
                "background": "#EEE8DF",
                "surface": "#F9F5EF",
                "accent": "#555B58",
                "text": "#292B29",
                "muted": "#89877F",
            },
            "typography": "archival-editorial",
            "texture": "film-and-paper",
            "photography": "documentary",
        },
    },
    {
        "name": "Wildflower",
        "description": "A nature-inspired world with botanical details and the intimacy of a pressed flower inside a letter.",
        "config": {
            "palette": {
                "background": "#F4EEE7",
                "surface": "#FFFAF5",
                "accent": "#85566A",
                "text": "#352C30",
                "muted": "#99858A",
            },
            "typography": "soft-editorial",
            "texture": "botanical-paper",
            "photography": "natural-light",
        },
    },
]


class Command(BaseCommand):
    help = "Create or update KEPT's initial visual worlds."

    def handle(self, *args, **options):
        for theme_data in THEMES:
            theme, created = Theme.objects.update_or_create(
                name=theme_data["name"],
                defaults={
                    "description": theme_data["description"],
                    "config": theme_data["config"],
                },
            )

            action = "Created" if created else "Updated"
            self.stdout.write(f"{action}: {theme.name}")

        self.stdout.write(
            self.style.SUCCESS("KEPT visual worlds are ready.")
        )
