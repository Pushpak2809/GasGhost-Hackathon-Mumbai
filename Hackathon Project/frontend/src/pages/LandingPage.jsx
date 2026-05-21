import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CertificateDisplay from '../components/CertificateDisplay'
import { getLocalBadges } from '../utils/localBadges'

export default function LandingPage() {
  const [certificateCount, setCertificateCount] = useState(0)

  useEffect(() => {
    setCertificateCount(getLocalBadges().length)
  }, [])

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', padding: '80px 40px' }}>
      {/* ── Hero Section ─────────────────────────── */}
      <section className="hero-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Permanent Digital Certificates
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '52px', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: '20px' }}>
            Create a certificate for anyone. It lasts forever.
          </h1>
          <p style={{ fontSize: '17px', color: '#AAAACC', lineHeight: 1.7, marginBottom: '32px', maxWidth: '640px' }}>
            GasGhost lets you issue verifiable achievement certificates to any wallet — no ETH required, no crypto knowledge needed.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <Link to='/collect' style={{ background: 'linear-gradient(135deg, #6C63FF, #5A52E8)', color: 'white', padding: '14px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '15px', display: 'inline-flex', alignItems: 'center' }}>
              Create a Certificate
            </Link>
            <Link to='/gallery' style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '14px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '15px', display: 'inline-flex', alignItems: 'center' }}>
              View Gallery
            </Link>
          </div>
          <div style={{ fontSize: '13px', color: '#666688' }}>
            ↓ Zero ETH required · Powered by Universal Gas Framework
          </div>
        </div>

        <div className='float-animation' style={{ boxShadow: '0 0 60px rgba(108,99,255,0.3)', borderRadius: '16px', overflow: 'hidden', background: '#0A0A0F' }}>
          <CertificateDisplay
            recipientName='Sarah Johnson'
            badgeType='Achievement'
            badgeTypeId={1}
            description='Completed Full Stack Bootcamp with distinction'
            color='#FFD700'
            date='May 22, 2026'
            tokenId='--'
            txHash=''
            isPreview={true}
          />
        </div>
      </section>

      {/* ── Feature Cards ────────────────────────── */}
      <section style={{ background: '#0A0A0F', padding: '80px 0' }}>
        <div className="features-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { icon: '✦', title: 'Zero ETH Required', desc: 'Gas fees are covered automatically by UGF. Recipients never need to buy or hold ETH.', color: '#6C63FF' },
            { icon: '◈', title: 'Permanent Proof', desc: 'Every certificate lives on Base Sepolia blockchain forever. Tamper-proof and verifiable by anyone.', color: '#00D4FF' },
            { icon: '❖', title: 'Instant Delivery', desc: 'Certificate delivered to wallet in under 30 seconds. Downloadable as PNG for LinkedIn or CV.', color: '#6C63FF' },
          ].map((card, index) => (
            <div key={index} style={{ background: '#1A1A2E', borderRadius: '16px', padding: '32px', border: '1px solid rgba(108,99,255,0.2)', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(108,99,255,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ fontSize: '24px', color: card.color, marginBottom: '16px' }}>{card.icon}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '10px' }}>{card.title}</h3>
              <p style={{ fontSize: '14px', color: '#AAAACC', lineHeight: 1.6 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ─────────────────────────── */}
      <section style={{ padding: '80px 0', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>
            How It Works
          </div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '36px', fontWeight: 800, color: 'white', marginBottom: '24px' }}>
            Issuing a certificate is fast and effortless.
          </h2>
          <p style={{ color: '#AAAACC', fontSize: '15px', lineHeight: 1.8, maxWidth: '760px', margin: '0 auto' }}>
            Walk through the simple process and let GasGhost handle the blockchain details.
          </p>
        </div>

        <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { num: '01', title: 'Connect your wallet', desc: 'Open MetaMask and connect it securely to GasGhost. The app handles network setup automatically.' },
            { num: '02', title: 'Fill in the details', desc: 'Enter the recipient name, achievement description, and choose a certificate type.' },
            { num: '03', title: 'Certificate delivered', desc: 'The certificate is created and made available in the recipient wallet instantly.' },
          ].map((step, index) => (
            <div key={index} style={{ background: '#1A1A2E', borderRadius: '16px', padding: '32px', border: '1px solid rgba(108,99,255,0.2)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(108,99,255,0.15)', border: '1px solid #6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6C63FF', fontWeight: 700, fontSize: '18px', marginBottom: '20px' }}>
                {step.num}
              </div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '10px' }}>{step.title}</h3>
              <p style={{ color: '#AAAACC', fontSize: '14px', lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Social Proof Banner ──────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(108,99,255,0.05))', border: '1px solid rgba(108,99,255,0.2)', margin: '0 auto 80px', borderRadius: '24px', padding: '60px 40px', maxWidth: '1200px' }}>
        <div className="social-proof-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '64px', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#6C63FF', marginBottom: '8px' }}>∞</div>
            <div style={{ fontSize: '14px', color: '#AAAACC' }}>Certificates minted on Base Sepolia</div>
          </div>
          <div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: 700, color: 'white', marginBottom: '12px' }}>
              The certificate lives in their wallet. Not on our servers.
            </h3>
            <p style={{ fontSize: '14px', color: '#AAAACC', lineHeight: 1.7 }}>
              Every GasGhost certificate is a real blockchain NFT. Verifiable by anyone, owned by the recipient, permanent forever.
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer style={{ background: '#080810', borderTop: '1px solid rgba(108,99,255,0.1)', padding: '48px 40px' }}>
        <div className="footer-grid" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '40px', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '24px' }}>👻</span>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'white' }}>GasGhost</span>
            </div>
            <p style={{ fontSize: '13px', color: '#666688', lineHeight: 1.6 }}>Permanent certificates for real achievements.</p>
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#6C63FF', fontFamily: 'Space Mono, monospace', letterSpacing: '2px', marginBottom: '16px' }}>NAVIGATION</div>
            <Link to='/' style={{ display: 'block', fontSize: '14px', color: '#AAAACC', marginBottom: '8px' }}>Home</Link>
            <Link to='/collect' style={{ display: 'block', fontSize: '14px', color: '#AAAACC', marginBottom: '8px' }}>Collect</Link>
            <Link to='/gallery' style={{ display: 'block', fontSize: '14px', color: '#AAAACC', marginBottom: '8px' }}>Gallery</Link>
            <Link to='/how-it-works' style={{ display: 'block', fontSize: '14px', color: '#AAAACC', marginBottom: '8px' }}>How It Works</Link>
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#6C63FF', fontFamily: 'Space Mono, monospace', letterSpacing: '2px', marginBottom: '16px' }}>POWERED BY</div>
            <div style={{ fontSize: '13px', color: '#AAAACC', marginBottom: '8px' }}>Universal Gas Framework</div>
            <div style={{ fontSize: '13px', color: '#AAAACC' }}>Base Sepolia Network</div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(108,99,255,0.1)', paddingTop: '24px', textAlign: 'center', fontSize: '12px', color: '#444466' }}>
          Powered by Universal Gas Framework · Built on Base Sepolia · Microsoft Hackathon 2025
        </div>
      </footer>
    </div>
  )
}
