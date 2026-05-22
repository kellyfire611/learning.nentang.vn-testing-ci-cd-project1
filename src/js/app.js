import { products } from './products.js';
import {
  createEmptyCart,
  addToCart,
  removeFromCart,
  applyCoupon,
  countCartItems,
  calculateTotal,
} from './cart.js';
import { formatCurrency, isValidCoupon } from './utils.js';

let cart = createEmptyCart();

const productListEl = document.querySelector('#product-list');
const cartItemsEl = document.querySelector('#cart-items');
const cartCountEl = document.querySelector('#cart-count');
const subtotalEl = document.querySelector('#subtotal');
const discountEl = document.querySelector('#discount');
const shippingFeeEl = document.querySelector('#shipping-fee');
const totalEl = document.querySelector('#total');
const couponInputEl = document.querySelector('#coupon-code');
const couponMessageEl = document.querySelector('#coupon-message');
const applyCouponBtn = document.querySelector('#apply-coupon-btn');
const checkoutBtn = document.querySelector('#checkout-btn');
const checkoutMessageEl = document.querySelector('#checkout-message');

function renderProducts() {
  productListEl.innerHTML = products
    .map((product) => {
      return `
        <div class="product-card" data-testid="product-card-${product.id}">
          <h3>${product.name}</h3>
          <p class="price">${formatCurrency(product.price)}</p>
          <button 
            class="btn add-to-cart-btn" 
            data-product-id="${product.id}"
            data-testid="add-product-${product.id}"
          >
            Thêm vào giỏ
          </button>
        </div>
      `;
    })
    .join('');
}

function renderCart() {
  if (cart.items.length === 0) {
    cartItemsEl.innerHTML = `
      <p class="empty-cart" data-testid="empty-cart">Giỏ hàng đang trống.</p>
    `;
  } else {
    cartItemsEl.innerHTML = cart.items
      .map((item) => {
        return `
          <div class="cart-item" data-testid="cart-item-${item.id}">
            <div>
              <strong>${item.name}</strong>
              <p>${formatCurrency(item.price)} x ${item.quantity}</p>
            </div>
            <button 
              class="btn btn-danger remove-item-btn" 
              data-product-id="${item.id}"
              data-testid="remove-product-${item.id}"
            >
              Xoá
            </button>
          </div>
        `;
      })
      .join('');
  }

  const summary = calculateTotal(cart);

  cartCountEl.textContent = countCartItems(cart);
  subtotalEl.textContent = formatCurrency(summary.subtotal);
  discountEl.textContent = formatCurrency(summary.discount);
  shippingFeeEl.textContent = formatCurrency(summary.shippingFee);
  totalEl.textContent = formatCurrency(summary.total);
}

function handleAddToCart(event) {
  const button = event.target.closest('.add-to-cart-btn');

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.productId);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return;
  }

  cart = addToCart(cart, product);
  checkoutMessageEl.textContent = '';
  renderCart();
}

function handleRemoveFromCart(event) {
  const button = event.target.closest('.remove-item-btn');

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.productId);

  cart = removeFromCart(cart, productId);
  checkoutMessageEl.textContent = '';
  renderCart();
}

function handleApplyCoupon() {
  const couponCode = couponInputEl.value;

  if (!couponCode.trim()) {
    couponMessageEl.textContent = 'Vui lòng nhập mã giảm giá.';
    couponMessageEl.className = 'message error';
    return;
  }

  if (!isValidCoupon(couponCode)) {
    couponMessageEl.textContent = 'Mã giảm giá không hợp lệ.';
    couponMessageEl.className = 'message error';
    return;
  }

  cart = applyCoupon(cart, couponCode);

  couponMessageEl.textContent = `Đã áp dụng mã ${couponCode.trim().toUpperCase()}.`;
  couponMessageEl.className = 'message success';

  renderCart();
}

function handleCheckout() {
  if (cart.items.length === 0) {
    checkoutMessageEl.textContent = 'Không thể thanh toán vì giỏ hàng đang trống.';
    checkoutMessageEl.className = 'message error';
    return;
  }

  checkoutMessageEl.textContent = 'Đặt hàng thành công!';
  checkoutMessageEl.className = 'message success';
}

productListEl.addEventListener('click', handleAddToCart);
cartItemsEl.addEventListener('click', handleRemoveFromCart);
applyCouponBtn.addEventListener('click', handleApplyCoupon);
checkoutBtn.addEventListener('click', handleCheckout);

renderProducts();
renderCart();