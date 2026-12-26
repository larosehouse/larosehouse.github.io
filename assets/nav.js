/* NAV — زرار القائمة (الهامبرجر) */
(function () {
    var btn = document.querySelector('.hbtn--menu');
    var menu = document.getElementById('site-menu');
    if (!btn || !menu) { return; }

    function onKey(e) {
        if (e.key === 'Escape') { close(); btn.focus(); }
    }
    function onDoc(e) {
        if (!menu.contains(e.target) && !btn.contains(e.target)) { close(); }
    }
    function open() {
        menu.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        document.addEventListener('keydown', onKey);
        document.addEventListener('click', onDoc, true);
    }
    function close() {
        if (menu.hidden) { return; }
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('click', onDoc, true);
    }

    btn.addEventListener('click', function () {
        if (menu.hidden) { open(); } else { close(); }
    });
    menu.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (a) { close(); }
    });
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('resize', close);
})();

/* CONTACT — رقم الواتساب مكتوب كنص في الفوتر + لينكات المساعدة والخصوصية */
(function () {
    var wrap = document.querySelector('footer .wrap');
    if (!wrap) { return; }
    var brand = wrap.querySelector('.brand');
    var pre = brand ? (brand.getAttribute('href') || '').replace(/index\.html.*$/, '') : '';
    var en = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0;
    var num = '+20 11 4430 2173';
    var box = document.createElement('div');
    box.className = 'foot-contact';
    box.innerHTML =
        '<p class="foot-tel-label">' + (en ? 'Order or ask on WhatsApp' : 'اطلب أو اسأل على واتساب') + '</p>' +
        '<p class="foot-tel"><a href="https://wa.me/201144302173">' + num + '</a>' +
        '<button class="foot-copy" type="button">' + (en ? 'Copy' : 'نسخ') + '</button></p>' +
        '<p class="foot-links"><a href="' + pre + (en ? 'en/help.html' : 'help.html') + '">' + (en ? 'Contact & help' : 'تواصل ومساعدة') + '</a>' +
        '<span aria-hidden="true">·</span><a href="' + pre + (en ? 'en/privacy.html' : 'privacy.html') + '">' + (en ? 'Privacy policy' : 'سياسة الخصوصية') + '</a></p>';
    var fine = wrap.querySelector('.fine');
    if (fine) { wrap.insertBefore(box, fine); } else { wrap.appendChild(box); }
    var btn = box.querySelector('.foot-copy');
    btn.addEventListener('click', function () {
        var txt = '+201144302173';
        function done() { btn.textContent = en ? 'Copied ✓' : 'تم النسخ ✓'; window.setTimeout(function () { btn.textContent = en ? 'Copy' : 'نسخ'; }, 1800); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(done, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
            var t = document.createElement('textarea');
            t.value = txt; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
            document.body.appendChild(t); t.select();
            try { document.execCommand('copy'); done(); } catch (e) {}
            document.body.removeChild(t);
        }
    });
})();

/* SKELETON — هيكل بلمعة مكان الصورة لحد ما تتحمّل (معاينة) */
(function () {
    var css = ''
        + 'body{--skel-base:#f0ede8;--skel-hi:rgba(255,255,255,.85)}'
        + 'img.skel{background-color:var(--skel-base);'
        + 'background-image:linear-gradient(105deg,transparent 43%,var(--skel-hi) 50%,transparent 57%);'
        + 'background-size:200% 100%;background-repeat:no-repeat;background-position:120% 0;border-radius:inherit;'
        + 'animation:larose-shimmer 1.5s linear infinite}'
        + 'img.skel.is-loaded{animation:none;background-image:none;background-color:transparent}'
        + '@keyframes larose-shimmer{0%{background-position:110% 0}100%{background-position:-110% 0}}'
        + '@media (prefers-reduced-motion: reduce){img.skel{animation:none}}';
    var st = document.createElement('style');
    st.id = 'skel-style';
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);

    var skip = '.brand, .foot, .kthumbs, .dthumb, .ante-extra, .hlight-scroll, .foot-copy';
    var imgs = document.images;
    for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        if (im.closest && im.closest(skip)) { continue; }
        var w = parseInt(im.getAttribute('width') || '0', 10);
        if (w && w < 80) { continue; }
        im.classList.add('skel');
        if (im.complete && im.naturalWidth > 0) { im.classList.add('is-loaded'); continue; }
        (function (el) {
            function done() { el.classList.add('is-loaded'); }
            el.addEventListener('load', done, { once: true });
            el.addEventListener('error', done, { once: true });
        })(im);
    }
})();

