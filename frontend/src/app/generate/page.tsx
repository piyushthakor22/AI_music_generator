"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Sliders, Music, Heart, Mic2, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const genres = ['LoFi', 'EDM', 'Hip Hop', 'Classical', 'Bollywood', 'Rock', 'Jazz', 'Cinematic'];
const moods = ['Happy', 'Sad', 'Emotional', 'Energetic', 'Romantic', 'Chill', 'Dark', 'Motivational'];

export default function GenerateMusic() {
  const [prompt, setPrompt] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('LoFi');
  const [selectedMood, setSelectedMood] = useState('Chill');
  const [bpm, setBpm] = useState(120);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAudio, setGeneratedAudio] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) {
      toast.error("Please enter a prompt!");
      return;
    }
    
    setIsGenerating(true);
    setGeneratedAudio(null);
    toast.loading("AI is composing your track...", { id: 'generating' });

    try {
      // API call to the Django backend
      const response = await fetch('http://localhost:8000/api/music/generate-music/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, genre: selectedGenre, mood: selectedMood, bpm, duration: 10 })
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate music');
      }

      const data = await response.json();
      
      setIsGenerating(false);
      setGeneratedAudio(data.file_url); 
      toast.success("Track generated successfully!", { id: 'generating' });

    } catch (error) {
      setIsGenerating(false);
      toast.error("Generation failed. Please try again.", { id: 'generating' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
      
      {/* Left Column: Controls */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* Prompt Input */}
        <section className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Describe your track</h2>
          </div>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g., A relaxing lo-fi beat with piano and rain sounds..."
            className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-32"
          />
        </section>

        {/* Genre Selection */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-secondary" />
            <h2 className="text-xl font-bold">Genre</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedGenre === genre 
                  ? 'bg-secondary text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]' 
                  : 'glass text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </section>

        {/* Mood Selection */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-bold">Mood</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {moods.map(mood => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedMood === mood 
                  ? 'bg-accent text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
                  : 'glass text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </section>

        {/* BPM Slider */}
        <section className="glass-card p-6 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-gray-400" />
              <h2 className="text-xl font-bold">Tempo (BPM)</h2>
            </div>
            <span className="text-2xl font-black text-primary">{bpm}</span>
          </div>
          <input 
            type="range" 
            min="60" 
            max="180" 
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>Slow (60)</span>
            <span>Fast (180)</span>
          </div>
        </section>

      </div>

      {/* Right Column: Generation & Output */}
      <div className="space-y-6 sticky top-24">
        
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all ${
            isGenerating 
            ? 'bg-primary/50 cursor-not-allowed animate-pulse' 
            : 'bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(109,40,217,0.6)] hover:scale-[1.02]'
          }`}
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-6 h-6 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6" />
              Generate Track
            </>
          )}
        </button>

        {/* Output Area */}
        <div className="glass-card p-6 rounded-2xl min-h-[300px] flex flex-col items-center justify-center text-center border-t border-white/20 relative overflow-hidden">
          
          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center gap-4"
            >
               <div className="flex items-center gap-1">
                 {[0,1,2,3,4].map(i => (
                    <motion.div
                      key={i}
                      animate={{ height: ['10px', '40px', '10px'] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                      className="w-2 bg-primary rounded-full"
                    />
                 ))}
               </div>
               <p className="text-sm font-medium text-primary animate-pulse">Composing your masterpiece...</p>
            </motion.div>
          )}

          {generatedAudio ? (
            <div className="w-full space-y-6 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-[0_0_30px_rgba(109,40,217,0.5)]">
                <Music className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-1 w-full">
                <h3 className="font-bold text-lg truncate px-4">{prompt.slice(0, 30)}...</h3>
                <p className="text-sm text-gray-400">{selectedGenre} • {selectedMood} • {bpm} BPM</p>
              </div>
              
              <div className="w-full bg-black/50 rounded-xl p-4 flex items-center justify-center gap-4">
                <audio key={generatedAudio} src={generatedAudio} controls autoPlay className="w-full" />
              </div>

              <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition">
                <Download className="w-4 h-4" />
                Download Track
              </button>
            </div>
          ) : (
            <div className="text-gray-500 space-y-4">
              <Mic2 className="w-12 h-12 mx-auto opacity-20" />
              <p>Your generated track will appear here</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
