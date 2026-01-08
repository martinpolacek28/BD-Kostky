export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Cube icon - matching the original logo layout: 3 cubes on top, 2 cubes on bottom */}
      <svg width="56" height="44" viewBox="0 0 56 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* TOP ROW - 3 green cubes */}
        {/* Top left cube */}
        <g transform="translate(0, 4)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Top middle cube (slightly elevated/back) */}
        <g transform="translate(12, 0)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Top right cube */}
        <g transform="translate(24, 4)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* BOTTOM ROW - green cube left, grey cube right */}
        {/* Bottom left green cube */}
        <g transform="translate(6, 20)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Bottom right grey/blue cube */}
        <g transform="translate(22, 20)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#90a4ae"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#607d8b"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#b0bec5"/>
        </g>
      </svg>
      
      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span className="font-heading font-bold text-lg text-white tracking-tight">Bytové družstvo</span>
        <span className="font-heading font-bold text-lg text-white tracking-tight">Kostky Liberec</span>
      </div>
    </div>
  );
}

export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="40" height="36" viewBox="0 0 56 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* TOP ROW - 3 green cubes */}
      <g transform="translate(0, 4)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      <g transform="translate(12, 0)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      <g transform="translate(24, 4)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      {/* BOTTOM ROW */}
      <g transform="translate(6, 20)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      <g transform="translate(22, 20)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#90a4ae"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#607d8b"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#b0bec5"/>
      </g>
    </svg>
  );
}
