export type Sector =
  | "E-commerce"
  | "B2B SaaS"
  | "Travel"
  | "Retail"
  | "Finance"
  | "Healthcare"
  | "Food & Beverage"
  | "Other";

export interface Benchmark {
  ctr: number;   // %
  cpc: number;   // €
  conv: number;  // %
  roas: number;  // x
}

export const BENCHMARKS: Record<Sector, Benchmark> = {
  "E-commerce":      { ctr: 2.5, cpc: 0.80, conv: 3.2, roas: 4.5 },
  "B2B SaaS":        { ctr: 2.0, cpc: 2.50, conv: 2.5, roas: 3.0 },
  "Travel":          { ctr: 3.5, cpc: 0.65, conv: 2.8, roas: 5.0 },
  "Retail":          { ctr: 2.8, cpc: 0.55, conv: 3.5, roas: 5.5 },
  "Finance":         { ctr: 1.8, cpc: 3.50, conv: 2.0, roas: 2.5 },
  "Healthcare":      { ctr: 2.2, cpc: 1.80, conv: 2.8, roas: 3.5 },
  "Food & Beverage": { ctr: 2.5, cpc: 0.70, conv: 3.0, roas: 4.0 },
  "Other":           { ctr: 2.47, cpc: 1.50, conv: 2.83, roas: 4.0 },
};

export const SECTORS: Sector[] = Object.keys(BENCHMARKS) as Sector[];

export interface MetricScore {
  metric: string;
  label: string;
  userValue: number;
  benchmark: number;
  score: number; // 0-100
  unit: string;
  higherIsBetter: boolean;
}

export interface GradeResult {
  overall: number;
  metrics: MetricScore[];
  recommendations: string[];
}

export function gradeAds(
  sector: Sector,
  ctr: number,
  cpc: number,
  conv: number,
  roas: number,
): GradeResult {
  const b = BENCHMARKS[sector];

  const scoreMetric = (val: number, bench: number, higherIsBetter: boolean): number => {
    const ratio = higherIsBetter ? val / bench : bench / val;
    return Math.min(100, Math.max(0, Math.round(ratio * 50 + (ratio >= 1 ? (ratio - 1) * 25 : 0))));
  };

  const metrics: MetricScore[] = [
    { metric: "ctr", label: "Click-Through Rate (CTR)", userValue: ctr, benchmark: b.ctr, score: scoreMetric(ctr, b.ctr, true), unit: "%", higherIsBetter: true },
    { metric: "cpc", label: "Cost Per Click (CPC)", userValue: cpc, benchmark: b.cpc, score: scoreMetric(cpc, b.cpc, false), unit: "€", higherIsBetter: false },
    { metric: "conv", label: "Conversieratio", userValue: conv, benchmark: b.conv, score: scoreMetric(conv, b.conv, true), unit: "%", higherIsBetter: true },
    { metric: "roas", label: "Return on Ad Spend", userValue: roas, benchmark: b.roas, score: scoreMetric(roas, b.roas, true), unit: "x", higherIsBetter: true },
  ];

  const overall = Math.round(metrics.reduce((sum, m) => sum + m.score, 0) / metrics.length);

  const recommendations: string[] = [];
  const sorted = [...metrics].sort((a, b) => a.score - b.score);

  for (const m of sorted) {
    if (m.score < 70 && recommendations.length < 5) {
      if (m.metric === "ctr") {
        recommendations.push(`Je CTR van ${m.userValue}% ligt onder het benchmark van ${m.benchmark}%. Overweeg je advertentieteksten en extensies te verbeteren, en test meer specifieke zoekwoorden.`);
      } else if (m.metric === "cpc") {
        recommendations.push(`Je CPC van €${m.userValue.toFixed(2)} is hoger dan het branche-gemiddelde van €${m.benchmark.toFixed(2)}. Optimaliseer je kwaliteitsscore en verfijn je zoekwoordstrategie.`);
      } else if (m.metric === "conv") {
        recommendations.push(`Je conversieratio van ${m.userValue}% kan beter (benchmark: ${m.benchmark}%). Focus op landingspagina-optimalisatie en zorg dat je zoekwoorden aansluiten bij de zoekintentie.`);
      } else if (m.metric === "roas") {
        recommendations.push(`Je ROAS van ${m.userValue}x ligt onder de ${m.benchmark}x benchmark. Analyseer welke campagnes het minst opleveren en herverdeel je budget naar topperformers.`);
      }
    }
  }

  if (recommendations.length === 0) {
    recommendations.push("Uitstekend! Je campagnes presteren boven het branche-gemiddelde op alle metrics. Blijf testen en optimaliseren om je voorsprong te behouden.");
  }

  if (overall < 60) {
    recommendations.push("Overweeg een strategische review van je hele account-structuur. Een expert kan helpen om snel verbeteringen door te voeren.");
  }

  return { overall, metrics, recommendations };
}
