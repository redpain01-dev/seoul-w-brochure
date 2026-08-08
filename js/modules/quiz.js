/**
 * 1:1 Match Checkup Recommendation Quiz Module & Interactive 5-Axis Radar Chart Analysis
 * (W 시그니처 커스텀 검진 & 5축 실시간 건강 점수 산출)
 */
import { openModal } from './ui.js';
import { renderRadarChart } from './radarChart.js';
import { addToCart } from './cart.js';

let currentStep = 0;
let userAnswers = {};

export function initQuiz(data) {
  const startBtns = [
    document.getElementById('start-quiz-btn'),
    document.getElementById('banner-start-quiz-btn')
  ];

  startBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        currentStep = 0;
        userAnswers = {};
        renderQuizStep(data);
        openModal('quiz-modal');
      });
    }
  });
}

function renderQuizStep(data) {
  const container = document.getElementById('quiz-modal-body');
  if (!container) return;

  const questions = data.quizQuestions || [];

  if (currentStep >= questions.length) {
    renderQuizResult(data);
    return;
  }

  const q = questions[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / questions.length) * 100);

  container.innerHTML = `
    <div style="padding: 10px 0;">
      <!-- Progress Bar -->
      <div style="margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span class="badge badge-teal" style="font-size: 0.78rem;">5축 건강 분석 Q${String(currentStep + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}</span>
          <span style="font-size: 0.8rem; color: var(--gold-accent); font-weight: 700;">${progressPercent}% 진행</span>
        </div>
        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden;">
          <div style="width: ${progressPercent}%; height: 100%; background: linear-gradient(90deg, #14b8a6 0%, #d4af37 100%); transition: width 0.4s ease;"></div>
        </div>
      </div>

      <div style="text-align: center; margin-bottom: 28px;">
        <h3 style="font-size: 1.4rem; color: #ffffff; margin-bottom: 8px; font-weight: 700;">${q.title}</h3>
        <p style="color: #cbd5e1; font-size: 0.92rem; line-height: 1.5;">${q.subtitle}</p>
      </div>

      <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px;">
        ${q.options.map((opt, idx) => `
          <button class="quiz-option-btn glass-panel" data-value="${opt.value}" style="padding: 16px 20px; text-align: left; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: all 0.3s ease; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
            <div style="font-size: 0.95rem; color: #ffffff; font-weight: 600;">${opt.label}</div>
            <span style="color: var(--teal-light); font-weight: 800; font-size: 1.1rem; margin-left: 12px;">&rarr;</span>
          </button>
        `).join('')}
      </div>

      ${currentStep > 0 ? `
        <button id="quiz-prev-btn" class="btn btn-outline" style="padding: 6px 16px; font-size: 0.82rem;">
          &larr; 이전 질문으로
        </button>
      ` : ''}
    </div>
  `;

  container.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-value');
      const option = q.options.find(o => o.value === val);
      userAnswers[q.id] = option;
      currentStep++;
      renderQuizStep(data);
    });
  });

  const prevBtn = document.getElementById('quiz-prev-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep--;
        renderQuizStep(data);
      }
    });
  }
}

