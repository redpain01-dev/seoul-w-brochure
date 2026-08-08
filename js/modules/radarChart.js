/**
 * 5-Axis Animated Radar Chart Component (SVG Renderer - 이모티콘 정제)
 * Axes: 뇌/혈관, 장/소화기, 심장/혈관, 에너지/면역, 간/대사
 */

export function renderRadarChart(containerEl, scores) {
  if (!containerEl) return;

  const defaultScores = {
    brain: 50,
    gut: 50,
    heart: 50,
    energy: 50,
    liver: 50,
    ...scores
  };

  const axes = [
    { key: 'brain', label: '뇌/혈관 건강' },
    { key: 'gut', label: '장/소화기 건강' },
    { key: 'heart', label: '심장/혈관 건강' },
    { key: 'energy', label: '에너지/면역' },
    { key: 'liver', label: '간/대사 기능' }
  ];

  const size = 320;
  const center = size / 2;
  const radius = 100;
  const numAxes = axes.length;
  const angleStep = (Math.PI * 2) / numAxes;

  function getPoint(index, valueRatio) {
    const angle = index * angleStep - Math.PI / 2;
    const r = radius * valueRatio;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  }

  // Web Levels
  const webLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const gridPolygons = webLevels.map(level => {
    const points = axes.map((_, i) => {
      const p = getPoint(i, level);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${points}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`;
  }).join('');

  // Spokes
  const spokeLines = axes.map((_, i) => {
    const outerP = getPoint(i, 1.0);
    return `<line x1="${center}" y1="${center}" x2="${outerP.x.toFixed(1)}" y2="${outerP.y.toFixed(1)}" stroke="rgba(255,255,255,0.18)" stroke-width="1" />`;
  }).join('');

  // Value Polygon
  const valuePoints = axes.map((axis, i) => {
    const rawVal = Math.min(100, Math.max(10, defaultScores[axis.key] || 50));
    const ratio = rawVal / 100;
    const p = getPoint(i, ratio);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  // Labels & Markers
  const labelsAndDots = axes.map((axis, i) => {
    const rawVal = Math.min(100, Math.max(10, defaultScores[axis.key] || 50));
    const ratio = rawVal / 100;
    const p = getPoint(i, ratio);
    const labelP = getPoint(i, 1.25);

    return `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="#d4af37" stroke="#ffffff" stroke-width="2" />
      <text x="${labelP.x.toFixed(1)}" y="${labelP.y.toFixed(1)}" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="middle">
        ${axis.label} (${rawVal}점)
      </text>
    `;
  }).join('');

  const svgHTML = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="overflow: visible; display: block; margin: 0 auto;">
      <defs>
        <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0d9488" stop-opacity="0.7" />
          <stop offset="100%" stop-color="#d4af37" stop-opacity="0.5" />
        </linearGradient>
      </defs>
      
      ${gridPolygons}
      ${spokeLines}
      <polygon points="${valuePoints}" fill="url(#radarFill)" stroke="#14b8a6" stroke-width="3" style="transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);" />
      ${labelsAndDots}
    </svg>
  `;

  containerEl.innerHTML = svgHTML;
}
