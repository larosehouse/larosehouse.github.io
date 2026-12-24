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
