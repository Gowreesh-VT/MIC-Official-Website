/** Pixel gold trophy. */
export function Trophy({ className }: { className: string }) {
  return (
    <svg viewBox="1 2 14 12" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <path fill="#4D2304" d="M1 3h2v5H1zM13 3h2v5h-2zM3 7h1v1H3zM12 7h1v1h-1zM4 2h8v6H4zM6 8h4v4H6zM4 12h8v2H4z" />
      <path fill="#E5A039" d="M2 4h1v3H2zM13 4h1v3h-1zM5 3h6v4H5zM7 8h2v4H7zM5 13h6v1H5z" />
      <path fill="#FCD722" d="M6 3h4v4H6z" />
      <path fill="#FFE27A" d="M7 3h2v4H7zM8 8h1v4H8zM6 13h4v1H6z" />
    </svg>
  );
}

const MEDAL_COLORS: Record<number, { fill: string; ring: string }> = {
  1: { fill: "#FCD722", ring: "#B87B21" },
  2: { fill: "#DCDCDC", ring: "#8A8A8A" },
  3: { fill: "#D79A63", ring: "#8C5D33" },
};

/** Ribbon and medal for ranks 1 to 3. */
export function Medal({ rank, className }: { rank: number; className: string }) {
  const { fill, ring } = MEDAL_COLORS[rank];
  return (
    <svg viewBox="2 0 32 34" aria-hidden="true" className={className}>
      <path d="M4 2h6l8 15h-6z" fill="#4B69FF" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 2h-6l-8 15h6z" fill="#FF4B4B" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="18" cy="22" r="10" fill={fill} stroke="#000" strokeWidth="2" />
      <circle cx="18" cy="22" r="8" fill="none" stroke={ring} strokeWidth="1.5" />
      <text x="18.5" y="27" fontSize="9" textAnchor="middle" className="font-press-start">
        {rank}
      </text>
    </svg>
  );
}
