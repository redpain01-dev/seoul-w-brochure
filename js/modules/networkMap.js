/**
 * 서울W내과 전국 7개 네트워크 지점 간결 세련 브랜딩 & 1호점 본점 강조 모듈
 */

export const networkBranchesSummary = [
  { id: "seoul_hq", name: "서울점", badge: "👑 1호점 본점 HQ", isHq: true, desc: "시사매거진 100대 명의 정성웅 대표원장 상주 집도 | AI ENAD 내시경 센터" },
  { id: "gangbuk", name: "강북점", badge: "네트워크 지점", isHq: false, desc: "소화기 내시경 & 5대암 공단검진 센터" },
  { id: "ilsan", name: "일산점", badge: "네트워크 지점", isHq: false, desc: "소화기 내시경 클리닉 & 영양 수액 센터" },
  { id: "seongnam", name: "성남점", badge: "네트워크 지점", isHq: false, desc: "국민건강보험 공단 지정 검진 & 수액 센터" },
  { id: "pyeongtaek", name: "평택고덕점", badge: "네트워크 지점", isHq: false, desc: "삼성메디컬타워 정밀 종합검진 센터" },
  { id: "wirye", name: "위례점", badge: "네트워크 지점", isHq: false, desc: "위/대장 수면 내시경 & 종합검진 센터" },
  { id: "cheonan", name: "천안아산점", badge: "네트워크 지점", isHq: false, desc: "충청권 프리미엄 검진 & 영양 클리닉" }
];

export function renderNetworkSection(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="network-simple-container">
      <!-- Top Highlight Banner for 1st Branch HQ -->
      <div class="hq-hero-banner glass-panel-gold">
        <div class="hq-banner-badge">
          <span class="pulse-dot-gold"></span>
          <span>SEOUL W NETWORK HEADQUARTERS</span>
        </div>
        <div class="hq-banner-content">
          <div>
            <span class="badge badge-gold" style="font-size: 0.85rem; margin-bottom: 8px;">네트워크 대표 1호점 본점</span>
            <h3 style="font-size: 1.8rem; color: #ffffff; margin-bottom: 6px;">
              서울W내과의원 <span class="text-gold">서울점</span>
            </h3>
            <p style="font-size: 0.95rem; color: #cbd5e1; line-height: 1.6;">
              대한민국 100대 명의 <strong>정성웅 대표원장</strong>이 직접 상주 집도하며,<br>
              전국 7개 서울W내과 네트워크의 노하우와 최첨단 AI ENAD 대장내시경 시스템을 리드합니다.
            </p>
          </div>
          <div class="hq-banner-stats">
            <div class="hq-stat-box">
              <div style="font-size: 1.4rem; font-weight: 800; color: var(--gold-accent);">1호점</div>
              <div style="font-size: 0.78rem; color: #94a3b8;">네트워크 창립 본점</div>
            </div>
            <div class="hq-stat-box">
              <div style="font-size: 1.4rem; font-weight: 800; color: var(--teal-light);">7개 지점</div>
              <div style="font-size: 0.78rem; color: #94a3b8;">전국 전문 네트워크</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sleek 7 Branches Grid Cards -->
      <div class="branches-sleek-grid">
        ${networkBranchesSummary.map((b, idx) => `
          <div class="branch-sleek-card ${b.isHq ? 'hq-card' : ''}">
            <div class="branch-card-top">
              <span class="branch-num">0${idx + 1}</span>
              <span class="badge ${b.isHq ? 'badge-gold' : 'badge-teal'}">${b.badge}</span>
            </div>
            <h4 class="branch-name">${b.name}</h4>
            <p class="branch-desc">${b.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
