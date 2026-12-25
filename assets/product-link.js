/* PRODUCT-LINK — كل كارت في صفحة المنتجات بيفتح صفحة المنتج بتاعته.
   الضغط على زرار أو سهم جاليري أو سحب الشريط ما بيفتحش الصفحة.
   بالماوس أي كليك على الكارت بيفتح. باللمس: لو الإصبع اتحرك يبقى سحب مش كليك. */
(function () {
    'use strict';
    [].slice.call(document.querySelectorAll('.pcard[id]')).forEach(function (card) {
        card.classList.add('is-tappable');
        card.setAttribute('role', 'link');
        card.tabIndex = 0;
        var x0 = 0, y0 = 0, moved = false, went = false, downAt = 0, ptype = 'mouse';

        function go() {
            if (went) { return; }
            went = true;
            var en = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0;
            window.location.href = (en ? '/en/product/' : '/product/') + card.id + '.html';
        }
        function isControl(el) {
            return !!(el && el.closest && el.closest('a,button,select,input,label,option,.pgal-dot,.hsz-b,.ksw,.dthumb,.pgal-nav'));
        }

        card.addEventListener('pointerdown', function (e) {
            x0 = e.clientX; y0 = e.clientY; moved = false;
            downAt = Date.now();
            ptype = e.pointerType || 'mouse';
        }, { passive: true });

        card.addEventListener('pointermove', function (e) {
            if (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10) { moved = true; }
        }, { passive: true });

        card.addEventListener('click', function (e) {
            if (isControl(e.target)) { return; }
            if (moved && ptype !== 'mouse') { return; }
            go();
        });

        /* لو حاجة جوه الكارت منعت الـclick (سحب الجاليري مثلًا)، بنفتح من pointerup */
        card.addEventListener('pointerup', function (e) {
            if (!e.pointerType || e.pointerType !== 'mouse') { return; }
            if (moved || isControl(e.target)) { return; }
            setTimeout(function () {
                if (!went && Date.now() - downAt < 900) { go(); }
            }, 60);
        });

        card.addEventListener('keydown', function (e) {
            if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); go(); }
        });
    });
})();
