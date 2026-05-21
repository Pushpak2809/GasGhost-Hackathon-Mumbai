function safeFilePart(value) {
  return String(value || 'certificate')
    .trim()
    .replace(/[^a-z0-9-]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'certificate';
}

function drawRoundRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
    ctx.stroke();
    return;
  }

  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';

  words.forEach((word) => {
    const nextLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(nextLine).width <= maxWidth) {
      line = nextLine;
      return;
    }

    if (line) {
      lines.push(line);
    }
    line = word;
  });

  if (line) {
    lines.push(line);
  }

  return lines;
}

function formatDate(value) {
  if (!value) {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function downloadCertificatePng(badge, badgeInfo) {
  const canvas = document.createElement('canvas');
  const width = 1440;
  const height = 1000;
  const accent = badgeInfo?.accent || '#6C63FF';
  const ctx = canvas.getContext('2d');

  canvas.width = width;
  canvas.height = height;

  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, '#0F0F1A');
  background.addColorStop(0.5, '#17172D');
  background.addColorStop(1, '#0A0A0F');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width / 2, 0, 0, width / 2, 0, 760);
  glow.addColorStop(0, `${accent}44`);
  glow.addColorStop(1, 'rgba(108,99,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#111120';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  drawRoundRect(ctx, 110, 90, 1220, 820, 28);

  ctx.fillStyle = accent;
  ctx.fillRect(110, 90, 1220, 12);

  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = '700 24px monospace';
  ctx.fillText('GASGHOST', width / 2, 180);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 82px Georgia, serif';
  ctx.fillText('Certificate', width / 2, 280);

  ctx.fillStyle = '#AAAACC';
  ctx.font = '28px Arial, sans-serif';
  ctx.fillText(`of ${badgeInfo?.name || badge.tier || 'Achievement'}`, width / 2, 330);

  ctx.fillStyle = '#666688';
  ctx.font = '700 22px Arial, sans-serif';
  ctx.fillText('THIS CERTIFIES THAT', width / 2, 420);

  ctx.fillStyle = accent;
  ctx.font = '700 58px Georgia, serif';
  ctx.fillText(badge.recipientName || 'Recipient Name', width / 2, 500);

  ctx.fillStyle = '#666688';
  ctx.font = '700 22px Arial, sans-serif';
  ctx.fillText('HAS BEEN AWARDED THE', width / 2, 570);

  ctx.fillStyle = accent;
  ctx.font = '700 40px Arial, sans-serif';
  ctx.fillText(badgeInfo?.name || badge.tier || 'Achievement', width / 2, 630);

  ctx.fillStyle = '#AAAACC';
  ctx.font = '26px Arial, sans-serif';
  wrapText(ctx, badge.achievementDescription, 820)
    .slice(0, 4)
    .forEach((line, index) => {
      ctx.fillText(line, width / 2, 700 + index * 36);
    });

  ctx.strokeStyle = 'rgba(108,99,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(190, 810);
  ctx.lineTo(1250, 810);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#666688';
  ctx.font = '700 18px monospace';
  ctx.fillText('ISSUED', 210, 855);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '24px Arial, sans-serif';
  ctx.fillText(formatDate(badge.mintedAt), 210, 890);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#666688';
  ctx.font = '700 18px monospace';
  ctx.fillText('TOKEN', 1230, 855);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '24px Arial, sans-serif';
  ctx.fillText(`#${badge.tokenId || 'pending'}`, 1230, 890);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#555577';
  ctx.font = '18px monospace';
  ctx.fillText(`Verified on Base Sepolia - ${badge.txHash || ''}`, width / 2, 950);

  canvas.toBlob((blob) => {
    if (!blob) {
      throw new Error('Could not create certificate image.');
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gasghost-${safeFilePart(badge.recipientName)}-${safeFilePart(badge.tokenId)}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
