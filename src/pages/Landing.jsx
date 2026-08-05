import { useNavigate } from 'react-router-dom'
import Countdown from '../components/Countdown'
import Logo from '../components/Logo'

function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function DiscordIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.076.076 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
    </svg>
  )
}

function TelegramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M22 4.01c0-1.05-.83-1.36-1.72-.94L2.87 10.13c-1.05.42-1.04 1.02-.18 1.29l4.7 1.47 1.83 5.63c.22.61.38.85.79.85.4 0 .59-.19.82-.42l1.94-1.86 4.03 2.97c.75.42 1.28.2 1.47-.7l2.66-12.55.01-.01z" />
    </svg>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z" />
    </svg>
  )
}

function Landing({ onConnect, isConnecting }) {
  const navigate = useNavigate()

  const handleConnect = async () => {
    await onConnect()
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-base flex flex-col items-center justify-center px-6 py-16 relative">
      <div className="flex flex-col items-center text-center max-w-lg w-full">
       <Logo className="mb-4 scale-125" />

        <p className="text-sm sm:text-[15px] text-secondary mb-14 sm:mb-16 max-w-xs leading-relaxed">
          See the trade before the crowd does.
        </p>

        <Countdown />

        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="mt-14 sm:mt-16 inline-flex items-center justify-center gap-2.5 bg-accent hover:brightness-110
                     text-base font-medium px-8 py-3.5 rounded-full transition-all duration-200
                     hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait
                     disabled:hover:scale-100 min-w-[196px]"
          style={{ color: '#1D1D1F' }}
        >
          {isConnecting ? (
            <Spinner />
          ) : (
            <>
              <XIcon className="w-[18px] h-[18px]" />
              Connect with X
            </>
          )}
        </button>

        <p className="text-xs text-muted mt-5">
          {isConnecting ? 'Verifying your account' : 'Get early access before we go live'}
        </p>
      </div>

      <div className="absolute bottom-9 flex items-center gap-6 text-muted">
        <a href="#" className="hover:text-secondary transition-colors" aria-label="X">
          <XIcon className="w-5 h-5" />
        </a>
        <a href="#" className="hover:text-secondary transition-colors" aria-label="Discord">
          <DiscordIcon className="w-5 h-5" />
        </a>
        <a href="#" className="hover:text-secondary transition-colors" aria-label="Telegram">
          <TelegramIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  )
}

export default Landing
