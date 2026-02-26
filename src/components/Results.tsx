"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FormData } from "@/app/page";
import { gradeAds, GradeResult } from "@/lib/benchmarks";
import ScoreGauge from "./ScoreGauge";
import MetricBar from "./MetricBar";
import LeadForm from "./LeadForm";

interface Props {
  data: FormData;
  onReset: () => void;
}

export default function Results({ data, onReset }: Props) {
  const [showLead, setShowLead] = useState(false);
  const result: GradeResult = useMemo(
    () => gradeAds(data.sector, data.ctr, data.cpc, data.convRate, data.roas),
    [data]
  );

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}?shared=true`
    : "";

  const copyShare = () => {
    navigator.clipboard.writeText(shareUrl);
    alert("Link gekopieerd!");
  };

  const scoreLabel = result.overall >= 75 ? "Uitstekend" : result.overall >= 50 ? "Gemiddeld" : "Kan beter";
  const scoreColor = result.overall >= 75 ? "#22c55e" : result.overall >= 50 ? "#eab308" : "#ef4444";

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Jouw Google Ads Score</h1>
        <p className="text-white/50 text-lg">{data.companyName} — {data.sector}</p>
      </div>

      {/* Overall Score */}
      <motion.div
        className="bg-[#111] rounded-2xl p-8 border border-white/5 flex flex-col items-center"
        initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}
      >
        <ScoreGauge score={result.overall} color={scoreColor} />
        <p className="text-2xl font-bold mt-4" style={{ color: scoreColor }}>{scoreLabel}</p>
        <p className="text-white/40 text-sm mt-1">Score gebaseerd op branche-benchmarks voor {data.sector}</p>
      </motion.div>

      {/* Per-metric breakdown */}
      <div className="bg-[#111] rounded-2xl p-6 md:p-8 border border-white/5 space-y-6">
        <h2 className="text-xl font-bold">Score per metric</h2>
        {result.metrics.map((m, i) => (
          <motion.div key={m.metric} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
            <MetricBar metric={m} />
          </motion.div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-[#111] rounded-2xl p-6 md:p-8 border border-white/5">
        <h2 className="text-xl font-bold mb-4">💡 Aanbevelingen</h2>
        <ul className="space-y-3">
          {result.recommendations.map((r, i) => (
            <motion.li
              key={i}
              className="flex gap-3 text-white/80"
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
            >
              <span className="text-[#0047FF] font-bold shrink-0">{i + 1}.</span>
              <span>{r}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      {!showLead ? (
        <motion.div
          className="bg-gradient-to-r from-[#0047FF]/20 to-[#0047FF]/5 rounded-2xl p-6 md:p-8 border border-[#0047FF]/20 text-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-2">Wil je weten hoe je dit verbetert?</h2>
          <p className="text-white/50 mb-6">Onze specialisten analyseren je account en geven concrete verbeterpunten.</p>
          <button
            onClick={() => setShowLead(true)}
            className="bg-[#0047FF] hover:bg-[#0038CC] text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            Gratis adviesgesprek aanvragen
          </button>
        </motion.div>
      ) : (
        <LeadForm companyName={data.companyName} />
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-center">
        <button onClick={copyShare} className="border border-white/10 hover:border-white/20 text-white/60 hover:text-white text-sm px-5 py-2.5 rounded-xl transition-colors">
          🔗 Deel resultaat
        </button>
        <button onClick={onReset} className="border border-white/10 hover:border-white/20 text-white/60 hover:text-white text-sm px-5 py-2.5 rounded-xl transition-colors">
          ↺ Opnieuw testen
        </button>
      </div>
    </div>
  );
}
