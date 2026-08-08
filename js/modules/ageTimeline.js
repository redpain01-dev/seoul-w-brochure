/**
 * Age Group Timeline & Basic vs Anti-Aging Toggle Module (이모티콘 정제)
 */
import { formatCurrency } from './ui.js';

let selectedAgeIndex = 2; // Default: 40s
let isAntiAgingMode = false;

export function renderAgeTimeline(data, containerEl) {
  if (!containerEl) return;

  const ageGroups = data.ageGroupCheckups || [];
  if (ageGroups.length === 0) return;

  function updateView() {
    const currentAge = ageGroups[selectedAgeIndex];
    const modeData = isAntiAgingMode ? currentAge.antiAging : currentAge.standard;

    containerEl.innerHTML = `
      <!-- 1. Timeline Dial Header -->
      <div class="timeline-dial-wrapper" style="margin-bottom: 36px; overflow-x: auto; padding-bottom: 12px;">
        <div class="timeline-dial-container" style="display: flex; align-items: center; justify-content: space-between; min-width: 680px; position: relative; padding: 20px 10px;">
          <div style="position: absolute; top: 50%; left: 40px; right: 40px; height: 3px; background: rgba(255,255,255,0.15); transform: translateY(-50%); z-index: 1;"></div>
          <div style="position: absolute; top: 50%; left: 40px; width: ${(selectedAgeIndex / (ageGroups.length - 1)) * 90}%; height: 3px; background: linear-gradient(90deg, #0d9488 0%, #d4af37 100%); transform: translateY(-50%); z-index: 2; transition: width 0.4s ease;"></div>

          ${ageGroups.map((ag, idx) => `
            <div class="timeline-node ${idx === selectedAgeIndex ? 'active' : ''}" data-index="${idx}" style="position: relative; z-index: 5; cursor: pointer; text-align: center;">
              <div class="node-circle" style="
                width: 44px; height: 44px; border-radius: 50%; margin: 0 auto 8px;
                background: ${idx === selectedAgeIndex ? 'linear-gradient(135deg, #d4af37 0%, #0d9488 100%)' : 'rgba(15, 27, 45, 0.9)'};
                border: 2px solid ${idx === selectedAgeIndex ? '#d4af37' : 'rgba(255,255,255,0.2)'};
                display: flex; align-items: center; justify-content: center;
                color: ${idx === selectedAgeIndex ? '#070e17' : '#f8fafc'}; font-weight: 800; font-size: 0.95rem;
                box-shadow: ${idx === selectedAgeIndex ? '0 0 20px rgba(212,175,55,0.5)' : 'none'};
                transition: all 0.3s ease;
              ">
                ${ag.ageLabel.replace('대', '')}
              </div>
              <span style="font-size: 0.85rem; font-weight: 600; color: ${idx === selectedAgeIndex ? '#d4af37' : '#94a3b8'};">
                ${ag.ageLabel}
              </span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 2. Toggle Switch -->
      <div style="display: flex; justify-content: center; align-items: center; gap: 16px; margin-bottom: 32px;">
        <span style="font-size: 0.95rem; font-weight: 700; color: ${!isAntiAgingMode ? '#14b8a6' : '#94a3b8'};">
          기본 내과 검진
        </span>
        
        <label class="toggle-switch" style="position: relative; display: inline-block; width: 64px; height: 32px; cursor: pointer;">
          <input type="checkbox" id="mode-toggle-chk" ${isAntiAgingMode ? 'checked' : ''} style="opacity: 0; width: 0; height: 0;">
          <span style="
            position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
            background-color: ${isAntiAgingMode ? '#d4af37' : '#0d9488'};
            transition: .4s; border-radius: 34px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);
          "></span>
          <span style="
            position: absolute; content: ''; height: 24px; width: 24px; left: 4px; bottom: 4px;
            background-color: white; transition: .4s; border-radius: 50%;
            transform: ${isAntiAgingMode ? 'translateX(32px)' : 'translateX(0)'};
          "></span>
        </label>

        <span style="font-size: 0.95rem; font-weight: 700; color: ${isAntiAgingMode ? '#d4af37' : '#94a3b8'};">
          항노화/기능의학 특화 검진
        </span>
      </div>

      <!-- 3. Active Age Display Card -->
      <div class="glass-panel-gold animate-fade" style="padding: 36px; border-radius: 20px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <div>
            <span class="badge ${isAntiAgingMode ? 'badge-gold' : 'badge-teal'}" style="margin-bottom: 8px;">
              ${isAntiAgingMode ? '항노화/기능의학 특화' : '기본 내과 검진'}
            </span>
            <h3 style="font-size: 1.8rem; color: #ffffff; margin-bottom: 4px;">${modeData.title}</h3>
            <p style="color: #14b8a6; font-size: 0.95rem; font-weight: 600;">${currentAge.focusKeyword}</p>
          </div>
          <div style="text-align: right;">
            <span style="font-size: 0.85rem; color: #94a3b8;">예상 권장 검진 비용</span>
            <div style="font-size: 2.2rem; font-weight: 800; color: #d4af37;">${formatCurrency(modeData.price)}</div>
          </div>
        </div>

        <p style="color: #cbd5e1; font-size: 1rem; line-height: 1.6; margin-bottom: 24px; background: rgba(255,255,255,0.03); padding: 16px; border-radius: 10px;">
          ${modeData.description}
        </p>

        <h4 style="font-size: 1.1rem; color: #d4af37; margin-bottom: 14px;">
          ${currentAge.ageLabel} ${isAntiAgingMode ? '항노화 특화' : '기본'} 핵심 검사 항목
        </h4>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px; margin-bottom: 28px;">
          ${modeData.items.map(item => `
            <div style="display: flex; gap: 10px; align-items: flex-start; background: rgba(15, 27, 45, 0.8); border: 1px solid rgba(255,255,255,0.08); padding: 14px; border-radius: 10px;">
              <span style="color: ${isAntiAgingMode ? '#d4af37' : '#14b8a6'}; font-weight: 800;">✓</span>
              <span style="font-size: 0.92rem; color: #f8fafc; line-height: 1.4;">${item}</span>
            </div>
          `).join('')}
        </div>

        <div style="display: flex; gap: 16px; justify-content: flex-end;">
          <button class="btn btn-gold" id="apply-age-checkup-btn">
            이 연령대 견적 계산기에 적용하기
          </button>
        </div>
      </div>
    `;

    containerEl.querySelectorAll('.timeline-node').forEach(node => {
      node.addEventListener('click', () => {
        selectedAgeIndex = parseInt(node.getAttribute('data-index'), 10);
        updateView();
      });
    });

    const toggleChk = containerEl.querySelector('#mode-toggle-chk');
    if (toggleChk) {
      toggleChk.addEventListener('change', (e) => {
        isAntiAgingMode = e.target.checked;
        updateView();
      });
    }

    const applyBtn = containerEl.querySelector('#apply-age-checkup-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const estimatorSec = document.getElementById('estimator-section');
        if (estimatorSec) {
          estimatorSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  updateView();
}
