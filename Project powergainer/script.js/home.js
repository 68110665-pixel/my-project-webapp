// -------------------------
// สินค้า
// -------------------------
const products = [
  { id: 1, title: 'Hulk Mass whey(เวย์)', price: 450, category: 'whey', img: 'image_pr/whey3.jpg', stock: 12, desc: 'โปรตีนคุณภาพสูง, ช่วยเพิ่มกล้ามเนื้อและฟื้นฟูร่างกาย' },
  { id: 2, title: 'Mega MASS whey(เวย์)', price: 1250, category: 'whey', img: 'image_pr/whey2.jpg', stock: 6, desc: 'โปรตีนคุณภาพสูง, เพิ่มน้ำหนักและกล้ามเนื้อ' },
  { id: 3, title: 'BAAM MASS SOY whey(เวย์)', price: 1390, category: 'whey', img: 'image_pr/whey4.jpg', stock: 8, desc: 'เวย์โปรตีนจากถั่วเหลือง เหมาะสำหรับผู้แพ้นม' },
  { id: 4, title: 'BAAM ULTRA MASS whey(เวย์)', price: 350, category: 'whey', img: 'image_pr/whey1.jpg', stock: 20, desc: 'เวย์คุณภาพสูงสำหรับเพิ่มมวลกล้ามเนื้ออย่างรวดเร็ว' },
  { id: 5, title: 'BAAM ZMA zinc(ซิงค์)', price: 1350, category: 'zinc', img: 'image_pr/zinc.jpg', stock: 20, desc: 'แร่ธาตุจำเป็น เสริมภูมิคุ้มกันและฮอร์โมนเพศ' },
  { id: 6, title: 'ZINC+(ซิงค์)', price: 350, category: 'zinc', img: 'image_pr/zinc2.jpg', stock: 20, desc: 'แร่ธาตุซิงค์ช่วยฟื้นฟูกล้ามเนื้อหลังออกกำลังกาย' },
  { id: 7, title: 'Medita Zinc(ซิงค์)', price: 899, category: 'zinc', img: 'image_pr/zinc3.jpg', stock: 20, desc: 'ช่วยเสริมภูมิคุ้มกันและสุขภาพผิว' },
  { id: 8, title: 'Mason Natural zinc(ซิงค์)', price: 950, category: 'zinc', img: 'image_pr/zinc4.jpg', stock: 20, desc: 'ช่วยเสริมฮอร์โมนและฟื้นฟูกล้ามเนื้อ' },
  { id: 9, title: 'BCAA(สารช่วยเพิ่มพลังงาน)', price: 350, category: 'bcaa', img: 'image_pr/bcaa1.jpg', stock: 20, desc: 'BCAA ช่วยเสริมสร้างกล้ามเนื้อและลดการเหนื่อยล้า' },
  { id: 10, title: 'BCAA(สารช่วยเพิ่มพลังงาน)', price: 350, category: 'bcaa', img: 'image_pr/bcaa2.jpg', stock: 20, desc: 'ช่วยฟื้นฟูกล้ามเนื้อหลังออกกำลังกาย' },
  { id: 11, title: 'Multivitamin-Mix(วิตามินรวมรสผลไม้)', price: 750, category: 'vitamin', img: 'image_pr/multi1.jpg', stock: 20, desc: 'รวมวิตามินและแร่ธาตุสำคัญสำหรับร่างกาย' },
  { id: 12, title: 'Multivitamin-D(วิตามินรวมรสผลไม้+D)', price: 750, category: 'vitamin', img: 'image_pr/multi2.jpg', stock: 20, desc: 'วิตามินรวมพร้อม D ช่วยเสริมสร้างกระดูก' },
  { id: 13, title: 'Multivitamin-C(วิตามินรวมรสผลไม้+C)', price: 50, category: 'vitamin', img: 'image_pr/multi3.jpg', stock: 20, desc: 'รวมวิตามิน C และสารต้านอนุมูลอิสระ' },
  { id: 14, title: 'Fish Oil(น้ำมันปลา)', price: 1600, category: 'fish oil', img: 'image_pr/fishoil1.jpg', stock: 20, desc: 'น้ำมันปลาอุดมด้วยโอเมก้า-3 ช่วยบำรุงหัวใจและสมอง' },
  { id: 15, title: 'Creatine BAAM (ครีเอทีน)', price: 350, category: 'creatine', img: 'image_pr/crea1.jpg', stock: 20, desc: 'ครีเอทีนช่วยเพิ่มพลังงานและความทนทานของกล้ามเนื้อ' },
  { id: 16, title: 'Creatine VX(ครีเอทีน)', price: 350, category: 'creatine', img: 'image_pr/crea2.jpg', stock: 20, desc: 'ช่วยเพิ่มแรงและฟื้นฟูกล้ามเนื้อเร็วขึ้น' },
  { id: 17, title: 'Whey BEER(เวย์เบียร์)', price: 350, category: 'whey', img: 'image_pr/Wheybeer.jpg', stock: 20, desc: 'เวย์โปรตีนรสเบียร์, รสชาติไม่เหมือนใคร' },
  { id: 18, title: 'Whey ทุเรียน(เวย์ทุเรียน)', price: 350, category: 'whey', img: 'image_pr/Wheydurian.jpg', stock: 1, desc: 'เวย์รสทุเรียน, หอมหวานและอร่อย' }
];

