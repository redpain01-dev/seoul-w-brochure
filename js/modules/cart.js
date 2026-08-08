/**
 * Health Cart & Wishlist Module (이모티콘 정제)
 */
import { formatCurrency, openModal } from './ui.js';

let cartItems = [];

export function initCartModule(data) {
  const saved = localStorage.getItem('seoul_w_cart');
  if (saved) {
    try { cartItems = JSON.parse(saved); } catch (e) { cartItems = []; }
  }

  updateCartBadge();
  renderCartDrawer(data);

  const cartTriggerBtns = document.querySelectorAll('.cart-toggle-btn');
  cartTriggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openModal('cart-modal');
      renderCartDrawer(data);
    });
  });
}

export function addToCart(item, data) {
  const existing = cartItems.find(i => i.id === item.id);
  if (!existing) {
    cartItems.push(item);
    localStorage.setItem('seoul_w_cart', JSON.stringify(cartItems));
    updateCartBadge();
    showToast(`'${item.name}' 관심 목록에 추가되었습니다.`);
    renderCartDrawer(data);
  } else {
    showToast(`이미 관심 목록에 등록된 항목입니다.`);
  }
}

export function removeFromCart(itemId, data) {
  cartItems = cartItems.filter(i => i.id !== itemId);
  localStorage.setItem('seoul_w_cart', JSON.stringify(cartItems));
  updateCartBadge();
  renderCartDrawer(data);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge-count');
  badges.forEach(b => {
    b.textContent = cartItems.length;
    b.style.display = cartItems.length > 0 ? 'inline-flex' : 'none';
  });
}

function showToast(msg) {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.style.cssText = `
      position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%);
      background: rgba(13, 148, 136, 0.95); color: #ffffff; padding: 12px 24px;
      border-radius: 9999px; font-weight: 600; font-size: 0.9rem; z-index: 1100;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5); backdrop-filter: blur(8px);
      transition: all 0.3s ease; opacity: 0; pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(-10px)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  }, 2400);
}

export function renderCartDrawer(data) {
  const bodyEl = document.getElementById('cart-modal-body');
  if (!bodyEl) return;

  const totalAmount = cartItems.reduce((sum, item) => sum + (typeof item.price === 'number' ? item.price : 0), 0);

  if (cartItems.length === 0) {
    bodyEl.innerHTML = `
      <div style="text-align: center; padding: 40px 20px;">
        <h4 style="color: #ffffff; margin-bottom: 8px;">관심 목록이 비어있습니다.</h4>
        <p style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 24px;">원하시는 추가 검사 및 영양 수액 항목을 담아보세요.</p>
        <button class="btn btn-outline modal-close" onclick="document.getElementById('cart-modal').classList.remove('active'); document.body.style.overflow = '';">
          검사 항목 둘러보기
        </button>
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = `
    <div style="margin-bottom: 20px;">
      <p style="color: #14b8a6; font-size: 0.9rem; margin-bottom: 12px;">
        담으신 항목은 검진 당일 원장님 1:1 상담 후 최종 확정됩니다.
      </p>

      <div style="display: flex; flex-direction: column; gap: 10px; max-height: 340px; overflow-y: auto; padding-right: 4px;">
        ${cartItems.map(item => `
          <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); padding: 14px 18px; border-radius: 10px;">
            <div>
              <span class="badge badge-teal" style="font-size: 0.75rem; margin-bottom: 4px;">${item.category || '선택항목'}</span>
              <h4 style="font-size: 0.98rem; color: #ffffff;">${item.name}</h4>
            </div>
            <div style="display: flex; align-items: center; gap: 14px;">
              <span style="font-weight: 700; color: #d4af37; font-size: 1.05rem;">${formatCurrency(item.price)}</span>
              <button class="cart-remove-item-btn" data-id="${item.id}" style="background: transparent; border: none; color: #ef4444; font-size: 1.2rem; cursor: pointer;">&times;</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="border-top: 2px dashed rgba(212, 175, 55, 0.4); padding-top: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
      <span style="font-size: 1.05rem; font-weight: 700; color: #ffffff;">관심 항목 총 예상 금액</span>
      <span style="font-size: 1.8rem; font-weight: 800; color: #d4af37;">${formatCurrency(totalAmount)}</span>
    </div>

    <div style="display: flex; gap: 12px;">
      <button class="btn btn-outline" id="clear-cart-btn" style="flex: 1;">전체 비우기</button>
      <a href="tel:${data.clinicInfo.phone}" class="btn btn-gold" style="flex: 1.5;">관심 항목 추가 예약 문의</a>
    </div>
  `;

  bodyEl.querySelectorAll('.cart-remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      removeFromCart(id, data);
    });
  });

  const clearBtn = bodyEl.querySelector('#clear-cart-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      cartItems = [];
      localStorage.removeItem('seoul_w_cart');
      updateCartBadge();
      renderCartDrawer(data);
    });
  }
}
