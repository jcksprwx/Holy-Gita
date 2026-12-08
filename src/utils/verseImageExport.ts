export function downloadVerseCardImage(params: {
  chapter: number;
  verse: number;
  sanskrit: string;
  translation: string;
  author: string;
  dark?: boolean;
}): void {
  const { chapter, verse, sanskrit, translation, author, dark = false } = params;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = dark ? '#101722' : '#FAF7F0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Inner ornamental border
  ctx.strokeStyle = '#B58A45';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);
  ctx.lineWidth = 1;
  ctx.strokeRect(54, 54, canvas.width - 108, canvas.height - 108);

  // Header
  ctx.fillStyle = '#B58A45';
  ctx.font = '600 22px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`BHAGAVAD GITA · CHAPTER ${chapter} · VERSE ${verse}`, 600, 125);

  // Sanskrit
  ctx.fillStyle = dark ? '#F0D79A' : '#18253A';
  ctx.font = '600 34px "Noto Serif Devanagari", serif';
  const sanskritLines = sanskrit.split('\n').map((l) => l.trim()).filter(Boolean);
  let y = 210;
  for (const line of sanskritLines.slice(0, 5)) {
    ctx.fillText(line, 600, y);
    y += 54;
  }

  // Divider
  ctx.strokeStyle = 'rgba(181, 138, 69, 0.45)';
  ctx.beginPath();
  ctx.moveTo(420, y + 20);
  ctx.lineTo(780, y + 20);
  ctx.stroke();

  // Wrapped translation
  ctx.fillStyle = dark ? '#F4EFE6' : '#29251F';
  ctx.font = '400 26px Georgia, serif';
  const words = translation.split(/\s+/);
  let line = '';
  let ty = y + 85;
  const maxWidth = 940;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth) {
      ctx.fillText(line, 600, ty);
      line = w;
      ty += 40;
      if (ty > 740) break;
    } else {
      line = test;
    }
  }
  if (line && ty <= 740) ctx.fillText(line, 600, ty);

  // Author & Footer
  ctx.fillStyle = dark ? '#A9B4C4' : '#665E52';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(`— ${author}`, 600, 790);

  ctx.fillStyle = '#B58A45';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText('GitaVerse · Ancient Wisdom. Infinite Understanding.', 600, 835);

  const link = document.createElement('a');
  link.download = `GitaVerse-BG-${chapter}-${verse}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
