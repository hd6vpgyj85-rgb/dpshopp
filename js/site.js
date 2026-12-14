const WA_NUMBER = "526441894795";

const CATEGORIES = [
  { id:"ropa", label:"Ropa & streetwear", desc:"Playeras, sudaderas, jeans y conjuntos", icon:"tshirt", cover:"images/amiri-outfit.jpg" },
  { id:"tech", label:"Tecnología", desc:"AirPods, cargadores y accesorios Apple", icon:"tech", cover:"images/airpods.jpg" },
  { id:"fragancias", label:"Fragancias", desc:"Perfumes de alta calidad, ofertas del día", icon:"fragancia", cover:"images/perfume-bharara.jpg" },
  { id:"stock", label:"Stock disponible", desc:"Piezas reales listas para enviar hoy", icon:"stock", cover:"images/stock/hoodie-tokyo-negro.jpg" },
  { id:"oferta", label:"Ofertas", desc:"Precios especiales por tiempo limitado", icon:"oferta", cover:"images/stock/hoodie-graffiti-circle-negro.jpg" },
];

const products = [
  // ROPA
  { name:"Playera Chrome Hearts", cat:"ropa", price:600, sizes:"Tallas M, L, XL", img:"images/chrome-hearts.jpg", badge:"Nuevo", addedAt:"2026-12-05" },
  { name:"Sudadera STWD", cat:"ropa", price:580, sizes:"Varios diseños, pregunta tu talla", img:"images/stwd-hoodies.jpg" },
  { name:"Conjunto Cruces (Top + Short)", cat:"ropa", price:650, sizes:"Talla S", img:"images/conjunto-cruces.jpg", addedAt:"2026-12-07" },
  { name:"Playera Amiri + True Religion", cat:"ropa", price:1050, sizes:"Playera S–XL · Jeans 29/34", img:"images/amiri-outfit.jpg", badge:"Outfit", addedAt:"2026-12-10" },
  { name:"Playera Hellstar", cat:"ropa", price:520, sizes:"Tallas S–XL", img:"images/chrome-hearts.jpg" },
  { name:"Playera True Religion", cat:"ropa", price:540, sizes:"Tallas M, L, XL", img:"images/amiri-outfit.jpg" },

  // TECH
  { name:"AirPods (4ta, 3ra, 2da Gen y Pro)", cat:"tech", price:699, sizes:"Varios modelos disponibles", img:"images/airpods.jpg" },
  { name:"Cargador Lightning / Tipo C", cat:"tech", price:280, sizes:"Compatible iPhone 14 al 17", img:"images/cargadores.jpg", addedAt:"2026-12-03" },
  { name:"AirTag 4 Pack", cat:"tech", price:999, sizes:"Último paquete disponible", img:"images/airtag.jpg", badge:"Últimas piezas", addedAt:"2026-12-09" },
  { name:"AirPods Pro ANC", cat:"tech", price:899, sizes:"Cancelación de ruido activa", img:"images/airpods.jpg", addedAt:"2026-12-12" },

  // FRAGANCIAS
  { name:"Bharara King Soleil EDP", cat:"fragancias", price:799, sizes:"Eau de Parfum", img:"images/perfume-bharara.jpg", badge:"Solo hoy", addedAt:"2026-12-11" },

  // STOCK (productos reales en existencia)
  { name:"Hoodie AllSaints Graffiti Circle", cat:"stock", price:890, sizes:"Negro · M, L, XL", img:"images/stock/hoodie-graffiti-circle-negro.jpg", badge:"En stock" },
  { name:"Hoodie AllSaints Graffiti", cat:"stock", price:890, sizes:"Negro · M, L, XL", img:"images/stock/hoodie-graffiti-negro.jpg", badge:"En stock" },
  { name:"Hoodie AllSaints Tokyo Underground", cat:"stock", price:890, sizes:"Negro · M, L, XL", img:"images/stock/hoodie-tokyo-negro.jpg", badge:"En stock" },
  { name:"Hoodie AllSaints Gothic Circle", cat:"stock", price:890, sizes:"Blanco · M, L, XL", img:"images/stock/hoodie-gothic-circle-blanco.jpg", badge:"En stock", addedAt:"2026-12-13" },
  { name:"Hoodie AllSaints Tokyo Underground", cat:"stock", price:890, sizes:"Blanco · M, L, XL", img:"images/stock/hoodie-tokyo-blanco.jpg", badge:"En stock", addedAt:"2026-12-08" },
  { name:"Hoodie AllSaints Scatter", cat:"stock", price:890, sizes:"Blanco · M, L, XL", img:"images/stock/hoodie-scatter-blanco.jpg", badge:"En stock", addedAt:"2026-12-13" },

  // OFERTA
  { name:"Bharara King Soleil EDP", cat:"oferta", price:799, oldPrice:1050, sizes:"Eau de Parfum · oferta de hoy", img:"images/perfume-bharara.jpg", badge:"-24%" },
  { name:"AirTag 4 Pack", cat:"oferta", price:899, oldPrice:999, sizes:"Último paquete disponible", img:"images/airtag.jpg", badge:"-10%" },
  { name:"Hoodie AllSaints (cualquier modelo)", cat:"oferta", price:790, oldPrice:890, sizes:"2x1 en stock seleccionado", img:"images/stock/hoodie-tokyo-negro.jpg", badge:"Oferta" },
];

