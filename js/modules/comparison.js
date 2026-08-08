/**
 * Interactive Comparison Matrix Module (공식 6개 패키지 지원)
 */
import { formatCurrency } from './ui.js';

export function renderComparisonMatrix(data, tableEl) {
  if (!tableEl) return;

  const programs = data.programs;

  const features = [
    { key: 'price', label: '검진 금액', isPrice: true },
    { key: 'blood', label: '혈액 / 소변 정밀', getVal: (p) => p.includedCategoryCounts.blood },
    { key: 'endoscopy', label: '위 / 대장 내시경', getVal: (p) => p.includedCategoryCounts.endoscopy },
    { key: 'ultrasound', label: '초음파 항목', getVal: (p) => p.includedCategoryCounts.ultrasound },
    { key: 'stomach_endo', label: '위내시경 (수면)', has: (p) => p.id !== 'w_blood' },
    { key: 'helico', label: '헬리코박터균 검사', has: (p) => p.id !== 'w_blood' },
    { key: 'colon_endo', label: '대장내시경 (수면)', has: (p) => ['w_gold', 'w_premium', 'seoul_vip'].includes(p.id) },
    { key: 'same_day_colon', label: '당일 대장내시경 케어', has: (p) => p.id === 'seoul_vip' },
    { key: 'abdo_ultra', label: '복부 초음파', has: (p) => p.id !== 'w_blood' },
    { key: 'thyroid_ultra', label: '갑상선 초음파', has: (p) => p.id !== 'w_blood' },
    { key: 'carotid_ultra', label: '경동맥 초음파 (동맥경화)', has: (p) => ['seoul_vip', 'seoul_plus'].includes(p.id) },
    { key: 'plus_functional', label: '6대 기능의학 Plus 검사', has: (p) => p.id === 'seoul_plus' },
    { key: 'vip_lounge', label: 'VIP 전용 프라이빗 라운지', has: (p) => p.id === 'seoul_vip' || p.id === 'seoul_plus' }
  ];

  let html = `
    <thead>
      <tr>
        <th style="width: 220px; text-align: left;">검진 비교 항목</th>
        ${programs.map(p => `
          <th>
            <div style="font-size: 0.78rem; color: #d4af37;">${p.badge}</div>
            <div style="font-size: 1.02rem; margin-top: 2px;">${p.name}</div>
          </th>
        `).join('')}
      </tr>
    </thead>
    <tbody>
      ${features.map(f => `
        <tr>
          <td class="feature-name">${f.label}</td>
          ${programs.map(p => {
            if (f.isPrice) {
              return `<td style="font-weight: 800; color: #d4af37; font-size: 1.05rem;">${formatCurrency(p.price)}</td>`;
            }
            if (f.getVal) {
              return `<td style="color: #14b8a6; font-weight: 600;">${f.getVal(p)}</td>`;
            }
            const isChecked = f.has ? f.has(p) : false;
            return `<td>${isChecked ? '<span class="check-yes">✓</span>' : '<span class="check-no">-</span>'}</td>`;
          }).join('')}
        </tr>
      `).join('')}
    </tbody>
  `;

  tableEl.innerHTML = html;
}
