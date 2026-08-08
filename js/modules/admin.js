/**
 * Visual In-App Admin Editor Module (이모티콘 정제)
 */
import { formatCurrency, openModal, closeModal } from './ui.js';

let isAuthenticated = false;

export function initAdminModule(currentData, onDataChange) {
  const adminBtn = document.getElementById('admin-floating-btn');
  if (adminBtn) {
    adminBtn.addEventListener('click', () => {
      if (!isAuthenticated) {
        showAdminAuthModal(currentData, onDataChange);
      } else {
        showAdminEditorModal(currentData, onDataChange);
      }
    });
  }
}

function showAdminAuthModal(currentData, onDataChange) {
  const titleEl = document.getElementById('admin-modal-title');
  const bodyEl = document.getElementById('admin-modal-body');

  if (titleEl && bodyEl) {
    titleEl.textContent = "서울W내과 관리자 인증";
    bodyEl.innerHTML = `
      <div style="text-align: center; padding: 20px 0;">
        <p style="color: #cbd5e1; margin-bottom: 20px;">검진 프로그램 항목 및 금액 수정을 위해 비밀번호를 입력해주세요.</p>
        <div style="max-width: 320px; margin: 0 auto 20px;">
          <input type="password" id="admin-pass-input" class="admin-input" placeholder="비밀번호 입력 (기본: 1234)" style="text-align: center; font-size: 1.2rem; padding: 12px;">
          <div id="admin-auth-error" style="color: #ef4444; font-size: 0.85rem; margin-top: 8px; display: none;">비밀번호가 일치하지 않습니다.</div>
        </div>
        <button class="btn btn-gold" id="admin-login-btn" style="width: 100%; max-width: 320px;">관리자 로그인</button>
      </div>
    `;

    openModal('admin-modal');

    const passInput = document.getElementById('admin-pass-input');
    const loginBtn = document.getElementById('admin-login-btn');
    const errEl = document.getElementById('admin-auth-error');

    function checkAuth() {
      if (passInput.value === '1234') {
        isAuthenticated = true;
        showAdminEditorModal(currentData, onDataChange);
      } else {
        errEl.style.display = 'block';
      }
    }

    loginBtn.addEventListener('click', checkAuth);
    passInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') checkAuth();
    });
  }
}

function showAdminEditorModal(currentData, onDataChange) {
  const titleEl = document.getElementById('admin-modal-title');
  const bodyEl = document.getElementById('admin-modal-body');

  if (titleEl && bodyEl) {
    titleEl.textContent = "검진 항목 & 가격 실시간 수정 관리자 모드";
    bodyEl.innerHTML = `
      <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; background: rgba(13,148,136,0.1); padding: 12px 16px; border-radius: 8px;">
        <span style="color: #14b8a6; font-size: 0.9rem;">수정한 가격과 항목은 즉시 웹 브로셔에 반영됩니다.</span>
        <button class="btn btn-outline" id="reset-default-data-btn" style="padding: 6px 12px; font-size: 0.8rem;">초기값으로 복원</button>
      </div>

      <h4 style="color: #d4af37; margin-bottom: 12px;">1. 서울W내과 공식 검진 패키지 가격 수정</h4>
      <div style="overflow-x: auto; margin-bottom: 28px;">
        <table class="admin-table">
          <thead>
            <tr>
              <th style="width: 180px;">프로그램명</th>
              <th style="width: 140px;">검진 가격</th>
              <th>추천 대상 및 요약</th>
            </tr>
          </thead>
          <tbody>
            ${currentData.programs.map(p => `
              <tr>
                <td style="font-weight: 600; color: #ffffff;">${p.name}</td>
                <td>
                  <input type="text" class="admin-input prog-price-input" data-id="${p.id}" value="${p.price}">
                </td>
                <td>
                  <input type="text" class="admin-input prog-summary-input" data-id="${p.id}" value="${p.summary}">
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <h4 style="color: #d4af37; margin-bottom: 12px;">2. 선택/추가 검진 항목 가격 및 명칭 수정</h4>
      <div style="overflow-x: auto; margin-bottom: 28px;">
        <table class="admin-table">
          <thead>
            <tr>
              <th style="width: 180px;">항목명</th>
              <th style="width: 130px;">가격 (원)</th>
              <th>항목 설명 요약</th>
            </tr>
          </thead>
          <tbody>
            ${currentData.selectableItems.map(item => `
              <tr>
                <td>
                  <input type="text" class="admin-input item-name-input" data-id="${item.id}" value="${item.name}">
                </td>
                <td>
                  <input type="text" class="admin-input item-price-input" data-id="${item.id}" value="${item.price}">
                </td>
                <td>
                  <input type="text" class="admin-input item-summary-input" data-id="${item.id}" value="${item.summary}">
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-gold" id="save-admin-changes-btn" style="flex: 1;">라이브 적용 및 저장</button>
        <button class="btn btn-primary" id="download-json-data-btn" style="flex: 1;">최신 JSON 데이터 다운로드</button>
      </div>
    `;

    openModal('admin-modal');

    // Reset default handler
    document.getElementById('reset-default-data-btn').addEventListener('click', () => {
      if (confirm('모든 데이터 수정을 초기 기본값으로 되돌리시겠습니까?')) {
        localStorage.removeItem('seoul_w_checkup_data');
        location.reload();
      }
    });

    // Save Live Changes
    document.getElementById('save-admin-changes-btn').addEventListener('click', () => {
      bodyEl.querySelectorAll('.prog-price-input').forEach(inp => {
        const id = inp.getAttribute('data-id');
        const prog = currentData.programs.find(p => p.id === id);
        if (prog) {
          const val = inp.value.trim();
          const num = parseInt(val.replace(/,/g, ''), 10);
          prog.price = isNaN(num) ? val : num;
        }
      });

      bodyEl.querySelectorAll('.prog-summary-input').forEach(inp => {
        const id = inp.getAttribute('data-id');
        const prog = currentData.programs.find(p => p.id === id);
        if (prog) prog.summary = inp.value;
      });

      bodyEl.querySelectorAll('.item-name-input').forEach(inp => {
        const id = inp.getAttribute('data-id');
        const item = currentData.selectableItems.find(i => i.id === id);
        if (item) item.name = inp.value;
      });

      bodyEl.querySelectorAll('.item-price-input').forEach(inp => {
        const id = inp.getAttribute('data-id');
        const item = currentData.selectableItems.find(i => i.id === id);
        if (item) {
          const val = inp.value.trim();
          const num = parseInt(val.replace(/,/g, ''), 10);
          item.price = isNaN(num) ? val : num;
        }
      });

      bodyEl.querySelectorAll('.item-summary-input').forEach(inp => {
        const id = inp.getAttribute('data-id');
        const item = currentData.selectableItems.find(i => i.id === id);
        if (item) item.summary = inp.value;
      });

      localStorage.setItem('seoul_w_checkup_data', JSON.stringify(currentData));
      alert('성공적으로 라이브 적용되었습니다.');
      closeModal('admin-modal');
      if (onDataChange) onDataChange(currentData);
    });

    // Download JSON Data Backup
    document.getElementById('download-json-data-btn').addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "checkupData_updated.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });
  }
}
