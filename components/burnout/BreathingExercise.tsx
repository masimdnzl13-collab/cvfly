"use client";

import { useState, useEffect, useRef } from "react";

const PHASES = [
  { label: "Nefes Al", duration: 4, color: "bg-violet-200 text-violet-800" },
  { label: "Tut", duration: 7, color: "bg-indigo-200 text-indigo-800" },
  { label: "Ver", duration: 8, color: "bg-purple-200 text-purple-800" },
];

export default function BreathingExercise() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(PHASES[0].duration);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          setPhase((p) => {
            const next = (p + 1) % PHASES.length;
            if (next === 0) setCycles((c) => c + 1);
            setCount(PHASES[next].duration);
            return next;
          });
          return PHASES[(phase + 1) % PHASES.length].duration;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active, phase]);

  function toggle() {
    if (active) {
      setActive(false);
      setPhase(0);
      setCount(PHASES[0].duration);
    } else {
      setActive(true);
    }
  }

  const currentPhase = PHASES[phase];
  const progress = active ? ((PHASES[phase].duration - count) / PHASES[phase].duration) * 100 : 0;

  return (
    <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
      <h2 className="text-base font-semibold text-violet-900 mb-1">
        Nefes Egzersizi
      </h2>
      <p className="text-sm text-violet-600 mb-5">4-7-8 tekniği • Stresi anında azaltır</p>

      <div className="flex flex-col items-center gap-5">
        <div className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-1000 ${currentPhase.color} ${active ? "scale-110" : ""}`}>
          <div className="text-center">
            <div className="text-3xl font-bold">{active ? count : "4-7-8"}</div>
            <div className="text-xs font-medium mt-0.5">
              {active ? currentPhase.label : "Hazır"}
            </div>
          </div>
          {active && (
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="58" fill="none" stroke="white" strokeOpacity="0.4" strokeWidth="4" />
              <circle
                cx="64" cy="64" r="58" fill="none"
                stroke="white" strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 58}`}
                strokeDashoffset={`${2 * Math.PI * 58 * (1 - progress / 100)}`}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
          )}
        </div>

        {active && cycles > 0 && (
          <div className="text-sm text-violet-600">
            {cycles} döngü tamamlandı
          </div>
        )}

        <button
          onClick={toggle}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-colors ${
            active
              ? "bg-red-100 hover:bg-red-200 text-red-700"
              : "bg-violet-600 hover:bg-violet-700 text-white"
          }`}
        >
          {active ? "Durdur" : "Başlat"}
        </button>

        <div className="text-xs text-violet-500 text-center max-w-xs">
          4 saniye nefes al → 7 saniye tut → 8 saniye ver.
          3-4 döngü yapın.
        </div>
      </div>
    </div>
  );
}
