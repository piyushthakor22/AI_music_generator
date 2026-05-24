"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Music, Mic2, Play, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6 max-w-4xl"
      >
        <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <span className="text-sm font-medium tracking-wider text-gray-300">POWERED BY NEXT-GEN AI</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Create Extraordinary <br className="hidden md:block"/>
          <span className="text-gradient">Music from Text</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Transform your ideas into high-quality studio tracks in seconds. 
          Choose your genre, set the mood, and let the AI do the magic.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto justify-center"
      >
        <Link href="/generate" className="w-full">
          <button className="w-full py-4 px-8 bg-primary hover:bg-purple-600 transition-colors rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(109,40,217,0.4)] hover:shadow-[0_0_30px_rgba(109,40,217,0.6)]">
            <Music className="w-6 h-6" />
            Generate Music
          </button>
        </Link>
        <Link href="/lyrics" className="w-full">
          <button className="w-full py-4 px-8 glass hover:bg-white/10 transition-colors rounded-xl font-bold text-lg flex items-center justify-center gap-2">
            <Mic2 className="w-6 h-6 text-secondary" />
            Write Lyrics
          </button>
        </Link>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12"
      >
        <FeatureCard 
          icon={<Music className="w-8 h-8 text-primary" />}
          title="Infinite Genres"
          description="From Lo-Fi to EDM, classical to rock. Explore limitless musical possibilities."
          href="/generate"
        />
        <FeatureCard 
          icon={<Play className="w-8 h-8 text-secondary" />}
          title="Instant Playback"
          description="Listen to your generated masterpieces immediately with our custom player."
          href="/dashboard"
        />
        <FeatureCard 
          icon={<Sparkles className="w-8 h-8 text-accent" />}
          title="Studio Quality"
          description="High-fidelity audio generation powered by Meta's MusicGen architecture."
          href="/generate"
        />
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) {
  return (
    <Link href={href} className="block group">
      <div className="glass-card h-full p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 cursor-pointer">
        <div className="p-4 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  )
}
