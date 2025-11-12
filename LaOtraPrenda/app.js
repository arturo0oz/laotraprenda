/* app.js — datos, render y lógica cliente (demo)
   Reemplaza la fuente de datos por tu API/DB en producción.
*/

/* ---------- Datos de ejemplo (aprox 15 productos) ---------- */
const PRODUCTS = [
  {
    id: "P001",
    title: "Chaqueta Vintage Denim",
    category: "unisex",
    gender: "unisex",
    price: 120.00,
    currency: "PEN",
    img: "img/imgh1.png",
    description: "Chaqueta denim 90s, en buen estado. Reparada en costura interna.",
    origin: "Donación - Lima",
    materials: ["Algodón 100%"],
    history: [
      {date:"2022-05-12",event:"Donada por cliente"},
      {date:"2023-01-20",event:"Limpieza profesional y parche reparación"}
    ],
    tags: ["denim","vintage","capa"],
    featured: true,
    createdAt: "2023-01-20"
  },
  {
    id: "P002",
    title: "Vestido Floral Retro",
    category: "mujer",
    gender: "mujer",
    price: 85.00,
    img: "img/img2.png",
    description: "Vestido midi con estampado floral, ideal para eventos.",
    origin: "Compra curada",
    materials: ["Poliéster reciclado"],
    history: [{date:"2024-04-01",event:"Check de calidad"}],
    tags: ["vestido","floral","retro"],
    featured: true,
    createdAt: "2024-04-01"
  },
  // Agregar más productos...
  {id:"P003",title:"Camisa Oxford Blanca",category:"hombre",gender:"hombre",price:60,img:"img/camisa.png",description:"Clásica camisa Oxford, buen estado.",origin:"Compra curada",materials:["Algodón 100%"],history:[],tags:["camisa","formal"],featured:true,createdAt:"2024-02-11"},
  {id:"P004",title:"Polera Gráfica Retro",category:"unisex",gender:"unisex",price:40,img:"img/poloretro.png",description:"Corte oversize, estampado original.",origin:"Donación",materials:["Algodón"],history:[],tags:["polera","retro"],featured:false,createdAt:"2023-11-02"},
  {id:"P005",title:"Pantalón Chino Beige",category:"hombre",gender:"hombre",price:75,img:"img/pantalonchino.png",description:"Pantalón semi-formal, muy cómodo.",origin:"Curado",materials:["Algodón 98%","Elastano 2%"],history:[],tags:["pantalón","chino"],featured:false,createdAt:"2024-06-12"},
  {id:"P006",title:"Falda Plisada Midi",category:"mujer",gender:"mujer",price:55,img:"img/falda1.png",description:"Perfecta para looks veraniegos.",origin:"Compra curada",materials:["Rayón"],history:[],tags:["falda","midi"],featured:false,createdAt:"2024-03-18"},
  {id:"P007",title:"Suéter Punto Oversize",category:"unisex",gender:"unisex",price:95,img:"img/sueter.png",description:"Hecho a mano, suave y cálido.",origin:"Donación",materials:["Lana reciclada"],history:[],tags:["suéter","punto"],featured:true,createdAt:"2024-07-20"},
  {id:"P008",title:"Blazer Negro Vintage",category:"hombre",gender:"hombre",price:150,img:"img/bra.png",description:"Blazer elegante, interior renovado.",origin:"Compra curada",materials:["Mezcla lana"],history:[],tags:["blazer","vintage"],featured:false,createdAt:"2023-09-11"},
  {id:"P009",title:"Camisa Lino Estampada",category:"mujer",gender:"mujer",price:65,img:"img/camisaesta.png",description:"Lino fresco para verano.",origin:"Curado",materials:["Lino"],history:[],tags:["camisa","lino"],featured:false,createdAt:"2024-05-05"},
  {id:"P010",title:"Abrigo Largo Wool",category:"unisex",gender:"unisex",price:220,img:"img/sacoo.png",description:"Abrigo cálido con forro nuevo.",origin:"Donación",materials:["Lana"],history:[],tags:["abrigo","wool"],featured:true,createdAt:"2024-09-15"},
  {id:"P011",title:"Top Crop Retro",category:"mujer",gender:"mujer",price:35,img:"img/estrella.png",description:"Top cremita, buen estado.",origin:"Donación",materials:["Algodón"],history:[],tags:["top","crop"],featured:false,createdAt:"2023-10-09"},
  {id:"P012",title:"Parka Verde Militar",category:"hombre",gender:"hombre",price:130,img:"img/verde.png",description:"Parka resistente, repelente al agua.",origin:"Curado",materials:["Mezcla sintética"],history:[],tags:["parka","militar"],featured:false,createdAt:"2024-08-01"},
  {id:"P013",title:"Jeans Tiro Alto",category:"mujer",gender:"mujer",price:70,img:"img/jean.png",description:"Denim stretch, talle único.",origin:"Compra curada",materials:["Algodón"],history:[],tags:["jeans"],featured:false,createdAt:"2024-06-30"},
  {id:"P014",title:"Chaqueta Cordero Sintético",category:"unisex",gender:"unisex",price:110,img:"img/casacaverd.png",description:"Suave y cálida.",origin:"Donación",materials:["Sintético reciclado"],history:[],tags:["chaqueta"],featured:false,createdAt:"2023-12-25"},
  {id:"P015",title:"polo con estampado animado",category:"unisex",gender:"unisex",price:90,img:"img/poloestamp.png",description:"Bolso con tradición.",origin:"Curado",materials:["Cuero reciclado"],history:[],tags:["bolso"],featured:false,createdAt:"2024-01-07"}
];

