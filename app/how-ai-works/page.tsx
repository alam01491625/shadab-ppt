"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { aiHierarchy, aiInEducationConcepts } from "@/data/concepts";
import { TeacherInsight } from "@/components/shared/TeacherModeContext";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 20 } }
};

export default function HowAiWorksPage() {
  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#f59e0b 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="flex flex-col md:flex-row gap-12 items-center mb-24"
        >
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-black mb-8 text-slate-900 tracking-tighter uppercase drop-shadow-sm">Inside the Engine</h1>
            <div className="inline-block bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl transform rotate-1">
              <p className="text-xl text-slate-700 font-bold">
                Peeling back the layers of intelligent systems. From broad algorithms to specialized educational models.
              </p>
            </div>
          </div>
          <div className="relative w-full max-w-md aspect-square md:ml-auto bg-white border-8 border-slate-900 rounded-[3rem] shadow-[16px_16px_0px_0px_rgba(15,23,42,1)] transform -rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden">
            <Image 
              src="/illustrations/adaptive_learning_light.png" 
              alt="Bright Glossy Adaptive Learning Flow" 
              fill
              className="object-cover scale-110 animate-[float_6s_ease-in-out_infinite]"
              priority
            />
          </div>
        </motion.div>

        <TeacherInsight title="Pedagogical Context">
          Before diving into the tech, ask your students: &quot;How do you learn best? By reading, doing, or listening?&quot; Use their answers to explain how Adaptive Learning Engines attempt to mimic a human tutor by identifying and catering to these individual learning styles dynamically.
        </TeacherInsight>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-32"
        >
          <div className="inline-block bg-slate-900 text-white px-6 py-2 rounded-xl border-4 border-slate-900 shadow-3d mb-12 transform -rotate-1">
            <h2 className="text-3xl font-black uppercase tracking-widest">The Hierarchy of Intelligence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aiHierarchy.map((item, i) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                className={`bg-white border-4 border-slate-900 p-8 rounded-3xl shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] transition-all duration-300 group flex flex-col h-full ${i === 0 ? 'md:col-span-2 bg-blue-50' : ''} ${i === 3 ? 'md:col-span-2 bg-amber-50' : ''}`}
              >
                <div className="flex items-center justify-between mb-6 border-b-4 border-slate-900 pb-4">
                  <h3 className="text-2xl font-black text-slate-900 uppercase">{item.title}</h3>
                  <span className="bg-slate-900 text-white font-black text-xl px-3 py-1 rounded-lg border-2 border-slate-900">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="text-slate-700 mb-8 font-medium text-lg leading-relaxed">{item.definition}</p>
                <div className="mt-auto inline-flex items-center px-4 py-2 rounded-xl bg-white border-2 border-slate-900 text-sm text-slate-900 font-bold uppercase tracking-wider shadow-sm">
                  Ex: {item.example}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-40"
        >
          <div className="inline-block bg-accent text-white px-6 py-2 rounded-xl border-4 border-slate-900 shadow-3d mb-12 transform rotate-1">
            <h2 className="text-3xl font-black uppercase tracking-widest">Applied Education Mechanics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aiInEducationConcepts.map((item, i) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                className="bg-white border-4 border-slate-900 p-8 rounded-3xl shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] transition-all duration-300 flex flex-col h-full"
              >
                <h3 className="text-xl font-black text-slate-900 mb-4 uppercase">{item.title}</h3>
                <p className="text-slate-600 mb-8 font-medium flex-1">{item.definition}</p>
                <div className="p-4 bg-slate-100 rounded-xl border-2 border-slate-900 border-dashed">
                  <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">In Action:</p>
                  <p className="text-slate-700 text-sm font-medium">{item.application}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/impact">
              View The Impact <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
