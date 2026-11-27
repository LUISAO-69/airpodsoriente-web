/* AirPods Oriente · tienda (versión sin dependencias) */
(function () {
  'use strict';
  var C = window.ORIENTE;
  var ICONS = window.ORIENTE_ICONS;
  var DESC = window.ORIENTE_DESCRIPTIONS;
  var FREE = C.envioGratisDesde || 150000;
  var CATS = ['Audio', 'Relojes', 'Carga', 'Cables', 'Baterías'];
  var featureOrder = ['pro3', 'serie4', 'watch11', 'max', 'serie3', 'pro2'];
  var products = window.ORIENTE_PRODUCTS.slice().sort(function (a, b) {
    var x = featureOrder.indexOf(a.id), y = featureOrder.indexOf(b.id);
    return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
  });
  // Variantes con color (para el carrito)
  var orderProducts = [];
  products.forEach(function (p) {
    if (p.colors) {
      orderProducts.push(Object.assign({}, p, { name: p.name + ' · Color por confirmar' }));
      p.colors.forEach(function (c) {
        orderProducts.push(Object.assign({}, p, { id: p.id + '::' + c, baseId: p.id, name: p.name + ' · ' + c, image: (p.colorImages && p.colorImages[c]) || p.image }));
      });
    } else orderProducts.push(p);
  });
  function byId(id) { for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i]; return null; }

  // ---------- utilidades ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(name, size, stroke, cls) {
    size = size || 20;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (stroke || 2) + '" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-' + name + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function hydrateIcons(root) {
    $$('i[data-icon]', root).forEach(function (el) {
      var t = document.createElement('span');
      t.innerHTML = icon(el.getAttribute('data-icon'), +el.getAttribute('data-size') || 20, el.getAttribute('data-stroke'), el.className);
      el.replaceWith(t.firstChild);
    });
  }
  function price(v) { return v === null ? 'Precio por confirmar' : '$ ' + new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(v); }
  function wa(text) { var d = C.whatsapp.replace(/\D/g, ''); return /^[1-9]\d{7,14}$/.test(d) ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(text) : null; }
  var advisorUrl = wa('Hola, AirPods Oriente. Vengo de la tienda en línea y quisiera hablar con un asesor.');
  function track(n, d) { if (window.orienteTrack) window.orienteTrack(n, d); }
  function itemData(p, q) { return { item_id: p.baseId || p.id, item_name: p.name, price: p.price || 0, quantity: q || 1 }; }

  // ---------- estado ----------
  var state = { category: 'Todos', query: '', bag: {}, name: '', detail: null, color: '', drawer: false, discount: '', discountMsg: '' };
  try {
    var saved = JSON.parse(localStorage.getItem('oriente-selection') || '{}');
    Object.keys(saved).forEach(function (k) {
      var p = orderProducts.find(function (x) { return x.id === k; });
      if (p && !p.soldOut && typeof saved[k] === 'number' && saved[k] > 0) state.bag[k] = Math.min(99, Math.floor(saved[k]));
    });
  } catch (e) {}
  function saveBag() { try { localStorage.setItem('oriente-selection', JSON.stringify(state.bag)); } catch (e) {} }
  function count() { return Object.keys(state.bag).reduce(function (a, k) { return a + state.bag[k]; }, 0); }
  function selected() { return orderProducts.filter(function (p) { return state.bag[p.id]; }); }
  function totals() {
    var items = selected();
    return {
      subtotal: items.reduce(function (s, p) { return s + (p.price || 0) * state.bag[p.id]; }, 0),
      pending: items.some(function (p) { return p.price === null; })
    };
  }
  function shipping(sub) { var a = Math.max(0, sub); return { eligible: a >= FREE, remaining: Math.max(0, FREE - a), percent: Math.min(100, a / FREE * 100) }; }

  // ---------- toast ----------
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.innerHTML = icon('check', 17) + esc(msg);
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  // ---------- catálogo ----------
  function picture(p, color) {
    var img = (color && p.colorImages && p.colorImages[color]) || p.image;
    return img ? '<img src="' + esc(img) + '" alt="' + esc(p.name + (color ? ' · ' + color : '')) + '" loading="lazy" width="600" height="600">'
      : '<div class="photo-pending">' + icon('headphones', 50, 1) + '<span>Fotografía por confirmar</span></div>';
  }
  function card(p) {
    return '<article class="product-card">' +
      '<button class="product-photo" data-detail="' + esc(p.id) + '" aria-label="Ver ' + esc(p.name) + '">' + picture(p) +
      (p.soldOut ? '<span class="sold-out-stamp">Agotado</span>' : '') + '<span class="photo-more">' + icon('plus', 18) + '</span></button>' +
      '<div class="product-info"><span class="product-category">' + esc(p.category) + '</span>' +
      (p.colors ? '<small class="available-colors">' + esc(p.colors.join(' · ')) + '</small>' : '') +
      '<button class="product-name" data-detail="' + esc(p.id) + '">' + esc(p.name) + '</button>' +
      '<div class="product-bottom"><span class="' + (p.price === null || p.soldOut ? 'pending-price unconfirmed' : 'pending-price') + '">' + (p.soldOut ? 'Agotado' : price(p.price)) + '</span>' +
      (p.soldOut
        ? '<button class="add-small notify" data-detail="' + esc(p.id) + '" aria-label="Avísame cuando llegue ' + esc(p.name) + '">' + icon('bell', 18) + '</button>'
        : '<button class="add-small" data-add="' + esc(p.id) + '" aria-label="Añadir ' + esc(p.name) + '">' + icon('plus', 18) + '</button>') +
      '</div></div></article>';
  }
  function renderTabs() {
    $('#tabs').innerHTML = ['Todos'].concat(CATS).map(function (c) {
      return '<button class="' + (state.category === c ? 'active' : '') + '" aria-pressed="' + (state.category === c) + '" data-tab="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
  }
  function renderCatalog() {
    var q = state.query.toLowerCase();
    var list = products.filter(function (p) { return !p.seasonal && (state.category === 'Todos' || p.category === state.category) && p.name.toLowerCase().indexOf(q) >= 0; });
    $('#product-grid').innerHTML = list.map(card).join('');
    $('#results-count').textContent = list.length + ' ' + (list.length === 1 ? 'producto' : 'productos');
    $('#empty-results').hidden = list.length > 0;
    $('#search-clear').hidden = !state.query;
    renderTabs();
  }
  function renderSeason() {
    $('#season-grid').innerHTML = products.filter(function (p) { return p.seasonal; }).map(function (p) {
      return '<article class="season-card"><button class="season-photo" data-detail="' + esc(p.id) + '" aria-label="Ver ' + esc(p.name) + '">' + picture(p) + '</button>' +
        '<div><span class="season-caption">SOLO EN DICIEMBRE</span><h3>' + esc(p.name) + '</h3><div class="season-bottom"><span>' + price(p.price) + '</span>' +
        '<button data-detail="' + esc(p.id) + '" aria-label="Ver detalles de ' + esc(p.name) + '">' + icon('arrow-up-right', 20) + '</button></div></div></article>';
    }).join('');
  }
  function browse(c) {
    state.category = c || 'Todos'; state.query = ''; $('#search').value = '';
    setMenu(false); renderCatalog();
    var el = document.getElementById('catalogo'); if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  // ---------- carrito ----------
  function updateBagCount() {
    var n = count(), el = $('#bag-count');
    el.textContent = n; el.hidden = n === 0;
    $('#bag-open').setAttribute('aria-label', 'Abrir selección, ' + n + ' productos');
  }
  function add(p, color) {
    if (p.soldOut) return;
    if (p.colors && !color) { openDetail(p); return; }
    var key = color ? p.id + '::' + color : p.id;
    state.bag[key] = Math.min(99, (state.bag[key] || 0) + 1);
    saveBag(); updateBagCount(); toast('Añadido a tu selección');
    track('add_to_cart', { value: p.price || 0, items: [itemData(p)] });
    if (state.drawer) renderDrawer();
  }
  function change(id, d) {
    state.bag[id] = Math.min(99, (state.bag[id] || 0) + d);
    if (state.bag[id] <= 0) delete state.bag[id];
    saveBag(); updateBagCount(); renderDrawer();
  }
  function orderMessage() {
    var items = selected(), t = totals(), s = shipping(t.subtotal);
    return 'Hola, AirPods Oriente. Mi nombre es ' + (state.name.trim() || '(nombre pendiente)') + '. Quisiera hacer este pedido:\n\n' +
      items.map(function (p) { var q = state.bag[p.id]; return '• ' + q + ' × ' + p.name + ' — ' + price(p.price) + (p.price !== null ? ' c/u = ' + price(p.price * q) : ''); }).join('\n') +
      '\n\n' + (t.pending ? 'Subtotal parcial (productos con precio)' : 'Subtotal de productos') + ': ' + price(t.subtotal) +
      (t.pending ? '\nHay productos por cotizar que no están incluidos en el subtotal.' : '') +
      '\nEnvío: ' + (s.eligible ? 'gratis (compra desde ' + price(FREE).replace('$ ', '$') + ').' : 'costo por confirmar. Faltan ' + price(s.remaining) + ' para envío gratis.') +
      '\n\nPor favor, confirmen disponibilidad y coordinemos el pago y la entrega.';
  }
  function renderDrawer() {
    var root = $('#drawer-root');
    if (!state.drawer) { root.innerHTML = ''; syncOverlay(); return; }
    var n = count(), items = selected(), t = totals(), s = shipping(t.subtotal);
    var body;
    if (!n) {
      body = '<div class="empty-bag">' + icon('shopping-bag', 48, 1) + '<h3>Tu próxima conexión<br>empieza aquí.</h3><p>Añade los productos que te interesan<br>y prepara tu consulta.</p><button class="button black" data-browse="Todos">Explorar la tienda ' + icon('arrow-right', 17) + '</button></div>';
    } else {
      body = '<div class="bag-items">' + items.map(function (p) {
        var q = state.bag[p.id];
        return '<div class="bag-item">' + picture(p) + '<div><h3>' + esc(p.name) + '</h3><p>' + price(p.price) + (p.price !== null ? ' c/u' : '') + '</p>' +
          '<p class="line-total">' + (p.price !== null ? price(p.price * q) : 'Por cotizar') + '</p>' +
          '<div class="qty"><button data-qty="-1" data-id="' + esc(p.id) + '" aria-label="Restar ' + esc(p.name) + '">' + icon('minus', 13) + '</button><span>' + q + '</span>' +
          '<button data-qty="1" data-id="' + esc(p.id) + '" aria-label="Sumar ' + esc(p.name) + '"' + (q >= 99 ? ' disabled' : '') + '>' + icon('plus', 13) + '</button></div></div>' +
          '<button class="remove" data-remove="' + esc(p.id) + '" aria-label="Eliminar ' + esc(p.name) + '">' + icon('x', 16) + '</button></div>';
      }).join('') + '</div>' +
        '<div class="bag-checkout"><div class="order-subtotal"><span>' + (t.pending ? 'Subtotal parcial' : 'Subtotal de productos') + '</span><strong>' + price(t.subtotal) + '</strong></div>' +
        (t.pending ? '<p class="pending-total-note">Los productos con precio por confirmar no están incluidos en este subtotal.</p>' : '') +
        '<section class="shipping-progress" aria-label="Progreso para envío gratis"><p role="status" aria-live="polite">' + (s.eligible ? '¡Ya tienes envío gratis!' : 'Te faltan <strong>' + price(s.remaining) + '</strong> para tener envío gratis.') + '</p>' +
        '<div class="shipping-track" role="progressbar" aria-label="Monto para envío gratis" aria-valuemin="0" aria-valuemax="' + FREE + '" aria-valuenow="' + Math.min(t.subtotal, FREE) + '"><span style="width:' + s.percent + '%"></span></div>' +
        '<small>Envío gratis desde ' + price(FREE).replace('$ ', '$') + ' en productos con precio confirmado.</small></section>' +
        '<div class="discount-field"><label for="discount-code">Código de descuento</label><form id="discount-form"><input id="discount-code" placeholder="Ingresa tu código" maxlength="40" autocomplete="off" aria-describedby="discount-feedback" value="' + esc(state.discount) + '"><button type="submit">Aplicar</button></form><p id="discount-feedback" role="status" aria-live="polite">' + esc(state.discountMsg) + '</p></div>' +
        '<p class="shipping-note">' + (s.eligible ? 'Envío: gratis.' : 'Envío: costo por confirmar según destino.') + '</p>' +
        '<h3>Finaliza tu pedido</h3><p>Solo necesitamos tu nombre. El pago y la entrega los coordinamos contigo.</p><p><a href="/entregas-y-garantias/">Entregas y garantías</a></p>' +
        '<form id="order-form"><div class="customer-fields name-only"><label for="order-name">Tu nombre<input id="order-name" required pattern=".*\\S.*" maxlength="100" autocomplete="name" placeholder="¿Cómo te llamas?" value="' + esc(state.name) + '"></label></div>' +
        '<button type="submit" class="button black copy-button">' + icon('message-circle', 18) + ' Enviar pedido por WhatsApp</button></form>' +
        '<details class="summary-preview"><summary>Ver resumen del pedido ' + icon('chevron-down', 15) + '</summary><textarea readonly aria-label="Resumen del pedido" id="order-summary"></textarea>' +
        '<button class="text-link" id="copy-order">' + icon('copy', 16) + ' Copiar pedido</button></details>' +
        '<small class="privacy-note">Usaremos estos datos para coordinar tu pedido. Se compartirán con la tienda cuando envíes el mensaje; no se realiza ningún cobro en esta página.</small></div>';
    }
    root.innerHTML = '<div class="drawer-backdrop" data-close-drawer><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="selection-title">' +
      '<div class="drawer-head"><div><span class="eyebrow">TUS FAVORITOS</span><h2 id="selection-title">Mi selección <span>(' + n + ')</span></h2></div>' +
      '<button class="icon-button" data-close-drawer-btn aria-label="Cerrar selección">' + icon('x', 22) + '</button></div>' + body + '</aside></div>';
    var sum = $('#order-summary'); if (sum) sum.value = orderMessage();
    syncOverlay();
  }
  function openDrawer() { state.drawer = true; closeDetail(true); renderDrawer(); var b = $('[data-close-drawer-btn]'); if (b) b.focus(); }
  function closeDrawer() { state.drawer = false; renderDrawer(); }

  // ---------- ficha de producto ----------
  function openDetail(p) {
    state.detail = p; state.color = '';
    renderDetail();
    track('view_item', { value: p.price || 0, items: [itemData(p)] });
    var c = $('.product-modal .close'); if (c) c.focus();
  }
  function closeDetail(silent) { state.detail = null; $('#modal-root').innerHTML = ''; if (!silent) syncOverlay(); }
  function renderDetail() {
    var p = state.detail; if (!p) return;
    var needsColor = p.colors && !state.color;
    var notify = wa('Hola, AirPods Oriente. Quiero que me avisen cuando llegue: ' + p.name + '.');
    var action = p.soldOut
      ? (notify ? '<a class="button black" href="' + esc(notify) + '" data-contact>' + icon('bell', 18) + ' Avísame cuando llegue</a>' : '')
      : '<button class="button black" id="detail-add"' + (needsColor ? ' disabled' : '') + '>Añadir a mi selección ' + icon('plus', 18) + '</button>';
    $('#modal-root').innerHTML = '<div class="modal-backdrop" data-close-modal><section class="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title">' +
      '<button class="close" data-close-modal-btn aria-label="Cerrar producto">' + icon('x', 21) + '</button>' +
      '<div class="modal-image">' + picture(p, state.color) + (p.soldOut ? '<span class="sold-out-stamp">Agotado</span>' : '') + (p.imageNote ? '<small class="image-reference">' + esc(p.imageNote) + '</small>' : '') + '</div>' +
      '<div class="modal-info"><span class="eyebrow">' + (p.seasonal ? 'ESPECIAL DICIEMBRE' : esc(p.category.toUpperCase())) + '</span><h2 id="product-title">' + esc(p.name) + '</h2>' +
      '<p>' + esc(DESC[p.id] || '') + '</p>' +
      '<div class="detail-price">' + (p.soldOut ? 'Agotado' : price(p.price)) + '<small>' + (p.soldOut ? 'Escríbenos y te avisamos cuando vuelva.' : p.price === null ? 'Consulta el precio de esta referencia.' : 'Precio por unidad · COP') + '</small></div>' +
      (p.colors ? '<fieldset class="color-options"><legend>Elige tu color</legend>' + p.colors.map(function (c) { return '<button type="button" data-color="' + esc(c) + '" aria-pressed="' + (state.color === c) + '">' + esc(c) + '</button>'; }).join('') + '</fieldset>' : '') +
      action +
      '<button class="text-link view-bag" data-open-bag>Ver mi selección ' + icon('arrow-right', 16) + '</button>' +
      '<ul class="detail-facts">' +
      '<li>' + icon('shield-check', 17) + '<span><strong>1 año de garantía</strong> desde que lo recibes. <a href="/entregas-y-garantias/">Ver condiciones</a></span></li>' +
      '<li>' + icon('truck', 17) + '<span><strong>Entrega en 3 días hábiles</strong> después del pago. Envío gratis desde ' + price(FREE).replace('$ ', '$') + '.</span></li>' +
      '<li>' + icon('package', 17) + '<span><strong>Referencia de terceros:</strong> no es un producto original Apple. Pregunta si esta referencia es calidad 1.1 y qué incluye la caja.</span></li>' +
      '</ul></div></section></div>';
    syncOverlay();
  }

  // ---------- overlays ----------
  function syncOverlay() {
    var open = !!(state.detail || state.drawer);
    document.body.style.overflow = open ? 'hidden' : '';
    $('#whatsapp-float').hidden = open;
  }
  function setMenu(open) {
    $('#mobile-nav').hidden = !open;
    var b = $('#menu-toggle');
    b.setAttribute('aria-expanded', String(open));
    b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    b.innerHTML = icon(open ? 'x' : 'menu', 22);
  }

  // ---------- asistente ----------
  function clean(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function search(question) {
    var q = clean(question);
    if (/original|replica|autentic|1\.1/.test(q)) return { text: 'La tienda maneja referencias de terceros. Las de calidad 1.1 no son originales Apple. Puedes consultar la procedencia de la referencia que te interesa.', contact: true };
    if (/envio|entrega|domicilio|llega/.test(q)) return { text: 'Despachamos desde Marinilla y hacemos envíos en Colombia. Entregamos dentro de los tres días hábiles siguientes al pago. El envío es gratis en compras desde $150.000; si es menor, te confirmamos el costo antes de pagar.', contact: true };
    if (/pago|pagar|nequi|bancolombia|efectivo|contraentrega/.test(q)) return { text: 'Puedes pagar por transferencia Bancolombia, Nequi o llave Bre-B. En el Oriente Antioqueño también puedes pagar en efectivo al recibir, si lo acuerdas antes con la tienda.', contact: true };
    if (/garantia|devolucion|asesor|persona|compatible|compatibilidad|disponib|stock/.test(q)) return { text: 'Un asesor puede confirmar estos detalles para tu referencia. Dile qué producto te interesa y, si preguntas por compatibilidad, qué equipo usas.', contact: true };
    if (/pedido|comprar/.test(q)) return { text: 'Abre la ficha del producto, añádelo a tu selección y revisa las cantidades en la bolsa. Al finalizar, escribe tu nombre para preparar el resumen y coordinar el pedido con la tienda.', contact: true };
    var amount = q.match(/(?:\$\s*|hasta\s+|menos de\s+|presupuesto de\s+|de\s+)?(\d{1,3}(?:[.,]\d{3})+|\d{4,6}|\d{1,3}\s*(?:mil|k)\b)/);
    var limit = amount ? Number(amount[1].replace(/mil|k|\s|[.,]/g, '')) * (/mil|k/.test(amount[1]) ? 1000 : 1) : null;
    var query = amount ? q.replace(amount[0], ' ') : q;
    var words = query.replace(/audifonos?|auriculares?/g, 'audio').replace(/relojes?/g, 'reloj').replace(/power bank/g, 'powerbank').match(/[a-z0-9]+/g) || [];
    var stop = ['de', 'para', 'en', 'la', 'el', 'un', 'y', 'por', 'a', 'con'];
    var ranked = products.map(function (p) {
      var tokens = clean(p.name + ' ' + p.category + ' ' + (p.seasonal ? 'combo diciembre regalos regalo' : '')).match(/[a-z0-9]+/g) || [];
      var score = words.filter(function (w) { return stop.indexOf(w) < 0 && tokens.some(function (t) { return t === w || (w === 'reloj' && t === 'relojes'); }); }).length;
      return { p: p, score: score };
    });
    var best = Math.max.apply(null, ranked.map(function (r) { return r.score; }));
    var items = ranked.filter(function (r) { return (best ? r.score === best : limit !== null || /catalogo|productos|precios/.test(q)) && (limit === null || (r.p.price !== null && r.p.price <= limit)); })
      .map(function (r) { return r.p; }).sort(function (a, b) { return (a.price === null ? Infinity : a.price) - (b.price === null ? Infinity : b.price); });
    if (items.length) return { text: limit !== null ? 'Estas opciones entran en tu presupuesto por unidad. Toca una para ver su ficha.' : 'Toca una referencia para ver los detalles y añadirla a tu selección.', items: items };
    return { text: limit !== null ? 'No encontré coincidencias dentro de ese presupuesto. Prueba otro monto o consulta con la tienda.' : 'Puedo buscar una referencia, mostrar opciones por presupuesto o ayudarte con envíos y pedidos. También puedes hablar con la tienda.', contact: true };
  }
  function line(p) { return p.name + ' · ' + (p.soldOut ? 'Agotado' : price(p.price)) + '. ' + (DESC[p.id] || ''); }
  function reply(question, previous) {
    var q = clean(question).replace(/[¿?¡!]/g, '').trim();
    if (/^(hola|buenas|buenos dias|ayuda)$/.test(q)) return { text: '¡Hola! ¿Buscas audio, carga o un regalo? También puedo comparar dos referencias, buscar por presupuesto o explicarte cómo pedir.' };
    if (/ubicacion|ubicados|donde estan|donde quedan/.test(q)) return { text: 'Estamos en Marinilla, Antioquia. Para coordinar una entrega, indícale tu municipio al equipo.', contact: true };
    if (/horario|abren|cierran/.test(q)) return { text: 'Respondemos por WhatsApp. Escríbenos y te atendemos lo antes posible.', contact: true };
    if (/garantia|devolucion|reclamo/.test(q)) return { text: 'La garantía dura un año desde la entrega. Para revisar tu caso, cuéntale al equipo qué referencia compraste, cuándo la recibiste y qué ocurrió. Te indicarán cómo continuar.', contact: true };
    if (/compar|diferencia| versus | vs /.test(q)) {
      var parts = q.replace(/^.*?(?:compara(?:r|me)?|diferencias? entre)\s*/, '').split(/\s+(?:y|con|versus|vs\.?|o)\s+/);
      var pair = parts.length === 2 ? parts.map(function (part) { var r = search(part).items; return r && r.length === 1 ? r[0] : null; }).filter(Boolean) : previous;
      if (pair.length !== 2 || pair[0].id === pair[1].id) return { text: '¿Cuáles dos referencias quieres comparar? Por ejemplo, escribe «compara Pro 2 y Serie 4».' };
      var a = pair[0], b = pair[1];
      var gap = a.price !== null && b.price !== null ? Math.abs(a.price - b.price) : null;
      var delta = gap === null ? 'Hay un precio por confirmar.' : gap === 0 ? 'Tienen el mismo precio.' : 'La diferencia es de ' + price(gap) + '.';
      return { text: pair.map(line).join('\n\n') + '\n\n' + delta, items: pair };
    }
    if (/barat|economic|menor precio/.test(q)) {
      var named = search(q).items;
      var options = ((named && named.length) ? named : previous.length ? previous : products).filter(function (p) { return p.price !== null; }).sort(function (x, y) { return x.price - y.price; });
      if (options.length) return { text: 'La opción de menor precio entre esas referencias es ' + options[0].name + ', por ' + price(options[0].price) + '.', items: options.slice(0, 1) };
    }
    var place = q.match(/(?:primer[oa]?|segund[oa]|tercer[oa]?|ultim[oa])/);
    if (previous.length && (place || /mas detalles|cuentame mas|que incluye|como es/.test(q)) && !/pro|serie|generacion/.test(q)) {
      var index = place ? (/primer/.test(place[0]) ? 0 : /segund/.test(place[0]) ? 1 : /tercer/.test(place[0]) ? 2 : previous.length - 1) : 0;
      if ((!place && previous.length > 1) || !previous[index]) return { text: '¿De cuál referencia quieres detalles? Escríbeme su nombre.', items: previous };
      return { text: line(previous[index]), items: [previous[index]] };
    }
    var result = search(q);
    if (result.items && result.items.length === 1) return { text: line(result.items[0]), items: result.items, contact: result.contact };
    return result;
  }
  var chatHistory = [];
  function ask(text) {
    text = text.trim(); if (!text) return;
    var prev = [];
    for (var i = chatHistory.length - 1; i >= 0; i--) if (chatHistory[i].items && chatHistory[i].items.length) { prev = chatHistory[i].items; break; }
    var r = reply(text, prev); chatHistory.push(r);
    var log = $('#chat-log'), box = document.createElement('div');
    var html = '<p class="chat-question"></p><p style="white-space:pre-line"></p>';
    (r.items || []).forEach(function (p) { html += '<button class="chat-result" data-chat-product="' + esc(p.id) + '">' + esc(p.name + ' · ' + (p.soldOut ? 'Agotado' : price(p.price))) + '</button>'; });
    if (r.contact && advisorUrl) html += '<a href="' + esc(advisorUrl) + '" target="_blank" rel="noopener noreferrer" data-contact>Hablar con la tienda por WhatsApp ↗</a>';
    box.innerHTML = html;
    box.querySelector('.chat-question').textContent = text;
    box.querySelectorAll('p')[1].textContent = r.text;
    log.appendChild(box);
    $('#chat-input').value = ''; $('#chat-send').disabled = true;
    requestAnimationFrame(function () { var sc = $('#chat-scroll'); sc.scrollTop = sc.scrollHeight; });
  }

  // ---------- eventos ----------
  document.addEventListener('click', function (e) {
    var t = e.target;
    var el;
    if ((el = t.closest('[data-browse]'))) { e.preventDefault(); closeDrawer(); browse(el.getAttribute('data-browse')); return; }
    if ((el = t.closest('[data-tab]'))) { state.category = el.getAttribute('data-tab'); renderCatalog(); return; }
    if ((el = t.closest('[data-add]'))) { add(byId(el.getAttribute('data-add'))); return; }
    if ((el = t.closest('[data-detail]'))) { openDetail(byId(el.getAttribute('data-detail'))); return; }
    if ((el = t.closest('[data-color]'))) { state.color = el.getAttribute('data-color'); renderDetail(); return; }
    if (t.closest('#detail-add')) { add(state.detail, state.color); return; }
    if (t.closest('[data-open-bag]') || t.closest('#bag-open')) { openDrawer(); return; }
    if (t.closest('[data-close-modal-btn]') || (t.matches && t.matches('[data-close-modal]'))) { closeDetail(); return; }
    if (t.closest('[data-close-drawer-btn]') || (t.matches && t.matches('[data-close-drawer]'))) { closeDrawer(); return; }
    if ((el = t.closest('[data-qty]'))) { change(el.getAttribute('data-id'), +el.getAttribute('data-qty')); return; }
    if ((el = t.closest('[data-remove]'))) { delete state.bag[el.getAttribute('data-remove')]; saveBag(); updateBagCount(); renderDrawer(); return; }
    if (t.closest('#copy-order')) {
      var msg = orderMessage();
      var done = function () { var b = $('#copy-order'); if (b) b.innerHTML = icon('check', 16) + ' Pedido copiado'; };
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(done, function () { toast('Selecciona y copia el resumen de abajo.'); });
      return;
    }
    if ((el = t.closest('[data-chat-product]'))) { $('#shop-chat').close(); openDetail(byId(el.getAttribute('data-chat-product'))); return; }
    if ((el = t.closest('[data-ask]'))) { ask(el.textContent); return; }
    if (t.closest('#chat-open')) { $('#shop-chat').showModal(); setTimeout(function () { $('#chat-input').focus(); }, 50); return; }
    if (t.closest('#chat-close')) { $('#shop-chat').close(); return; }
    if (t.closest('#search-open')) { browse('Todos'); setTimeout(function () { $('#search').focus(); }, 400); return; }
    if (t.closest('#search-clear')) { state.query = ''; $('#search').value = ''; renderCatalog(); return; }
    if (t.closest('#reset-filters')) { state.query = ''; state.category = 'Todos'; $('#search').value = ''; renderCatalog(); return; }
    if (t.closest('#menu-toggle')) { setMenu($('#mobile-nav').hidden); return; }
    if (t.closest('[data-close-menu]')) { setMenu(false); return; }
    if (t.closest('[data-contact]') || t.closest('[data-advisor]')) { track('contact', {}); }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'search') { state.query = e.target.value; renderCatalog(); }
    if (e.target.id === 'order-name') { state.name = e.target.value; var s = $('#order-summary'); if (s) s.value = orderMessage(); }
    if (e.target.id === 'discount-code') { state.discount = e.target.value; state.discountMsg = ''; var f = $('#discount-feedback'); if (f) f.textContent = ''; }
    if (e.target.id === 'chat-input') { $('#chat-send').disabled = !e.target.value.trim(); }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.id === 'chat-form') { e.preventDefault(); ask($('#chat-input').value); }
    if (f.id === 'discount-form') {
      e.preventDefault();
      state.discountMsg = state.discount.trim() ? 'Este código no está activo. No se aplicó ningún descuento.' : 'Escribe un código para consultarlo.';
      $('#discount-feedback').textContent = state.discountMsg;
    }
    if (f.id === 'order-form') {
      e.preventDefault();
      if (!state.name.trim()) return;
      var items = selected(), t = totals();
      track('begin_checkout', { value: t.subtotal, items: items.map(function (p) { return itemData(p, state.bag[p.id]); }) });
      var url = wa(orderMessage());
      if (url) window.location.assign(url);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (state.detail) closeDetail(); else if (state.drawer) closeDrawer(); setMenu(false); }
  });

  // ---------- inicio ----------
  $$('[data-advisor]').forEach(function (a) { if (advisorUrl) a.href = advisorUrl; });
  $$('[data-instagram]').forEach(function (a) { a.href = C.instagram; });
  if (C.tiktok) $$('[data-tiktok]').forEach(function (a) { a.href = C.tiktok; a.hidden = false; });
  $('#year').textContent = new Date().getFullYear();
  hydrateIcons(document);
  renderCatalog(); renderSeason(); updateBagCount();
})();
