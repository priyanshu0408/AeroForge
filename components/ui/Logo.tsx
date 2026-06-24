"use client"

interface LogoProps {
  className?: string
  priority?: boolean
}

export function Logo({ className = "relative w-full h-full", priority = false }: LogoProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 240 56"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-label="AeroForge Logo"
        style={{ color: "var(--foreground)" }}
      >
        {/* Icon: stylised A with forge spark */}
        <g>
          <polygon points="4,48 20,8 28,8 16,48" fill="#F97316" />
          <polygon points="36,48 20,8 28,8 40,48" fill="#F97316" />
          <rect x="13" y="30" width="18" height="5" fill="#F97316" rx="1" />
          <polygon points="24,4 26,0 28,4 26,2" fill="#FB923C" />
        </g>

        {/* Wordmark */}
        <text
          x="52"
          y="38"
          fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="2"
          fill="currentColor"
        >
          AEROFORGE
        </text>

        {/* Orange accent underline */}
        <rect x="52" y="43" width="180" height="1.5" fill="#F97316" rx="1" />
      </svg>
    </div>
  )
}
