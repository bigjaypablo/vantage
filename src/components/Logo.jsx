function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M3 20L13 5L15.5 9L8 20H3Z" fill="#00E8B4" />
        <path d="M11 20L18 9.5L23 20H11Z" fill="#F5F5F7" fillOpacity="0.92" />
      </svg>
      <span className="text-lg font-semibold text-ink tracking-[-0.02em]">Vantage</span>
    </div>
  )
}

export default Logo
