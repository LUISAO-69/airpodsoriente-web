/* Animación de producto: al pasar el mouse o poner el dedo, la pieza se levanta y queda flotando.
   Cada foto está separada en capas en /products/anim/. Solo se descargan al primer contacto.
   Pieza: [archivo, [x, y, ancho, alto] en % de la foto, mover x %, mover y %, giro, retraso ms] */
(function () {
  'use strict';
  var LAYERS = {
    'pro2': {"i":[["pro2-l",[19.58,30.83,29.58,37.5],-1.5,-20,-7,0],["pro2-r",[50.83,30.83,29.58,37.5],1.5,-20,7,90]],"f":["pro2-front",[17.08,46.25,65.83,10.0]]},
    'pro3': {"i":[["pro3-l",[8.75,50.0,15.83,18.33],-1,-11.5,-7,0],["pro3-r",[23.33,50.0,17.5,18.33],1,-11.5,7,90]],"f":["pro3-front",[8.33,56.25,32.5,8.75]]},
    'serie3': {"i":[["serie3-l",[33.33,59.17,15.0,20.83],-2.5,-11.5,-7,0],["serie3-r",[51.67,59.17,15.0,20.83],2.5,-11.5,7,90]],"f":["serie3-front",[33.33,67.08,33.75,7.92]]},
    'serie4': {"i":[["serie4-l",[22.5,68.33,14.58,23.33],31,-43,-4,0],["serie4-r",[40.42,68.75,15.0,22.92],31,-43,4,90]]},
    'adaptador20': {"i":[["adaptador20-a",[10.83,35.83,34.17,50.42],-3,-11,-5,0]]},
    'cargador35': {"i":[["cargador35-a",[14.17,58.33,24.58,33.33],-2,-15,-5,0]]},
    'cable-lightning': {"i":[["cable-lightning-a",[4.17,38.75,39.58,40.42],-1,-12,-14,0]]},
    'battery': {"i":[["battery-a",[7.5,20.42,28.75,55.83],-1,-11,-5,0]]},
    'magsafe': {"i":[["magsafe-a",[47.5,32.92,43.33,55.83],1,-11,4,0]]},
    'cable17': {"i":[["cable17-a",[33.33,62.08,54.58,32.08],1,-10,5,0]]},
    'cargador25': {"i":[["cargador25-a",[60.42,34.17,23.33,38.75],1,-13,5,0]]},
    'lightning-audio': {"i":[["lightning-audio-a",[35.0,12.92,55.0,75.42],1,-9,3,0]]},
    'm15': {"i":[["m15-a",[16.25,4.58,60.0,89.58],0,-5,-5,0]]},
    'cable15': {"i":[["cable15-a",[19.17,3.75,61.67,91.67],0,-4,-4,0]]},
    'x8': {"i":[["x8-a",[5.0,13.75,91.25,71.25],0,-5,5,0]]},
    'v59': {"i":[["v59-w",[1.67,15.42,97.08,22.5],0,-8,-2,0],["v59-b",[2.08,36.25,17.08,52.08],-1,1,-5,60],["v59-c",[15.83,47.92,15.0,37.5],-0.5,4,4,120],["v59-d",[28.75,38.75,36.67,34.17],0,2,3,160],["v59-e",[62.92,36.25,35.83,50.0],1,3,4,100]]},
    'max-negro': {"i":[["max-negro-a",[7.92,4.58,84.17,87.5],0,-5,-4,0]]},
    'max-plateado': {"i":[["max-plateado-a",[7.92,4.58,84.17,87.5],0,-5,-4,0]]},
    'max-lila': {"i":[["max-lila-a",[7.92,4.58,84.17,87.5],0,-5,-4,0]]},
    'max-rosado': {"i":[["max-rosado-a",[7.92,4.58,84.17,87.5],0,-5,-4,0]]}
  };
  var DIR = '/products/anim/', V = '?v=20261216d';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var HOSTS = '.product-photo,.season-photo,.modal-image';

  function keyOf(img) {
    var m = /studio-(.+?)(-v\d+)?\.webp/.exec(img.getAttribute('src') || '');
    var k = m ? m[1].replace('cargador25-lightning', 'cargador25') : '';
    return LAYERS[k] ? k : '';
  }

  function layer(cls, name, box, ms) {
    var el = document.createElement('div'), im = new Image();
    el.className = cls;
    if (box) el.style.cssText = 'left:' + box[0] + '%;top:' + box[1] + '%;width:' + box[2] + '%;height:' + box[3] + '%';
    im.alt = '';
    im.draggable = false;
    im.src = DIR + name + '.webp' + V;
    if (ms) im.style.animationDelay = (700 + ms) + 'ms';
    el.appendChild(im);
    return el;
  }

  function build(host, img, key) {
    var d = LAYERS[key], s = document.createElement('div');
    s.className = 'lift';
    s.setAttribute('aria-hidden', 'true');
    s.appendChild(layer('lift-base', key + '-base'));
    d.i.forEach(function (p) {
      var el = layer('lift-item', p[0], p[1], p[5] + 1);
      // el porcentaje de translate es relativo a la pieza, no a la foto
      el.style.setProperty('--to', 'translate(' + (p[2] / p[1][2] * 100).toFixed(1) + '%,' + (p[3] / p[1][3] * 100).toFixed(1) + '%) rotate(' + p[4] + 'deg)' + (p[1][3] > 70 ? ' scale(.92)' : ''));
      el.style.setProperty('--wait', (130 + p[5]) + 'ms');
      s.appendChild(el);
    });
    if (d.f) s.appendChild(layer('lift-front', d.f[0], d.f[1]));
    host.appendChild(s);
    host.classList.add('has-lift');
    s.ready = Promise.all([].map.call(s.querySelectorAll('img'), function (i) { return i.decode(); }));
    s.ready.catch(function () { s.remove(); host.classList.remove('has-lift', 'lift-on', 'lift-up'); });
    return s;
  }

  function play(host, ms) {
    var img = host.querySelector(':scope > img'), key = img && keyOf(img);
    if (!key) return;
    clearTimeout(host.liftTimer);
    host.liftWant = true;
    var s = host.querySelector('.lift') || build(host, img, key);
    var side = Math.min(img.offsetWidth, img.offsetHeight);
    s.style.width = s.style.height = side + 'px';
    s.style.left = img.offsetLeft + (img.offsetWidth - side) / 2 + 'px';
    s.style.top = img.offsetTop + (img.offsetHeight - side) / 2 + 'px';
    s.ready.then(function () {
      if (!host.liftWant) return;
      host.classList.add('lift-on');
      void s.offsetWidth;
      host.classList.add('lift-up');
      if (ms) { clearTimeout(host.liftTimer); host.liftTimer = setTimeout(function () { stop(host); }, ms); }
    }, function () {});
  }

  function stop(host) {
    host.liftWant = false;
    clearTimeout(host.liftTimer);
    if (!host.classList.contains('lift-on')) return;
    host.classList.remove('lift-up');
    host.liftTimer = setTimeout(function () { host.classList.remove('lift-on'); }, 620);
  }

  function hostOf(e) { return e.target.closest ? e.target.closest(HOSTS) : null; }
  function crossed(e, h) { return h && !(e.relatedTarget && h.contains(e.relatedTarget)); }

  document.addEventListener('pointerover', function (e) {
    var h = hostOf(e);
    if (e.pointerType === 'mouse' && crossed(e, h)) play(h);
  });
  document.addEventListener('pointerout', function (e) {
    var h = hostOf(e);
    if (e.pointerType === 'mouse' && crossed(e, h)) stop(h);
  });
  // Dedo: arranca al tocar y sigue flotando un momento, sin frenar el scroll ni el toque que abre el producto
  document.addEventListener('pointerdown', function (e) {
    var h = hostOf(e);
    if (e.pointerType !== 'mouse' && h) play(h, 3600);
  }, { passive: true });
  document.addEventListener('focusin', function (e) {
    var h = hostOf(e);
    if (h && e.target.matches(':focus-visible')) play(h);
  });
  document.addEventListener('focusout', function (e) { var h = hostOf(e); if (h) stop(h); });

  // Al abrir un producto o cambiarle el color, se presenta una vez
  var root = document.getElementById('modal-root'), last = '';
  if (root) new MutationObserver(function () {
    var h = root.querySelector('.modal-image'), img = h && h.querySelector(':scope > img');
    var src = img ? img.getAttribute('src') : '';
    if (src === last) return;
    last = src;
    if (!src) return;
    var go = function () { setTimeout(function () { if (h.isConnected) play(h, 4200); }, 260); };
    if (img.complete) go(); else img.addEventListener('load', go, { once: true });
  }).observe(root, { childList: true, subtree: true });
})();
