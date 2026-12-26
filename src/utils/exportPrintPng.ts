import type { CardFinish } from '../types/store';

interface PrintCustomisation {
  previewFinish: CardFinish;
  accentColor?: string;
  template?: string;
  fullName: string;
  role: string;
  businessName: string;
  phone: string;
  email: string;
  address?: string;
}

function getInkColor(customisation: PrintCustomisation): string {
  if (customisation.accentColor) return customisation.accentColor;
  switch (customisation.previewFinish) {
    case 'pvc':
      return '#FFFFFF';
    case 'silver':
    case 'gold':
      return '#000000';
    case 'black-metal':
    default:
      return '#D4B26A';
  }
}

export function downloadTransparentPrintPng(
  customisation: PrintCustomisation,
  side: 'front' | 'back'
) {
  const W = 1050;
  const H = 662;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Transparent background for direct printing
  ctx.clearRect(0, 0, W, H);

  const ink = getInkColor(customisation);
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;

  const fullName = (customisation.fullName || 'YOUR NAME').toUpperCase();
  const role = (customisation.role || 'FOUNDER & PARTNER').toUpperCase();
  const business = customisation.businessName || '';
  const phone = customisation.phone || '';
  const email = customisation.email || '';
  const address = customisation.address || '';

  const words = fullName.trim().split(/\s+/).filter(Boolean);
  const monogram =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`
      : (words[0]?.slice(0, 2) || 'QT');

  if (side === 'front') {
    // Template accents
    const tpl = customisation.template || 'signature';
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    if (tpl === 'signature') {
      ctx.beginPath();
      ctx.moveTo(0, 120);
      ctx.lineTo(140, 0);
      ctx.moveTo(0, 148);
      ctx.lineTo(168, 0);
      ctx.moveTo(W - 140, H);
      ctx.lineTo(W, H - 120);
      ctx.moveTo(W - 168, H);
      ctx.lineTo(W, H - 148);
      ctx.stroke();
    } else if (tpl === 'framed') {
      ctx.strokeRect(28, 28, W - 56, H - 56);
    } else if (tpl === 'geometric') {
      ctx.beginPath();
      ctx.moveTo(0, 140);
      ctx.lineTo(220, 0);
      ctx.moveTo(W - 220, H);
      ctx.lineTo(W, H - 140);
      ctx.stroke();
    } else if (tpl === 'split') {
      ctx.fillRect(24, 48, 6, H - 96);
    } else if (tpl === 'waves') {
      [55, 90, 125].forEach((r) => {
        ctx.beginPath();
        ctx.arc(W - 88, 88, r, Math.PI * 0.5, Math.PI);
        ctx.stroke();
      });
    }
    ctx.restore();

    // Top-left brand mark
    ctx.font = '600 22px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('QUICKTAP', 64, 82);

    // Top-right NFC contactless wave icon
    ctx.save();
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    const nfcX = W - 88;
    const nfcY = 76;
    [12, 22, 32].forEach((r) => {
      ctx.beginPath();
      ctx.arc(nfcX, nfcY, r, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.stroke();
    });
    ctx.restore();

    // Center monogram
    ctx.font = '700 120px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(monogram, W / 2, H * 0.44);

    // Full Name
    ctx.font = '600 34px sans-serif';
    ctx.fillText(fullName, W / 2, H * 0.68);

    // Divider line
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 140, H * 0.73);
    ctx.lineTo(W / 2 + 140, H * 0.73);
    ctx.stroke();

    // Role / Title
    ctx.font = '500 20px sans-serif';
    ctx.fillText(role, W / 2, H * 0.8);
  } else {
    // Back side: Left contact details
    ctx.textAlign = 'left';
    ctx.font = '700 38px sans-serif';
    ctx.fillText(fullName, 64, 150);

    ctx.font = '500 22px sans-serif';
    ctx.fillText(role, 64, 190);

    if (business) {
      ctx.font = '600 22px sans-serif';
      ctx.fillText(business, 64, 230);
    }

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 260);
    ctx.lineTo(520, 260);
    ctx.stroke();

    ctx.font = '400 24px sans-serif';
    let y = 315;
    if (phone) {
      ctx.fillText(phone, 64, y);
      y += 40;
    }
    if (email) {
      ctx.fillText(email, 64, y);
      y += 40;
    }
    if (address) {
      ctx.fillText(address, 64, y);
    }

    // Bottom-left QuickTap mark
    ctx.font = '700 30px sans-serif';
    ctx.fillText('QuickTap', 64, H - 64);

    // Right-side QR placeholder frame
    ctx.lineWidth = 4;
    ctx.strokeRect(W - 310, 170, 220, 220);
    ctx.font = '600 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QR CODE', W - 200, 288);
    ctx.font = '500 18px sans-serif';
    ctx.fillText('SCAN TO SAVE', W - 200, 430);
  }

  const link = document.createElement('a');
  link.download = `quicktap-${customisation.previewFinish}-${side}-print.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
