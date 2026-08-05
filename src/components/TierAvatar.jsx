function TierAvatar({ src, alt, size = 'lg' }) {
  const dims = size === 'lg'
    ? 'w-20 h-20 sm:w-24 sm:h-24'
    : 'w-12 h-12'

  const ringPad = size === 'lg' ? 'p-[3px]' : 'p-[2px]'
  const badgeSize = size === 'lg' ? 'w-6 h-6 sm:w-7 sm:h-7' : 'w-4 h-4'
  const badgeIcon = size === 'lg' ? 12 : 8

  return (
    <div className="relative shrink-0">
      <div
        className={`${dims} ${ringPad} rounded-full shrink-0`}
        style={{
          background: 'conic-gradient(from 180deg, #00E8B4, #6FFFD6, #00E8B4, #00A87F, #00E8B4)',
        }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full rounded-full object-cover border-2 border-base"
        />
      </div>
      <div
        className={`absolute -bottom-0.5 -right-0.5 ${badgeSize} rounded-full bg-accent
                    flex items-center justify-center border-2 border-base
                    shadow-[0_2px_8px_-1px_rgba(0,232,180,0.6)]`}
      >
        <svg width={badgeIcon} height={badgeIcon} viewBox="0 0 24 24" fill="none">
          <path
            d="M9 12.5L11 14.5L15.5 9.5"
            stroke="#1D1D1F"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}

export default TierAvatar
