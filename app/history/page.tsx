"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { timelineEvents } from "@/data/timeline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HistoryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          end: "bottom 80%",
          scrub: true,
        },
      });

      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");
      items.forEach((item, i) => {
        const isEven = i % 2 === 0;
        gsap.fromTo(
          item,
          { opacity: 0, x: isEven ? -50 : 50, scale: 0.9 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="py-32 relative bg-slate-50 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#3b82f6 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <Container className="relative z-10">
        <div className="text-center mb-32 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-slate-900 tracking-tighter uppercase drop-shadow-sm">Evolution of EdTech</h1>
          <p className="text-xl text-slate-600 font-bold bg-white p-4 border-4 border-slate-900 shadow-3d rounded-2xl inline-block transform rotate-1">
            From basic branching logic to generative models.
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto py-10">
          {/* Thick solid center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2 bg-slate-200 hidden md:block rounded-full border-2 border-slate-900" />
          <div 
            ref={lineRef}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-2 bg-primary hidden md:block rounded-full border-2 border-slate-900" 
            style={{ height: "0%" }}
          />

          <div className="space-y-24 md:space-y-48">
            {timelineEvents.map((event, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className={`timeline-item relative flex flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''} items-center w-full`}>
                  
                  {/* Floating Node on the line */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-secondary border-4 border-slate-900 shadow-3d z-10 hidden md:block" />
                  
                  <div className="md:w-1/2 w-full px-8 flex flex-col">
                    <div className={`bg-white border-4 border-slate-900 p-8 rounded-3xl shadow-3d hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] transition-all duration-300 ${isEven ? 'md:text-right md:items-end' : 'md:text-left md:items-start'}`}>
                      <div className="inline-block bg-primary text-white font-black text-4xl px-4 py-2 rounded-xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-6 transform -rotate-3">{event.year}</div>
                      <h2 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-wide">{event.title}</h2>
                      <p className="text-slate-600 mb-6 leading-relaxed font-medium">{event.description}</p>
                      <div className="inline-block px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-sm uppercase font-bold border-2 border-slate-900">
                        {event.milestone}
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2 w-full" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-40 flex justify-center pb-24">
          <Button asChild className="h-16 px-10 rounded-xl bg-white text-slate-900 border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover uppercase tracking-widest font-black transition-all duration-200">
            <Link href="/how-ai-works">
              Enter The Engine <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