function getRecentProducts(poolSize, pick){
  const sorted = [...products].sort((a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0));
  const pool = sorted.slice(0, poolSize);
  for(let i = pool.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, pick);
}

function catIcon(name){
  const icons = {
    tshirt:'<path d="M16 4l4 2v4h-3v10H7V10H4V6l4-2 2 2h4l2-2z"/>',
    tech:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 18h6"/>',
    fragancia:'<path d="M10 2h4M10 6l-2 3v11a2 2 0 002 2h4a2 2 0 002-2V9l-2-3V2"/>',
    stock:'<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    oferta:'<path d="M20 12l-8 8-9-9V3h8l9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  };
  return icons[name] || icons.tshirt;
}

function waLink(text){
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

function productMsg(p){
  return `Hola! Me interesa este producto:\n\n*${p.name}*\nPrecio: $${p.price} MXN\n\n¿Está disponible?`;
}

function productDescription(p){
  const byCat = {
    ropa:"Pieza streetwear con tela premium y acabados cuidados. Pregunta por disponibilidad de talla exacta.",
    tech:"Accesorio Apple compatible, listo para usar desde que lo recibes. Garantizamos funcionamiento.",
    fragancias:"Fragancia de larga duración, ideal para uso diario o para regalo. Presentación sellada.",
    stock:"Pieza física disponible ahora mismo, lista para enviar o entregar en Obregón.",
    oferta:"Precio especial por tiempo limitado — aprovecha antes de que se agote el stock.",
  };
  return byCat[p.cat] || "Pregunta por disponibilidad, tallas y tiempos de entrega por WhatsApp.";
}

function productCardHtml(p, extraClass){
  const idx = products.indexOf(p);
  const catLabel = CATEGORIES.find(c => c.id === p.cat)?.label || '';
  const priceHtml = p.oldPrice
    ? `<div class="prod-price">$${p.price}<small style="text-decoration:line-through;opacity:.6;">$${p.oldPrice} MXN</small></div>`
    : `<div class="prod-price">$${p.price}<small>MXN</small></div>`;
  return `
    <div class="prod-card ${extraClass || ''}" onclick="openProductModal(${idx})">
      <div class="prod-img" onclick="event.stopPropagation(); openLightbox('${p.img}', '${p.name.replace(/'/g,"\\'")}')">
        ${p.badge ? `<span class="prod-badge">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="prod-img-zoom">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
        </span>
      </div>
      <div class="prod-body">
        <span class="prod-cat">${catLabel}</span>
        <h4>${p.name}</h4>
        <span class="prod-sizes">${p.sizes}</span>
        <div class="prod-foot">
          ${priceHtml}
          <a class="prod-buy" href="${waLink(productMsg(p))}" target="_blank" rel="noopener" aria-label="Pedir por WhatsApp" onclick="event.stopPropagation()">${waIconSvg()}</a>
        </div>
        <button class="prod-howto" onclick="event.stopPropagation(); openHowToModal()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2 1.8-2 3.2M12 17h.01"/></svg>
          ¿Cómo comprar esto?
        </button>
      </div>
    </div>`;
}

function waIconSvg(){
  return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 2 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.5 15.3L2 22l4.8-1.5A10 10 0 1012 2zm0 18.2a8.1 8.1 0 01-4.2-1.1l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1120.2 12 8.2 8.2 0 0112 20.2z"/></svg>`;
}

/* ---------------- NAV (desktop dropdown + mobile overlay) ---------------- */
function buildCategoryLinks(){
  return CATEGORIES.map(c => `<a href="catalogo.html?cat=${c.id}"><span style="display:flex;align-items:center;gap:9px;"><span class="dot"></span>${c.label}</span></a>`).join('');
}

function initNav(){
  const dropdownList = document.getElementById('navCatDropdown');
  if(dropdownList) dropdownList.innerHTML = buildCategoryLinks();

  // desktop dropdown toggle
  document.querySelectorAll('.nav-links > li.has-drop').forEach(li => {
    const btn = li.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = li.classList.contains('drop-open');
      document.querySelectorAll('.nav-links > li.has-drop').forEach(x => x.classList.remove('drop-open'));
      if(!wasOpen) li.classList.add('drop-open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-links > li.has-drop').forEach(x => x.classList.remove('drop-open'));
  });

  // mobile menu
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if(!burger || !mobileMenu) return;

  function openMenu(){
    burger.classList.add('open');
    mobileMenu.classList.add('open');
    document.body.classList.add('no-scroll');
    burger.setAttribute('aria-expanded','true');
  }
  function closeMenu(){
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.classList.remove('no-scroll');
    burger.setAttribute('aria-expanded','false');
  }
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    if(mobileMenu.classList.contains('open')) closeMenu(); else openMenu();
  });

  const mCatGroup = document.getElementById('mCatGroup');
  if(mCatGroup){
    const sub = mCatGroup.querySelector('.m-sub');
    sub.innerHTML = buildCategoryLinks();
    mCatGroup.querySelector('.m-group-head').addEventListener('click', () => {
      mCatGroup.classList.toggle('open');
    });
  }

  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  window.addEventListener('resize', () => {
    if(window.innerWidth > 720) closeMenu();
  });
}

