"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ActivitiesPage() {
  const [stage, setStage] = useState(0);

  const scenario = {
    title: "The Grading Dilemma",
    context: "You are a high school English teacher with 120 students. You just assigned a 5-page essay.",
    question: "How do you integrate AI into your grading workflow?",
    options: [
      { text: "Have the AI grade everything and automatically sync to the gradebook.", risk: "high", feedback: "High Risk. AI hallucinates and carries biases. Completely removing human oversight is a violation of student trust.", color: "hover:bg-red-100 hover:border-red-500" },
      { text: "Use AI to flag grammar/syntax, but manually grade for thesis, argument, and creativity.", risk: "optimal", feedback: "Optimal. You leverage machine efficiency for rote tasks while preserving human judgment for critical thinking.", color: "hover:bg-green-100 hover:border-green-500" },
      { text: "Ban AI completely and grade 600 pages by hand over the weekend.", risk: "low", feedback: "Low Risk, High Burnout. You avoid AI pitfalls, but sacrifice your personal time and delay feedback to students.", color: "hover:bg-amber-100 hover:border-amber-500" }
    ]
  };

  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#8b5cf6 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8 text-slate-900 tracking-tighter uppercase drop-shadow-sm">Simulation Chamber</h1>
          <div className="inline-block bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl transform rotate-1">
            <p className="text-xl text-slate-700 font-bold">
              Test your understanding of AI ethics in practical educational scenarios.
            </p>
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[16px_16px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden transform -rotate-1">
            
            <AnimatePresence mode="wait">
              {stage === 0 ? (
                <motion.div 
                  key="scenario"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="inline-block bg-violet-200 text-violet-900 px-4 py-1 rounded-lg border-2 border-slate-900 uppercase tracking-widest font-black text-sm shadow-sm">Scenario 01</div>
                  <h2 className="text-4xl font-black text-slate-900">{scenario.title}</h2>
                  <p className="text-slate-600 text-xl font-medium leading-relaxed bg-slate-50 p-6 rounded-2xl border-2 border-slate-900 border-dashed">{scenario.context}</p>
                  <div className="pt-4">
                    <h3 className="font-black text-slate-900 mb-6 text-2xl uppercase tracking-tight">{scenario.question}</h3>
                    <div className="space-y-4">
                      {scenario.options.map((opt, i) => (
                        <button 
                          key={i}
                          onClick={() => setStage(i + 1)}
                          className={`w-full text-left p-6 rounded-2xl bg-white border-4 border-slate-900 shadow-sm hover:-translate-y-1 hover:shadow-3d-hover transition-all text-slate-700 font-bold text-lg ${opt.color}`}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8 text-center py-12"
                >
                  <div className="inline-flex items-center justify-center p-6 bg-violet-100 rounded-full mb-4 border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transform hover:rotate-12 transition-transform duration-300">
                    <CheckCircle2 className="h-16 w-16 text-violet-600" />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 uppercase tracking-wider">Analysis Complete</h2>
                  <div className="p-8 bg-slate-50 border-4 border-slate-900 rounded-2xl text-left shadow-sm">
                    <p className="text-slate-700 text-xl font-bold leading-relaxed">
                      {scenario.options[stage - 1].feedback}
                    </p>
                  </div>
                  <Button 
                    onClick={() => setStage(0)} 
                    className="mt-10 h-14 px-8 rounded-xl bg-slate-900 text-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,0.3)] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,0.3)] uppercase tracking-widest font-bold transition-all"
                  >
                    <RotateCcw className="mr-3 h-5 w-5" /> Reset Scenario
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/conclusion">
              Final Thoughts <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
