/**
 * Specialist Philosophy & Organ Story Accordion Component (이모티콘 정제)
 */

export function renderSpecialistPhilosophy(data, containerEl) {
  if (!containerEl) return;

  const stories = data.specialistStories || [];
  let activeStoryId = stories[0].id;

  function updateView() {
    containerEl.innerHTML = `
      <div style="display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap;">
        ${stories.map(s => `
          <button class="prep-tab-btn ${s.id === activeStoryId ? 'active' : ''}" data-id="${s.id}">
            ${s.organ}
          </button>
        `).join('')}
      </div>

      <div class="glass-panel-gold" style="padding: 32px; position: relative;">
        ${renderStoryCard(stories.find(s => s.id === activeStoryId))}
      </div>
    `;

    containerEl.querySelectorAll('.prep-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeStoryId = btn.getAttribute('data-id');
        updateView();
      });
    });
  }

  updateView();
}

function renderStoryCard(story) {
  if (!story) return '';

  return `
    <div class="animate-fade">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
        <span class="badge badge-gold">${story.badge}</span>
        <span style="font-size: 0.9rem; color: #14b8a6; font-weight: 600;">${story.doctorName}</span>
      </div>

      <h3 style="font-size: 1.6rem; color: #ffffff; margin-bottom: 16px; line-height: 1.35;">${story.title}</h3>

      <blockquote style="background: rgba(13, 148, 136, 0.12); border-left: 4px solid #0d9488; padding: 16px 20px; font-style: italic; color: #e2e8f0; font-size: 1rem; margin-bottom: 24px; border-radius: 0 8px 8px 0; line-height: 1.6;">
        "${story.quote}"
      </blockquote>

      <h4 style="font-size: 1.05rem; color: #d4af37; margin-bottom: 12px;">원장단 약속 & 진료 노하우</h4>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${story.storyPoints.map(pt => `
          <div style="display: flex; gap: 12px; align-items: flex-start; background: rgba(255,255,255,0.03); padding: 14px 18px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.06);">
            <span style="color: #14b8a6; font-weight: 800; font-size: 1.1rem;">✓</span>
            <div style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.5;">${pt}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
