from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PostViewSet

# O Router cria automaticamente as rotas para GET, POST, PUT e DELETE
router = DefaultRouter()
router.register(r'posts', PostViewSet, basename='post')

urlpatterns = [
    path('', include(router.urls)),
]