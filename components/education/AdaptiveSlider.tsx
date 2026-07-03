"use client";

import { useState } from "react";
import { BrainCircuit } from "lucide-react";

export function AdaptiveSlider() {
  const [difficulty, setDifficulty] = useState(50);

  const getPath = () => {
    if (difficulty < 30) return { title: "Foundational Review", color: "text-green-600", bg: "bg-green-100", border: "border-green-600" };
    if (difficulty < 70) return { title: "Standard Curriculum", color: "text-blue-600", bg: "bg-blue-100", border: "border-blue-600" };
    return { title: "Advanced Enrichment", color: "text-purple-600", bg: "bg-purple-100", border: "border-purple-600" };
  };

  const path = getPath();

  return (
    <div className="w-full max-w-2xl mx-auto space-y-10">
      <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-900">
        <label className="flex justify-between text-sm font-bold text-slate-500 mb-6 uppercase tracking-wider">
          <span>Struggling</span>
          <span>Excelling</span>
        </label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={difficulty}
          onChange={(e) => setDifficulty(parseInt(e.target.value))}
          className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer border-2 border-slate-900"
        />
      </div>

      <div className={`p-8 rounded-2xl border-4 border-slate-900 flex items-center gap-6 transition-colors duration-500 ${path.bg} shadow-sm transform -rotate-1 hover:rotate-0`}>
        <div className={`p-4 bg-white rounded-xl border-2 border-slate-900 ${path.color}`}>
          <BrainCircuit className="h-10 w-10" />
        </div>
        <div>
          <div className="text-sm font-bold text-slate-700 mb-1 uppercase tracking-wider">AI Recommended Path:</div>
          <div className={`text-3xl font-black ${path.color}`}>{path.title}</div>
        </div>
      </div>
    </div>
  );
}
