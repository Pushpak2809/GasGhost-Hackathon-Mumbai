import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import CertificateDisplay from '../components/CertificateDisplay'
import { BADGE_TIERS, getBadgeTier, BADGE_CONTRACT_ADDRESS } from '../lib/badgeData'
import { storeLocalBadge } from '../utils/localBadges'
import { UGFClient } from '@tychilabs/ugf-testnet-js'
import { ethers } from 'ethers'

const STAGES = [
  { id: 'auth', label: 'Verifying wallet' },
  { id: 'quote', label: 'Preparing payment details' },
  { id: 'settle', label: 'Approving fee coverage' },
  { id: 'execute', label: 'Publishing certificate' },
  { id: 'confirmed', label: 'Certificate ready' },
]

function isValidWalletAddress(address) {
  return /^0x[a-fA-F0-9]{40}$/.test(address)
}

function generateTokenId() {
  return String(Math.floor(Math.random() * 900000) + 100000)
}

export default function MintPage() {
  const navigate = useNavigate()
  const { account: address, signer, provider, connectWallet, isConnected, isCorrectNetwork } = useWallet()
  const [recipientAddress, setRecipientAddress] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [achievementDescription, setAchievementDescription] = useState('')
  const [selectedTierName, setSelectedTierName] = useState(BADGE_TIERS[0].name)
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeStageIndex, setActiveStageIndex] = useState(-1)
  const [certificate, setCertificate] = useState(null)
  const [copyStatus, setCopyStatus] = useState('Copy Link')

  const selectedTier = useMemo(() => getBadgeTier(selectedTierName), [selectedTierName])
  const flowIndex = certificate ? STAGES.length - 1 : activeStageIndex >= 0 ? activeStageIndex : 0

  const connectAndFill = async () => {
    try {
      await connectWallet()
      if (address) {
        setRecipientAddress(address)
      }
    } catch (err) {
      setError(err.message || 'Failed to connect wallet.')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!isConnected) {
      setError('Please connect your wallet before creating a certificate.')
      return
    }

    if (!isCorrectNetwork) {
      setError('Please switch your wallet to Base Sepolia.')
      return
    }

    let targetRecipient = recipientAddress
    if (!targetRecipient && address) {
      targetRecipient = address
      setRecipientAddress(address)
    }

    if (!isValidWalletAddress(targetRecipient)) {
      setError('Please enter a valid recipient wallet address.')
      return
    }

    if (!recipientName) {
      setError('Please enter the recipient full name.')
      return
    }

    if (!achievementDescription) {
      setError('Please enter the achievement description.')
      return
    }

    setIsSubmitting(true)
    setCertificate(null)

    try {
      const client = new UGFClient()

      // Stage 0: Authenticate
      setActiveStageIndex(0)
      try {
        await client.auth.login(signer)
      } catch (err) {
        throw new Error('Wallet verification failed: ' + (err.message || 'Please sign the authentication message.'))
      }

      // Stage 1: Quote
      setActiveStageIndex(1)
      const badgeInterface = new ethers.Interface([
        'function mint(address to, uint8 tierId) public'
      ])
      const txData = badgeInterface.encodeFunctionData('mint', [
        targetRecipient,
        selectedTier.contractValue
      ])

      let quote
      try {
        quote = await client.quote.get({
          payer_address: address,
          tx_object: JSON.stringify({
            from: address,
            to: BADGE_CONTRACT_ADDRESS,
            data: txData,
            value: '0',
          }),
        })
      } catch (err) {
        throw new Error('Preparing payment details failed: ' + (err.message || 'Could not fetch quote.'))
      }

      // Stage 2: Settle
      setActiveStageIndex(2)
      try {
        await client.payment.x402.execute({ quote, signer })
      } catch (err) {
        throw new Error('Approving fee coverage failed: ' + (err.message || 'Signature request rejected.'))
      }

      // Stage 3: Execute
      setActiveStageIndex(3)
      let userTxHash
      try {
        const result = await client.chains.evm.sponsorAndExecute(
          quote.digest,
          signer,
          async () => ({
            to: BADGE_CONTRACT_ADDRESS,
            data: txData,
            value: 0n,
          })
        )
        userTxHash = result.userTxHash
      } catch (err) {
        throw new Error('Publishing certificate failed: ' + (err.message || 'Sponsorship execution failed.'))
      }

      // Get receipt to fetch actual tokenId
      let tokenId = generateTokenId()
      try {
        const receipt = await provider.waitForTransaction(userTxHash)
        const transferTopic = ethers.id('Transfer(address,address,uint256)')
        const transferLog = receipt.logs.find(log => log.topics[0] === transferTopic)
        if (transferLog && transferLog.topics.length >= 4) {
          tokenId = ethers.toBigInt(transferLog.topics[3]).toString()
        }
      } catch (err) {
        console.error('Failed to parse tokenId from receipt logs:', err)
      }

      // Stage 4: Confirmed
      setActiveStageIndex(4)

      const savedBadge = {
        txHash: userTxHash,
        tokenId,
        recipientName,
        achievementDescription,
        tier: selectedTier.name,
        ownerAddress: targetRecipient,
        contractAddress: BADGE_CONTRACT_ADDRESS,
        mintedAt: new Date().toISOString(),
      }

      storeLocalBadge(savedBadge)
      setCertificate(savedBadge)
    } catch (err) {
      console.error('Error during gasless mint:', err)
      setError(err.message)
    } finally {
      setIsSubmitting(false)
      setActiveStageIndex(-1)
    }
  }

  const handleShare = async () => {
    if (!certificate) {
      return
    }

    const url = `${window.location.origin}/gallery`

    if (navigator.share) {
      await navigator.share({ title: 'GasGhost Certificate', url })
      return
    }

    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('Link copied!')
    } catch {
      setError('Unable to copy the certification link.')
    }
  }

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh', padding: '60px 40px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <section style={{ marginBottom: '60px' }}>
          <div style={{ fontSize: '11px', fontFamily: 'Space Mono, monospace', color: '#6C63FF', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Create Certificate
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '38px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
            Who deserves recognition?
          </h1>
          <p style={{ color: '#AAAACC', fontSize: '15px', marginBottom: '40px', lineHeight: 1.8 }}>
            Fill in the details below, and GasGhost will handle the rest.
          </p>
        </section>

        <div style={{ display: 'grid', gap: '40px' }}>
          <form onSubmit={handleSubmit} style={{ background: '#1A1A2E', borderRadius: '20px', padding: '36px', border: '1px solid rgba(108,99,255,0.2)' }}>
            <div style={{ marginBottom: '24px' }}>
              <label htmlFor='recipient-address' style={{ display: 'block', marginBottom: '8px', color: '#AAAACC', fontSize: '13px', fontWeight: 500 }}>
                Recipient Wallet Address
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                  id='recipient-address'
                  type='text'
                  placeholder='0x...'
                  value={recipientAddress}
                  onChange={(event) => setRecipientAddress(event.target.value)}
                  style={{ marginBottom: '0', background: '#0F0F1A', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', padding: '14px 16px', color: 'white' }}
                />
                {!isConnected && (
                  <button type='button' onClick={connectAndFill} style={{ alignSelf: 'flex-start', background: '#0F0F1A', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', padding: '12px 18px', color: '#AAAACC', fontWeight: 600 }}>
                    Connect Wallet
                  </button>
                )}
                {isConnected && !recipientAddress && (
                  <button type='button' onClick={() => setRecipientAddress(address)} style={{ alignSelf: 'flex-start', background: '#0F0F1A', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', padding: '12px 18px', color: '#AAAACC', fontWeight: 600 }}>
                    Use My Wallet
                  </button>
                )}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label htmlFor='recipient-name' style={{ display: 'block', marginBottom: '8px', color: '#AAAACC', fontSize: '13px', fontWeight: 500 }}>
                Recipient Full Name
              </label>
              <input
                id='recipient-name'
                type='text'
                placeholder='e.g. Sarah Johnson'
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
                style={{ background: '#0F0F1A', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', padding: '14px 16px', color: 'white' }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label htmlFor='achievement-description' style={{ display: 'block', marginBottom: '8px', color: '#AAAACC', fontSize: '13px', fontWeight: 500 }}>
                Achievement Description
              </label>
              <textarea
                id='achievement-description'
                rows={4}
                placeholder='e.g. Completed the Full Stack Web Development Bootcamp with distinction'
                value={achievementDescription}
                onChange={(event) => setAchievementDescription(event.target.value)}
                style={{ background: '#0F0F1A', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', padding: '14px 16px', color: 'white', resize: 'vertical' }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'block', marginBottom: '12px', color: '#AAAACC', fontSize: '13px', fontWeight: 500 }}>
                Certificate Type
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {BADGE_TIERS.map((tier) => (
                  <button
                    key={tier.name}
                    type='button'
                    onClick={() => setSelectedTierName(tier.name)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '50px',
                      fontSize: '13px',
                      border: selectedTierName === tier.name ? '1px solid #6C63FF' : '1px solid #333355',
                      color: selectedTierName === tier.name ? 'white' : '#AAAACC',
                      background: selectedTierName === tier.name ? 'linear-gradient(135deg,#6C63FF,#5A52E8)' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    {tier.name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0F0F1A', borderRadius: '14px', padding: '20px 24px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '24px' }}>
              <div>
                <div style={{ color: '#AAAACC', fontSize: '12px' }}>ETH cost</div>
                <div style={{ color: '#00C896', fontSize: '24px', fontWeight: 800 }}>Free</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#AAAACC', fontSize: '12px' }}>Gas fee</div>
                <div style={{ color: '#00D4FF', fontSize: '14px', fontWeight: 600 }}>Sponsored by UGF</div>
              </div>
            </div>

            {error && (
              <div style={{ background: 'rgba(255,0,80,0.16)', border: '1px solid rgba(255,0,80,0.3)', borderRadius: '16px', padding: '16px', color: '#FF8AD6', marginBottom: '24px' }}>
                {error}
              </div>
            )}

            <button
              type='submit'
              disabled={isSubmitting}
              style={{ width: '100%', height: '54px', background: 'linear-gradient(135deg,#6C63FF,#5A52E8)', border: 'none', borderRadius: '14px', color: 'white', fontSize: '16px', fontWeight: 600 }}
            >
              {isSubmitting ? 'Creating certificate…' : 'Create Certificate →'}
            </button>
          </form>

          {certificate && (
            <aside style={{ background: '#1A1A2E', borderRadius: '16px', padding: '24px', border: '1px solid rgba(108,99,255,0.2)' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'white', marginBottom: '16px' }}>Certificate Preview</div>
              <CertificateDisplay
                tier={selectedTier}
                recipientName={certificate.recipientName}
                achievementDescription={certificate.achievementDescription}
                tokenId={certificate.tokenId}
                txHash={certificate.txHash}
                containerId='certificate-preview'
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                <button
                  type='button'
                  onClick={handleShare}
                  style={{ flex: 1, padding: '14px', borderRadius: '12px', border: '1px solid rgba(108,99,255,0.6)', background: '#0F0F1A', color: 'white', fontWeight: 600 }}
                >
                  {copyStatus}
                </button>
                <button
                  type='button'
                  onClick={() => navigate('/gallery')}
                  style={{ flex: 1, padding: '14px', borderRadius: '12px', border: '1px solid rgba(108,99,255,0.6)', background: '#0F0F1A', color: 'white', fontWeight: 600 }}
                >
                  View Gallery
                </button>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Stepper Overlay */}
      {isSubmitting && activeStageIndex >= 0 && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 5, 10, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
        }}>
          <div style={{
            background: '#141424',
            border: '1px solid rgba(108,99,255,0.2)',
            borderRadius: '24px',
            padding: '40px',
            maxWidth: '480px',
            width: '100%',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(108,99,255,0.15)',
            textAlign: 'center',
          }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '22px', color: 'white', marginBottom: '8px', fontWeight: 700 }}>
              Creating Certificate
            </h3>
            <p style={{ color: '#AAAACC', fontSize: '14px', marginBottom: '32px' }}>
              Please follow MetaMask prompts to authorize and publish your certificate gaslessly.
            </p>

            <div style={{ display: 'grid', gap: '20px', textAlign: 'left' }}>
              {STAGES.map((stage, idx) => {
                const isPending = idx === activeStageIndex;
                const isDone = idx < activeStageIndex;
                const isUpcoming = idx > activeStageIndex;
                
                let statusColor = '#444466';
                let icon = '○';
                if (isDone) {
                  statusColor = '#00C896';
                  icon = '✓';
                } else if (isPending) {
                  statusColor = '#6C63FF';
                  icon = '●';
                }

                return (
                  <div key={stage.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: isPending ? 'rgba(108,99,255,0.1)' : 'transparent',
                    border: isPending ? '1px solid rgba(108,99,255,0.3)' : '1px solid transparent',
                    transition: 'all 0.3s ease',
                  }}
                  className={isPending ? 'pulse-animation' : ''}>
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      background: isDone ? 'rgba(0,200,150,0.15)' : isPending ? 'rgba(108,99,255,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `1.5px solid ${statusColor}`,
                      color: statusColor,
                    }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{
                        color: isDone || isPending ? 'white' : '#666688',
                        fontSize: '14px',
                        fontWeight: isPending ? 600 : 500,
                      }}>
                        {stage.label}
                      </div>
                      {isPending && (
                        <div style={{ color: '#AAAACC', fontSize: '11px', marginTop: '2px' }}>
                          {idx === 0 && "Sign the EIP-191 login message in your wallet..."}
                          {idx === 1 && "Generating gas quote..."}
                          {idx === 2 && "Sign the ERC-3009 transfer authorization in your wallet..."}
                          {idx === 3 && "Waiting for transaction to execute and mine..."}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
