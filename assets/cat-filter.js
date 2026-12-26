/* CAT-FILTER — صف الأقسام فوق صفحة المنتجات: الزبون بيشوف كل أقسام المحل
   ويدوس على اللي عايزه، فتظهر منتجات القسم ده بس. «الكل» بيرجّع كل حاجة. */
(function () {
    'use strict';
    var doc = document;
    var nav = document.querySelector('.cat-index');
    if (!nav) { return; }
    var secs = [].slice.call(document.querySelectorAll('#products .cat'));
    if (!secs.length) { return; }
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));

    var all = document.createElement('a');
    all.href = '#products';
    all.textContent = 'كل المنتجات';
    all.setAttribute('data-all', '1');
    nav.insertBefore(all, nav.firstChild);
    links.unshift(all);
    /* على الموبايل الصف بقى سطر بيتزحلق: نبدأه من أوله عشان «كل المنتجات» يبان */
    try { nav.scrollLeft = 0; } catch (err) {}

    function mark(id) {
        var onEl = null;
        links.forEach(function (a) {
            var on = id ? a.getAttribute('href') === '#' + id : a.hasAttribute('data-all');
            a.classList.toggle('is-on', on);
            if (on) { onEl = a; a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
        });
        reveal(onEl);
    }

    /* القسم النشط لو بره الشاشة، الشريط نفسه بيتزحلق عليه بنعومة لحد ما يبان */
    function reveal(a) {
        if (!a || !nav.scrollTo) { return; }
        var r = a.getBoundingClientRect();
        var nr = nav.getBoundingClientRect();
        if (!nr.width) { return; }
        var pad = 12;
        if (r.left >= nr.left + pad && r.right <= nr.right - pad) { return; }
        var left = nav.scrollLeft + (r.left - nr.left) - (nr.width - r.width) / 2;
        try { nav.scrollTo({ left: left, behavior: 'smooth' }); }
        catch (err) { nav.scrollLeft = left; }
    }
    function apply(id, push) {
        secs.forEach(function (s) { s.hidden = !!id && s.id !== id; });
        mark(id);
        if (push) {
            history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
        }
    }
    function fromHash() {
        var h = (location.hash || '').replace('#', '');
        return secs.some(function (s) { return s.id === h; }) ? h : '';
    }
    function top() {
        var box = document.getElementById('products') || nav;
        var off = headH() + nav.offsetHeight + 8;
        window.scrollTo({ top: box.getBoundingClientRect().top + window.pageYOffset - off, behavior: 'smooth' });
    }

    /* ---------- الشريط ثابت تحت الهيدر، والقسم اللي انت واقف عنده بيتعلّم لوحده ---------- */
    var head = doc.querySelector('header.top');
    function headH() { return head ? head.offsetHeight : 0; }
    function stick() { nav.style.top = headH() + 'px'; }
    stick();
    window.addEventListener('resize', stick);
    window.addEventListener('load', stick);
    window.addEventListener('orientationchange', stick);

    var spyId = null;
    var ticking = false;
    function onlyOne() { return secs.filter(function (s) { return !s.hidden; }).length === 1; }
    function spy() {
        ticking = false;
        if (onlyOne()) { return; }          /* فيه قسم مختار بالإيد: سيب اختياره زي ما هو */
        var line = headH() + nav.offsetHeight + 28;
        var cur = '';
        secs.forEach(function (s) {
            if (s.hidden) { return; }
            if (s.getBoundingClientRect().top <= line) { cur = s.id; }
        });
        if (cur && cur !== spyId) { spyId = cur; mark(cur); }
        nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= headH() + 1);
    }
    function onScroll() {
        if (ticking) { return; }
        ticking = true;
        window.requestAnimationFrame(spy);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    nav.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) { return; }
        var id = (a.getAttribute('href') || '').slice(1);
        if (id === 'products') { e.preventDefault(); apply('', true); top(); return; }
        if (!secs.some(function (s) { return s.id === id; })) { return; }
        e.preventDefault();
        apply(id, true);
        top();
    });
    apply(fromHash(), false);
    window.addEventListener('hashchange', function () { apply(fromHash(), false); });
})();
