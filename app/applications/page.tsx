"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, PenTool, BrainCircuit } from "lucide-react";
import { EssayGrader } from "@/components/education/EssayGrader";
import { AdaptiveSlider } from "@/components/education/AdaptiveSlider";
import { motion } from "framer-motion";

export default function ApplicationsPage() {
  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#0ea5e9 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="max-w-4xl mx-auto text-center mb-32"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8 text-slate-900 tracking-tighter uppercase drop-shadow-sm">Interactive Systems</h1>
          <div className="inline-block bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl transform rotate-1">
            <p className="text-xl text-slate-700 font-bold">
              Experience the tools reshaping the pedagogical landscape in real-time.
            </p>
          </div>
        </motion.div>

        <div className="space-y-40">
          {/* Demo 1: Essay Grader */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <div className="inline-flex items-center justify-center p-4 bg-sky-400 rounded-2xl mb-8 border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transform -rotate-3">
                <PenTool className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">AI Essay Grader</h2>
              <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed bg-white p-6 rounded-2xl border-2 border-slate-900 border-dashed">
                Natural Language Processing (NLP) models analyze syntax, grammar, and structural coherence in milliseconds. 
                <br/><br/>
                <span className="bg-sky-200 text-slate-900 px-2 py-1 rounded font-black uppercase">The Catch:</span> Human nuance, creative evaluation, and contextual empathy remain entirely the teacher&apos;s domain.
              </p>
            </div>
            <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] transform rotate-1">
              <EssayGrader />
            </div>
          </motion.div>

          {/* Demo 2: Adaptive Learning */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center md:flex-row-reverse"
          >
            <div className="md:order-2">
              <div className="inline-flex items-center justify-center p-4 bg-indigo-400 rounded-2xl mb-8 border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transform rotate-3">
                <BrainCircuit className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">Adaptive Recommendation Engine</h2>
              <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed bg-white p-6 rounded-2xl border-2 border-slate-900 border-dashed">
                Knowledge tracing dynamically models a student&apos;s mastery. If they struggle with a core concept, the engine instantly pivots, suggesting foundational material before advancing.
              </p>
            </div>
            <div className="md:order-1 bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] transform -rotate-1">
              <AdaptiveSlider />
            </div>
          </motion.div>
        </div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/challenges">
              Face The Challenges <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
