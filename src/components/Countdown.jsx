import { useEffect, useState } from 'react'
import OdometerDigit from './OdometerDigit'

const LAUNCH_TARGET = new Date('2026-08-10T00:00:00Z')

function getTimeRemaining() {
  const total = LAUNCH_TARGET.getTime() - Date.now()
  const clamped = Math.max(total, 0)

  const days = Math.floor(clamped / (1000 * 60 * 60 * 24))
  const hours = Math.floor((clamped / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((clamped / (1000 * 60)) % 60)
  const seconds = Math.floor((clamped / 1000) % 60)

  return { days, hours, minutes, seconds }
}

function pad(num) {
  return String(num).padStart(2, '0')
}

function TimeGroup({ label, value }) {
  const digits = pad(value).split('')

  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <span className="font-sans tabular-nums text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-semibold text-ink tracking-[-0.04em] whitespace-nowrap leading-none">
        {digits.map((d, i) => (
          <OdometerDigit key={i} value={d} />
        ))}
      </span>
      <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-muted font-medium whitespace-nowrap">
        {label}
      </span>
    </div>
  )
}

function Countdown() {
  const [time, setTime] = useState(getTimeRemaining())

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeRemaining()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-start justify-center gap-2 xs:gap-3 sm:gap-6 w-full flex-nowrap">
      <TimeGroup label="Days" value={time.days} />
      <span className="text-xl xs:text-2xl sm:text-4xl md:text-5xl text-muted font-light pt-1 sm:pt-3 shrink-0 leading-none">:</span>
      <TimeGroup label="Hours" value={time.hours} />
      <span className="text-xl xs:text-2xl sm:text-4xl md:text-5xl text-muted font-light pt-1 sm:pt-3 shrink-0 leading-none">:</span>
      <TimeGroup label="Minutes" value={time.minutes} />
      <span className="text-xl xs:text-2xl sm:text-4xl md:text-5xl text-muted font-light pt-1 sm:pt-3 shrink-0 leading-none">:</span>
      <TimeGroup label="Seconds" value={time.seconds} />
    </div>
  )
}

export default Countdown
