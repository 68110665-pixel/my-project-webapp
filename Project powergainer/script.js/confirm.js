// โหลด cart และ shipping info จาก localStorage
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let shipping = JSON.parse(localStorage.getItem('shipping') || 'null');

const cartSummary = document.getElementById('cartSummary');
const shippingSummary = document.getElementById('shippingSummary');
const shippingForm = document.getElementById('shippingForm');
const confirmOrderBtn = document.getElementById('confirmOrder');

// แสดงรายการสินค้า
function renderCart() {
    if(cart.length === 0){
        cartSummary.innerHTML = '<p>ไม่มีสินค้าในตะกร้า</p>';
    } else {
        let html = '<ul>';
        cart.forEach(item => {
            html += `<li><span>${item.title} x ${item.qty}</span> <span>฿${item.price * item.qty}</span></li>`;
        });
        html += '</ul>';
        cartSummary.innerHTML = html;
    }
}

// แสดงที่อยู่
function renderShipping() {
    if(shipping){
        shippingSummary.innerHTML = `
            <p>ชื่อ: ${shipping.fullname}</p>
            <p>เบอร์โทร: ${shipping.phone}</p>
            <p>อีเมล: ${shipping.email}</p>
            <p>ที่อยู่: ${shipping.address}</p>
        `;
        shippingForm.style.display = 'none';
    } else {
        shippingSummary.innerHTML = '<p>ยังไม่มีข้อมูลที่อยู่</p>';
        shippingForm.style.display = 'block';
    }
}

// บันทึกที่อยู่
function saveShipping() {
    const fullname = document.getElementById('fullname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();

    if(!fullname || !phone || !email || !address){
        alert('กรุณากรอกข้อมูลให้ครบ');
        return;
    }

    shipping = { fullname, phone, email, address };
    localStorage.setItem('shipping', JSON.stringify(shipping));
    renderShipping();
}

confirmOrderBtn.addEventListener('click', () => {
    if(cart.length === 0){
        alert('ไม่มีสินค้าในตะกร้า');
        return;
    }
    if(!shipping){
        alert('กรุณากรอกที่อยู่จัดส่ง');
        shippingForm.style.display = 'block';
        return;
    }
    alert('ขอบคุณที่ซื้อสินค้าของเรานะครับอาจรตี๋ เรียร้อยครับเพราะพวผมเป็นมิจฉาชีพ ขอบคุณเว็บไซท์Fitwhe++ที่พวกเราได้นำข้อมูลมาใส่ในโปรเจ็ค💖😊');
    localStorage.removeItem('cart');
    localStorage.removeItem('shipping');
    window.location.href = '/allpage/home.html';
});


renderCart();
renderShipping();
