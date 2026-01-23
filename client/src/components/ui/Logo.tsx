export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Cube icon - exactly matching the attached sample layout and colors */}
      <svg width="60" height="50" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* BACK ROW */}
        {/* Back-left cube (green) */}
        <g transform="translate(14, 0)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/> {/* Top - matching brand green */}
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/> {/* Left side */}
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/> {/* Right side */}
        </g>
        
        {/* FRONT ROW */}
        {/* Front-left cube (green) */}
        <g transform="translate(0, 10)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/>
        </g>
        
        {/* Front-middle cube (green) */}
        <g transform="translate(12, 20)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/>
        </g>
        
        {/* Front-right cube (grey/blue) */}
        <g transform="translate(24, 12)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#94a3b8"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#64748b"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#475569"/>
        </g>
      </svg>
      
      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="font-heading font-bold text-lg text-white tracking-tight uppercase">Bytové družstvo</span>
        <span className="font-heading font-bold text-lg text-white tracking-tight uppercase">Kostky Liberec</span>
      </div>
    </div>
  );
}

export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="40" height="34" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* BACK ROW */}
      <g transform="translate(14, 0)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/>
      </g>
      {/* FRONT ROW */}
      <g transform="translate(0, 10)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/>
      </g>
      <g transform="translate(12, 20)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#4ade80"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#22c55e"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#16a34a"/>
      </g>
      <g transform="translate(24, 12)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#94a3b8"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#64748b"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#475569"/>
      </g>
    </svg>
  );
}
