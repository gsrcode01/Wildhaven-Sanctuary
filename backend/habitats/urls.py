from rest_framework.routers import DefaultRouter
from .views import HabitatViewSet

router = DefaultRouter()
router.register(r'', HabitatViewSet, basename='habitat')

urlpatterns = router.urls
