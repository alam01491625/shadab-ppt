"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import { references } from "@/data/references";
import { motion } from "framer-motion";

export default function ConclusionPage() {
  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#ef4444 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          className="max-w-4xl mx-auto text-center mb-40"
        >
          <div className="inline-block bg-white px-6 py-2 rounded-xl border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] mb-12 transform -rotate-2">
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase leading-none">
              The Future is <br/><span className="text-red-500 underline decoration-8 underline-offset-8">Collaborative</span>
            </h1>
          </div>
          
          <div className="bg-red-50 p-8 rounded-3xl border-4 border-slate-900 shadow-3d transform rotate-1 mb-16">
            <p className="text-2xl text-slate-800 font-bold leading-relaxed">
              AI will not replace teachers. Instead, teachers who use AI will replace those who do not. The future of education lies in the symbiosis between human empathy and machine efficiency.
            </p>
          </div>
          
          <Button asChild size="lg" className="rounded-xl px-12 h-20 text-2xl font-black uppercase tracking-widest bg-slate-900 text-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(239,68,68,1)] hover:bg-red-500 hover:translate-y-1 hover:translate-x-1 hover:shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition-all">
            <Link href="/quiz">
              Take the Final Quiz
            </Link>
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto mt-32"
        >
          <div className="inline-block bg-slate-900 text-white px-6 py-2 rounded-xl border-4 border-slate-900 shadow-3d mb-12 transform -rotate-1">
            <h2 className="text-3xl font-black flex items-center gap-4 uppercase tracking-widest">
              <BookOpen className="h-8 w-8 text-red-400" /> References
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {references.map((ref, i) => (
              <a 
                key={i} 
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="block p-8 bg-white border-4 border-slate-900 rounded-3xl shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] hover:border-red-500 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-6 border-b-4 border-slate-900 pb-4">
                  <h3 className="font-black text-2xl text-slate-900 group-hover:text-red-600 transition-colors">{ref.title}</h3>
                  <ExternalLink className="h-6 w-6 text-slate-400 group-hover:text-red-500 flex-shrink-0 mt-1 transition-colors" />
                </div>
                <p className="text-sm font-black text-slate-500 mb-4 uppercase tracking-wider bg-slate-100 inline-block px-3 py-1 rounded border-2 border-slate-900">{ref.author} ({ref.year})</p>
                <p className="text-slate-700 font-medium leading-relaxed text-lg">{ref.description}</p>
              </a>
            ))}
          </div>
        </motion.div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild variant="ghost" className="h-16 px-10 rounded-xl bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-200 uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/">
              <ArrowLeft className="mr-3 h-6 w-6" /> Return to Genesis
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
