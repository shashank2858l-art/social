"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mic, ShieldCheck, Search, CheckCircle2, PlayCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DemoPage() {
  return (
    <div className="min-h-screen py-12 px-4 bg-bg-primary">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-text-secondary hover:text-accent mb-8 transition-colors">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Home</span>
        </Link>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">How It Works</h1>
          <p className="text-lg text-text-secondary">Watch this quick guide to see how easy it is to use the platform.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-bg-surface relative group border border-border shadow-xl mb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo_thumb.png" alt="Demo Video" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-accent text-white flex items-center justify-center shadow-[0_0_40px_rgba(var(--accent-rgb),0.5)] group-hover:scale-110 transition-transform cursor-pointer">
                <PlayCircle size={40} className="ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <span className="inline-block text-white bg-black/60 px-5 py-2.5 rounded-full backdrop-blur-md text-sm font-medium border border-white/10">
                Interactive Guided Tour (Coming Soon)
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="p-6 bg-bg-surface rounded-2xl flex items-start gap-4 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <Mic size={24} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">1. Speak & Upload</p>
              <p className="text-sm text-text-secondary leading-relaxed">Use your voice in any language. Attach a photo if you have one. It is that simple.</p>
            </div>
          </div>
          
          <div className="p-6 bg-bg-surface rounded-2xl flex items-start gap-4 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <ShieldCheck size={24} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">2. Stay Anonymous</p>
              <p className="text-sm text-text-secondary leading-relaxed">Your identity is completely hidden. Only the issue is visible to the authorities.</p>
            </div>
          </div>
          
          <div className="p-6 bg-bg-surface rounded-2xl flex items-start gap-4 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <Search size={24} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">3. Track with PIN</p>
              <p className="text-sm text-text-secondary leading-relaxed">Use the 6-digit PIN to securely see when authorities take real action.</p>
            </div>
          </div>
          
          <div className="p-6 bg-bg-surface rounded-2xl flex items-start gap-4 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <CheckCircle2 size={24} className="text-accent" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">4. Verify Proof</p>
              <p className="text-sm text-text-secondary leading-relaxed">Citizens verify if the road is actually fixed before the complaint is closed.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-center">
          <Link href="/submit">
            <Button size="xl" className="shadow-lg shadow-accent/20">
              Try It Now — Speak Your Complaint
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
