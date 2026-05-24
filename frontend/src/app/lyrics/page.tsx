"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic2, Sparkles, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LyricsGenerator() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Pop');
  const [isGenerating, setIsGenerating] = useState(false);
  const [lyrics, setLyrics] = useState('');
  const [copied, setCopied] = useState(false);

  const styles = ['Pop', 'Rap', 'Rock', 'Country', 'R&B', 'Acoustic'];

  const handleGenerate = async () => {
    if (!prompt) {
      toast.error('Please enter a topic!');
      return;
    }
    
    setIsGenerating(true);
    setLyrics('');
    toast.loading('Writing lyrics...', { id: 'lyrics' });

    try {
      const response = await fetch('http://localhost:8000/api/music/generate-lyrics/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style })
      });

      if (!response.ok) throw new Error('Generation failed');
      
      const data = await response.json();
      setLyrics(data.lyrics);
      toast.success('Lyrics generated!', { id: 'lyrics' });
    } catch (error) {
      toast.error('Failed to generate lyrics.', { id: 'lyrics' });
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(lyrics);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 mt-10">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-3">
          <Mic2 className="w-10 h-10 text-secondary" />
          AI <span className="text-secondary">Lyrics</span> Writer
        </h1>
        <p className="text-gray-400">Transform your ideas into catchy verses and hooks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <label className="font-bold text-lg">What is the song about?</label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., falling in love on a rainy day in the city..."
              className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-secondary transition-colors h-32 resize-none"
            />
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-4">
            <label className="font-bold text-lg">Music Style</label>
            <div className="flex flex-wrap gap-2">
              {styles.map(s => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    style === s 
                    ? 'bg-secondary text-white' 
                    : 'glass text-gray-400 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-4 bg-secondary hover:bg-pink-600 transition-colors rounded-xl font-bold text-lg flex items-center justify-center gap-2"
          >
            {isGenerating ? <Sparkles className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            {isGenerating ? 'Writing...' : 'Generate Lyrics'}
          </button>
        </div>

        {/* Output */}
        <div className="glass-card p-6 rounded-2xl relative min-h-[400px]">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
            <h2 className="font-bold text-lg text-secondary">Generated Lyrics</h2>
            {lyrics && (
              <button onClick={copyToClipboard} className="text-gray-400 hover:text-white transition-colors">
                {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
              </button>
            )}
          </div>
          
          <div className="whitespace-pre-wrap text-gray-200 leading-relaxed font-medium">
            {lyrics ? lyrics : <span className="text-gray-500 italic">Your lyrics will appear here...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
