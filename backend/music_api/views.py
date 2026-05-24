import uuid
import threading
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .serializers import MusicGenerationRequestSerializer, MusicHistorySerializer, UserSerializer
from .models import MusicHistory
from .services import generate_music_audio

@api_view(['POST'])
@permission_classes([AllowAny]) # Making it AllowAny to easily test from UI
def generate_music(request):
    serializer = MusicGenerationRequestSerializer(data=request.data)
    if serializer.is_valid():
        data = serializer.validated_data
        
        filename = f"{uuid.uuid4().hex}.wav"
        full_prompt = f"{data['prompt']}. Genre: {data['genre']}. Mood: {data['mood']}. Tempo: {data['bpm']} BPM."
        
        # Run blocking model inference synchronously for simplicity in this example
        # In production this should be a Celery task
        success = generate_music_audio(full_prompt, data['duration'], filename)
        
        if not success:
            return Response({"detail": "Audio generation failed"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            
        file_url = f"http://localhost:8000/media/audio/{filename}"
        
        history = MusicHistory.objects.create(
            user=request.user if request.user.is_authenticated else None,
            prompt=data['prompt'],
            genre=data['genre'],
            mood=data['mood'],
            bpm=data['bpm'],
            file_url=file_url
        )
        
        return Response(MusicHistorySerializer(history).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    try:
        data = request.data
        if User.objects.filter(username=data.get('username')).exists():
            return Response({"error": "Username already exists"}, status=status.HTTP_400_BAD_REQUEST)
        
        user = User.objects.create_user(
            username=data['username'],
            email=data.get('email', ''),
            password=data['password']
        )
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_me(request):
    return Response(UserSerializer(request.user).data)

@api_view(['POST'])
@permission_classes([AllowAny])
def generate_lyrics(request):
    try:
        from transformers import pipeline
        prompt = request.data.get('prompt', 'Write a song about love')
        style = request.data.get('style', 'pop')
        
        # We use a tiny model for speed locally
        generator = pipeline('text-generation', model='distilgpt2')
        full_prompt = f"Lyrics for a {style} song about {prompt}:\n\nVerse 1:\n"
        
        result = generator(full_prompt, max_new_tokens=100, num_return_sequences=1)
        generated_text = result[0]['generated_text']
        
        return Response({"lyrics": generated_text}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def history_list(request):
    history = MusicHistory.objects.filter(user=request.user).order_by('-created_at')
    serializer = MusicHistorySerializer(history, many=True)
    return Response(serializer.data)