/* ---------- Render helpers ---------- */

function currencyFormat(price, currency='PEN'){
  // Simple formateo
  return (currency === 'PEN' ? 'S/ ' : '') + price.toFixed(2);
}

/* Render featured on index */
function renderFeatured(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  const featured = PRODUCTS.filter(p=>p.featured).slice(0,6);
  container.innerHTML = featured.map(p=>`
    <article class="product-card" tabindex="0">
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <div class="product-meta"><span>${currencyFormat(p.price,p.currency)}</span><small>${p.category}</small></div>
      <div class="product-actions">
        <button class="btn small" onclick="openProductModal('${p.id}')">Ver</button>
      </div>
    </article>
  `).join('');
}

/* ---------- Tienda page logic ---------- */

function initStorePage(){
  // elements
  const grid = document.getElementById('product-grid');
  const category = document.getElementById('category');
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const loadMoreBtn = document.getElementById('load-more');

  let shown = 12;
  function render(){
    const cat = category.value;
    const q = search.value.trim().toLowerCase();
    const s = sort.value;
    let list = PRODUCTS.filter(p=>{
      if(cat !== 'all' && p.category !== cat) return false;
      if(q && !(p.title.toLowerCase().includes(q) || p.tags.join(' ').includes(q) || p.description.toLowerCase().includes(q))) return false;
      return true;
    });

    if(s === 'new') list = list.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
    if(s === 'price-asc') list = list.sort((a,b)=> a.price - b.price);
    if(s === 'price-desc') list = list.sort((a,b)=> b.price - a.price);

    const slice = list.slice(0, shown);
    grid.innerHTML = slice.map(p=>`
      <article class="product-card" aria-labelledby="title-${p.id}">
        <img src="${p.img}" alt="${p.title}">
        <h4 id="title-${p.id}">${p.title}</h4>
        <p class="product-meta">${currencyFormat(p.price,p.currency)} • ${p.category}</p>
        <div class="product-actions">
          <button class="btn small" onclick="openProductModal('${p.id}')">Ver detalle</button>
          <button class="btn small ghost" onclick="addToCart('${p.id}')">Añadir</button>
        </div>
      </article>
    `).join('');

    loadMoreBtn.style.display = list.length > shown ? 'inline-block' : 'none';
  }

  category.addEventListener('change',()=>{ shown = 12; render(); });
  search.addEventListener('input',()=>{ shown = 12; render(); });
  sort.addEventListener('change',()=>{ render(); });
  loadMoreBtn.addEventListener('click', ()=>{ shown += 12; render(); });

  render();
}

/* ---------- Modal / product detail / QR / IA suggestions ---------- */

