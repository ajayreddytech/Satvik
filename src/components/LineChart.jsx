// Simple responsive SVG line chart. X = month/year labels, Y = score.
export default function LineChart({ points, maxY, color = '#b9a6ff' }) {
  const W = 600;
  const H = 260;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 44;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const n = points.length;

  const xFor = (i) => (n === 1 ? padL + innerW / 2 : padL + (innerW * i) / (n - 1));
  const yFor = (v) => padT + innerH - (innerH * Math.min(v, maxY)) / maxY;

  const ticks = [];
  const step = maxY <= 8 ? 1 : Math.ceil(maxY / 4);
  for (let v = 0; v <= maxY; v += step) ticks.push(v);
  if (ticks[ticks.length - 1] !== maxY) ticks.push(maxY);

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(i)},${yFor(p.value)}`).join(' ');
  const area = n
    ? `${path} L${xFor(n - 1)},${padT + innerH} L${xFor(0)},${padT + innerH} Z`
    : '';
  const labelEvery = n > 8 ? Math.ceil(n / 8) : 1;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Score over time">
      <defs>
        <linearGradient id={`fill-${color.replace('#', '')}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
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
      {n > 0 && <path d={area} fill={`url(#fill-${color.replace('#', '')})`} />}
      {n > 0 && <path d={path} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={xFor(i)} cy={yFor(p.value)} r="5" fill={color} className="dot" />
          {i % labelEvery === 0 && (
            <text x={xFor(i)} y={H - 16} textAnchor="middle" className="axis-label">
              {p.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
