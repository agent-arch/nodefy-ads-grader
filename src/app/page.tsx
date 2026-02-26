"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepOne from "@/components/StepOne";
import StepTwo from "@/components/StepTwo";
import Results from "@/components/Results";
import { Sector } from "@/lib/benchmarks";

export interface FormData {
  companyName: string;
  website: string;
  sector: Sector;
  monthlySpend: number;
  cpc: number;
  ctr: number;
  convRate: number;
  roas: number;
}

const INITIAL: FormData = {
  companyName: "",
  website: "",
  sector: "E-commerce",
  monthlySpend: 0,
  cpc: 0,
  ctr: 0,
  convRate: 0,
  roas: 0,
};

export default function Home() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0047FF] flex items-center justify-center font-bold text-sm">N</div>
            <span className="font-semibold text-lg">Nodefy</span>
          </div>
          <span className="text-sm text-white/40">Google Ads Grader</span>
        </div>
      </header>

      {/* Progress */}
      {step < 3 && (
        <div className="max-w-4xl mx-auto w-full px-6 pt-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? "bg-[#0047FF]" : "bg-white/10"}`} />
            ))}
          </div>
          <p className="text-sm text-white/40 mt-2">Stap {step} van 3</p>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-start justify-center px-6 py-8">
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <StepOne data={data} onChange={setData} onNext={() => setStep(2)} />
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <StepTwo data={data} onChange={setData} onBack={() => setStep(1)} onNext={() => setStep(3)} />
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Results data={data} onReset={() => { setData(INITIAL); setStep(1); }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-4 text-center text-sm text-white/30">
        © {new Date().getFullYear()} Nodefy — Gratis Google Ads analyse tool
      </footer>
    </main>
  );
}
