import Logo from '../components/Logo'
import CopyButton from '../components/CopyButton'
import EarningsChart from '../components/EarningsChart'
import TierAvatar from '../components/TierAvatar'

function Dashboard({ user, onDisconnect }) {
  const referralLink = `vantage.app/@${user.referralCode}`
  const weeklyTotal = user.earningsTrend.reduce((a, b) => a + b, 0).toFixed(2)

  const cardBase =
    'bg-surface border border-white/[0.06] transition-all duration-300 ' +
    'hover:border-white/[0.1] hover:-translate-y-0.5'

  return (
    <div className="min-h-screen bg-base px-5 sm:px-8 py-8 sm:py-12">
      <div className="max-w-[720px] mx-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-10 sm:mb-14">
          <Logo />
          <button
            onClick={onDisconnect}
            className="text-sm text-secondary hover:text-ink transition-colors"
          >
            Disconnect
          </button>
        </div>

        {/* Profile hero */}
        <div className="flex items-center gap-5 mb-8 sm:mb-10">
          <TierAvatar src={user.avatarUrl} alt={user.displayName} size="lg" />
          <div className="min-w-0">
            <p className="text-xl sm:text-2xl font-semibold text-ink tracking-[-0.01em] truncate">
              {user.displayName}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="text-xs text-accent bg-accent/[0.12] px-2.5 py-1 rounded-full font-medium">
                {user.tier}
              </span>
              <span className="text-xs text-muted">Trading since {user.memberSince}</span>
            </div>
          </div>
        </div>

        {/* Earnings hero card */}
        <div
          className={`rounded-3xl p-7 sm:p-9 mb-6 sm:mb-8 ${cardBase}
                     shadow-[0_20px_50px_-14px_rgba(0,0,0,0.65)]
                     hover:shadow-[0_24px_60px_-14px_rgba(0,232,180,0.12)]`}
        >
          <div className="flex items-start justify-between mb-1">
            <div>
              <p className="text-[13px] text-secondary mb-2">Referral earnings this week</p>
              <p className="font-mono tabular-nums text-4xl sm:text-5xl font-semibold text-ink tracking-[-0.02em]">
                {weeklyTotal}%
              </p>
            </div>
            <span className="text-xs font-medium text-accent bg-accent/[0.12] px-2.5 py-1.5 rounded-full mt-1">
              +650% vs last week
            </span>
          </div>

          <div className="mt-6 sm:mt-8">
            <EarningsChart data={user.earningsTrend} />
          </div>

          <div className="flex gap-8 mt-7 pt-6 border-t border-white/[0.06]">
            <div>
              <p className="text-xs text-muted mb-1">Direct rate</p>
              <p className="font-mono text-lg font-semibold text-ink">{user.directReferralRate}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-1">Indirect rate</p>
              <p className="font-mono text-lg font-semibold text-ink">{user.indirectReferralRate}</p>
            </div>
          </div>
        </div>

        {/* Referral link card */}
        <div
          className={`rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8 ${cardBase}
                     shadow-[0_8px_28px_-8px_rgba(0,0,0,0.5)]
                     hover:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.6)]`}
        >
          <p className="text-lg font-semibold text-ink tracking-[-0.01em] mb-1">
            Your referral link
          </p>
          <p className="text-[13px] text-secondary mb-5">
            Share it — you earn every time someone you invite places a trade.
          </p>
          <div className="flex items-center gap-3 bg-base rounded-xl px-4 py-3.5 border border-white/[0.06]">
            <span className="font-mono text-[13px] sm:text-sm text-ink truncate flex-1">
              {referralLink}
            </span>
            <CopyButton text={referralLink} />
          </div>
        </div>

        {/* Referrals table */}
        <div
          className={`rounded-2xl p-6 sm:p-8 ${cardBase}
                     shadow-[0_8px_28px_-8px_rgba(0,0,0,0.5)]
                     hover:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.6)]`}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[15px] font-semibold text-ink tracking-[-0.01em]">Referrals</p>
            <span className="text-sm text-secondary tabular-nums">{user.totalReferrals}</span>
          </div>

          {user.totalReferrals === 0 ? (
            <div className="flex flex-col items-center text-center py-14 sm:py-16">
              <div className="w-10 h-10 rounded-full bg-surface-high flex items-center justify-center mb-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" />
                </svg>
              </div>
              <p className="text-[15px] font-medium text-ink mb-1">No referrals yet</p>
              <p className="text-sm text-muted">Share your link to start earning</p>
            </div>
          ) : (
            <div className="text-sm text-secondary">Referral rows go here</div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Dashboard
