from rest_framework.routers import DefaultRouter

from apps.memories.views import MemoryViewSet


router = DefaultRouter()
router.register("memories", MemoryViewSet, basename="memory")

urlpatterns = router.urls