from django.db import models
from django.contrib.auth.models import User

class MusicHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    prompt = models.TextField()
    genre = models.CharField(max_length=100)
    mood = models.CharField(max_length=100)
    bpm = models.IntegerField()
    file_url = models.CharField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.prompt[:30]}... - {self.genre}"
