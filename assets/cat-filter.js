/* CAT-FILTER — صف الأقسام فوق صفحة المنتجات: الزبون بيشوف كل أقسام المحل
   ويدوس على اللي عايزه، فتظهر منتجات القسم ده بس. «الكل» بيرجّع كل حاجة. */
(function () {
    'use strict';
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

    function apply(id, push) {
        secs.forEach(function (s) { s.hidden = !!id && s.id !== id; });
        links.forEach(function (a) {
            var on = id ? a.getAttribute('href') === '#' + id : a.hasAttribute('data-all');
            a.classList.toggle('is-on', on);
            if (on) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
        });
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
        window.scrollTo({ top: box.getBoundingClientRect().top + window.pageYOffset - 8, behavior: 'smooth' });
    }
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
