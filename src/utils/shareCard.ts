import { Ending, Stats } from '../types/game';

interface ShareCardInput {
  playerName: string;
  facultyName: string;
  week: number;
  maxWeeks: number;
  stats: Stats;
  ending: Ending;
  logoSrc: string;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function downloadEndingCard(input: ShareCardInput): Promise<void> {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Merino paper background
  ctx.fillStyle = '#F5EEDD';
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative top & bottom Venice Blue editorial bands
  ctx.fillStyle = '#16587B';
  ctx.fillRect(0, 0, width, 24);
  ctx.fillRect(0, height - 24, width, 24);

  // Outer document frame
  ctx.strokeStyle = '#16587B';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 56, 64, width - 112, height - 128, 24);
  ctx.stroke();

  // Inner subtle hairline frame
  ctx.strokeStyle = '#84B3CE';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 72, 80, width - 144, height - 160, 16);
  ctx.stroke();

  // Load Gazi logo safely
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = input.logoSrc;
    });
    ctx.drawImage(img, 108, 112, 110, 110);
  } catch {
    // Fallback emblem circle
    ctx.fillStyle = '#16587B';
    ctx.beginPath();
    ctx.arc(163, 167, 50, 0, Math.PI * 2);
    ctx.fill();
  }

  // Header typography
  ctx.fillStyle = '#16587B';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('GAZİ ÜNİVERSİTESİ · HAYATTA KALMA SİMÜLATÖRÜ', 244, 148);

  ctx.fillStyle = '#456577';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${input.playerName} · ${input.facultyName}`, 244, 186);

  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = '#16587B';
  ctx.fillText(`DÖNEM İLERLEMESİ: HAFTA ${input.week} / ${input.maxWeeks}`, 244, 222);

  // Divider
  ctx.strokeStyle = '#84B3CE';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(108, 256);
  ctx.lineTo(width - 108, 256);
  ctx.stroke();

  // Official Stamp Box
  const isGrad = input.ending.type === 'graduation';
  const stampColor = isGrad ? '#16587B' : '#9E2A2B';
  ctx.save();
  ctx.translate(820, 340);
  ctx.rotate(-0.08);
  ctx.strokeStyle = stampColor;
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, -180, -36, 360, 72, 10);
  ctx.stroke();
  ctx.fillStyle = stampColor;
  ctx.font = '800 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(input.ending.stamp, 0, 2);
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Ending Title
  ctx.fillStyle = '#0F2938';
  ctx.font = '700 54px "Fraunces", Georgia, serif';
  const titleLines = wrapLines(ctx, input.ending.title, width - 260);
  let cursorY = 345;
  for (const line of titleLines) {
    ctx.fillText(line, 108, cursorY);
    cursorY += 66;
  }

  // Subtitle
  cursorY += 8;
  ctx.fillStyle = '#16587B';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  const subLines = wrapLines(ctx, input.ending.subtitle, width - 216);
  for (const line of subLines) {
    ctx.fillText(line, 108, cursorY);
    cursorY += 36;
  }

  // Story box
  cursorY += 28;
  ctx.fillStyle = '#FAF6EC';
  drawRoundedRect(ctx, 108, cursorY, width - 216, 320, 16);
  ctx.fill();
  ctx.strokeStyle = '#84B3CE';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#0F2938';
  ctx.font = '400 25px "Plus Jakarta Sans", sans-serif';
  const storyLines = wrapLines(ctx, input.ending.story, width - 280);
  let storyY = cursorY + 52;
  for (const line of storyLines.slice(0, 7)) {
    ctx.fillText(line, 140, storyY);
    storyY += 38;
  }

  // Quote banner
  cursorY += 352;
  ctx.fillStyle = '#16587B';
  drawRoundedRect(ctx, 108, cursorY, width - 216, 130, 16);
  ctx.fill();

  ctx.fillStyle = '#F5EEDD';
  ctx.font = 'italic 600 26px "Fraunces", Georgia, serif';
  const quoteLines = wrapLines(ctx, input.ending.badgeQuote, width - 280);
  let quoteY = cursorY + 52;
  for (const line of quoteLines.slice(0, 2)) {
    ctx.fillText(line, 140, quoteY);
    quoteY += 38;
  }

  // Bottom 3 Stats Grid
  const statsY = height - 255;
  const colW = (width - 216 - 32) / 3;
  const statItems = [
    { label: 'AURA PUANI', value: `%${Math.max(0, Math.round(input.stats.aura))}` },
    { label: 'GANO (4.00)', value: input.stats.gpa.toFixed(2) },
    { label: 'KALAN BÜTÇE', value: `${Math.round(input.stats.money)} TL` },
  ];

  statItems.forEach((item, idx) => {
    const x = 108 + idx * (colW + 16);
    ctx.fillStyle = '#C7DFEC';
    drawRoundedRect(ctx, x, statsY, colW, 118, 14);
    ctx.fill();

    ctx.fillStyle = '#16587B';
    ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, x + 22, statsY + 38);

    ctx.fillStyle = '#0F2938';
    ctx.font = '700 38px "JetBrains Mono", monospace';
    ctx.fillText(item.value, x + 22, statsY + 90);
  });

  // Footer caption
  ctx.fillStyle = '#456577';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Üniversite Hayatta Kalma Simülatörü · Paylaşılabilir Dönem Karnesi', 108, height - 88);

  const link = document.createElement('a');
  link.download = `gazi-hayatta-kalma-${input.ending.id.toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
