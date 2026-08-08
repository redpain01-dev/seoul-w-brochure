/**
 * UI Utilities & State Helpers
 */

export function formatCurrency(amount) {
  if (amount === undefined || amount === null) return "0원";
  if (typeof amount === 'string') {
    if (amount.includes('원') || amount.includes('상담')) return amount;
    const num = parseInt(amount.replace(/,/g, ''), 10);
    return isNaN(num) ? amount : num.toLocaleString('ko-KR') + "원";
  }
  return amount.toLocaleString('ko-KR') + "원";
}

export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

export function setupModalCloseListeners() {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    const closeBtn = overlay.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });
}
