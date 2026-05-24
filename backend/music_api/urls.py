from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path('generate-music/', views.generate_music, name='generate-music'),
    path('history/', views.history_list, name='history-list'),
    path('auth/register/', views.register, name='register'),
    path('auth/me/', views.get_me, name='get_me'),
    path('generate-lyrics/', views.generate_lyrics, name='generate-lyrics'),
    path('auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
