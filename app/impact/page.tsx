"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, Activity, TrendingUp, Users } from "lucide-react";
import { TeacherInsight } from "@/components/shared/TeacherModeContext";
import { motion } from "framer-motion";

const stats = [
  { value: "85%", label: "Increase in student engagement when using adaptive learning paths.", icon: <Activity className="h-8 w-8 text-white" />, color: "bg-green-500" },
  { value: "40%", label: "Reduction in teacher administrative overhead using AI grading.", icon: <TrendingUp className="h-8 w-8 text-white" />, color: "bg-blue-500" },
  { value: "2.5x", label: "Faster mastery of foundational concepts in struggling students.", icon: <Users className="h-8 w-8 text-white" />, color: "bg-purple-500" }
];

export default function ImpactPage() {
  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#22c55e 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center mb-32 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8 text-slate-900 tracking-tighter uppercase drop-shadow-sm">The Data Reality</h1>
          <div className="inline-block bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl transform -rotate-1">
            <p className="text-xl text-slate-700 font-bold">
              AI is not a hypothetical future. It is generating measurable, systemic impact in classrooms today.
            </p>
          </div>
        </motion.div>

        <TeacherInsight title="Critical Analysis">
          Ask your students to consider the source of these statistics. Who funds these studies? Emphasize the importance of peer-reviewed, independent research when evaluating claims made by EdTech companies.
        </TeacherInsight>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-32 mt-20">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6, type: "spring", bounce: 0.5 }}
              className="bg-white border-4 border-slate-900 p-10 rounded-3xl text-center flex flex-col items-center shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] transition-all duration-300 group"
            >
              <div className={`p-4 ${stat.color} rounded-2xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-8 transform group-hover:rotate-6 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <div className="text-7xl font-black text-slate-900 mb-6 tracking-tighter">{stat.value}</div>
              <p className="text-slate-700 font-medium leading-relaxed text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="bg-green-100 border-4 border-slate-900 rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto shadow-3d relative overflow-hidden transform rotate-1 hover:rotate-0 transition-transform"
        >
          <div className="inline-block bg-slate-900 text-white px-6 py-2 rounded-xl border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] mb-8 transform -rotate-2">
            <h2 className="text-3xl font-black uppercase tracking-widest">The Core Insight</h2>
          </div>
          <p className="text-2xl text-slate-800 leading-relaxed font-bold">
            &quot;The most significant metric is not standardized test scores, but the <span className="text-green-700 font-black bg-green-200 px-2 py-1 rounded">redistribution of teacher time</span>. By automating rote assessment, educators are reclaiming hours for 1-on-1 mentorship.&quot;
          </p>
        </motion.div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/applications">
              Explore The Systems <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
