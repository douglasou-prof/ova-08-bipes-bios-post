export function ComputerRig({ on, beeping }: { on: boolean; beeping: boolean }) {
  const label = beeping
    ? 'Gabinete do computador ligado, emitindo bipes'
    : on
      ? 'Gabinete do computador ligado'
      : 'Gabinete do computador desligado'

  return (
    <svg viewBox="0 0 170 252" className="h-48 w-auto sm:h-56" role="img" aria-label={label}>
      <defs>
        <linearGradient id="rigBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <radialGradient id="rigLedGlow">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="85" cy="245" rx="62" ry="6" fill="#0f172a" opacity="0.18" />

      <rect x="30" y="6" width="110" height="234" rx="16" fill="url(#rigBody)" stroke="#0f172a" strokeWidth="2" />
      <rect x="37" y="14" width="8" height="218" rx="4" fill="#ffffff" opacity="0.08" />

      <rect x="44" y="16" width="86" height="214" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="1" />

      <circle cx="87" cy="44" r="15" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
      <circle cx="87" cy="44" r="8" fill={on ? '#22c55e' : '#334155'} />
      {on ? <circle cx="87" cy="44" r="12" fill="#22c55e" opacity="0.18" /> : null}

      <circle cx="87" cy="76" r="14" fill="url(#rigLedGlow)" opacity={beeping ? 1 : 0} />
      <circle cx="87" cy="76" r="4.5" fill={beeping ? '#fbbf24' : on ? '#4ade80' : '#475569'} />

      {[0, 1, 2, 3, 4, 5].map((row) => (
        <line
          key={row}
          x1="62"
          x2="112"
          y1={100 + row * 9}
          y2={100 + row * 9}
          stroke="#475569"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}

      <rect x="56" y="160" width="62" height="13" rx="3" fill="#334155" stroke="#475569" />
      <rect x="56" y="180" width="62" height="13" rx="3" fill="#334155" stroke="#475569" />
      <rect x="59" y="207" width="11" height="6" rx="1.5" fill="#0f172a" stroke="#475569" />
      <rect x="76" y="207" width="11" height="6" rx="1.5" fill="#0f172a" stroke="#475569" />

      {beeping ? (
        <g className="animate-pulse" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M150 58 Q 161 76 150 94" />
          <path d="M158 48 Q 172 76 158 104" opacity="0.7" />
        </g>
      ) : null}
    </svg>
  )
}
