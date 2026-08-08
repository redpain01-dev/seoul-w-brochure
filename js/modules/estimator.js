/**
 * Interactive Dynamic Price Estimator Module (이모티콘 정제)
 */
import { formatCurrency, openModal } from './ui.js';

let selectedProgramId = '';
let selectedAddOnIds = new Set();

export function initEstimator(data) {
  const baseSelect = document.getElementById('estimator-base-program');
  const addOnsContainer = document.getElementById('estimator-add-ons');
  if (!baseSelect || !addOnsContainer) return;

  // Render Base Program Select Options
  baseSelect.innerHTML = data.programs.map(p => `
    <option value="${p.id}">${p.name} (${formatCurrency(p.price)})</option>
  `).join('');

  selectedProgramId = data.programs[0].id;
  selectedAddOnIds.clear();
  if (data.programs[0].defaultSelectableIds) {
    data.programs[0].defaultSelectableIds.forEach(id => selectedAddOnIds.add(id));
  }

  // Render Add-on cards
  renderAddOnCards(data, addOnsContainer);

  // Update Summary
  updateEstimatorSummary(data);

  // Event Listeners
  baseSelect.addEventListener('change', (e) => {
    selectedProgramId = e.target.value;
    const prog = data.programs.find(p => p.id === selectedProgramId);
    if (prog && prog.defaultSelectableIds) {
      selectedAddOnIds.clear();
      prog.defaultSelectableIds.forEach(id => selectedAddOnIds.add(id));
    }
    renderAddOnCards(data, addOnsContainer);
    updateEstimatorSummary(data);
  });

  const exportBtn = document.getElementById('export-estimate-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      showEstimateSummaryModal(data);
    });
  }
}

