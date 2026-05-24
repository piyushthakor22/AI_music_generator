"use client";

import { motion } from 'framer-motion';
import { Music, Play, Clock, Download } from 'lucide-react';

export default function Dashboard() {
  
  // Dummy data for history
  const history = [
    { id: 1, prompt: "A relaxing lo-fi beat with piano", genre: "LoFi", mood: "Chill", date: "2 hours ago" },
    { id: 2, prompt: "Energetic EDM drop with heavy bass", genre: "EDM", mood: "Energetic", date: "1 day ago" },
    { id: 3, prompt: "Epic cinematic orchestral theme", genre: "Cinematic", mood: "Emotional", date: "3 days ago" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your <span className="text-primary">Music History</span></h1>
        <div className="glass px-4 py-2 rounded-lg text-sm font-medium">
          {history.length} Tracks Generated
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {history.map((track, idx) => (
          <motion.div 
            key={track.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-4 rounded-xl flex items-center justify-between group hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Play className="w-5 h-5 text-white ml-1" />
              </button>
              <div>
                <h3 className="font-bold text-lg">{track.prompt}</h3>
                <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                  <span className="flex items-center gap-1"><Music className="w-3 h-3"/> {track.genre}</span>
                  <span>•</span>
                  <span>{track.mood}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {track.date}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                 <Download className="w-5 h-5 text-gray-300" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
