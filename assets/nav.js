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
