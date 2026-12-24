/* ANCHORS — لو الصفحة اتفتحت على #قسم، نثبّت المكان لحد ما الصور تخلص تحميل */
(function () {
    if (!location.hash || location.hash.length < 2) return;
    var userMoved = false;
    var started = Date.now();
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
        window.addEventListener(ev, function () { userMoved = true; }, { passive: true });
    });

    function fix() {
        if (userMoved) return;
        var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (!el) return;
        var head = document.querySelector('.top');
        var offset = (head ? head.offsetHeight : 0) + 10;
        var y = el.getBoundingClientRect().top + window.pageYOffset - offset;
        if (Math.abs(window.pageYOffset - y) > 4) window.scrollTo({ top: y, behavior: 'instant' });
    }

    fix();
    [300, 900, 1800, 3200, 5000].forEach(function (ms) { window.setTimeout(fix, ms); });
    window.addEventListener('load', fix);

    /* الصفحة تقيلة والصور بتحمّل على مراحل، فنتابع أي تغيّر في طول الصفحة */
    if (window.ResizeObserver) {
        var ro = new ResizeObserver(function () {
            if (userMoved || Date.now() - started > 9000) { ro.disconnect(); return; }
            fix();
        });
        ro.observe(document.documentElement);
    }
})();
