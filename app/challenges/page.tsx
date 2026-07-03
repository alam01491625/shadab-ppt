"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, AlertTriangle, Shield, Fingerprint } from "lucide-react";
import { TeacherInsight } from "@/components/shared/TeacherModeContext";
import { motion } from "framer-motion";

export default function ChallengesPage() {
  const challenges = [
    {
      title: "Algorithmic Bias",
      description: "Models are trained on historical data. If that data contains societal biases (e.g., gender, race, socioeconomic status), the AI will replicate and scale those biases in its grading or recommendations.",
      icon: <AlertTriangle className="h-8 w-8 text-white" />,
      color: "bg-red-500",
      border: "border-red-500"
    },
    {
      title: "Data Privacy",
      description: "Adaptive learning requires constant, deep logging of student behavior. The risk of data breaches or unethical monetization of student profiles by third-party vendors is a critical concern.",
      icon: <Fingerprint className="h-8 w-8 text-white" />,
      color: "bg-amber-500",
      border: "border-amber-500"
    },
    {
      title: "Loss of Human Connection",
      description: "Over-reliance on AI interfaces could diminish the emotional and social development that naturally occurs through teacher-student and peer-to-peer relationships.",
      icon: <Shield className="h-8 w-8 text-white" />,
      color: "bg-blue-500",
      border: "border-blue-500"
    }
  ];

  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#ef4444 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="flex flex-col md:flex-row gap-12 items-center mb-24"
        >
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-black mb-8 text-slate-900 tracking-tighter uppercase drop-shadow-sm">The Critical Lens</h1>
            <div className="inline-block bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl transform -rotate-1">
              <p className="text-xl text-slate-700 font-bold">
                Technology is not neutral. Integrating AI into education introduces massive ethical minefields that must be navigated with extreme caution.
              </p>
            </div>
          </div>
          <div className="relative w-full max-w-md aspect-square md:ml-auto bg-white border-8 border-slate-900 rounded-[3rem] shadow-[16px_16px_0px_0px_rgba(15,23,42,1)] transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden">
            <Image 
              src="/illustrations/ai_ethics_light.png" 
              alt="Bright Glossy AI Ethics" 
              fill
              className="object-cover scale-110 animate-[float_6s_ease-in-out_infinite]"
              priority
            />
          </div>
        </motion.div>

        <TeacherInsight title="Guided Discussion">
          Have students debate the privacy implications. Ask: &quot;If an AI knows exactly how you learn, who owns that data? The school, the tech company, or you?&quot;
        </TeacherInsight>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {challenges.map((challenge, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.8, type: "spring", bounce: 0.4 }}
              className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] transition-all duration-300 flex flex-col h-full"
            >
              <div className={`p-4 ${challenge.color} rounded-2xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-8 transform -rotate-2 w-max inline-flex items-center justify-center`}>
                {challenge.icon}
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">{challenge.title}</h2>
              <p className="text-slate-600 font-medium leading-relaxed flex-1">
                {challenge.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/activities">
              Enter The Simulation <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
