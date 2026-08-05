import { useState, useCallback } from 'react'
import avatar from '../assets/avatar.jpg'

const MOCK_USER = {
  username: 'cryptonomad',
  displayName: 'Crypto Nomad',
  avatarUrl: avatar,
  tier: 'Apex Trader',
  memberSince: 'Aug 2026',
  referralCode: '0xnormadonchain',
  directReferralRate: '0.1%',
  indirectReferralRate: '0.05%',
  totalReferrals: 0,
  earningsTrend: [0.02, 0.04, 0.03, 0.07, 0.06, 0.11, 0.15],
}

export function useAuth() {
  const [user, setUser] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const connectWithX = useCallback(() => {
    return new Promise((resolve) => {
      setIsConnecting(true)
      setTimeout(() => {
        setUser(MOCK_USER)
        setIsConnecting(false)
        resolve(MOCK_USER)
      }, 1200)
    })
  }, [])

  const disconnect = useCallback(() => {
    setUser(null)
  }, [])

  return { user, isConnecting, connectWithX, disconnect }
}
