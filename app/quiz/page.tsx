"use client";

import { useState } from "react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const questions = [
    {
      q: "What is the primary danger of Algorithmic Bias in educational AI?",
      options: [
        "It makes the AI run slower.",
        "It replicates and scales societal inequalities.",
        "It uses too much battery power.",
        "It prevents students from using the internet."
      ],
      correct: 1
    },
    {
      q: "What does an 'Adaptive Recommendation Engine' do?",
      options: [
        "Grades essays automatically.",
        "Generates images for presentations.",
        "Dynamically models student mastery and adjusts content.",
        "Detects plagiarism in homework."
      ],
      correct: 2
    },
    {
      q: "What is the most significant measurable impact of AI in classrooms today?",
      options: [
        "Perfect standardized test scores.",
        "The redistribution of teacher time.",
        "Elimination of physical textbooks.",
        "Complete removal of human teachers."
      ],
      correct: 1
    }
  ];

  const handleSelect = (idx: number) => {
    if (isAnswering) return;
    setSelectedAnswer(idx);
    setIsAnswering(true);

    if (idx === questions[currentQ].correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(c => c + 1);
        setSelectedAnswer(null);
        setIsAnswering(false);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  return (
    <div className="py-32 relative bg-slate-50 min-h-screen flex items-center">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#10b981 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10 w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div 
              key="question"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white border-4 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[16px_16px_0px_0px_rgba(15,23,42,1)]"
            >
              <div className="flex justify-between items-center mb-8 border-b-4 border-slate-900 pb-4">
                <h1 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Final Assessment</h1>
                <span className="bg-slate-900 text-white font-black px-4 py-1 rounded-xl border-2 border-slate-900">
                  {currentQ + 1} / {questions.length}
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 leading-tight">
                {questions[currentQ].q}
              </h2>

              <div className="space-y-4">
                {questions[currentQ].options.map((opt, i) => {
                  let btnClass = "bg-slate-50 hover:bg-slate-100 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]";
                  if (selectedAnswer !== null) {
                    if (i === questions[currentQ].correct) {
                      btnClass = "bg-green-400 text-slate-900 scale-[1.02] shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]";
                    } else if (i === selectedAnswer) {
                      btnClass = "bg-red-400 text-white scale-[0.98]";
                    } else {
                      btnClass = "opacity-50 grayscale";
                    }
                  }

                  return (
                    <button 
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={isAnswering}
                      className={`w-full text-left p-6 rounded-2xl border-4 border-slate-900 transition-all font-bold text-lg md:text-xl flex items-center justify-between ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {selectedAnswer !== null && i === questions[currentQ].correct && <CheckCircle2 className="h-6 w-6" />}
                      {selectedAnswer === i && i !== questions[currentQ].correct && <XCircle className="h-6 w-6" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border-4 border-slate-900 rounded-3xl p-12 text-center shadow-[16px_16px_0px_0px_rgba(15,23,42,1)]"
            >
              <div className="inline-block bg-green-400 p-6 rounded-3xl border-4 border-slate-900 mb-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transform rotate-3">
                <CheckCircle2 className="h-16 w-16 text-slate-900" />
              </div>
              <h1 className="text-6xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Results</h1>
              <p className="text-3xl font-bold text-slate-600 mb-12">
                You scored <span className="text-green-500 font-black">{score}</span> out of {questions.length}
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button 
                  onClick={() => {
                    setCurrentQ(0);
                    setScore(0);
                    setShowResult(false);
                    setSelectedAnswer(null);
                    setIsAnswering(false);
                  }}
                  className="h-16 px-8 rounded-xl bg-slate-900 text-white border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all"
                >
                  Retry Quiz
                </Button>
                <Button asChild variant="outline" className="h-16 px-8 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all">
                  <Link href="/">
                    <ArrowLeft className="mr-3 h-6 w-6" /> Back to Start
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </div>
  );
}
