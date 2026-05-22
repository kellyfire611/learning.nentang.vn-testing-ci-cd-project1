export function createEmptyCart() {
  return {
    items: [],
    couponCode: '',
  };
}

export function addToCart(cart, product) {
  const existingItem = cart.items.find((item) => item.id === product.id);

  if (existingItem) {
    return {
      ...cart,
      items: cart.items.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      ),
    };
  }

  return {
    ...cart,
    items: [
      ...cart.items,
      {
        ...product,
        quantity: 1,
      },
    ],
  };
}

export function removeFromCart(cart, productId) {
  return {
    ...cart,
    items: cart.items.filter((item) => item.id !== productId),
  };
}

export function updateQuantity(cart, productId, quantity) {
  if (quantity <= 0) {
    return removeFromCart(cart, productId);
  }

  return {
    ...cart,
    items: cart.items.map((item) =>
      item.id === productId
        ? {
            ...item,
            quantity,
          }
        : item
    ),
  };
}

export function countCartItems(cart) {
  return cart.items.reduce((total, item) => total + item.quantity, 0);
}

export function calculateSubtotal(cart) {
  return cart.items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

export function applyCoupon(cart, couponCode) {
  return {
    ...cart,
    couponCode: couponCode.trim().toUpperCase(),
  };
}

export function calculateDiscount(subtotal, couponCode) {
  if (!couponCode) {
    return 0;
  }

  const code = couponCode.trim().toUpperCase();

  if (code === 'SALE10') {
    return Math.round(subtotal * 0.1);
  }

  if (code === 'VIP20') {
    return Math.round(subtotal * 0.2);
  }

  return 0;
}

export function calculateShippingFee(subtotal, couponCode) {
  const code = couponCode ? couponCode.trim().toUpperCase() : '';

  if (subtotal === 0) {
    return 0;
  }

  if (code === 'FREESHIP') {
    return 0;
  }

  if (subtotal >= 1000000) {
    return 0;
  }

  return 30000;
}

export function calculateTotal(cart) {
  const subtotal = calculateSubtotal(cart);
  const discount = calculateDiscount(subtotal, cart.couponCode);
  const shippingFee = calculateShippingFee(subtotal, cart.couponCode);

  return {
    subtotal,
    discount,
    shippingFee,
    total: subtotal - discount + shippingFee,
  };
}