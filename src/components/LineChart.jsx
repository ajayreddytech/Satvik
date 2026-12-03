import { useState } from 'react';

// Responsive SVG line chart. Hovering (or tapping) a point shows its value. X = time (spaced by real month, so the axis stretches as months are added),
// Y = score. The line is a monotone cubic curve: it passes through every point and never overshoots.

// Smooth path through (xs, ys). Returns SVG path data.
function smoothPath(xs, ys) {
  const n = xs.length;
  if (n === 0) return '';
  if (n === 1) return `M${xs[0]},${ys[0]}`;

  // Slope of each segment.
  const d = [];
  for (let k = 0; k < n - 1; k++) {
    const dx = xs[k + 1] - xs[k];
    d[k] = dx === 0 ? 0 : (ys[k + 1] - ys[k]) / dx;
  }

  // Tangent at each point (Fritsch–Carlson).
  const m = new Array(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let k = 1; k < n - 1; k++) {
    m[k] = d[k - 1] * d[k] > 0 ? (d[k - 1] + d[k]) / 2 : 0;
  }
  for (let k = 0; k < n - 1; k++) {
    if (d[k] === 0) {
      m[k] = 0;
      m[k + 1] = 0;
      continue;
    }
    const a = m[k] / d[k];
    const b = m[k + 1] / d[k];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[k] = t * a * d[k];
      m[k + 1] = t * b * d[k];
    }
  }

  let path = `M${xs[0]},${ys[0]}`;
  for (let k = 0; k < n - 1; k++) {
    const h = xs[k + 1] - xs[k];
    const c1x = xs[k] + h / 3;
    const c1y = ys[k] + (m[k] * h) / 3;
    const c2x = xs[k + 1] - h / 3;
    const c2y = ys[k + 1] - (m[k + 1] * h) / 3;
    path += ` C${c1x},${c1y} ${c2x},${c2y} ${xs[k + 1]},${ys[k + 1]}`;
  }
  return path;
}

export default function LineChart({ points, maxY, color = '#6affb4' }) {
  const [hover, setHover] = useState(null);
  const W = 600;
  const H = 260;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 44;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const n = points.length;

  // Time scale: t is a month index (year * 12 + month). The axis runs from the first to the last month taken.
  const t0 = n ? Math.min(...points.map((p) => p.t)) : 0;
  const t1 = n ? Math.max(...points.map((p) => p.t)) : 0;
  const span = t1 - t0;
  const xFor = (i) => (span === 0 ? padL + innerW / 2 : padL + (innerW * (points[i].t - t0)) / span);
  const yFor = (v) => padT + innerH - (innerH * Math.min(v, maxY)) / maxY;

  const xs = points.map((_, i) => xFor(i));
  const ys = points.map((p) => yFor(p.value));

  const ticks = [];
  const step = maxY <= 8 ? 1 : Math.ceil(maxY / 4);
  for (let v = 0; v <= maxY; v += step) ticks.push(v);
  if (ticks[ticks.length - 1] !== maxY) ticks.push(maxY);

  const curve = smoothPath(xs, ys);
  const area = n ? `${curve} L${xs[n - 1]},${padT + innerH} L${xs[0]},${padT + innerH} Z` : '';
  const labelEvery = n > 8 ? Math.ceil(n / 8) : 1;
  const gradId = `fill-${color.replace('#', '')}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Score over time">
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} x2={W - padR} y1={yFor(t)} y2={yFor(t)} className="grid" />
          <text x={padL - 8} y={yFor(t) + 4} textAnchor="end" className="axis-label">
            {t}
          </text>
        </g>
      ))}
      {n > 0 && <path d={area} fill={`url(#${gradId})`} />}
      {n > 0 && (
        <path
          d={curve}
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      )}
      {points.map((p, i) => (
        <g
          key={i}
          onPointerEnter={() => setHover(i)}
          onPointerLeave={() => setHover(null)}
          onPointerDown={() => setHover(i)}
          className="point"
        >
          {/* Large invisible hit area so the point is easy to hover or tap. */}
          <circle cx={xs[i]} cy={ys[i]} r="14" fill="transparent" />
          <circle cx={xs[i]} cy={ys[i]} r={hover === i ? 7.5 : 5.5} fill={color} className="dot" />
          {i % labelEvery === 0 && (
            <text x={xs[i]} y={H - 16} textAnchor="middle" className="axis-label">
              {p.label}
            </text>
          )}
        </g>
      ))}
      {hover !== null && n > 0 && (() => {
        const boxW = 92;
        const boxH = 34;
        const cx = Math.min(Math.max(xs[hover], padL + boxW / 2), W - padR - boxW / 2);
        const top = ys[hover] - boxH - 12 < padT ? ys[hover] + 12 : ys[hover] - boxH - 12;
        return (
          <g className="tip" pointerEvents="none">
            <rect x={cx - boxW / 2} y={top} width={boxW} height={boxH} rx="10" className="tip-box" />
            <text x={cx} y={top + 22} textAnchor="middle" className="tip-text">
              {points[hover].value} · {points[hover].label}
            </text>
          </g>
        );
      })()}
    </svg>
  );
}
