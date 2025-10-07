// src/components/ColdChainGauge.jsx
import React from "react";

export default function ColdChainGauge({
  value = 90,
  title = "Cadenas de Frío Exitosas",
  subtitle = "De todas las exportaciones",
  minLabel = "0%",
  maxLabel = "100%",
  size = "sm",         // "xs" | "sm" | "md" | "lg"
  fluid = true,        // 👈 NUEVO: hace al gauge responsive (width 100%)
  className = "",
}) {
  const v = Math.max(0, Math.min(100, value));

  // Base geometry (para fluid); y presets si fluid=false
  const PRESETS = {
    xs: { w: 150, h: 100, r: 55, stroke: 9,  circleR: 16, pctFs: 12, valFs: 14 },
    sm: { w: 180, h: 120, r: 65, stroke: 10, circleR: 18, pctFs: 12, valFs: 16 },
    md: { w: 220, h: 140, r: 80, stroke: 12, circleR: 20, pctFs: 14, valFs: 18 },
    lg: { w: 260, h: 160, r: 95, stroke: 14, circleR: 22, pctFs: 16, valFs: 20 },
  };
  const BASE = PRESETS.md; // base para el modo fluid
  const P = PRESETS[size] || PRESETS.sm;

  const w = fluid ? BASE.w : P.w;
  const h = fluid ? BASE.h : P.h;

  const cx = w / 2;
  const cy = h - 10;
  const r  = fluid ? BASE.r  : P.r;
  const stroke   = fluid ? BASE.stroke   : P.stroke;
  const circleR  = fluid ? BASE.circleR  : P.circleR;
  const pctFs    = fluid ? BASE.pctFs    : P.pctFs;
  const valFs    = fluid ? BASE.valFs    : P.valFs;

  const angle = Math.PI - (v / 100) * Math.PI;
  const track  = describeArc(cx, cy, r, Math.PI, 0);
  const filled = describeArc(cx, cy, r, Math.PI, angle);

  const color = v >= 85 ? "#10B981" : v >= 70 ? "#F59E0B" : "#EF4444";

  return (
    <div className={`card p-4 ${className}`}>
      <div className="mb-2">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-base-sub">{subtitle}</div>
      </div>

      {/* SVG responsive con viewBox */}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mx-auto block"
        style={{ width: "100%", height: "auto" }}   // 👈 full width
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="gBlue" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>

        <path d={track}  fill="none" stroke="#28323f" strokeWidth={stroke} strokeLinecap="round" />
        <path d={filled} fill="none" stroke="url(#gBlue)" strokeWidth={stroke} strokeLinecap="round" />

        {/* círculo del % */}
        <circle cx={cx} cy={cy - (circleR + 6)} r={circleR} fill="#1F2937" stroke="#1E3A8A" strokeWidth="1" />
        <text x={cx} y={cy - (circleR + 4)} textAnchor="middle" dominantBaseline="middle"
              fontSize={pctFs} fill="#60A5FA" fontWeight="700">%</text>

        {/* “píldora” inferior con valor y extremos */}
        <g>
          <rect x={cx - 65} y={cy - 10} width={130} height={26} rx="12" fill="#0F172A" stroke="#1F2A40" />
          <text x={cx - 54} y={cy + 6} fontSize="10" fill="#9CA3AF">{minLabel}</text>
          <text x={cx + 40} y={cy + 6} fontSize="10" fill="#9CA3AF">{maxLabel}</text>
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={color}>
            {v.toFixed(0)}%
          </text>
        </g>
      </svg>
    </div>
  );
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end   = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = endAngle - startAngle <= Math.PI ? 0 : 1;
  return ["M", start.x, start.y, "A", r, r, 0, largeArcFlag, 1, end.x, end.y].join(" ");
}
function polarToCartesian(cx, cy, r, angle) {
  return { x: cx + r * Math.cos(angle), y: cy - r * Math.sin(angle) };
}
