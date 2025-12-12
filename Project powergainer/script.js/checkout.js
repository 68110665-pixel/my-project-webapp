// โหลดตะกร้า
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// แสดงรายการสินค้าพร้อม + / - / ลบ
function renderCheckout() {
  const box = document.getElementById("checkoutItems");
  box.innerHTML = "";
  if (cart.length === 0) {
    box.innerHTML = "<p>ตะกร้าว่าง</p>";
    document.getElementById("checkoutTotal").innerText = "0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="item-info">
        ${item.title}<br>
        <small>฿${item.price} x <span id="qty-${index}">${item.qty}</span></small>
      </div>
      <div class="item-controls">
        <button onclick="changeQty(${index}, -1)">-</button>
        <button onclick="changeQty(${index}, 1)">+</button>
        <button onclick="removeFromCart(${index})">ลบ</button>
      </div>
    `;
    box.appendChild(div);
  });

  document.getElementById("checkoutTotal").innerText = total.toLocaleString();
}

// เปลี่ยนจำนวนสินค้า
function changeQty(index, delta) {
  if (index >= 0 && index < cart.length) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCheckout();
  }
}

// ลบสินค้า
function removeFromCart(index) {
  if (index >= 0 && index < cart.length) {
    const removed = cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(removed[0].title + " ถูกลบออกจากตะกร้า");
    renderCheckout();
  }
}


// ชำระเงิน (ให้อยู่หน้าเดิมถ้าไม่มีสินค้า)

function payNow() {
  if (cart.length === 0) {
    alert("ยังไม่มีสินค้าในตะกร้า");
    return; //  ไม่ย้ายหน้า
  }

  // ถ้ามีสินค้า → ไปหน้า confirm
  window.location.href = "confirm.html";
}

renderCheckout();
