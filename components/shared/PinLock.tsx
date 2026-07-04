"use client";

import { useState, useEffect } from "react";
import { Lock, Unlock, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function PinLock({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    // Check if the user is already authenticated in this session
    const auth = sessionStorage.getItem("shadab_auth_pin");
    if (auth === "true") {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === "1625") {
      sessionStorage.setItem("shadab_auth_pin", "true");
      setIsAuthenticated(true);
    } else {
      setError(true);
      setPin("");
      setTimeout(() => setError(false), 2000);
    }
  };

  // Don't render anything while checking session storage to prevent flash
  if (isAuthenticated === null) {
    return null;
  }

  // Render the actual app if authenticated
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Render the lock screen
  return (
    <div className="fixed inset-0 z-[9999] bg-slate-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#94a3b8 2px, transparent 2px)', backgroundSize: '32px 32px' }} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-white border-4 border-slate-900 rounded-3xl p-8 md:p-12 shadow-[16px_16px_0px_0px_rgba(15,23,42,1)]"
      >
        <div className="flex justify-center mb-8">
          <div className="bg-amber-400 p-4 rounded-2xl border-4 border-slate-900 shadow-3d transform -rotate-3">
            <Lock className="w-12 h-12 text-slate-900" />
          </div>
        </div>

        <h1 className="text-3xl font-black text-center text-slate-900 uppercase tracking-widest mb-2">Restricted Access</h1>
        <p className="text-center text-slate-500 font-bold mb-8">Enter presentation PIN to continue</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              className={`w-full text-center text-4xl font-black tracking-[0.5em] p-6 rounded-2xl border-4 outline-none transition-all ${
                error 
                  ? 'border-red-500 bg-red-50 text-red-900' 
                  : 'border-slate-900 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-amber-400/50'
              }`}
              autoFocus
            />
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 mt-4 text-red-600 font-bold"
              >
                <AlertCircle className="w-5 h-5" /> Incorrect PIN
              </motion.div>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full h-16 text-xl font-black uppercase tracking-widest bg-slate-900 text-white rounded-xl border-4 border-slate-900 shadow-3d hover:translate-y-1 hover:translate-x-1 hover:shadow-3d-hover hover:bg-amber-400 hover:text-slate-900 transition-all flex items-center justify-center"
          >
            Unlock <Unlock className="ml-3 w-6 h-6" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
