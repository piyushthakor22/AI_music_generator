from rest_framework import serializers
from .models import MusicHistory
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')

class MusicHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MusicHistory
        fields = '__all__'

class MusicGenerationRequestSerializer(serializers.Serializer):
    prompt = serializers.CharField(max_length=500)
    genre = serializers.CharField(max_length=100)
    mood = serializers.CharField(max_length=100)
    bpm = serializers.IntegerField(default=120)
    duration = serializers.IntegerField(default=10, min_value=5, max_value=30)
