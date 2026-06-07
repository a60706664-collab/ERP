// ===== DATA =====
const products = [
  { id:1, name:"Yozgi libos", cat:"Ayollar", price:189000, oldPrice:240000, stock:45, color:"pink", icon:"ti-dress", badge:"new" },
  { id:2, name:"Polo ko'ylak", cat:"Erkaklar", price:95000, oldPrice:null, stock:82, color:"teal", icon:"ti-shirt", badge:null },
  { id:3, name:"Yengil jaket", cat:"Ayollar", price:210000, oldPrice:300000, stock:12, color:"amber", icon:"ti-jacket", badge:"sale" },
  { id:4, name:"Chino shim", cat:"Erkaklar", price:145000, oldPrice:null, stock:34, color:"purple", icon:"ti-pants", badge:"new" },
  { id:5, name:"Bolalar to'plami", cat:"Bolalar", price:120000, oldPrice:150000, stock:3, color:"blue", icon:"ti-shirt", badge:null },
  { id:6, name:"Ipak ro'mol", cat:"Aksessuarlar", price:75000, oldPrice:95000, stock:0, color:"coral", icon:"ti-scarf", badge:"sale" },
];

const orders = [
  { id:"#1042", customer:"Aziz Karimov", product:"Yozgi libos", amount:189000, status:"new", date:"07.06.2024" },
  { id:"#1041", customer:"Malika Yusupova", product:"Polo ko'ylak", amount:190000, status:"process", date:"07.06.2024" },
  { id:"#1040", customer:"Jasur Toshmatov", product:"Yengil jaket", amount:210000, status:"done", date:"06.06.2024" },
  { id:"#1039", customer:"Nilufar Rahimova", product:"Chino shim", amount:145000, status:"done", date:"06.06.2024" },
  { id:"#1038", customer:"Bobur Mirzayev", product:"Ipak ro'mol", amount:75000, status:"cancel", date:"05.06.2024" },
  { id:"#1037", customer:"Zulfiya Saidova", product:"Bolalar to'plami", amount:120000, status:"done", date:"05.06.2024" },
];

const customers = [
  { name:"Aziz Karimov", phone:"+998 90 123 45 67", orders:5, total:"945 000", city:"Toshkent" },
  { name:"Malika Yusupova", phone:"+998 91 234 56 78", orders:3, total:"570 000", city:"Samarqand" },
  { name:"Jasur Toshmatov", phone:"+998 93 345 67 89", orders:7, total:"1 260 000", city:"Toshkent" },
  { name:"Nilufar Rahimova", phone:"+998 94 456 78 90", orders:2, total:"320 000", city:"Buxoro" },
  { name:"Zulfiya Saidova", phone:"+998 95 567 89 01", orders:9, total:"1 680 000", city:"Toshkent" },
];

let cartCount = 0;

// ===== PAGES =====
function showPage(page) {
  document.getElementById('page-home').style.display = page === 'home' ? '' : 'none';
  document.getElementById('page-shop').style.display = page === 'shop' ? '' : 'none';
  document.getElementById('page-erp').style.display  = page === 'erp'  ? '' : 'none';
  document.getElementById('main-footer').style.display = page === 'erp' ? 'none' : '';
  if (page === 'erp') { initErp(); showErp('dashboard'); }
  if (page === 'shop') renderProducts('shop-products', products);
  if (page === 'home') renderProducts('home-products', products.slice(0,6));
  window.scrollTo(0,0);
}

// ===== RENDER PRODUCTS =====
function fmt(n) { return n.toLocaleString('uz-UZ'); }

function renderProducts(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.map(p => `
    <div class="prod-card">
      <div class="prod-img ${p.color}"><i class="ti ${p.icon}"></i></div>
      <div class="prod-body">
        <div class="prod-tags">
          <span class="prod-tag">${p.cat}</span>
          ${p.badge==='new' ? '<span class="badge-new">Yangi</span>' : ''}
          ${p.badge==='sale' ? '<span class="badge-sale">Sale</span>' : ''}
        </div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-desc">${p.stock > 0 ? 'Omborda: ' + p.stock + ' dona' : '<span style="color:#A32D2D">Tugagan</span>'}</div>
        <div class="prod-foot">
          <div><span class="prod-price">${fmt(p.price)} so'm</span>${p.oldPrice ? '<span class="prod-old">'+fmt(p.oldPrice)+'</span>' : ''}</div>
          <button class="add-btn" onclick="addCart()" ${p.stock===0?'disabled style="opacity:.4;cursor:not-allowed"':''}>
            <i class="ti ti-plus"></i> Savat
          </button>
        </div>
      </div>
    </div>`).join('');
}

