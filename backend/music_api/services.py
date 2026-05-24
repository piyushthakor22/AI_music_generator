import os
import scipy.io.wavfile
import numpy as np
import logging
from django.conf import settings

logger = logging.getLogger(__name__)

_model = None
_processor = None

def load_model():
    global _model, _processor
    if _model is None:
        logger.info("Loading MusicGen model...")
        from transformers import AutoProcessor, MusicgenForConditionalGeneration
        import torch
        
        _processor = AutoProcessor.from_pretrained("facebook/musicgen-small")
        _model = MusicgenForConditionalGeneration.from_pretrained("facebook/musicgen-small")
        
        if torch.cuda.is_available():
            _model = _model.to("cuda")
    return _model, _processor

def generate_music_audio(prompt: str, duration: int, filename: str) -> bool:
    try:
        import torch
        model, processor = load_model()
        
        duration = min(duration, 30)
        max_new_tokens = int(duration * 50)
        
        inputs = processor(text=[prompt], padding=True, return_tensors="pt")
        
        if torch.cuda.is_available():
            inputs = {k: v.to("cuda") for k, v in inputs.items()}
            
        audio_values = model.generate(**inputs, max_new_tokens=max_new_tokens)
        
        sampling_rate = model.config.audio_encoder.sampling_rate
        audio_data = audio_values[0, 0].cpu().numpy()
        
        output_dir = os.path.join(settings.MEDIA_ROOT, 'audio')
        os.makedirs(output_dir, exist_ok=True)
        output_path = os.path.join(output_dir, filename)
        
        scipy.io.wavfile.write(output_path, rate=sampling_rate, data=audio_data)
        return True
    except Exception as e:
        logger.error(f"Generation error: {e}")
        return False
