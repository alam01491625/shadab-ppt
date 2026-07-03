"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { Brain, Menu, GraduationCap } from "lucide-react";
import { useTeacherMode } from "@/components/shared/TeacherModeContext";

export function Navbar() {
  const pathname = usePathname();
  const { isTeacherMode, toggleTeacherMode } = useTeacherMode();

  const links = [
    { href: "/", label: "Intro" },
    { href: "/history", label: "History" },
    { href: "/how-ai-works", label: "How it Works" },
    { href: "/applications", label: "Applications" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-md border-b-4 border-slate-900 shadow-3d-soft" />
      <Container className="relative h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl border-2 border-slate-900 shadow-sm group-hover:-rotate-6 transition-transform">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="font-black text-xl tracking-tighter text-slate-900 uppercase">AI Education</span>
        </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-black uppercase tracking-wider transition-colors",
                  pathname === link.href 
                    ? "text-primary border-b-4 border-primary pb-1" 
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTeacherMode}
              className={cn(
                "hidden md:flex items-center gap-2 text-sm px-4 py-2 rounded-xl border-4 shadow-sm transition-all font-bold uppercase",
                isTeacherMode 
                  ? "bg-amber-400 text-slate-900 border-slate-900 translate-y-1 shadow-none" 
                  : "bg-white text-slate-600 border-slate-900 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <GraduationCap className="h-5 w-5" />
              <span>Teacher Mode</span>
            </button>
            <button className="hidden md:flex items-center gap-3 text-sm font-bold text-slate-500 hover:text-slate-900 bg-white px-4 py-2 rounded-xl border-2 border-slate-900 shadow-sm transition-colors">
              <span>Search</span>
              <kbd className="bg-slate-200 px-2 py-0.5 rounded-md text-xs font-mono border border-slate-900 text-slate-700">⌘K</kbd>
            </button>
            <button className="md:hidden p-2 text-slate-900 bg-white rounded-xl border-2 border-slate-900">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </Container>
    </header>
  );
}
