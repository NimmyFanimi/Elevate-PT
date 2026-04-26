export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className || ""}`}>
      {/* Logo Mark - Stylized E with upward arrow */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Upward arrow/chevron with orange tip */}
        <path
          d="M16 4L24 14H18V28H14V14H8L16 4Z"
          fill="white"
        />
        {/* Orange accent on arrow tip */}
        <path
          d="M16 4L20 10H12L16 4Z"
          fill="#f97316"
        />
        {/* Horizontal bars forming abstract E */}
        <rect x="10" y="16" width="12" height="2" fill="white" />
        <rect x="10" y="21" width="12" height="2" fill="white" />
      </svg>
      
      {/* Wordmark */}
      <span className="text-lg font-bold tracking-tight text-white">
        Elevate PT
      </span>
    </div>
  )
}
