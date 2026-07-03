import { Container } from "@/components/shared/Container";
import { Globe, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t-4 border-slate-900 bg-slate-100 py-16 mt-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="inline-block bg-slate-900 text-white px-4 py-1 rounded-lg border-2 border-slate-900 mb-6 transform -rotate-2">
              <h3 className="text-xl font-black uppercase tracking-widest">AI in Education</h3>
            </div>
            <p className="text-base text-slate-600 font-medium max-w-sm leading-relaxed">
              An interactive journey exploring the impact, ethics, and future of Artificial Intelligence in learning environments.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest border-b-2 border-slate-900 pb-2 inline-block">Chapters</h4>
            <ul className="space-y-3 text-sm font-bold text-slate-500 uppercase tracking-wide">
              <li><Link href="/" className="hover:text-primary transition-colors hover:translate-x-1 block">Introduction</Link></li>
              <li><Link href="/history" className="hover:text-primary transition-colors hover:translate-x-1 block">History</Link></li>
              <li><Link href="/how-ai-works" className="hover:text-primary transition-colors hover:translate-x-1 block">How AI Works</Link></li>
              <li><Link href="/impact" className="hover:text-primary transition-colors hover:translate-x-1 block">Impact & Data</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest border-b-2 border-slate-900 pb-2 inline-block">Resources</h4>
            <ul className="space-y-3 text-sm font-bold text-slate-500 uppercase tracking-wide">
              <li><a href="https://unesdoc.unesco.org/ark:/48223/pf0000376709" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hover:translate-x-1 block">UNESCO AI Report</a></li>
              <li><a href="https://www.weforum.org/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors hover:translate-x-1 block">WEF Education 4.0</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t-2 border-slate-300 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            © {new Date().getFullYear()} Educational Project.
          </p>
          <div className="flex gap-4 text-slate-600">
            <a href="#" className="p-2 bg-white rounded-lg border-2 border-slate-900 shadow-sm hover:-translate-y-1 hover:text-primary transition-all"><Globe className="h-5 w-5" /></a>
            <a href="#" className="p-2 bg-white rounded-lg border-2 border-slate-900 shadow-sm hover:-translate-y-1 hover:text-primary transition-all"><Mail className="h-5 w-5" /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
