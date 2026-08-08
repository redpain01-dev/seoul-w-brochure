/**
 * 서울W내과 서울점 검진 브로셔 - Main Application Entrypoint
 * (1호점 본점 & AI ENAD & 스킨부스터 수액 & 전국 7개 지점 네트워크 지도)
 */
import { initialCheckupData } from './data/checkupData.js';
import { setupModalCloseListeners, formatCurrency } from './modules/ui.js';
import { renderBrochure } from './modules/brochure.js';
import { renderComparisonMatrix } from './modules/comparison.js';
import { initQuiz } from './modules/quiz.js';
import { initEstimator } from './modules/estimator.js';
import { renderPrepGuide } from './modules/prepGuide.js';
import { initAdminModule } from './modules/admin.js';

// Modules
import { initCartModule, addToCart } from './modules/cart.js';
import { renderSpecialistPhilosophy } from './modules/philosophy.js';
import { renderAgeTimeline } from './modules/ageTimeline.js';

let appData = null;

function loadAppData() {
  const saved = localStorage.getItem('seoul_w_checkup_data');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Ensure latest data structures are always present from source
      parsed.ivFluids = initialCheckupData.ivFluids;
      parsed.medicalTeam = initialCheckupData.medicalTeam;
      parsed.specialistStories = initialCheckupData.specialistStories;
      parsed.programs = initialCheckupData.programs;
      parsed.quizQuestions = initialCheckupData.quizQuestions;
      parsed.ageGroupCheckups = initialCheckupData.ageGroupCheckups;
      parsed.preparationGuide = initialCheckupData.preparationGuide;
      parsed.glossary = initialCheckupData.glossary;
      return parsed;
    } catch (e) {
      console.error('Failed to parse saved checkup data:', e);
    }
  }
  return initialCheckupData;
}

document.addEventListener('DOMContentLoaded', () => {
  appData = loadAppData();

  // Initialize UI & Modals
  setupModalCloseListeners();

  // Initialize Health Cart
  initCartModule(appData);

  // Render Seoul W Clinic Distinctive Features (AI ENAD & 1호점 본점)
  renderClinicFeatures(appData);

  // Render Age-based Timeline & Toggle
  const timelineContainer = document.getElementById('age-timeline-container');
  renderAgeTimeline(appData, timelineContainer);

  // Render Brochure Cards
  const programsGrid = document.getElementById('programs-grid');
  renderBrochure(appData, programsGrid, 'all');

  // Category Filter Tabs
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      renderBrochure(appData, programsGrid, cat);
    });
  });

  // Render Comparison Matrix
  const matrixTable = document.getElementById('comparison-matrix-table');
  renderComparisonMatrix(appData, matrixTable);

  // Initialize 1:1 Match Quiz with Radar Chart
  initQuiz(appData);

  // Initialize Dynamic Price Estimator
  initEstimator(appData);

  // Render IV Nutrition Fluid Packages (Includes W-Core Skin Booster IV Fluids)
  renderIVFluids(appData);

  // Render Pre-checkup Prep Guide
  const prepContainer = document.getElementById('prep-guide-container');
  renderPrepGuide(appData, prepContainer);

  // Render Specialist Philosophy Accordion & Story UI
  const philosophyContainer = document.getElementById('specialist-philosophy-container');
  renderSpecialistPhilosophy(appData, philosophyContainer);

  // Render FAQs Accordion (AI ENAD & 스킨부스터 수액 정보 포함)
  renderFaqs(appData);

  // Render Doctor Showcase with user's uploaded photo for 정성웅 대표원장
  renderMedicalTeam(appData);

  // Initialize Admin Module
  initAdminModule(appData, (updatedData) => {
    appData = updatedData;
    renderBrochure(appData, programsGrid, 'all');
    renderComparisonMatrix(appData, matrixTable);
    initEstimator(appData);
    renderIVFluids(appData);
    renderAgeTimeline(appData, timelineContainer);
  });
});