function renderAddOnCards(data, container) {
  container.innerHTML = data.selectableItems.map(item => {
    const isChecked = selectedAddOnIds.has(item.id);
    return `
      <div class="add-on-card ${isChecked ? 'selected' : ''}" data-id="${item.id}">
        <input type="checkbox" id="chk-${item.id}" ${isChecked ? 'checked' : ''}>
        <div class="add-on-info">
          <h4>${item.name}</h4>
          <p style="font-size: 0.8rem; color: #94a3b8; margin: 2px 0;">${item.summary}</p>
          <div class="add-on-price">+ ${formatCurrency(item.price)}</div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.add-on-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const itemId = card.getAttribute('data-id');
      const chk = card.querySelector('input[type="checkbox"]');
      
      if (e.target !== chk) {
        chk.checked = !chk.checked;
      }

      if (chk.checked) {
        selectedAddOnIds.add(itemId);
        card.classList.add('selected');
      } else {
        selectedAddOnIds.delete(itemId);
        card.classList.remove('selected');
      }

      updateEstimatorSummary(data);
    });
  });
}

function updateEstimatorSummary(data) {
  const baseProg = data.programs.find(p => p.id === selectedProgramId);
  if (!baseProg) return;

  let basePrice = baseProg.price;
  let addOnsPrice = 0;
  const addOnItems = [];

  selectedAddOnIds.forEach(id => {
    const item = data.selectableItems.find(i => i.id === id);
    if (item) {
      if (typeof item.price === 'number') {
        addOnsPrice += item.price;
      }
      addOnItems.push(item);
    }
  });

  // DOM Elements
  const baseNameEl = document.getElementById('summary-base-name');
  const basePriceEl = document.getElementById('summary-base-price');
  const addOnCountEl = document.getElementById('summary-addon-count');
  const addOnPriceEl = document.getElementById('summary-addon-price');
  const totalPriceEl = document.getElementById('summary-total-price');

  if (baseNameEl) baseNameEl.textContent = baseProg.name;
  if (basePriceEl) basePriceEl.textContent = formatCurrency(basePrice);
  if (addOnCountEl) addOnCountEl.textContent = `선택 항목 ${addOnItems.length}개`;
  if (addOnPriceEl) addOnPriceEl.textContent = `+ ${formatCurrency(addOnsPrice)}`;

  if (totalPriceEl) {
    if (typeof basePrice === 'number') {
      totalPriceEl.textContent = formatCurrency(basePrice + addOnsPrice);
    } else {
      totalPriceEl.textContent = basePrice;
    }
  }
}

export function showEstimateSummaryModal(data) {
  const baseProg = data.programs.find(p => p.id === selectedProgramId);
  if (!baseProg) return;

  const addOnItems = [];
  let addOnsPrice = 0;
  selectedAddOnIds.forEach(id => {
    const item = data.selectableItems.find(i => i.id === id);
    if (item) {
      if (typeof item.price === 'number') addOnsPrice += item.price;
      addOnItems.push(item);
    }
  });

  const totalDisplay = typeof baseProg.price === 'number' 
    ? formatCurrency(baseProg.price + addOnsPrice)
    : baseProg.price;

  const titleEl = document.getElementById('estimate-modal-title');
  const bodyEl = document.getElementById('estimate-modal-body');

  if (titleEl && bodyEl) {
    titleEl.textContent = "서울W내과의원 서울점 - 맞춤 검진 견적서";
    bodyEl.innerHTML = `
      <div id="printable-estimate-area" style="background: rgba(10, 25, 47, 0.95); border: 1px solid rgba(212, 175, 55, 0.4); border-radius: 12px; padding: 28px; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0d9488; padding-bottom: 16px; margin-bottom: 20px;">
          <div>
            <h3 style="color: #ffffff; font-size: 1.4rem; margin-bottom: 4px;">${data.clinicInfo.name} ${data.clinicInfo.branch}</h3>
            <p style="color: #14b8a6; font-size: 0.85rem;">${data.clinicInfo.slogan}</p>
          </div>
          <div style="text-align: right; color: #94a3b8; font-size: 0.85rem;">
            <div>발급일: ${new Date().toLocaleDateString('ko-KR')}</div>
            <div>문의: ${data.clinicInfo.phone}</div>
          </div>
        </div>

        <div style="margin-bottom: 20px;">
          <h4 style="color: #d4af37; margin-bottom: 8px;">1. 선택 검진 패키지</h4>
          <div style="display: flex; justify-content: space-between; font-weight: 600; color: #f8fafc; font-size: 1.1rem; padding: 12px; background: rgba(255,255,255,0.05); border-radius: 8px;">
            <span>${baseProg.name}</span>
            <span style="color: #d4af37;">${formatCurrency(baseProg.price)}</span>
          </div>
        </div>

        <div style="margin-bottom: 24px;">
          <h4 style="color: #d4af37; margin-bottom: 8px;">2. 추가 정밀 선택 항목 (${addOnItems.length}개)</h4>
          ${addOnItems.length === 0 ? '<p style="color: #94a3b8; font-size: 0.9rem;">추가 선택 항목 없음</p>' : `
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${addOnItems.map(item => `
                <div style="display: flex; justify-content: space-between; color: #cbd5e1; font-size: 0.92rem; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.08);">
                  <span>+ ${item.name}</span>
                  <span style="color: #14b8a6;">${formatCurrency(item.price)}</span>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <div style="border-top: 2px dashed rgba(212, 175, 55, 0.4); padding-top: 16px; display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 1.1rem; font-weight: 700; color: #ffffff;">예상 총 검진 비용</span>
          <span style="font-size: 2rem; font-weight: 800; color: #d4af37;">${totalDisplay}</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-primary" id="print-estimate-btn" style="flex: 1;">견적서 인쇄 / PDF 저장</button>
        <a href="tel:${data.clinicInfo.phone}" class="btn btn-gold" style="flex: 1;">전화 상담 예약 (${data.clinicInfo.phone})</a>
      </div>
    `;

    openModal('estimate-modal');

    document.getElementById('print-estimate-btn').addEventListener('click', () => {
      window.print();
    });
  }
}
