import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import { getLocalBadges, getLocalBadgesByOwnerAddress } from '../utils/localBadges'
import { BADGE_CONTRACT_ADDRESS, getBadgeTier } from '../lib/badgeData'
import { downloadCertificatePng } from '../utils/downloadCertificate'

export default function GalleryPage() {
  const navigate = useNavigate()
  const { account: address } = useWallet()
  const [badges, setBadges] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    if (address) {
      setBadges(getLocalBadgesByOwnerAddress(address, BADGE_CONTRACT_ADDRESS))
    } else {
      setBadges(getLocalBadges())
    }
  }, [address])

  const handleDownload = (badge) => {
    try {
      setError(null)
      downloadCertificatePng(badge, getBadgeTier(badge.tier))
    } catch (err) {
      setError(err.message || 'Unable to download certificate.')
    }
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', padding: '60px 40px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <section style={{ marginBottom: '32px' }}>
          <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>
            Gallery
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '40px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
            Your Certificates.
          </h1>
          <p style={{ color: '#AAAACC', marginBottom: '32px', lineHeight: 1.8 }}>
            Each certificate is permanently verified on Base Sepolia blockchain.
          </p>
          <button
            type='button'
            onClick={() => navigate('/collect')}
            style={{ background: 'linear-gradient(135deg,#6C63FF,#5A52E8)', color: 'white', padding: '12px 24px', borderRadius: '12px', border: 'none', fontWeight: 600 }}
          >
            Create a Certificate
          </button>
        </section>

        <section style={{ background: '#1A1A2E', borderRadius: '14px', padding: '24px 32px', border: '1px solid rgba(108,99,255,0.2)', display: 'inline-flex', gap: '12px', alignItems: 'baseline', marginBottom: '32px' }}>
          <div style={{ fontSize: '32px', fontWeight: 800, color: '#6C63FF' }}>{badges.length}</div>
          <div>
            <div style={{ fontSize: '13px', color: '#AAAACC' }}>{badges.length === 1 ? 'certificate shown' : 'certificates shown'}</div>
          </div>
        </section>

        {error && (
          <div style={{ background: 'rgba(255,0,80,0.16)', border: '1px solid rgba(255,0,80,0.3)', borderRadius: '16px', padding: '16px', color: '#FF8AD6', marginBottom: '32px' }}>
            {error}
          </div>
        )}

        {badges.length === 0 ? (
          <section style={{ background: '#1A1A2E', borderRadius: '16px', padding: '80px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎓</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>No certificates yet.</h2>
            <p style={{ color: '#AAAACC', marginBottom: '24px', lineHeight: 1.7 }}>
              Create your first certificate to see it appear here.
            </p>
            <button
              type='button'
              onClick={() => navigate('/collect')}
              style={{ background: 'linear-gradient(135deg,#6C63FF,#5A52E8)', color: 'white', padding: '12px 24px', borderRadius: '12px', border: 'none', fontWeight: 600 }}
            >
              Create a Certificate
            </button>
          </section>
        ) : (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '24px', marginTop: '32px' }}>
            {badges.map((badge) => {
              const badgeInfo = getBadgeTier(badge.tier)
              return (
                <article key={badge.txHash} style={{ background: '#1A1A2E', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(108,99,255,0.2)', transition: 'transform 0.2s' }}>
                  <div style={{ height: '4px', width: '100%', background: badgeInfo.accent }} />
                  <div style={{ padding: '24px' }}>
                    <div style={{ fontSize: '10px', fontFamily: 'Space Mono, monospace', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: badgeInfo.accent }}>
                      {badge.tier}
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>{badge.recipientName}</h3>
                    <p style={{ fontSize: '13px', color: '#AAAACC', fontStyle: 'italic', marginBottom: '16px' }}>{badge.achievementDescription}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666688', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                      <span>#{badge.tokenId}</span>
                      <span>{badge.txHash.slice(0, 6)}...{badge.txHash.slice(-4)}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                      <a
                        href={`https://sepolia.basescan.org/tx/${badge.txHash}`}
                        target='_blank'
                        rel='noreferrer'
                        style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid #6C63FF', color: '#6C63FF', textAlign: 'center', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
                      >
                        View on Blockchain
                      </a>
                      <button
                        type='button'
                        onClick={() => handleDownload(badge)}
                        style={{ flex: 1, padding: '10px', borderRadius: '10px', background: 'rgba(108,99,255,0.15)', color: '#A89FFF', border: 'none', fontSize: '13px', fontWeight: 500 }}
                      >
                        Download
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </div>
    </div>
  )
}
