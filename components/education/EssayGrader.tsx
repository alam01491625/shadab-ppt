"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle, AlertCircle } from "lucide-react";

export function EssayGrader() {
  const [text, setText] = useState("");
  const [isGrading, setIsGrading] = useState(false);
  const [isTypingDemo, setIsTypingDemo] = useState(false);
  const [result, setResult] = useState<null | { grade: string; grammar: number; clarity: number }>(null);

  const demoText = "Photosynthesis is the process used by plants, algae and certain bacteria to harness energy from sunlight and turn it into chemical energy. Here, water and carbon dioxide are converted into oxygen and energy-rich organic compounds like glucose.";

  const startDemo = () => {
    setText("");
    setResult(null);
    setIsTypingDemo(true);
    let i = 0;
    
    const typeInterval = setInterval(() => {
      setText((prev) => prev + demoText.charAt(i));
      i++;
      
      if (i >= demoText.length) {
        clearInterval(typeInterval);
        setIsTypingDemo(false);
        // Automatically trigger grading after typing finishes
        handleGrade(demoText);
      }
    }, 20); // Typing speed
  };

  const handleGrade = (forcedText?: string) => {
    const textToGrade = forcedText || text;
    if (textToGrade.length < 10) return;
    setIsGrading(true);
    setResult(null);
    
    // Simulate API delay
    setTimeout(() => {
      setIsGrading(false);
      setResult({
        grade: "A-",
        grammar: 92,
        clarity: 88,
      });
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        readOnly
        placeholder="Type a short paragraph about photosynthesis..."
        className="w-full h-32 p-4 rounded-xl bg-slate-50 border-2 border-slate-900 text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-400/50 resize-none shadow-sm cursor-not-allowed"
      />
      <div className="flex gap-4">
        <Button 
          onClick={() => handleGrade()} 
          disabled={text.length < 10 || isGrading || isTypingDemo}
          className="flex-1 h-14 rounded-xl bg-slate-900 text-white font-bold uppercase tracking-widest border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,0.3)] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,0.3)] disabled:opacity-50 disabled:transform-none disabled:shadow-[4px_4px_0px_0px_rgba(15,23,42,0.3)] transition-all"
        >
          {isGrading ? "Analyzing NLP..." : "Grade with AI"}
        </Button>
        <Button
          onClick={startDemo}
          disabled={isGrading || isTypingDemo}
          variant="outline"
          className="h-14 px-8 rounded-xl bg-sky-100 text-slate-900 border-2 border-slate-900 font-bold uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(15,23,42,0.3)] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,0.3)] hover:bg-sky-200 disabled:opacity-50 disabled:transform-none transition-all"
        >
          {isTypingDemo ? "Typing..." : "Run Demo"}
        </Button>
      </div>

      {result && (
        <div className="p-6 rounded-2xl bg-sky-100 border-4 border-slate-900 flex justify-between items-center shadow-sm">
          <div>
            <div className="text-sm font-bold text-slate-600 mb-1 uppercase tracking-wider">Estimated Grade</div>
            <div className="text-5xl font-black text-slate-900">{result.grade}</div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border-2 border-slate-900">
              <CheckCircle className="h-5 w-5 text-sky-500" />
              <span>Grammar: {result.grammar}%</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border-2 border-slate-900">
              <CheckCircle className="h-5 w-5 text-sky-500" />
              <span>Clarity: {result.clarity}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