function addCart() {
  cartCount++;
  document.getElementById('cart-count').textContent = cartCount;
}

// ===== ERP =====
function initErp() {
  document.getElementById('erp-date').textContent = new Date().toLocaleDateString('uz-UZ', {weekday:'long', year:'numeric', month:'long', day:'numeric'});
  const revenue = orders.filter(o=>o.status==='done').reduce((s,o)=>s+o.amount,0);
  animateNum('stat-revenue', revenue, true);
  animateNum('stat-orders', orders.length);
  animateNum('stat-products', products.length);
  animateNum('stat-customers', customers.length);
  renderRecentOrders();
  renderStockList();
}

function animateNum(id, target, money=false) {
  const el = document.getElementById(id);
  let cur = 0; const step = target / 40;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = money ? fmt(Math.round(cur)) + " so'm" : Math.round(cur);
    if (cur >= target) clearInterval(t);
  }, 20);
}

function showErp(section) {
  document.querySelectorAll('.erp-section').forEach(s => s.style.display = 'none');
  document.querySelectorAll('.erp-link').forEach(l => l.classList.remove('active'));
  document.getElementById('erp-' + section).style.display = '';
  document.querySelectorAll('.erp-link').forEach(l => {
    if (l.getAttribute('onclick') && l.getAttribute('onclick').includes(section)) l.classList.add('active');
  });
  if (section === 'products')  renderProductsTable();
  if (section === 'orders')    renderOrdersTable();
  if (section === 'warehouse') renderWarehouse();
  if (section === 'customers') renderCustomersTable();
  if (section === 'reports')   renderReports();
}

const statusLabel = { new:"Yangi", process:"Jarayonda", done:"Bajarildi", cancel:"Bekor" };

function renderRecentOrders() {
  const t = document.getElementById('recent-orders-table');
  t.innerHTML = '<tr><th>ID</th><th>Mijoz</th><th>Summa</th><th>Status</th></tr>' +
    orders.slice(0,5).map(o => `<tr><td>${o.id}</td><td>${o.customer}</td><td>${fmt(o.amount)}</td><td><span class="status ${o.status}">${statusLabel[o.status]}</span></td></tr>`).join('');
}

function renderStockList() {
  document.getElementById('stock-list').innerHTML = products.map(p => {
    const pct = Math.round((p.stock / 100) * 100);
    const cls = p.stock === 0 ? '#E24B4A' : p.stock < 10 ? '#EF9F27' : '#1D9E75';
    const label = p.stock === 0 ? 'stock-out' : p.stock < 10 ? 'stock-low' : 'stock-ok';
    return `<div class="stock-item">
      <span>${p.name}</span>
      <div style="display:flex;align-items:center;gap:8px">
        <div class="stock-bar"><div class="stock-bar-fill" style="width:${Math.min(pct,100)}%;background:${cls}"></div></div>
        <span class="${label}">${p.stock}</span>
      </div>
    </div>`;
  }).join('');
}

function renderProductsTable() {
  document.getElementById('products-table').innerHTML =
    '<tr><th>ID</th><th>Nomi</th><th>Kategoriya</th><th>Narxi</th><th>Ombor</th><th>Status</th></tr>' +
    products.map(p => `<tr>
      <td>#${p.id}</td><td><strong>${p.name}</strong></td><td>${p.cat}</td>
      <td>${fmt(p.price)} so'm</td>
      <td class="${p.stock===0?'stock-out':p.stock<10?'stock-low':'stock-ok'}">${p.stock} dona</td>
      <td><span class="status ${p.stock===0?'cancel':p.stock<10?'process':'new'}">${p.stock===0?'Tugagan':p.stock<10?'Kam':'Yetarli'}</span></td>
    </tr>`).join('');
}

