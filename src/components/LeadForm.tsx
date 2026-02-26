"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function LeadForm({ companyName }: { companyName: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    const lead = { name, email, phone, companyName, date: new Date().toISOString() };
    const leads = JSON.parse(localStorage.getItem("nodefy-leads") || "[]");
    leads.push(lead);
    localStorage.setItem("nodefy-leads", JSON.stringify(leads));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        className="bg-gradient-to-r from-[#22c55e]/20 to-[#22c55e]/5 rounded-2xl p-8 border border-[#22c55e]/20 text-center"
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      >
        <p className="text-2xl font-bold mb-2">✅ Bedankt!</p>
        <p className="text-white/50">We nemen zo snel mogelijk contact met je op.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="bg-gradient-to-r from-[#0047FF]/20 to-[#0047FF]/5 rounded-2xl p-6 md:p-8 border border-[#0047FF]/20"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    >
      <h2 className="text-2xl font-bold mb-2 text-center">Gratis adviesgesprek aanvragen</h2>
      <p className="text-white/50 mb-6 text-center">Laat je gegevens achter en wij nemen contact op.</p>
      <div className="space-y-4 max-w-md mx-auto">
        <input type="text" placeholder="Je naam *" value={name} onChange={(e) => setName(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF]" />
        <input type="email" placeholder="E-mailadres *" value={email} onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF]" />
        <input type="tel" placeholder="Telefoonnummer (optioneel)" value={phone} onChange={(e) => setPhone(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#0047FF]" />
        <button
          onClick={submit}
          disabled={!name.trim() || !email.trim()}
          className="w-full bg-[#0047FF] hover:bg-[#0038CC] disabled:opacity-30 text-white font-semibold py-3.5 rounded-xl transition-colors"
        >
          Verstuur →
        </button>
      </div>
    </motion.div>
  );
}
