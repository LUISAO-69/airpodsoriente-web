/*
 * Aviso de privacidad y medición.
 * Google Analytics, Pixel de Meta y Pixel de TikTok solo se cargan si:
 *  1) su código está puesto en config.js, y
 *  2) el visitante tocó "Aceptar".
 */
(function () {
  var C = window.ORIENTE || {};
  var KEY = 'oriente-consent';
  var hasTrackers = !!(C.ga4 || C.metaPixel || C.tiktokPixel);
  var loaded = false;
  var queue = [];

  function get(k, store) { try { return (store || localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, store) { try { (store || localStorage).setItem(k, v); } catch (e) {} }

  function inject(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }

  function loadTrackers() {
    if (loaded || !hasTrackers) return;
    loaded = true;
    if (C.ga4) {
      inject('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4));
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', C.ga4, { anonymize_ip: true });
    }
    if (C.metaPixel) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', C.metaPixel);
      window.fbq('track', 'PageView');
    }
    if (C.tiktokPixel) {
      !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var i = 'https://analytics.tiktok.com/i18n/pixel/events.js'; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = i; ttq._t = ttq._t || {}; ttq._t[e] = +new Date(); var o = d.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = i + '?sdkid=' + e + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a); }; ttq.load(C.tiktokPixel); ttq.page(); }(window, document, 'ttq');
    }
    queue.splice(0).forEach(function (a) { send(a[0], a[1]); });
  }

  // Eventos de la tienda → nombres de cada plataforma
  var MAP = {
    view_item: { meta: 'ViewContent', tiktok: 'ViewContent' },
    add_to_cart: { meta: 'AddToCart', tiktok: 'AddToCart' },
    begin_checkout: { meta: 'InitiateCheckout', tiktok: 'InitiateCheckout' },
    contact: { meta: 'Contact', tiktok: 'Contact' }
  };
  function send(name, data) {
    data = data || {};
    var m = MAP[name] || {};
    if (window.gtag) window.gtag('event', name, { currency: 'COP', value: data.value || 0, items: data.items || [] });
    if (window.fbq && m.meta) window.fbq('track', m.meta, { currency: 'COP', value: data.value || 0, content_ids: (data.items || []).map(function (i) { return i.item_id; }) });
    if (window.ttq && m.tiktok) window.ttq.track(m.tiktok, { currency: 'COP', value: data.value || 0 });
  }

  window.orienteTrack = function (name, data) {
    if (!hasTrackers || get(KEY) !== 'si') return;
    if (!loaded) { queue.push([name, data]); return; }
    send(name, data);
  };

  window.orienteConsent = {
    hasTrackers: hasTrackers,
    status: function () { return get(KEY); },
    accept: function () { set(KEY, 'si'); loadTrackers(); },
    reject: function () { set(KEY, 'no'); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };

  if (get(KEY) === 'si') loadTrackers();

  // Aviso
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('consent');
    if (!box) return;
    var yes = document.getElementById('consent-yes');
    var no = document.getElementById('consent-no');
    var text = document.getElementById('consent-text');
    var pending;
    if (hasTrackers) {
      pending = !get(KEY);
      if (pending) {
        text.innerHTML = 'Recordamos tu selección en este dispositivo. ¿Nos dejas medir las visitas para mejorar la tienda? <a href="/cookies/">Cookies y medición</a>';
        yes.textContent = 'Aceptar';
        no.hidden = false;
      }
    } else {
      pending = get('oriente-storage-notice', sessionStorage) !== 'seen';
    }
    if (!pending) return;
    box.hidden = false;
    document.body.classList.add('has-consent');
    function close() { box.hidden = true; document.body.classList.remove('has-consent'); set('oriente-storage-notice', 'seen', sessionStorage); }
    yes.addEventListener('click', function () { if (hasTrackers) window.orienteConsent.accept(); close(); });
    no.addEventListener('click', function () { window.orienteConsent.reject(); close(); });
  });
})();
