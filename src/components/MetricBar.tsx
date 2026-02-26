"use client";

import { motion } from "framer-motion";
import { MetricScore } from "@/lib/benchmarks";

export default function MetricBar({ metric }: { metric: MetricScore }) {
  const color = metric.score >= 75 ? "#22c55e" : metric.score >= 50 ? "#eab308" : "#ef4444";
  const displayUser = metric.unit === "€" ? `€${metric.userValue.toFixed(2)}` : `${metric.userValue}${metric.unit}`;
  const displayBench = metric.unit === "€" ? `€${metric.benchmark.toFixed(2)}` : `${metric.benchmark}${metric.unit}`;

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{metric.label}</span>
        <span className="text-sm font-bold" style={{ color }}>{metric.score}/100</span>
      </div>
      <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${metric.score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-1.5 text-xs text-white/40">
        <span>Jouw waarde: <span className="text-white/70">{displayUser}</span></span>
        <span>Benchmark: <span className="text-white/70">{displayBench}</span></span>
      </div>
    </div>
  );
}
