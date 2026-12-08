let cart = [];
let total = 0;

function addToCart(productName, price) {
  cart.push(productName);
  total += price;
  document.getElementById('cartCount').innerText = cart.length;
  document.getElementById('cartTotal').innerText = total;
}

function clearCart() {
  cart = [];
  total = 0;
  document.getElementById('cartCount').innerText = 0;
  document.getElementById('cartTotal').innerText = 0;
}

function checkout() {
  if (cart.length === 0) {
    alert('السلة فارغة! اختر منتجاً واحداً على الأقل لإتمام الطلب.');
    return;
  }
  const message = 'مرحباً، أرغب في طلب المنتجات التالية:\n- ' + cart.join('\n- ') + '\nالإجمالي: ' + total + ' ج.م';
  alert('تم تجهيز طلبك بنجاح!\n\n' + message);
}
