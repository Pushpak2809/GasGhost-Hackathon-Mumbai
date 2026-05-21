import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'

const HOW_IT_WORKS_STEPS = [
  { title: 'Connect your wallet', description: 'Open a wallet and connect it securely to GasGhost.' },
  { title: 'Fill in the details', description: 'Enter the recipient name, achievement, and certificate type.' },
  { title: 'Certificate delivered', description: 'The certificate is created and made available to the recipient wallet immediately.' },
]

const FAQ_ITEMS = [
  { question: 'Do I need ETH?', answer: 'No. GasGhost uses Universal Gas Framework which covers all gas fees. You never pay in ETH.' },
  { question: 'Where is the certificate stored?', answer: 'On Base Sepolia blockchain permanently. Nobody can delete it — not even us.' },
  { question: 'Can anyone verify the certificate?', answer: 'Yes. Every certificate has a BaseScan link showing the on-chain transaction.' },
  { question: 'What wallet do I need?', answer: 'MetaMask. The app will guide you through setup if needed.' },
  { question: 'Is this free?', answer: 'Almost. There is a tiny gas fee in TYI Mock USD covered by UGF. You never pay in ETH.' },
]

export default function HowItWorksPage() {
  const navigate = useNavigate()
  const { address, connectWallet, isConnected } = useWallet()
  const buttonLabel = useMemo(() => (isConnected ? 'Create a Certificate' : 'Connect Wallet'), [isConnected])

  const handleCta = async () => {
    if (isConnected) {
      navigate('/collect')
      return
    }

    await connectWallet()
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', padding: '60px 40px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <section style={{ marginBottom: '48px' }}>
          <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>
            How It Works
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '40px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
            Simple for people. Powerful underneath.
          </h1>
          <p style={{ color: '#AAAACC', marginBottom: '48px', lineHeight: 1.8 }}>
            GasGhost handles all the blockchain complexity so you never have to think about it.
          </p>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '24px', marginBottom: '64px' }}>
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div key={step.title} style={{ background: '#1A1A2E', borderRadius: '16px', padding: '32px', border: '1px solid rgba(108,99,255,0.2)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(108,99,255,0.15)', border: '1px solid #6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6C63FF', fontWeight: 700, fontSize: '18px', marginBottom: '20px' }}>
                {index + 1}
              </div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '12px' }}>{step.title}</div>
              <p style={{ color: '#AAAACC', fontSize: '14px', lineHeight: 1.6 }}>{step.description}</p>
            </div>
          ))}
        </section>

        <section style={{ background: '#1A1A2E', borderRadius: '20px', padding: '40px', border: '1px solid rgba(108,99,255,0.2)', marginBottom: '48px' }}>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '8px' }}>
              Behind the scenes
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '26px', fontWeight: 700, color: 'white' }}>
              What happens after you hit create
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '16px' }}>
            {[
              { title: 'Auth', description: 'GasGhost verifies your wallet identity.' },
              { title: 'Quote', description: 'Universal Gas Framework prices the transaction in TYI Mock USD.' },
              { title: 'Settle', description: 'You authorize the small payment. No ETH involved.' },
              { title: 'Execute', description: 'UGF sponsors the ETH and creates your certificate.' },
            ].map((stage) => (
              <div key={stage.title} style={{ background: '#0F0F1A', borderRadius: '12px', padding: '20px', border: '1px solid rgba(108,99,255,0.15)' }}>
                <div style={{ fontFamily: 'Space Mono, monospace', color: '#6C63FF', fontSize: '12px', fontWeight: 700, marginBottom: '8px', letterSpacing: '3px', textTransform: 'uppercase' }}>
                  {stage.title}
                </div>
                <p style={{ color: '#AAAACC', fontSize: '12px', lineHeight: 1.5 }}>{stage.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', color: '#444466', fontSize: '12px', marginTop: '16px' }}>
            UGF covers the transaction fee while the certificate is written to Base Sepolia.
          </div>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 700, color: 'white', marginBottom: '24px' }}>
            Frequently asked questions
          </div>
          {FAQ_ITEMS.map((item) => (
            <div key={item.question} style={{ background: '#1A1A2E', borderRadius: '14px', padding: '24px', marginBottom: '12px', border: '1px solid rgba(108,99,255,0.15)' }}>
              <div style={{ fontWeight: 600, color: 'white', fontSize: '15px', marginBottom: '8px' }}>{item.question}</div>
              <p style={{ color: '#AAAACC', fontSize: '14px', lineHeight: 1.6 }}>{item.answer}</p>
            </div>
          ))}
        </section>

        <section style={{ background: 'linear-gradient(135deg,rgba(108,99,255,0.2),rgba(108,99,255,0.05))', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '20px', padding: '48px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 700, color: 'white', marginBottom: '12px' }}>Need help getting started?</div>
          <p style={{ color: '#AAAACC', marginBottom: '24px', lineHeight: 1.7 }}>
            If you have a wallet, you’re ready. GasGhost guides you through each step and handles the fee coverage in the background.
          </p>
          <button type='button' onClick={handleCta} style={{ background: 'linear-gradient(135deg,#6C63FF,#5A52E8)', color: 'white', padding: '14px 32px', borderRadius: '12px', fontWeight: 600, border: 'none', fontSize: '15px' }}>
            {buttonLabel}
          </button>
        </section>
      </div>
    </div>
  )
}
