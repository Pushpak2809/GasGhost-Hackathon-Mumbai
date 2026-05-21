import { useState } from 'react'
import { useWallet } from '../context/WalletContext'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const { account, connectWallet } = useWallet()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { path: '/', label: 'Home' },
    { path: '/collect', label: 'Collect' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/how-it-works', label: 'How It Works' },
  ]

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(108,99,255,0.15)',
      padding: '0 40px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <Link to='/' style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>👻</span>
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '16px', color: 'white', letterSpacing: '1px' }}>GASGHOST</div>
          <div style={{ fontSize: '9px', color: '#AAAACC', letterSpacing: '2px', fontFamily: 'Space Mono, monospace' }}>PERMANENT CERTIFICATES</div>
        </div>
      </Link>

      {/* Hamburger — visible on mobile only via CSS */}
      <button
        className="navbar-hamburger"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Nav links — visible on desktop, toggleable on mobile */}
      <div className={`navbar-links${mobileOpen ? ' mobile-open' : ''}`}>
        {links.map(link => (
          <Link key={link.path} to={link.path} onClick={() => setMobileOpen(false)} style={{
            color: location.pathname === link.path ? '#6C63FF' : '#AAAACC',
            fontSize: '14px',
            fontWeight: 500,
            borderBottom: location.pathname === link.path ? '2px solid #6C63FF' : '2px solid transparent',
            paddingBottom: '2px',
            transition: 'all 0.2s',
          }}>
            {link.label}
          </Link>
        ))}
      </div>

      <button onClick={connectWallet} style={{
        background: account ? 'rgba(108,99,255,0.2)' : 'linear-gradient(135deg, #6C63FF, #5A52E8)',
        border: account ? '1px solid #6C63FF' : 'none',
        borderRadius: '50px',
        padding: '10px 20px',
        color: 'white',
        fontSize: '14px',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        {account ? (
          <>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00C896', display: 'inline-block' }} />
            {account.slice(0, 6)}...{account.slice(-4)}
          </>
        ) : 'Connect Wallet'}
      </button>
    </nav>
  )
}
