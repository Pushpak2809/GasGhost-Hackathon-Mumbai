import { getBadgeTier } from '../lib/badgeData';

export default function CertificateDisplay({
  tier = {},
  badgeType,
  badgeTypeId,
  recipientName = 'Recipient Name',
  achievementDescription = 'Awarded for a meaningful achievement.',
  description,
  tokenId,
  txHash,
  containerId = 'certificate-container',
  color,
  date,
  isPreview = false,
}) {
  const badge = getBadgeTier(badgeType || tier.name || tier);
  const accent = color || badge.accent || '#6C63FF';
  const issuedAt = date || new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const displayDescription = description || achievementDescription;

  return (
    <div
      id={containerId}
      className={`certificate-card ${isPreview ? 'certificate-preview' : ''}`}
      style={{ borderColor: accent }}
    >
      <div className="certificate-decor" style={{ background: accent }} />
      <div className="certificate-header">
        <span className="certificate-badge-label">GasGhost</span>
        <h1 className="certificate-title">Certificate</h1>
        <p className="certificate-subtitle">of {badge.name ?? 'Achievement'}</p>
      </div>

      <div className="certificate-body">
        <p className="certificate-note">This certifies that</p>
        <p className="certificate-recipient" style={{ color: accent }}>
          {recipientName}
        </p>
        <p className="certificate-award">has been awarded the</p>
        <p className="certificate-award-name" style={{ color: accent }}>
          {badge.name}
        </p>
        <p className="certificate-description">{displayDescription}</p>
      </div>

      <div className="certificate-footer">
        <div>
          <p className="certificate-meta-label">Issued</p>
          <p className="certificate-meta-value">{issuedAt}</p>
        </div>
        {tokenId && (
          <div>
            <p className="certificate-meta-label">Token</p>
            <p className="certificate-meta-value">{tokenId}</p>
          </div>
        )}
      </div>

      {txHash && txHash.length > 0 ? (
        <p className="certificate-footnote">Verified on Base Sepolia · {txHash}</p>
      ) : (
        <p className="certificate-footnote certificate-preview-note">Preview mode</p>
      )}
    </div>
  );
}
