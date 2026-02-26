"use client";

import { FormData } from "@/app/page";

interface Props {
  data: FormData;
  onChange: (d: FormData) => void;
  onBack: () => void;
  onNext: () => void;
}

const Field = ({ label, hint, value, onChange, prefix, suffix }: {
  label: string; hint?: string; value: number; onChange: (v: number) => void; prefix?: string; suffix?: string;
}) => (
  <div>
    <label className="block text-sm font-medium text-white/70 mb-1.5">{label}</label>
    {hint && <p className="text-xs text-white/30 mb-1.5">{hint}</p>}
    <div className="relative">
      {prefix && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">{prefix}</span>}
      <input
        type="number"
        step="any"
        min="0"
        value={value || ""}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF] transition-colors ${prefix ? "pl-8" : ""} ${suffix ? "pr-10" : ""}`}
        placeholder="0"
      />
      {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40">{suffix}</span>}
    </div>
  </div>
);

export default function StepTwo({ data, onChange, onBack, onNext }: Props) {
  const valid = data.ctr > 0 && data.cpc > 0 && data.convRate > 0 && data.roas > 0;

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Je Google Ads metrics</h1>
      <p className="text-white/50 mb-8 text-lg">Vul je gemiddelde maandelijkse cijfers in. Je vindt deze in Google Ads.</p>

      <div className="bg-[#111] rounded-2xl p-6 md:p-8 space-y-5 border border-white/5">
        <Field label="Maandelijks advertentiebudget" prefix="€" value={data.monthlySpend} onChange={(v) => onChange({ ...data, monthlySpend: v })} hint="Optioneel — je totale maandelijkse spend" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Gemiddelde CPC" prefix="€" value={data.cpc} onChange={(v) => onChange({ ...data, cpc: v })} />
          <Field label="CTR (Click-Through Rate)" suffix="%" value={data.ctr} onChange={(v) => onChange({ ...data, ctr: v })} />
          <Field label="Conversieratio" suffix="%" value={data.convRate} onChange={(v) => onChange({ ...data, convRate: v })} />
          <Field label="ROAS" suffix="x" value={data.roas} onChange={(v) => onChange({ ...data, roas: v })} hint="Return on Ad Spend (bijv. 4.5)" />
        </div>

        <div className="flex gap-3 mt-4">
          <button onClick={onBack} className="flex-1 border border-white/10 hover:border-white/20 text-white font-semibold py-3.5 rounded-xl transition-colors">
            ← Terug
          </button>
          <button
            onClick={onNext}
            disabled={!valid}
            className="flex-1 bg-[#0047FF] hover:bg-[#0038CC] disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors"
          >
            Bekijk resultaten →
          </button>
        </div>
      </div>
    </div>
  );
}
