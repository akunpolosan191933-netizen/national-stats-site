export function bars(canvas, items, opts = {}) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const width = rect.width;
  const height = rect.height;

  const titleHeight = opts.title ? 28 : 0;
  const padding = {top: 30 + titleHeight, right: 10, bottom: 40, left: 50};
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const values = items.map(d => d.v);
  const maxV = Math.max(...values);
  const minV = Math.min(...values, 0);
  const range = maxV - minV;
  const zeroY = padding.top + chartH * (maxV / range);

  ctx.clearRect(0, 0, width, height);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';

  const barW = chartW / items.length * 0.6;
  const gap = chartW / items.length * 0.4;

  items.forEach((d, i) => {
    const x = padding.left + i * (barW + gap) + gap / 2 + barW / 2;
    const valY = padding.top + chartH * (maxV - d.v) / range;
    const h = zeroY - valY;

    ctx.fillStyle = d.v >= 0 ? '#e8a838' : '#c0392b';
    ctx.fillRect(x - barW/2, Math.min(valY, zeroY), barW, Math.abs(h));

    ctx.fillStyle = '#14315c';
    ctx.fillText(d.v.toFixed(1) + '%', x, d.v >= 0 ? valY - 4 : zeroY + 14);

    ctx.fillStyle = '#666';
    ctx.textBaseline = 'top';
    ctx.fillText(d.y, x, zeroY + 4);
    ctx.textBaseline = 'bottom';
  });

  ctx.strokeStyle = '#ddd';
  ctx.beginPath();
  ctx.moveTo(padding.left, zeroY);
  ctx.lineTo(width - padding.right, zeroY);
  ctx.stroke();

  if (opts.title) {
    ctx.fillStyle = '#14315c';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(opts.title, width / 2, 20);
  }
}

export function line(canvas, series) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const width = rect.width;
  const height = rect.height;

  const padding = {top: 30, right: 10, bottom: 40, left: 55};
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const values = series.map(d => d.v);
  const maxV = Math.max(...values);
  const minV = Math.min(...values);
  const range = maxV - minV || 1;

  ctx.clearRect(0, 0, width, height);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';

  const pts = series.map((d, i) => ({
    x: padding.left + (i / (series.length - 1)) * chartW,
    y: padding.top + chartH * (maxV - d.v) / range
  }));

  ctx.strokeStyle = '#e8a838';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.stroke();

  pts.forEach((p, i) => {
    ctx.fillStyle = '#e8a838';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#14315c';
    ctx.fillText(series[i].v.toFixed(2) + '%', p.x, p.y - 8);

    ctx.fillStyle = '#666';
    ctx.textBaseline = 'top';
    ctx.fillText(series[i].y, p.x, height - padding.bottom + 4);
    ctx.textBaseline = 'bottom';
  });

  ctx.strokeStyle = '#ddd';
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, height - padding.bottom);
  ctx.lineTo(width - padding.right, height - padding.bottom);
  ctx.stroke();
}
