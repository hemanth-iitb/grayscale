"use client";

import { useCountUp } from "@/lib/useCountUp";

interface StatItemProps {
  value: string;
  label: string;
}

function StatItem({ value, label }: StatItemProps) {
  const num = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[\d]/g, "");
  const { count, ref } = useCountUp({ end: num, duration: 2200 });

  return (
    <div ref={ref} className="text-center py-10 px-4">
      <p className="font-montserrat font-black text-5xl md:text-6xl text-gold leading-none tabular-nums">
        {Math.floor(count)}
        <span>{suffix}</span>
      </p>
      <p className="mt-3 font-montserrat text-xs font-600 tracking-[0.3em] uppercase text-ink-gray">
        {label}
      </p>
    </div>
  );
}

const stats = [
  { value: "500+", label: "Weddings" },
  { value: "18", label: "Countries" },
  { value: "32+", label: "Cities" },
  { value: "12+", label: "Years" },
];

export default function StatsRow() {
  return (
    <section className="border-b border-ink-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-ink-border">
          {stats.map((stat) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