const grid = document.getElementById('productGrid');

// -------------------------
// แสดงสินค้า
// -------------------------
function renderProducts(list) {
  grid.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div class="body">
        <h4>${p.title}</h4>
        <div class="price">฿${p.price}</div>
        <div class="stock">คงเหลือ: ${p.stock}</div>
        <div class="actions">
          <button class="detail" onclick="openModal(${p.id})">รายละเอียด</button>
          <button class="add" onclick="addToCart(${p.id})">สั่งซื้อ</button>
        </div>
      </div>`;
    grid.appendChild(div);
  });
}

// -------------------------
// Filter และ Search
// -------------------------
function filterProducts(cat) {
  if (cat === 'all') { renderProducts(products); return; }
  renderProducts(products.filter(p => p.category === cat));
}

function doSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  renderProducts(products.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
}

// -------------------------
// ตะกร้าสินค้า
// -------------------------
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
}

function window_addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    if(existing.qty < p.stock){
      existing.qty += 1;
    } else {
      alert('เกินจำนวนคงเหลือแล้ว');
      return;
    }
  } else {
    cart.push({ id: p.id, title: p.title, price: p.price, img: p.img, qty: 1 });
  }
  saveCart();
  alert(p.title + ' ถูกเพิ่มลงตะกร้า');
}

// ให้ onclick ใช้ได้
window.addToCart = window_addToCart;

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.reduce((a, b) => a + b.qty, 0);

  const list = document.getElementById('cartList');
  list.innerHTML = '';
  let total = 0;

  cart.forEach((c, index) => {
    const li = document.createElement('li');
    li.style.display = 'flex';
    li.style.alignItems = 'center';
    li.style.justifyContent = 'space-between';
    li.innerHTML = `
        <img src="${c.img}" style="width:50px;height:50px;border-radius:6px;margin-right:8px;">
        <span>${c.title}<br><small>฿${c.price} x ${c.qty}</small></span>
        <div style="display:flex;gap:4px;">
            <button onclick="changeQty(${index}, -1)">-</button>
            <button onclick="changeQty(${index}, 1)">+</button>
            <button onclick="removeFromCart(${index})">ลบ</button>
        </div>
    `;
    list.appendChild(li);
    total += c.price * c.qty;
  });

  document.getElementById('cartTotal').textContent = '฿' + total;
}

function changeQty(index, delta) {
  if (index >= 0 && index < cart.length) {
    const p = products.find(x => x.id === cart[index].id);
    cart[index].qty += delta;
    if(cart[index].qty > p.stock){
      cart[index].qty = p.stock;
      alert('เกินจำนวนคงเหลือแล้ว');
    }
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
  }
}

function removeFromCart(index) {
  if (index >= 0 && index < cart.length) {
    const removed = cart.splice(index, 1);
    saveCart();
    alert(removed[0].title + ' ถูกลบออกจากตะกร้า');
  }
}

// โหลด cart ตอนเริ่มต้น
updateCartUI();

// -------------------------
// Modal รายละเอียดสินค้า
// -------------------------
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalStock = document.getElementById('modalStock');

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalImg.src = p.img;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = '฿' + p.price;
  modalStock.textContent = p.stock;
  modal.style.display = 'flex';
}

function closeModal() {
  modal.style.display = 'none';
}

function modalAddToCart() {
  const title = modalTitle.textContent;
  const p = products.find(x => x.title === title);
  if (!p) return;
  addToCart(p.id);
  closeModal();
}

// แสดงสินค้าเริ่มต้น
renderProducts(products);
