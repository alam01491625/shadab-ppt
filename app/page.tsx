"use client";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center overflow-hidden bg-slate-50">
      {/* Playful Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#94a3b8 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="text-center relative z-10 pt-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div className="relative w-full max-w-lg aspect-square bg-white border-8 border-slate-900 rounded-[3rem] shadow-[16px_16px_0px_0px_rgba(15,23,42,1)] transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden">
            <Image 
              src="/illustrations/ai_brain_hero_light.png" 
              alt="Bright Glossy AI Brain" 
              fill
              className="object-cover scale-110 animate-[float_6s_ease-in-out_infinite]"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-slate-900 uppercase leading-none drop-shadow-sm">
            Artificial <br/> Intelligence
          </h1>
          <div className="inline-block bg-primary text-white px-6 py-2 rounded-xl border-4 border-slate-900 shadow-3d mb-16 transform -rotate-2 hover:rotate-0 transition-transform">
            <p className="text-xl md:text-3xl font-bold tracking-tight uppercase">
              Transforming Education.
            </p>
          </div>
          
          <div className="flex justify-center mb-16">
            <Button asChild size="lg" className="rounded-xl px-12 h-16 text-xl font-bold tracking-widest uppercase bg-secondary text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover hover:bg-amber-400 transition-all duration-200">
              <Link href="/history">
                Begin Journey
              </Link>
            </Button>
          </div>

          <div className="flex justify-center pb-20">
            <div className="bg-white border-4 border-slate-900 rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transform rotate-1 hover:rotate-0 transition-transform text-left max-w-sm w-full relative">
              <div className="absolute -top-4 -left-4 bg-sky-400 text-slate-900 px-3 py-1 font-black text-xs uppercase tracking-widest border-2 border-slate-900 rounded-lg shadow-[4px_4px_0px_rgba(15,23,42,1)] -rotate-6">
                Student Details
              </div>
              <div className="space-y-2 mt-2 text-sm font-bold text-slate-700">
                <div className="flex justify-between border-b-2 border-slate-100 pb-1">
                  <span className="uppercase tracking-wider text-slate-500">Name:</span>
                  <span className="text-slate-900">Ambreen</span>
                </div>
                <div className="flex justify-between border-b-2 border-slate-100 pb-1">
                  <span className="uppercase tracking-wider text-slate-500">Father Name:</span>
                  <span className="text-slate-900">Raisuddin</span>
                </div>
                <div className="flex justify-between border-b-2 border-slate-100 pb-1">
                  <span className="uppercase tracking-wider text-slate-500">Enrollment No:</span>
                  <span className="text-slate-900">D247MAE045</span>
                </div>
                <div className="flex justify-between border-b-2 border-slate-100 pb-1">
                  <span className="uppercase tracking-wider text-slate-500">Email:</span>
                  <span className="text-slate-900 truncate ml-2">orhanali871@gmail.com</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="uppercase tracking-wider text-slate-500">Ph No:</span>
                  <span className="text-slate-900">8285646416</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs uppercase tracking-widest text-slate-500 font-bold bg-white px-3 py-1 rounded-full border-2 border-slate-900 shadow-[2px_2px_0px_rgba(15,23,42,1)]">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-6 w-6 text-slate-900 mt-2" />
        </motion.div>
      </motion.div>
    </div>
  );
}
