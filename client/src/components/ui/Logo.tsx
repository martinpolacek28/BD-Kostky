export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Cube icon - matching the green blocks from the original logo */}
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Back top cube */}
        <g transform="translate(16, 0)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Front left cube */}
        <g transform="translate(0, 12)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Front right cube */}
        <g transform="translate(16, 12)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
        </g>
        
        {/* Bottom cube (grey/blue) */}
        <g transform="translate(16, 24)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#90a4ae"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#607d8b"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#b0bec5"/>
        </g>
        
        {/* Front bottom cube */}
        <g transform="translate(0, 24)">
          <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
          <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
          <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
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
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Back top cube */}
      <g transform="translate(16, 0)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      
      {/* Front left cube */}
      <g transform="translate(0, 12)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      
      {/* Front right cube */}
      <g transform="translate(16, 12)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
      
      {/* Bottom cube (grey/blue) */}
      <g transform="translate(16, 24)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#90a4ae"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#607d8b"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#b0bec5"/>
      </g>
      
      {/* Front bottom cube */}
      <g transform="translate(0, 24)">
        <path d="M0 8 L8 4 L16 8 L8 12 Z" fill="#7cb342"/>
        <path d="M0 8 L0 16 L8 20 L8 12 Z" fill="#558b2f"/>
        <path d="M8 12 L8 20 L16 16 L16 8 Z" fill="#8bc34a"/>
      </g>
    </svg>
  );
}