function renderQuizResult(data) {
  const container = document.getElementById('quiz-modal-body');
  if (!container) return;

  const scores = {};
  (data.programs || []).forEach(p => scores[p.id] = 0);

  const axisScores = { brain: 40, gut: 40, heart: 40, energy: 40, liver: 40 };

  Object.values(userAnswers).forEach(ans => {
    if (ans) {
      if (ans.targetScore) {
        Object.entries(ans.targetScore).forEach(([progId, score]) => {
          if (scores[progId] !== undefined) scores[progId] += score;
        });
      }
      if (ans.axisScores) {
        Object.entries(ans.axisScores).forEach(([axisKey, scoreVal]) => {
          if (axisScores[axisKey] !== undefined) {
            axisScores[axisKey] = Math.min(95, Math.max(25, axisScores[axisKey] + scoreVal));
          }
        });
      }
    }
  });

  let topProgramId = 'w_gold';
  let maxScore = -1;
  Object.entries(scores).forEach(([id, score]) => {
    if (score > maxScore) {
      maxScore = score;
      topProgramId = id;
    }
  });

  const matchedProg = (data.programs || []).find(p => p.id === topProgramId) || data.programs[0];

  const sortedAxes = Object.entries(axisScores).sort((a, b) => b[1] - a[1]);
  const highestAxisKey = sortedAxes[0][0];
  const axisNameMap = { brain: '뇌/혈관 건강', gut: '장/소화기 건강', heart: '심장/혈관 건강', energy: '에너지/면역', liver: '간/대사 기능' };

  let matchedFluidId = "iv_garlic_official";
  if (highestAxisKey === 'energy' || highestAxisKey === 'liver') matchedFluidId = "iv_garlic_official";
  if (highestAxisKey === 'brain') matchedFluidId = "iv_brain_official";
  if (highestAxisKey === 'gut') matchedFluidId = "iv_cinderella_official";

  const matchedFluid = (data.ivFluids || []).find(f => f.id === matchedFluidId) || data.ivFluids[0];

  container.innerHTML = `
    <div style="text-align: center; padding: 10px 0;">
      <span class="badge badge-gold" style="margin-bottom: 8px;">1:1 SMART HEALTH DIAGNOSIS</span>
      <h3 style="font-size: 1.5rem; color: #ffffff; margin-bottom: 4px;">
        추천 검진: <span class="text-gold">'${matchedProg.name}'</span>
      </h3>
      <p style="color: #cbd5e1; font-size: 0.9rem; margin-bottom: 20px; line-height: 1.5;">
        5축 건강 분석 결과 환자님의 <strong>[${axisNameMap[highestAxisKey]}]</strong> 집중 케어가 필요합니다.
      </p>

      <!-- SVG 5-Axis Polygon Radar Chart -->
      <div style="background: rgba(10,25,47,0.9); border: 1.5px solid var(--border-gold); border-radius: 16px; padding: 24px 16px; margin-bottom: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
        <h4 style="font-size: 0.95rem; color: var(--gold-accent); margin-bottom: 16px; font-weight: 700;">
          5대 핵심 요소 건강 밸런스 차트
        </h4>
        <div id="radar-chart-holder"></div>
      </div>

      <!-- Recommendation Detail Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 24px; text-align: left;">
        <div class="glass-panel" style="padding: 16px; border-radius: 12px; border-left: 4px solid var(--teal-light);">
          <span class="badge badge-teal" style="font-size: 0.72rem; margin-bottom: 4px;">추천 패키지</span>
          <h4 style="color: #ffffff; font-size: 1.05rem; margin-bottom: 4px;">${matchedProg.name}</h4>
          <p style="font-size: 0.82rem; color: #94a3b8; line-height: 1.4;">${matchedProg.summary}</p>
        </div>

        <div class="glass-panel" style="padding: 16px; border-radius: 12px; border-left: 4px solid var(--gold-accent);">
          <span class="badge badge-gold" style="font-size: 0.72rem; margin-bottom: 4px;">추천 시너지 수액</span>
          <h4 style="color: #ffffff; font-size: 1.05rem; margin-bottom: 4px;">${matchedFluid.name}</h4>
          <p style="font-size: 0.82rem; color: #94a3b8; line-height: 1.4;">${matchedFluid.summary}</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button class="btn btn-outline" id="quiz-retest-btn" style="flex: 1; padding: 12px; font-size: 0.88rem;">
          다시 분석하기
        </button>
        <button class="btn btn-outline" id="quiz-add-cart-btn" style="flex: 1; padding: 12px; font-size: 0.88rem;">
          관심목록에 담기
        </button>
        <button class="btn btn-gold" id="quiz-apply-btn" style="flex: 1.2; padding: 12px; font-size: 0.88rem;">
          견적 계산기 바로 적용 &rarr;
        </button>
      </div>
    </div>
  `;

  // Render SVG 5-Axis Radar Chart
  const radarHolder = document.getElementById('radar-chart-holder');
  if (radarHolder) {
    renderRadarChart(radarHolder, axisScores);
  }

  // Re-test Event
  document.getElementById('quiz-retest-btn').addEventListener('click', () => {
    currentStep = 0;
    userAnswers = {};
    renderQuizStep(data);
  });

  // Add to Cart Event
  document.getElementById('quiz-add-cart-btn').addEventListener('click', () => {
    addToCart(matchedProg, data);
    if (matchedFluid) addToCart(matchedFluid, data);
    alert(`[${matchedProg.name}] 및 [${matchedFluid.name}]이 관심목록에 담겼습니다.`);
  });

  // Apply to Estimator Event
  document.getElementById('quiz-apply-btn').addEventListener('click', () => {
    const progId = matchedProg.id;
    const selectEl = document.getElementById('estimator-base-program');
    if (selectEl) {
      selectEl.value = progId;
      selectEl.dispatchEvent(new Event('change'));
    }
    const modal = document.getElementById('quiz-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
    
    const estimatorSection = document.getElementById('estimator-section');
    if (estimatorSection) {
      estimatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}