function renderClinicFeatures(data) {
  const container = document.getElementById('clinic-features-grid');
  if (!container) return;

  const features = data.clinicFeatures || [];
  container.innerHTML = features.map((feat, idx) => `
    <div class="glass-panel" style="padding: 28px; position: relative;">
      <div style="font-size: 0.8rem; color: #d4af37; font-weight: 800; margin-bottom: 6px;">FEATURE 0${idx + 1}</div>
      <h3 style="font-size: 1.2rem; color: #ffffff; margin-bottom: 6px;">${feat.title}</h3>
      <p style="font-size: 0.85rem; color: #14b8a6; font-weight: 600; margin-bottom: 12px;">${feat.subtitle}</p>
      <p style="font-size: 0.9rem; color: #94a3b8; line-height: 1.6;">${feat.description}</p>
    </div>
  `).join('');
}

function renderFaqs(data) {
  const container = document.getElementById('faq-accordion-container');
  if (!container) return;

  const faqs = data.faqs || [];
  container.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-item glass-panel" style="margin-bottom: 14px; padding: 20px 24px; cursor: pointer;">
      <div class="faq-question" style="display: flex; justify-content: space-between; align-items: center;">
        <h4 style="font-size: 1.05rem; color: #ffffff; font-weight: 600;">Q. ${faq.question}</h4>
        <span class="faq-icon" style="color: #14b8a6; font-weight: 700; font-size: 1.2rem; transition: transform 0.3s ease;">+</span>
      </div>
      <div class="faq-answer" style="display: none; margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.08); color: #cbd5e1; font-size: 0.92rem; line-height: 1.65;">
        ${faq.answer}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
      const ans = item.querySelector('.faq-answer');
      const icon = item.querySelector('.faq-icon');
      const isOpen = ans.style.display === 'block';

      container.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      container.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');

      if (!isOpen) {
        ans.style.display = 'block';
        icon.textContent = '−';
      }
    });
  });
}

function renderIVFluids(data) {
  const container = document.getElementById('iv-fluids-grid');
  if (!container) return;

  const fluids = data.ivFluids || [];

  container.innerHTML = fluids.map(fluid => `
    <div class="glass-panel" style="padding: 24px; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <span class="badge ${fluid.category.includes('스킨부스터') ? 'badge-gold' : 'badge-teal'}" style="margin-bottom: 8px;">${fluid.category}</span>
        <h4 style="font-size: 1.05rem; color: #ffffff; margin-bottom: 6px;">${fluid.name}</h4>
        <p style="font-size: 0.88rem; color: #94a3b8; margin-bottom: 16px; line-height: 1.5;">${fluid.summary}</p>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 14px; margin-top: 10px;">
        <span style="font-size: 1.25rem; font-weight: 800; color: #d4af37;">${formatCurrency(fluid.price)}</span>
        <button class="btn btn-outline add-fluid-cart-btn" data-id="${fluid.id}" style="padding: 8px 14px; font-size: 0.82rem;">
          관심목록에 담기
        </button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.add-fluid-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = fluids.find(f => f.id === id);
      if (item) {
        addToCart(item, data);
      }
    });
  });
}

function renderMedicalTeam(data) {
  const container = document.getElementById('medical-team-grid');
  if (!container) return;

  container.innerHTML = data.medicalTeam.map(doc => `
    <div class="doctor-card glass-panel">
      <div class="doctor-avatar-holder" style="width: 140px; height: 140px;">
        <img src="${doc.image || './assets/doctor.jpg'}" alt="${doc.name}">
      </div>
      <span class="badge badge-gold" style="margin-bottom: 8px;">100대 명의 선정</span>
      <h3 style="font-size: 1.35rem; margin-bottom: 4px;">${doc.name}</h3>
      <div style="font-size: 0.88rem; color: #14b8a6; font-weight: 600; margin-bottom: 8px;">${doc.title}</div>
      <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 12px; font-weight: 500;">${doc.specialty}</p>
      <ul class="doctor-career">
        ${doc.career.map(c => `<li>${c}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

