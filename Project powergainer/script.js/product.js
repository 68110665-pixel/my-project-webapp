// โหลดตะกร้า
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// สมมติใช้สินค้าแรกในตะกร้าเป็นตัวอย่าง
let productIndex = 0; // ถ้ามีหลายสินค้า สามารถทำ loop แยกได้

const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const quantityInput = document.getElementById('quantityInput');
const cartStatus = document.getElementById('cartStatus');

// อัปเดตสถานะปุ่มและจำนวน
function updateUI() {
    if(cart.length === 0){
        decreaseBtn.disabled = true;
        increaseBtn.disabled = true;
        quantityInput.disabled = true;
        cartStatus.innerText = "ตะกร้าว่าง";
        quantityInput.value = 0;
    } else {
        decreaseBtn.disabled = false;
        increaseBtn.disabled = false;
        quantityInput.disabled = false;
        // แสดงจำนวนปัจจุบันของสินค้า
        const qty = cart[productIndex].qty || 1;
        quantityInput.value = qty;
        cartStatus.innerText = `สินค้า: ${cart[productIndex].title} | จำนวน: ${qty}`;
    }
}

// ลดจำนวน
decreaseBtn.addEventListener('click', () => {
    if(cart.length === 0) return;
    let qty = parseInt(quantityInput.value);
    if(qty > 0){
        qty -= 1;
        quantityInput.value = qty;
        cart[productIndex].qty = qty;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateUI();
    }
});

// เพิ่มจำนวน
increaseBtn.addEventListener('click', () => {
    if(cart.length === 0) return;
    let qty = parseInt(quantityInput.value);
    qty += 1;
    quantityInput.value = qty;
    cart[productIndex].qty = qty;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateUI();
});

// ตรวจสอบ input ให้ไม่เป็นลบ
quantityInput.addEventListener('change', () => {
    if(cart.length === 0) return;
    let qty = parseInt(quantityInput.value);
    if(isNaN(qty) || qty < 0) qty = 0;
    quantityInput.value = qty;
    cart[productIndex].qty = qty;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateUI();
});

// เรียกตอนโหลดหน้า
updateUI();