function openProductModal(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return alert('Producto no encontrado');
  const modal = document.getElementById('product-modal');
  modal.setAttribute('aria-hidden','false');
  const body = document.getElementById('modal-body');

  // generar QR: usamos servicio público con data = producto:{id}
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent('producto:'+p.id)}`;

  // IA: sugerencias de combinación (simuladas por tags)
  const suggestions = generateSuggestions(p);

  body.innerHTML = `
    <div class="modal-grid">
      <div>
        <img src="${p.img}" alt="${p.title}" style="width:100%;height:auto;border-radius:8px;margin-bottom:.6rem">
        <h2 id="modal-title">${p.title}</h2>
        <p>${p.description}</p>
        <p><strong>Precio:</strong> ${currencyFormat(p.price,p.currency)}</p>
        <p><strong>ID etiqueta:</strong> ${p.id}</p>
        <div style="margin-top:.8rem">
          <button class="btn" onclick="addToCart('${p.id}')">Añadir al carrito</button>
        </div>
      </div>
      <div>
        <div style="background:#f8fafc;padding:1rem;border-radius:8px">
          <h3>Etiqueta digital (escanea el QR)</h3>
          <img src="${qrUrl}" alt="QR ${p.id}" style="display:block;margin:auto;border-radius:6px">
          <p style="font-size:.9rem;color:var(--muted);text-align:center;margin-top:.4rem">Scan para ver ficha digital</p>
        </div>

        <div style="margin-top:1rem">
          <h4>Origen</h4><p>${p.origin}</p>
          <h4>Materiales</h4><p>${p.materials.join(', ')}</p>
          <h4>Historial</h4>
          <ul>
            ${p.history.map(h=>`<li>${h.date} — ${h.event}</li>`).join('')}
          </ul>
        </div>

        <div style="margin-top:1rem">
          <h4>Recomendaciones</h4>
          <p style="color:var(--muted);font-size:.95rem">Combina con:</p>
          <ul>
            ${suggestions.map(s=>`<li>${s.title} — ${currencyFormat(s.price)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;

  // eventos modal
  modal.querySelector('.modal-close').onclick = closeModal;
  modal.onclick = (e)=>{ if(e.target===modal) closeModal(); };
  document.addEventListener('keydown', escClose);
  modal.style.display='flex';
}

function closeModal(){
  const modal = document.getElementById('product-modal');
  modal.setAttribute('aria-hidden','true');
  modal.style.display='none';
  document.removeEventListener('keydown', escClose);
}

function escClose(e){
  if(e.key==='Escape') closeModal();
}

/* ---------- "IA" de recomendaciones (simulada) ----------
   Si migras a backend: llama a un servicio ML que reciba tags/materiales/color y devuelva combinaciones.
*/
function generateSuggestions(product){
  // estrategia simple: devolver 3 productos con tags similares u otros destacados
  const matches = PRODUCTS.filter(p=>p.id !== product.id && p.tags.some(t=> product.tags.includes(t)));
  const fallback = PRODUCTS.filter(p=>p.featured && p.id !== product.id);
  const pool = [...new Set([...matches, ...fallback])];
  return pool.slice(0,3);
}

/* ---------- Carrito (demo local) ---------- */
const CART_KEY = 'lop_cart_v1';
function getCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }catch{ return []; } }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); }
function addToCart(id){
  const cart = getCart();
  const exists = cart.find(i=>i.id===id);
  if(exists){ exists.qty += 1; } else { cart.push({id,qty:1}); }
  saveCart(cart);
  alert('Añadido al carrito (demo).');
}

/* ---------- Comunidad / foro demo ---------- */
function initCommunity(){
  const form = document.getElementById('forum-form');
  const postsContainer = document.getElementById('forum-posts');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const title = document.getElementById('forum-title').value.trim();
    const body = document.getElementById('forum-body').value.trim();
    if(!title||!body) return;
    const post = {id:Date.now(),title,body,date:new Date().toLocaleString()};
    const posts = JSON.parse(localStorage.getItem('lop_forum')) || [];
    posts.unshift(post);
    localStorage.setItem('lop_forum', JSON.stringify(posts));
    renderPosts();
    form.reset();
  });
  renderPosts();
}

function renderPosts(){
  const postsContainer = document.getElementById('forum-posts');
  if(!postsContainer) return;
  const posts = JSON.parse(localStorage.getItem('lop_forum')) || [];
  postsContainer.innerHTML = posts.map(p=>`
    <article class="forum-post" style="background:#fff;padding:.8rem;border-radius:8px;margin-top:.6rem">
      <h4>${p.title}</h4>
      <small style="color:var(--muted)">${p.date}</small>
      <p>${p.body}</p>
    </article>
  `).join('');
}

/* ---------- Inicialización global ---------- */
// Si cargas app.js en index + tienda + comunidad, las funciones necesarias se invocan desde cada página.