/* ---------------- WHATSAPP FLOAT (draggable) ---------------- */
function initWaFloat(){
  const el = document.getElementById('floatWa');
  if(!el) return;

  const STORE_KEY = 'dpshop_wa_pos';
  const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if(saved){
    el.style.left = saved.left + 'px';
    el.style.top = saved.top + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }

  let dragging = false, moved = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  function clamp(val, min, max){ return Math.max(min, Math.min(max, val)); }

  function pointerDown(e){
    const p = e.touches ? e.touches[0] : e;
    const rect = el.getBoundingClientRect();
    startX = p.clientX; startY = p.clientY;
    startLeft = rect.left; startTop = rect.top;
    dragging = true; moved = false;
    el.classList.add('dragging');
    document.addEventListener('mousemove', pointerMove);
    document.addEventListener('touchmove', pointerMove, { passive:false });
    document.addEventListener('mouseup', pointerUp);
    document.addEventListener('touchend', pointerUp);
  }

  function pointerMove(e){
    if(!dragging) return;
    const p = e.touches ? e.touches[0] : e;
    const dx = p.clientX - startX, dy = p.clientY - startY;
    if(Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    if(moved && e.cancelable) e.preventDefault();
    const rect = el.getBoundingClientRect();
    let newLeft = clamp(startLeft + dx, 8, window.innerWidth - rect.width - 8);
    let newTop = clamp(startTop + dy, 8, window.innerHeight - rect.height - 8);
    el.style.left = newLeft + 'px';
    el.style.top = newTop + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }

  function pointerUp(){
    dragging = false;
    el.classList.remove('dragging');
    document.removeEventListener('mousemove', pointerMove);
    document.removeEventListener('touchmove', pointerMove);
    document.removeEventListener('mouseup', pointerUp);
    document.removeEventListener('touchend', pointerUp);
    if(moved){
      const rect = el.getBoundingClientRect();
      localStorage.setItem(STORE_KEY, JSON.stringify({ left: rect.left, top: rect.top }));
    }
  }

  el.addEventListener('mousedown', pointerDown);
  el.addEventListener('touchstart', pointerDown, { passive:true });

  el.addEventListener('click', (e) => {
    if(moved){ e.preventDefault(); moved = false; }
  });

  window.addEventListener('resize', () => {
    const rect = el.getBoundingClientRect();
    const newLeft = clamp(rect.left, 8, window.innerWidth - rect.width - 8);
    const newTop = clamp(rect.top, 8, window.innerHeight - rect.height - 8);
    if(el.style.left){
      el.style.left = newLeft + 'px';
      el.style.top = newTop + 'px';
    }
  });
}

/* ---------------- MODAL: cómo comprar ---------------- */
function injectHowToModal(){
  if(document.getElementById('howToModal')) return;
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="modal-overlay" id="howToModal">
    <div class="modal-box">
      <button class="modal-close" id="howToClose" aria-label="Cerrar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <h3>¿Cómo comprar?</h3>
      <p>Así de simple es hacer tu pedido en DP Shop.</p>
      <div class="modal-steps">
        <div class="modal-step">
          <div class="num">01</div>
          <div><h5>Elige tu producto</h5><p>Explora el catálogo y encuentra lo que buscas.</p></div>
        </div>
        <div class="modal-step">
          <div class="num">02</div>
          <div><h5>Pide por WhatsApp</h5><p>Presiona el botón y te escribimos con la info lista.</p></div>
        </div>
        <div class="modal-step">
          <div class="num">03</div>
          <div><h5>Confirma talla y pago</h5><p>Resolvemos dudas y confirmamos tu pedido.</p></div>
        </div>
        <div class="modal-step">
          <div class="num">04</div>
          <div><h5>Recibe tu pedido</h5><p>Entrega en Obregón o envío a todo México.</p></div>
        </div>
      </div>
      <a class="btn btn-wa" id="howToWa" target="_blank" rel="noopener">${waIconSvg()} Chatear por WhatsApp</a>
    </div>
  </div>`;
  document.body.appendChild(div.firstElementChild);

  const overlay = document.getElementById('howToModal');
  const closeBtn = document.getElementById('howToClose');
  document.getElementById('howToWa').href = waLink("Hola! Tengo una duda sobre cómo comprar.");

  function close(){ overlay.classList.remove('open'); document.body.classList.remove('no-scroll'); }
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });

  window.openHowToModal = function(){
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');
  };
}

function howToButtonHtml(){
  return `<button class="prod-howto" onclick="openHowToModal()">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2 1.8-2 3.2M12 17h.01"/></svg>
    ¿Cómo comprar esto?
  </button>`;
}

/* ---------------- MODAL: detalle de producto ---------------- */
function injectProductModal(){
  if(document.getElementById('productModal')) return;
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="modal-overlay" id="productModal">
    <div class="modal-box product-modal-box">
      <button class="modal-close" id="productModalClose" aria-label="Cerrar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      <div class="product-modal-img" id="productModalImg">
        <img id="productModalImgTag" src="" alt="">
        <span class="zoom-hint">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
          Ver imagen
        </span>
      </div>
      <div class="product-modal-body">
        <span class="prod-cat" id="productModalCat"></span>
        <h3 id="productModalName"></h3>
        <span class="prod-sizes" id="productModalSizes"></span>
        <p class="product-modal-desc" id="productModalDesc"></p>
        <div class="product-modal-price" id="productModalPrice"></div>
        <a class="btn btn-wa" id="productModalBuy" target="_blank" rel="noopener">${waIconSvg()} Pedir por WhatsApp</a>
        <button class="prod-howto" id="productModalHowto">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2 1.8-2 3.2M12 17h.01"/></svg>
          ¿Cómo comprar esto?
        </button>
      </div>
    </div>
  </div>`;
  document.body.appendChild(div.firstElementChild);

  const overlay = document.getElementById('productModal');
  const closeBtn = document.getElementById('productModalClose');
  const imgBox = document.getElementById('productModalImg');
  const imgTag = document.getElementById('productModalImgTag');

  function close(){ overlay.classList.remove('open'); document.body.classList.remove('no-scroll'); }
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });

  imgBox.addEventListener('click', () => {
    openLightbox(imgTag.getAttribute('src'), imgTag.getAttribute('alt'));
  });

  document.getElementById('productModalHowto').addEventListener('click', () => {
    close();
    openHowToModal();
  });

  window.openProductModal = function(idx){
    const p = products[idx];
    if(!p) return;
    const catLabel = CATEGORIES.find(c => c.id === p.cat)?.label || '';
    imgTag.src = p.img;
    imgTag.alt = p.name;
    document.getElementById('productModalCat').textContent = catLabel;
    document.getElementById('productModalName').textContent = p.name;
    document.getElementById('productModalSizes').textContent = p.sizes;
    document.getElementById('productModalDesc').textContent = productDescription(p);
    document.getElementById('productModalPrice').innerHTML = p.oldPrice
      ? `<span class="now">$${p.price} MXN</span><span class="old">$${p.oldPrice} MXN</span>`
      : `<span class="now">$${p.price} MXN</span>`;
    document.getElementById('productModalBuy').href = waLink(productMsg(p));
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');
  };
}

/* ---------------- LIGHTBOX: preview de imagen ---------------- */
function injectLightbox(){
  if(document.getElementById('imgLightbox')) return;
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="lightbox-overlay" id="imgLightbox">
    <button class="lightbox-close" id="lightboxClose" aria-label="Cerrar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <img id="lightboxImg" src="" alt="">
  </div>`;
  document.body.appendChild(div.firstElementChild);

  const overlay = document.getElementById('imgLightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const img = document.getElementById('lightboxImg');

  function close(){ overlay.classList.remove('open'); document.body.classList.remove('no-scroll'); }
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });

  window.openLightbox = function(src, alt){
    img.src = src;
    img.alt = alt || '';
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');
  };
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initWaFloat();
  injectHowToModal();
  injectProductModal();
  injectLightbox();

  const generalMsg = "Hola! Vi su catálogo en la página y me gustaría más información.";
  const generalLink = waLink(generalMsg);
  document.querySelectorAll('[data-wa-general]').forEach(el => { el.href = generalLink; });
});
