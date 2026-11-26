import { useId } from 'react';

/** Gráfico decorativo de conectividad (nodos y líneas) */
const NODES = [
  [60, 80], [180, 40], [300, 110], [420, 60], [520, 150], [110, 210], [240, 250], [370, 220],
  [480, 290], [60, 340], [190, 380], [330, 360], [450, 420], [560, 360],
];
const LINKS = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2], [6, 7], [7, 3], [7, 8], [4, 8],
  [5, 9], [9, 10], [10, 6], [10, 11], [11, 7], [11, 12], [12, 8], [8, 13], [12, 13],
];

export default function NetworkPattern({ className = '' }) {
  const gradientId = `np-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 620 460" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1">
          <stop offset="0%" stopColor="#03aee2" />
          <stop offset="100%" stopColor="#03d9b3" />
        </linearGradient>
      </defs>
      {LINKS.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={`url(#${gradientId})`} strokeWidth="1.5" opacity="0.7" />
      ))}
      {NODES.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 3 === 0 ? 9 : 6} fill="#ffffff" opacity="0.15" />
          <circle cx={x} cy={y} r={i % 3 === 0 ? 4.5 : 3} fill={i % 2 ? '#03d9b3' : '#03aee2'} />
        </g>
      ))}
    </svg>
  );
}