/* THEME — دارك مود بيتبع سيستم الموبايل، وزرار في الهيدر يغيّره */
(function () {
    var root = document.documentElement;
    var KEY = 'larose-theme';
    var en = (root.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0;
    function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function save(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }
    function mode() { return root.getAttribute('data-theme') || 'system'; }
    function apply(m) {
        if (!m || m === 'system') { root.removeAttribute('data-theme'); } else { root.setAttribute('data-theme', m); }
    }
    function applySmooth(m) {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { apply(m); return; }
        if (document.startViewTransition) {
            try { document.startViewTransition(function () { apply(m); }); return; } catch (e) {}
        }
        root.classList.add('theme-anim');
        apply(m);
        window.clearTimeout(applySmooth._t);
        applySmooth._t = window.setTimeout(function () { root.classList.remove('theme-anim'); }, 520);
    }
    apply(stored());

    var ICON = {
        system: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
        dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.6 8.6 0 0 1 9.4 4 8.6 8.6 0 1 0 20 14.6z" fill="currentColor"/></svg>',
        light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></g></svg>'
    };
    var NAME = { system: en ? 'System theme' : 'وضع السيستم', dark: en ? 'Dark' : 'غامق', light: en ? 'Light' : 'فاتح' };

    var host = document.querySelector('.top-in');
    if (!host) { return; }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hbtn hbtn--theme';
    function paint() {
        var m = mode();
        btn.innerHTML = ICON[m];
        btn.setAttribute('aria-label', NAME[m]);
        btn.title = NAME[m];
        btn.setAttribute('aria-pressed', m === 'dark' ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
        var m = mode();
        var next = m === 'system' ? 'dark' : (m === 'dark' ? 'light' : 'system');
        applySmooth(next);
        save(next === 'system' ? null : next);
        paint();
    });
    paint();
    var menuBtn = document.querySelector('.hbtn--menu');
    if (menuBtn && menuBtn.parentNode) { menuBtn.parentNode.insertBefore(btn, menuBtn); } else { host.appendChild(btn); }
})();

/* COOK-PNG-START — صور أواني الطهي بقت شفافة (PNG) بدل خلفية بيضا (JPG) */
(function () {
  var names = ['aseel-black','aseel-blue','aseel-burgundy','aseel-mauve','aseel-olive',
    'photo-hook','photo-labana','rose-black','rose-blue','rose-burgundy','rose-mauve','rose-olive',
    'sawani-darkgreen','sawani-mauve','sawani-navy','sawani-olive',
    'tala-black','tala-blue','tala-burgundy','tala-mauve','tala-olive',
    'w-pan-black','w-pan-olive','w-pan-purple',
    'w-set-black','w-set-blue','w-set-burgundy','w-set-mauve'];
  var map = {};
  names.forEach(function (n) { map[n] = true; });

  function swap(img) {
    if (!img || img.getAttribute('data-cook-png')) { return; }
    var src = img.getAttribute('src') || '';
    var ds = img.getAttribute('data-src') || '';
    var use = src || ds;
    var m = use.match(/\/img\/cook\/([a-z0-9-]+)\.jpg(\?.*)?$/);
    if (!m || !map[m[1]]) { return; }
    var png = use.replace(/\.jpg(\?.*)?$/, '.png');
    img.setAttribute('data-cook-png', '1');
    var fallback = use;
    img.addEventListener('error', function () {
      img.removeAttribute('data-cook-png');
      if (img.getAttribute('src') !== fallback) { img.setAttribute('src', fallback); }
    }, { once: true });
    if (img.getAttribute('src')) { img.setAttribute('src', png); }
    if (ds) { img.setAttribute('data-src', ds.replace(/\.jpg(\?.*)?$/, '.png')); }
  }

  function run() {
    [].slice.call(document.querySelectorAll('img')).forEach(swap);
  }
  run();
  if (window.MutationObserver) {
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  }
})();
/* COOK-CARD-CSS — صورة المنتج تبان كاملة جوّه الكارت، مش مقصوصة */
(function () {
 var st = document.createElement('style');
 st.id = 'cook-card-css';
 st.textContent =
  '.pcard--cook .pgal-slide img{object-fit:contain !important;background:transparent !important;padding:9px;box-sizing:border-box;}' +
  '.pcard--cook .pgal-slide{background:transparent !important;}';
 (document.head || document.documentElement).appendChild(st);
})();
/* COOK-PNG-END */
