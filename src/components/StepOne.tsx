"use client";

import { FormData } from "@/app/page";
import { SECTORS, Sector } from "@/lib/benchmarks";

interface Props {
  data: FormData;
  onChange: (d: FormData) => void;
  onNext: () => void;
}

export default function StepOne({ data, onChange, onNext }: Props) {
  const valid = data.companyName.trim().length > 0;

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Hoe presteren jouw Google Ads?</h1>
      <p className="text-white/50 mb-8 text-lg">Vul je gegevens in en ontdek het in 2 minuten.</p>

      <div className="bg-[#111] rounded-2xl p-6 md:p-8 space-y-5 border border-white/5">
        <div>
          <label className="block text-sm font-medium text-white/70 mb-1.5">Bedrijfsnaam *</label>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => onChange({ ...data, companyName: e.target.value })}
            placeholder="Jouw bedrijf"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/70 mb-1.5">Website</label>
          <input
            type="url"
            value={data.website}
            onChange={(e) => onChange({ ...data, website: e.target.value })}
            placeholder="https://jouwbedrijf.nl"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/70 mb-1.5">Sector *</label>
          <select
            value={data.sector}
            onChange={(e) => onChange({ ...data, sector: e.target.value as Sector })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#0047FF] transition-colors appearance-none"
          >
            {SECTORS.map((s) => (
              <option key={s} value={s} className="bg-[#111]">{s}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onNext}
          disabled={!valid}
          className="w-full bg-[#0047FF] hover:bg-[#0038CC] disabled:opacity-30 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors mt-4"
        >
          Volgende →
        </button>
      </div>
    </div>
  );
}
