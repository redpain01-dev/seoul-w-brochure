/**
 * Medical Glossary & Tooltip Manager
 */
import { openModal } from './ui.js';

export function renderGlossaryModal(glossaryData, termKey) {
  const item = glossaryData[termKey];
  if (!item) return;

  const titleEl = document.getElementById('glossary-modal-title');
  const bodyEl = document.getElementById('glossary-modal-body');

  if (titleEl && bodyEl) {
    titleEl.textContent = item.title;
    const mainDesc = item.description || item.shortDef || '';
    const detailDesc = item.details || '';
    bodyEl.innerHTML = `
      <div style="background: rgba(13, 148, 136, 0.1); border-left: 4px solid #0d9488; padding: 16px; margin-bottom: 20px; border-radius: 4px;">
        <p style="font-weight: 600; color: #14b8a6; margin-bottom: 6px;">[핵심 요약]</p>
        <p style="color: #e2e8f0; font-size: 0.95rem;">${mainDesc}</p>
      </div>
      ${detailDesc ? `<div>
        <h4 style="font-size: 1rem; color: #d4af37; margin-bottom: 8px;">서울W내과 정밀 특화 안내</h4>
        <p style="color: #cbd5e1; font-size: 0.92rem; line-height: 1.6;">${detailDesc}</p>
      </div>` : ''}
    `;
    openModal('glossary-modal');
  }
}

export function attachGlossaryTriggers(containerEl, glossaryData) {
  if (!containerEl) return;
  const triggers = containerEl.querySelectorAll('.tooltip-trigger');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const termKey = trigger.getAttribute('data-glossary-key');
      renderGlossaryModal(glossaryData, termKey);
    });
  });
}
