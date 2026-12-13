from rest_framework.routers import DefaultRouter

from .views import CapsuleViewSet


router = DefaultRouter()
router.register("capsules", CapsuleViewSet, basename="capsule")

urlpatterns = router.urls