export function formatCurrency(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return '0 đ';
  }

  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}

export function isValidCoupon(code) {
  const validCoupons = ['SALE10', 'FREESHIP', 'VIP20'];

  if (!code) {
    return false;
  }

  return validCoupons.includes(code.trim().toUpperCase());
}