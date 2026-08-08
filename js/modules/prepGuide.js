/**
 * Pre-Checkup Preparation Guide Module (이모티콘 정제)
 */

export function renderPrepGuide(data, containerEl) {
  if (!containerEl) return;

  const guide = data.preparationGuide;
  let activeTabId = guide.tabs[0].id;

  function updateView() {
    containerEl.innerHTML = `
      <div class="prep-tabs">
        ${guide.tabs.map(t => `
          <button class="prep-tab-btn ${t.id === activeTabId ? 'active' : ''}" data-id="${t.id}">
            ${t.title}
          </button>
        `).join('')}
      </div>

      <div class="prep-steps-list">
        ${guide.tabs.find(t => t.id === activeTabId).steps.map(s => `
          <div class="prep-step-card">
            <div class="prep-time">${s.time}</div>
            <div style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.6;">${s.text}</div>
          </div>
        `).join('')}
      </div>
    `;

    containerEl.querySelectorAll('.prep-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTabId = btn.getAttribute('data-id');
        updateView();
      });
    });
  }

  updateView();
}
