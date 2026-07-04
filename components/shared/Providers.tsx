"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { TeacherModeProvider } from "./TeacherModeContext";
import { PinLock } from "./PinLock";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lenisRef, setLenisRef] = useState<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    setLenisRef(lenis);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!lenisRef) return;
    
    // Force scroll to top on route change using Lenis API.
    // We use requestAnimationFrame and a slight timeout because Next.js 
    // App Router's DOM updates and native scroll restoration can 
    // happen asynchronously and override our scroll command.
    requestAnimationFrame(() => {
      lenisRef.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    });
    
    const timeout = setTimeout(() => {
      lenisRef.scrollTo(0, { immediate: true });
    }, 100);
    
    return () => clearTimeout(timeout);
  }, [pathname, lenisRef]);

  return (
    <TeacherModeProvider>
      <div className="min-h-full flex flex-col relative z-0">
        <PinLock>
          {children}
        </PinLock>
      </div>
    </TeacherModeProvider>
  );
}
