import { useEffect, useRef, useState } from 'react'

function OdometerDigit({ value }) {
  const [displayValue, setDisplayValue] = useState(value)
  const [isFlipping, setIsFlipping] = useState(false)

  useEffect(() => {
    if (value !== displayValue) {
      setIsFlipping(true)
      const timeout = setTimeout(() => {
        setDisplayValue(value)
        setIsFlipping(false)
      }, 150)
      return () => clearTimeout(timeout)
    }
  }, [value, displayValue])

  return (
    <span
      className={`inline-block transition-transform duration-150 ease-out ${
        isFlipping ? '-translate-y-1 opacity-40' : 'translate-y-0 opacity-100'
      }`}
    >
      {displayValue}
    </span>
  )
}

export default OdometerDigit
