/**
 * Brochure Cards & Program Detail Modal (이모티콘 정제)
 */
import { formatCurrency, openModal } from './ui.js';
import { attachGlossaryTriggers } from './glossary.js';

export function renderBrochure(data, containerEl, currentCategory = 'all') {
  if (!containerEl) return;

  const filteredPrograms = currentCategory === 'all' 
    ? data.programs 
    : data.programs.filter(p => p.category === currentCategory);

  containerEl.innerHTML = filteredPrograms.map(p => `
    <div class="program-card glass-panel animate-fade" data-id="${p.id}">
      <div class="program-header">
        <div class="program-top">
          <span class="badge badge-gold">${p.badge}</span>
          <span class="badge badge-teal">${p.category}</span>
        </div>
        <h3 class="program-title">${p.name}</h3>
        <p class="program-recommended">대상: ${p.recommendedFor}</p>
        <p style="font-size: 0.9rem; color: #94a3b8; margin-bottom: 16px;">${p.summary}</p>
      </div>

      <div class="program-pricing">
        ${typeof p.originalPrice === 'number' ? `<div class="original-price">정가 ${formatCurrency(p.originalPrice)}</div>` : ''}
        <div class="current-price">${formatCurrency(p.price)}</div>
        <div style="font-size: 0.8rem; color: #0d9488; font-weight: 600; margin-top: 4px;">검진시간: ${p.estimatedTime}</div>
      </div>

      <ul class="program-items-list">
        ${p.baseItems.slice(0, 5).map(item => `<li>${item}</li>`).join('')}
        ${p.baseItems.length > 5 ? `<li style="color: #0d9488; font-weight: 600;">+ 외 ${p.baseItems.length - 5}개 정밀 항목 포함...</li>` : ''}
      </ul>

      <div style="display: flex; gap: 10px; margin-top: 16px;">
        <button class="btn btn-outline detail-btn" style="flex: 1;" data-id="${p.id}">상세보기</button>
        <button class="btn btn-primary select-estimate-btn" style="flex: 1;" data-id="${p.id}">견적에 추가</button>
      </div>
    </div>
  `).join('');

  containerEl.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const progId = btn.getAttribute('data-id');
      showProgramDetailModal(progId, data);
    });
  });

  containerEl.querySelectorAll('.select-estimate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const progId = btn.getAttribute('data-id');
      const selectEl = document.getElementById('estimator-base-program');
      if (selectEl) {
        selectEl.value = progId;
        selectEl.dispatchEvent(new Event('change'));
        const estimatorSec = document.getElementById('estimator-section');
        if (estimatorSec) estimatorSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

export function showProgramDetailModal(programId, data) {
  const p = data.programs.find(prog => prog.id === programId);
  if (!p) return;

  const titleEl = document.getElementById('program-modal-title');
  const bodyEl = document.getElementById('program-modal-body');

  if (titleEl && bodyEl) {
    titleEl.textContent = p.name;
    bodyEl.innerHTML = `
      <div style="display: flex; gap: 10px; margin-bottom: 16px; flex-wrap: wrap;">
        <span class="badge badge-gold">${p.badge}</span>
        <span class="badge badge-teal">${p.category}</span>
        <span class="badge" style="background: rgba(255,255,255,0.08); color: #cbd5e1;">${p.estimatedTime}</span>
      </div>

      <p style="color: #cbd5e1; font-size: 1rem; margin-bottom: 20px; line-height: 1.6;">${p.description}</p>

      <div style="background: rgba(10, 25, 47, 0.8); border: 1px solid rgba(212, 175, 55, 0.3); padding: 20px; border-radius: 12px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          ${typeof p.originalPrice === 'number' ? `<span style="font-size: 0.88rem; color: #94a3b8; text-decoration: line-through;">정가 ${formatCurrency(p.originalPrice)}</span>` : ''}
          <div style="font-size: 1.8rem; font-weight: 800; color: #d4af37;">${formatCurrency(p.price)}</div>
        </div>
        <button class="btn btn-gold modal-add-estimate-btn" data-id="${p.id}">이 검진으로 견적내기</button>
      </div>

      <h4 style="font-size: 1.1rem; color: #14b8a6; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px;">
        기본 포함 정밀 검진 항목 (${p.baseItems.length}가지)
      </h4>
      <ul style="list-style: none; display: grid; grid-template-columns: 1fr; gap: 10px; margin-bottom: 24px;">
        ${p.baseItems.map(item => `
          <li style="padding-left: 24px; position: relative; color: #e2e8f0; font-size: 0.95rem;">
            <span style="position: absolute; left: 0; color: #14b8a6; font-weight: 700;">✓</span> ${item}
          </li>
        `).join('')}
      </ul>
    `;

    openModal('program-modal');

    const modalEstBtn = bodyEl.querySelector('.modal-add-estimate-btn');
    if (modalEstBtn) {
      modalEstBtn.addEventListener('click', () => {
        const selectEl = document.getElementById('estimator-base-program');
        if (selectEl) {
          selectEl.value = p.id;
          selectEl.dispatchEvent(new Event('change'));
        }
        document.getElementById('program-modal').classList.remove('active');
        document.body.style.overflow = '';
        document.getElementById('estimator-section').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }
}
