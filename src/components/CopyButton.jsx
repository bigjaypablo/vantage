import { useState } from 'react'

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard access denied — fail silently, button just won't confirm
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`shrink-0 h-9 px-4 rounded-full text-sm font-medium transition-all duration-200
        ${copied
          ? 'bg-accent/20 text-accent'
          : 'bg-surface-high text-ink hover:brightness-110'
        }`}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

export default CopyButton
