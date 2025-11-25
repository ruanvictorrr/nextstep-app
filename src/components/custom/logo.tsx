export function NextStepLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Círculo de fundo */}
      <circle cx="50" cy="50" r="48" fill="#4F46E5" opacity="0.1" />
      
      {/* Degrau/Escada ascendente */}
      <path
        d="M 30 70 L 30 60 L 45 60 L 45 45 L 60 45 L 60 30 L 75 30"
        stroke="#4F46E5"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Seta ascendente no topo */}
      <path
        d="M 70 35 L 75 30 L 80 35"
        stroke="#22C55E"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      
      {/* Detalhe de progresso (ponto verde) */}
      <circle cx="60" cy="45" r="4" fill="#22C55E" />
    </svg>
  );
}

export function NextStepLogoWithText({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <NextStepLogo className="h-10 w-10" />
      <span className="text-2xl font-bold text-[#111827]">NextStep</span>
    </div>
  );
}
