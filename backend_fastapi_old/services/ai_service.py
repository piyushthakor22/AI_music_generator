import scipy.io.wavfile
import numpy as np
import logging

# We import inside the function to avoid slow startup for the whole app
# and potentially handle cases where CUDA isn't available gracefully.

logger = logging.getLogger(__name__)

# Global model cache to avoid reloading on every request
_model = None
_processor = None

def load_model():
    global _model, _processor
    if _model is None:
        logger.info("Loading MusicGen model... This might take a while on first run.")
        from transformers import AutoProcessor, MusicgenForConditionalGeneration
        import torch
        
        # Load processor and model
        _processor = AutoProcessor.from_pretrained("facebook/musicgen-small")
        _model = MusicgenForConditionalGeneration.from_pretrained("facebook/musicgen-small")
        
        # Move to GPU if available
        if torch.cuda.is_available():
            _model = _model.to("cuda")
            logger.info("Model loaded onto CUDA.")
        else:
            logger.info("Model loaded onto CPU. Generation will be slow.")
            
    return _model, _processor

def generate_music_audio(prompt: str, duration: int, output_path: str) -> bool:
    try:
        import torch
        model, processor = load_model()
        
        # Approximate number of tokens needed for the requested duration.
        # MusicGen roughly generates 1 second of audio for every 50 tokens (varies slightly by model).
        # We cap it at 30 seconds for the small model to avoid OOM or timeout.
        duration = min(duration, 30)
        max_new_tokens = int(duration * 50)
        
        inputs = processor(
            text=[prompt],
            padding=True,
            return_tensors="pt",
        )
        
        if torch.cuda.is_available():
            inputs = {k: v.to("cuda") for k, v in inputs.items()}
            
        logger.info(f"Generating audio for prompt: '{prompt}'")
        
        audio_values = model.generate(**inputs, max_new_tokens=max_new_tokens)
        
        # Convert to numpy array
        sampling_rate = model.config.audio_encoder.sampling_rate
        audio_data = audio_values[0, 0].cpu().numpy()
        
        # Save the audio file
        scipy.io.wavfile.write(output_path, rate=sampling_rate, data=audio_data)
        logger.info(f"Audio saved to {output_path}")
        return True
        
    except Exception as e:
        logger.error(f"Error generating music: {str(e)}")
        return False