function renderOrdersTable() {
  document.getElementById('orders-table').innerHTML =
    '<tr><th>ID</th><th>Mijoz</th><th>Mahsulot</th><th>Summa</th><th>Sana</th><th>Status</th></tr>' +
    orders.map(o => `<tr>
      <td>${o.id}</td><td>${o.customer}</td><td>${o.product}</td>
      <td>${fmt(o.amount)} so'm</td><td>${o.date}</td>
      <td><span class="status ${o.status}">${statusLabel[o.status]}</span></td>
    </tr>`).join('');
}

function renderWarehouse() {
  const total = products.reduce((s,p)=>s+p.stock,0);
  const low   = products.filter(p=>p.stock>0&&p.stock<10).length;
  const out   = products.filter(p=>p.stock===0).length;
  document.getElementById('w-total').textContent = total;
  document.getElementById('w-low').textContent   = low;
  document.getElementById('w-out').textContent   = out;
  document.getElementById('warehouse-table').innerHTML =
    '<tr><th>Mahsulot</th><th>Kategoriya</th><th>Miqdor</th><th>Min.zaxira</th><th>Holat</th></tr>' +
    products.map(p => `<tr>
      <td>${p.name}</td><td>${p.cat}</td>
      <td class="${p.stock===0?'stock-out':p.stock<10?'stock-low':'stock-ok'}">${p.stock} dona</td>
      <td>10 dona</td>
      <td><span class="status ${p.stock===0?'cancel':p.stock<10?'process':'new'}">${p.stock===0?'Tugagan':p.stock<10?'Ogohlantirish':'Yaxshi'}</span></td>
    </tr>`).join('');
}

function renderCustomersTable() {
  document.getElementById('customers-table').innerHTML =
    '<tr><th>Ism</th><th>Telefon</th><th>Buyurtmalar</th><th>Jami xarid</th><th>Shahar</th></tr>' +
    customers.map(c => `<tr>
      <td><strong>${c.name}</strong></td><td>${c.phone}</td>
      <td>${c.orders} ta</td><td>${c.total} so'm</td><td>${c.city}</td>
    </tr>`).join('');
}

function renderReports() {
  const cats = [{l:"Ayollar",v:42,c:"#993556"},{l:"Erkaklar",v:31,c:"#534AB7"},{l:"Bolalar",v:16,c:"#0F6E56"},{l:"Aksessuarlar",v:11,c:"#854F0B"}];
  document.getElementById('cat-report').innerHTML = cats.map(c=>`
    <div class="report-bar-row">
      <span class="report-bar-label">${c.l}</span>
      <div class="report-bar-wrap"><div class="report-bar-fill" style="width:${c.v}%;background:${c.c}"></div></div>
      <span class="report-bar-val">${c.v}%</span>
    </div>`).join('');
  const months = [{l:"Yanvar",v:65},{l:"Fevral",v:72},{l:"Mart",v:88},{l:"Aprel",v:76},{l:"May",v:95},{l:"Iyun",v:82}];
  document.getElementById('monthly-report').innerHTML = months.map(m=>`
    <div class="report-bar-row">
      <span class="report-bar-label">${m.l}</span>
      <div class="report-bar-wrap"><div class="report-bar-fill" style="width:${m.v}%;background:#378ADD"></div></div>
      <span class="report-bar-val">${m.v}%</span>
    </div>`).join('');
}

function openAddProduct() {
  const f = document.getElementById('add-product-form');
  f.style.display = f.style.display === 'none' ? '' : 'none';
}

function addProduct() {
  const name  = document.getElementById('p-name').value.trim();
  const cat   = document.getElementById('p-cat').value;
  const price = parseInt(document.getElementById('p-price').value) || 0;
  const stock = parseInt(document.getElementById('p-stock').value) || 0;
  if (!name || !price) { alert("Nomi va narxini kiriting!"); return; }
  const newP = { id: products.length+1, name, cat, price, oldPrice:null, stock, color:"teal", icon:"ti-shirt", badge:null };
  products.push(newP);
  renderProductsTable();
  document.getElementById('add-product-form').style.display = 'none';
  document.getElementById('p-name').value = '';
  document.getElementById('p-price').value = '';
  document.getElementById('p-stock').value = '';
}

// INIT
renderProducts('home-products', products.slice(0,6));
