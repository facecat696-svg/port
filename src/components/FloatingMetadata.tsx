import React, { useState, useEffect, useRef, useCallback } from "react";

interface MetricCard {
  id: number;
  metric: string;
  label: string;
  lines: string[];
  accentClass: string;
  labelClass: string;
}

interface CardState {
  id: number;
  x: number;        // % of container
  y: number;
  vx: number;
  vy: number;
  targetX: number | null;
  targetY: number | null;
  gathered: boolean;
}

const METRICS: MetricCard[] = [
  {
    id: 1,
    metric: "99.95%",
    label: "PAYMENT UPTIME",
    lines: ["Adeos gateway · zero critical", "outages in 18 months of live", "transaction processing."],
    accentClass: "text-accent-custom",
    labelClass: "text-accent-custom/50",
  },
  {
    id: 2,
    metric: "1,700+",
    label: "SDK DEVELOPERS",
    lines: ["Oxyde Rust SDK adopted across", "Unity, Unreal & WASM targets", "by game studio teams."],
    accentClass: "text-purple-400",
    labelClass: "text-purple-400/50",
  },
  {
    id: 3,
    metric: "$800K+",
    label: "TOKEN VALUATION",
    lines: ["Oxyde token peaked at all-time", "high during public SDK launch,", "reflecting community traction."],
    accentClass: "text-yellow-400",
    labelClass: "text-yellow-400/50",
  },
  {
    id: 4,
    metric: "70%",
    label: "LLM COST CUT",
    lines: ["ChattaTutor: switched to", "OpenRouter, cutting inference", "costs while matching quality."],
    accentClass: "text-emerald-400",
    labelClass: "text-emerald-400/50",
  },
  {
    id: 5,
    metric: "300+",
    label: "CONCURRENT USERS",
    lines: ["Afridol backend sustained", "300+ live connections via", "WebSockets & connection pools."],
    accentClass: "text-blue-400",
    labelClass: "text-blue-400/50",
  },
  {
    id: 6,
    metric: "1k+ Sessions",
    label: "TRANSACTIONS",
    lines: ["Adeos payment gateway", "processed 1,000+ transactions", "daily via Stripe & Node.js."],
    accentClass: "text-success-custom",
    labelClass: "text-success-custom/50",
  },
  {
    id: 7,
    metric: "400+",
    label: "LEARNERS SERVED",
    lines: ["ChattaTutor AI pipeline", "delivered NLP-structured courses", "to 400+ active students."],
    accentClass: "text-orange-400",
    labelClass: "text-orange-400/50",
  },
  {
    id: 8,
    metric: "50MB",
    label: "TTS AUDIO CACHE",
    lines: ["Oxyde async ElevenLabs TTS", "cache slashed repeated API", "calls for NPC voice synthesis."],
    accentClass: "text-pink-400",
    labelClass: "text-pink-400/50",
  },
];

// Staggered anchor positions inside the right 45% zone (in % of hero section width)
// Two columns: col 0 at 57%, col 1 at 78%. Card width 20% → rightmost edge = 98% (safe)
const GATHER_ANCHORS = METRICS.map((_, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  return {
    x: 57 + col * 21,   // col 0 → 57%, col 1 → 78%
    y: 3 + row * 23,    // 4 rows, 23% apart; all 8 cards span ~92% height
  };
});

const CARD_W = 20;  // % width — fits within right zone without clipping
const CARD_H = 20;  // estimated % height per card

const FLOAT_DELAY_MS = 5000;   // time on page before first float
const REGATHER_HOLD_MS = 10000;  // time gathered after click before float again

export default function FloatingMetadata({ systemTime: _systemTime }: { systemTime: string }) {
  const [phase, setPhase] = useState<"gathered" | "floating">("gathered");
  const [cards, setCards] = useState<CardState[]>(() =>
    METRICS.map((m, i) => ({
      id: m.id,
      x: GATHER_ANCHORS[i].x,
      y: GATHER_ANCHORS[i].y,
      vx: (Math.random() - 0.5) * 0.03,
      vy: (Math.random() - 0.5) * 0.03,
      targetX: GATHER_ANCHORS[i].x,
      targetY: GATHER_ANCHORS[i].y,
      gathered: true,
    }))
  );

  const rafRef = useRef<number>(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // --- Phase timer ---
  const releaseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const scheduleRelease = useCallback((delay: number) => {
    clearTimeout(releaseTimer.current);
    releaseTimer.current = setTimeout(() => {
      setPhase("floating");
      setCards((prev) =>
        prev.map((c) => ({ ...c, targetX: null, targetY: null, gathered: false }))
      );
    }, delay);
  }, []);

  // Initial gather → float
  useEffect(() => {
    scheduleRelease(FLOAT_DELAY_MS);
    return () => clearTimeout(releaseTimer.current);
  }, [scheduleRelease]);

  // --- Click handler: regather then release ---
  const handleClick = useCallback(() => {
    if (phaseRef.current === "gathered") return; // already gathered

    setPhase("gathered");
    setCards((prev) =>
      prev.map((c, i) => ({
        ...c,
        targetX: GATHER_ANCHORS[i].x,
        targetY: GATHER_ANCHORS[i].y,
        gathered: true,
      }))
    );
    scheduleRelease(REGATHER_HOLD_MS);
  }, [scheduleRelease]);

  // --- Animation loop ---
  useEffect(() => {
    const animate = () => {
      setCards((prev) => {
        return prev.map((card) => {
          if (card.targetX !== null && card.targetY !== null) {
            // Ease toward target
            const dx = card.targetX - card.x;
            const dy = card.targetY - card.y;
            const newX = card.x + dx * 0.08;
            const newY = card.y + dy * 0.08;
            return { ...card, x: newX, y: newY };
          }

          // Free float
          let { x, y, vx, vy } = card;
          x += vx;
          y += vy;

          if (x <= 0 || x + CARD_W >= 100) {
            vx *= -1;
            x = Math.max(0, Math.min(x, 100 - CARD_W));
          }
          if (y <= 0 || y + CARD_H >= 100) {
            vy *= -1;
            y = Math.max(0, Math.min(y, 100 - CARD_H));
          }

          return { ...card, x, y, vx, vy };
        });
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {cards.map((card, i) => {
        const meta = METRICS.find((m) => m.id === card.id)!;
        return (
          <div
            key={card.id}
            onClick={handleClick}
            className="absolute hidden md:block select-none cursor-pointer transition-opacity duration-500"
            style={{
              pointerEvents: phase === "floating" ? "auto" : "none",
              left: `${card.x}%`,
              top: `${card.y}%`,
              width: `${CARD_W}%`,
              willChange: "left, top",
              // Staggered fade-in on mount
              opacity: 1,
              transitionDelay: `${i * 80}ms`,
            }}
          >
            <div className="font-mono text-[10px] bg-[#0B0F14]/70 border border-border-custom/30 rounded-md px-3 py-2.5 space-y-0.5 backdrop-blur-sm hover:border-border-custom/60 transition-colors duration-200">
              <p className={`font-bold text-base leading-none ${meta.accentClass}`}>
                {meta.metric}
              </p>
              <p className={`font-semibold text-[9px] tracking-widest uppercase mt-0.5 ${meta.labelClass}`}>
                {meta.label}
              </p>
              <div className="pt-1 space-y-0.5 text-muted-custom/30">
                {meta.lines.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
