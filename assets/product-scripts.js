try {
  /* صفحة المنتج: مربّع النقط لازم يكون موجود قبل سكربت الجاليري */
  [].slice.call(document.querySelectorAll('.pcard')).forEach(function (card) {
    if (card.querySelector('.pgal-dots')) { return; }
    var box = document.createElement('div');
    box.className = 'pgal-dots';
    var anchor = card.querySelector('.pgal-count') || card.querySelector('.pgal-wrap');
    if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(box, anchor.nextSibling); }
  });
} catch (e) {}

try {

/* كروت «كوفرتات»: النوع بيغيّر السعر والمكونات ورسالة الطلب، وكمان صور المعرض.
   الصور اللي عليها data-set بتظهر بس لما النوع بتاعها يتختار. */
(function () {
    [].slice.call(document.querySelectorAll('.pcard--koverta')).forEach(function (card) {
        var sel = card.querySelector('select[data-set]');
        var priceEl = card.querySelector('[data-price]');
        var curEl = card.querySelector('[data-cur]');
        var nameEl = card.querySelector('[data-set-name]');
        var btn = card.querySelector('[data-wa-msg]');
        var texts = card.querySelectorAll('[data-set-text]');
        var gal = card.querySelector('[data-gallery]');
        var slides = gal ? [].slice.call(gal.querySelectorAll('.pgal-slide')) : [];
        var shots = gal ? [] : [].slice.call(card.querySelectorAll('.shot-pair .shot'));
        var thumbs = gal ? [] : [].slice.call(card.querySelectorAll('.kthumbs .kthumb'));
        var thumbWrap = gal ? null : card.querySelector('.kthumbs');
        var swatches = [].slice.call(card.querySelectorAll('.ksw'));
        var prices = JSON.parse(card.getAttribute('data-prices') || '{}');
        var names = JSON.parse(card.getAttribute('data-names') || '{}');
        var idx = 0;
        function fits(i, set) {
            var s = shots[i].getAttribute('data-set');
            return !s || s === set;
        }
        function paint() {
            for (var i = 0; i < shots.length; i++) { shots[i].hidden = (i !== idx); }
            var shown = 0;
            for (var j = 0; j < thumbs.length; j++) {
                var s = thumbs[j].getAttribute('data-set');
                var vis = !s || s === sel.value;
                thumbs[j].hidden = !vis;
                if (vis) { shown++; }
                if (j === idx) { thumbs[j].classList.add('is-on'); }
                else { thumbs[j].classList.remove('is-on'); }
            }
            if (thumbWrap) { thumbWrap.hidden = (shown < 2); }
        }
        function pick(i) { idx = i; paint(); }
        /* الشريحة اللي نوعها هو النوع المختار: الشريط بيروح لها، وهي بتظبط النوع */
        function showSet(v) {
            if (!gal) {
                var found = -1;
                for (var k = 0; k < shots.length; k++) {
                    var s = shots[k].getAttribute('data-set');
                    if (!s || s === v) { found = k; break; }
                }
                pick(found < 0 ? 0 : found);
                return;
            }
            for (var j = 0; j < slides.length; j++) {
                if (slides[j].getAttribute('data-set') === v) {
                    gal.dispatchEvent(new CustomEvent('gal:to', { detail: { index: j } }));
                    return;
                }
            }
        }
        function update() {
            var v = sel.value;
            for (var w = 0; w < swatches.length; w++) {
                if (swatches[w].getAttribute('data-val') === v) { swatches[w].classList.add('is-on'); }
                else { swatches[w].classList.remove('is-on'); }
            }
            var price = prices[v] || '';
            var nm = names[v] || '';
            if (priceEl) { priceEl.textContent = price ? price : (priceEl.getAttribute('data-pending') || ''); }
            if (curEl) { curEl.hidden = !price; }
            if (nameEl) { nameEl.textContent = nm; }
            for (var i = 0; i < texts.length; i++) {
                texts[i].hidden = texts[i].getAttribute('data-set-text') !== v;
            }
            if (btn) {
                var tpl = btn.getAttribute('data-wa-msg') || '';
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' +
                    encodeURIComponent(tpl.replace('{set}', nm).replace('{price}', price)));
            }
            showSet(v);
        }
        for (var t = 0; t < thumbs.length; t++) {
            (function (n) {
                thumbs[n].addEventListener('click', function (e) { e.preventDefault(); pick(n); });
            })(t);
        }
        for (var w = 0; w < swatches.length; w++) {
            (function (btn) {
                btn.addEventListener('click', function (e) {
                    e.preventDefault();
                    sel.value = btn.getAttribute('data-val');
                    update();
                });
            })(swatches[w]);
        }
        sel.addEventListener('change', update);
        update();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* كروت فيها سواتش ألوان: تبديل الصورة + تحديث اسم اللون + رسالة الطلب.
   أي كارت فيه .colour-input بيشتغل لوحده، فأي ألوان جديدة = inputs + shots + labels بس. */
(function () {
    var cards = [].slice.call(document.querySelectorAll('.pcard'));
    cards.forEach(function (card) {
        var inputs = card.querySelectorAll('.colour-input');
        if (!inputs.length) { return; }
        var btn = card.querySelector('[data-wa-msg]');
        var nameEl = card.querySelector('[data-colour-name]');
        var warmed = false;
        function warmShots() {
            if (warmed) { return; }
            warmed = true;
            var shots = card.querySelectorAll('.shot img');
            for (var s = 0; s < shots.length; s++) {
                var im = shots[s];
                if (im.getAttribute('loading') === 'lazy') { im.setAttribute('loading', 'eager'); }
                var pre = new Image();
                pre.src = im.getAttribute('src');
                if (pre.decode) { pre.decode().catch(function () {}); }
            }
        }
        var sw = card.querySelector('.colour-switch');
        if (sw) {
            sw.addEventListener('pointerdown', warmShots);
            sw.addEventListener('touchstart', warmShots, { passive: true });
        }
        function update() {
            var on = card.querySelector('.colour-input:checked');
            if (!on) { return; }
            var label = card.querySelector('label[for="' + on.id + '"]');
            var colour = label ? (label.getAttribute('data-name') || label.textContent).replace(/\s+/g, ' ').trim() : '';
            if (nameEl) { nameEl.textContent = colour; }
            if (btn) {
                var tpl = btn.getAttribute('data-wa-msg') || '';
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(tpl.replace('{colour}', colour)));
            }
        }
        for (var i = 0; i < inputs.length; i++) { inputs[i].addEventListener('change', update); }
        update();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* كل كروت القسم بنفس الطول بالظبط، وكل سطر جوّه الكارت على نفس الخط:
   مساحة السواتش محجوزة بأكبر عدد صفوف في البند، والاسم وسطر اللون
   والمواصفات والسعر والزرار على نفس الارتفاع في كل كروت البند. */
(function () {
    var section = document.getElementById('prayer');
    if (!section) return;
    var cards = [].slice.call(section.querySelectorAll('.pcard'));
    var lists = [].slice.call(section.querySelectorAll('.plist'));
    if (!lists.length) { lists = [section]; }
    var PARTS = ['.colour-switch', '.pcard-body h3', '.pcard-pick', '.pcard-body .specs', '.pcard-body .price'];
    function alignList(list) {
        var scoped = [].slice.call(list.querySelectorAll('.pcard'));
        if (!scoped.length) { return; }
        PARTS.forEach(function (sel) {
            var els = [];
            scoped.forEach(function (card) {
                var el = card.querySelector(sel);
                if (el) { el.style.minHeight = ''; els.push(el); }
            });
            if (!els.length) { return; }
            var max = 0;
            els.forEach(function (el) {
                var h = el.getBoundingClientRect().height;
                if (h > max) { max = h; }
            });
            if (!max) { return; }
            els.forEach(function (el) { el.style.minHeight = max + 'px'; });
        });
    }
    var pending = false;
    function schedule() {
        if (pending) { return; }
        pending = true;
        window.requestAnimationFrame(function () { pending = false; equalise(); });
    }
    function equalise() {
        cards.forEach(function (card) { card.style.minHeight = ''; });
        lists.forEach(alignList);
        var max = 0;
        cards.forEach(function (card) {
            var h = card.getBoundingClientRect().height;
            if (h > max) { max = h; }
        });
        if (!max) { return; }
        cards.forEach(function (card) { card.style.minHeight = max + 'px'; });
    }
    equalise();
    if (document.readyState === 'complete') { schedule(); }
    else { window.addEventListener('load', schedule); }
    window.addEventListener('resize', schedule);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(schedule); }
    var imgs = section.querySelectorAll('img');
    function onImg() { schedule(); }
    for (var j = 0; j < imgs.length; j++) { imgs[j].addEventListener('load', onImg); }
    /* بعد ما الصور تخلص مفيش داعي نعيد الحساب مع كل صورة: بنشيل المستمعين */
    function settle() {
        for (var j2 = 0; j2 < imgs.length; j2++) { imgs[j2].removeEventListener('load', onImg); }
        schedule();
    }
    window.addEventListener('load', function () { window.setTimeout(settle, 2500); });
    window.setTimeout(schedule, 400);
    window.setTimeout(schedule, 1500);
})();

/* كروت «كفر الأنتريه»: المقاس والقطع بيغيّروا السعر ورسالة الطلب. */
(function () {
    var cards = [].slice.call(document.querySelectorAll('.pcard--ante'));
    cards.forEach(function (card) {
        var btn = card.querySelector('[data-wa-msg]');
        var nameEl = card.querySelector('[data-colour-name]');
        var priceEl = card.querySelector('[data-price]');
        var sizeSel = card.querySelector('[data-size]');
        var pcsSel = card.querySelector('[data-pieces]');
        var table = JSON.parse(card.getAttribute('data-prices') || '{}');
        function warm() {
            var ims = card.querySelectorAll('.shot-pair .shot img');
            for (var k = 0; k < ims.length; k++) {
                if (ims[k].getAttribute('loading') === 'lazy') { ims[k].setAttribute('loading', 'eager'); }
                var pre = new Image(); pre.src = ims[k].getAttribute('src');
            }
        }
        function update() {
            var on = card.querySelector('.colour-input:checked');
            var label = on ? card.querySelector('label[for="' + on.id + '"]') : null;
            var colour = label ? (label.getAttribute('data-name') || label.textContent).trim() : '';
            var size = sizeSel ? sizeSel.value : '';
            var pcs = pcsSel ? pcsSel.value : '4';
            var price = (table[size] || {})[pcs] || '';
            if (nameEl) { nameEl.textContent = colour; }
            if (priceEl) { priceEl.textContent = price; }
            if (btn) {
                var tpl = btn.getAttribute('data-wa-msg') || '';
                var msg = tpl.replace('{colour}', colour).replace('{size}', size).replace('{pieces}', pcs).replace('{price}', price);
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(msg));
            }
        }
        var sw2 = card.querySelector('.colour-switch');
        if (sw2) {
            sw2.addEventListener('pointerdown', warm);
            sw2.addEventListener('touchstart', warm, { passive: true });
            sw2.addEventListener('focusin', warm);
        }
        [sizeSel, pcsSel].forEach(function (s) { if (s) { s.addEventListener('change', update); } });
        var inputs = card.querySelectorAll('.colour-input');
        for (var i = 0; i < inputs.length; i++) { inputs[i].addEventListener('change', update); }
        update();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* كروت «حافظات»: الشريط بيغيّر التصميم، وزر المقاس بيغيّر السعر ورسالة الطلب. */
(function () {
    [].slice.call(document.querySelectorAll('.pcard--hafzat')).forEach(function (card) {
        var gal = card.querySelector('[data-gallery]');
        var designEl = card.querySelector('[data-design]');
        var priceEl = card.querySelector('[data-price]');
        var btn = card.querySelector('[data-wa-msg]');
        var prices = JSON.parse(card.getAttribute('data-prices') || '{}');
        var sizes = [].slice.call(card.querySelectorAll('.hsz-b'));
        var tpl = btn ? btn.getAttribute('data-wa-msg') : '';
        var first = gal ? gal.querySelector('.pgal-slide') : null;
        var state = {
            design: first ? (first.getAttribute('data-name') || '') : '',
            size: sizes.length ? sizes[0].textContent.trim() : '',
            val: sizes.length ? sizes[0].getAttribute('data-val') : ''
        };
        function paint() {
            var price = prices[state.val] || '';
            if (priceEl) { priceEl.textContent = price; }
            if (designEl && state.design) { designEl.textContent = state.design; }
            if (btn) {
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(
                    tpl.replace('{design}', state.design).replace('{size}', state.size).replace('{price}', price)));
            }
        }
        function openLight(src, alt) {
            var ov = document.createElement('div');
            ov.className = 'hlight';
            ov.innerHTML = '<button class="hlight-x" type="button" aria-label="إغلاق">×</button>'
                + '<div class="hlight-scroll"><img alt=""></div>'
                + '<div class="hlight-z"><button type="button" data-z="out" aria-label="تصغير">−</button><button type="button" data-z="in" aria-label="تكبير">+</button></div>';
            var im = ov.querySelector('img');
            im.src = src; im.alt = alt || '';
            document.body.appendChild(ov);
            document.body.style.overflow = 'hidden';
            var w = 100;
            function setW(v) { w = Math.min(400, Math.max(100, v)); im.style.width = w + '%'; }
            function close() { document.body.style.overflow = ''; ov.parentNode.removeChild(ov); document.removeEventListener('keydown', onKey); }
            function onKey(e) { if (e.key === 'Escape') { close(); } }
            ov.querySelector('.hlight-x').addEventListener('click', close);
            ov.querySelector('[data-z="in"]').addEventListener('click', function () { setW(w + 60); });
            ov.querySelector('[data-z="out"]').addEventListener('click', function () { setW(w - 60); });
            ov.addEventListener('click', function (e) { if (e.target === ov || e.target.className === 'hlight-scroll') { close(); } });
            document.addEventListener('keydown', onKey);
        }
        if (gal) {
            /* اسم التصميم بيتغيّر مع الصورة اللي في الشريط */
            gal.addEventListener('gal:change', function (e) {
                var n = e.detail && e.detail.name;
                if (n && n !== state.design) { state.design = n; paint(); }
            });
            /* الدوس على الصورة بيكبّرها، والسحب ما بيكبّرش */
            var down = null;
            gal.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY }; }, { passive: true });
            gal.addEventListener('click', function (e) {
                if (down && (Math.abs(e.clientX - down.x) > 8 || Math.abs(e.clientY - down.y) > 8)) { return; }
                var im = gal.querySelector('.pgal-slide.is-current img');
                if (im && im.getAttribute('src')) { openLight(im.getAttribute('src'), im.getAttribute('alt')); }
            });
        }
        sizes.forEach(function (s) {
            s.addEventListener('click', function (e) {
                e.preventDefault();
                sizes.forEach(function (o) { o.classList.remove('is-on'); });
                s.classList.add('is-on');
                state.val = s.getAttribute('data-val');
                state.size = s.textContent.trim();
                paint();
            });
        });
        paint();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* أروال: مربّعات التصاميم بتغيّر الصورة والتصميم اللي بيدخل السلة */
(function () {
    [].slice.call(document.querySelectorAll('.pcard')).forEach(function (card) {
        var thumbs = [].slice.call(card.querySelectorAll('.dthumb'));
        if (!thumbs.length) { return; }
        var main = card.querySelector('[data-main]');
        var designEl = card.querySelector('[data-design]');
        var btn = card.querySelector('[data-wa-msg]');
        var tpl = btn ? btn.getAttribute('data-wa-msg') : '';
        var priceEl = card.querySelector('[data-price]');
        card.setAttribute('data-size-suffix', (document.documentElement.lang || '').indexOf('en') === 0 ? ' cm' : ' سم');
        function current() { return card.querySelector('.dthumb.is-on') || thumbs[0]; }
        function paint() {
            var on = current();
            var name = on ? (on.getAttribute('data-name') || '') : '';
            if (designEl && name) { designEl.textContent = name; }
            if (btn && tpl) {
                var sz = card.querySelector('.hsz-b.is-on');
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(
                    tpl.replace('{design}', name)
                       .replace('{size}', sz ? sz.textContent.trim() : '')
                       .replace('{price}', priceEl ? priceEl.textContent.trim() : '')));
            }
        }
        thumbs.forEach(function (t) {
            t.addEventListener('click', function (e) {
                e.preventDefault();
                thumbs.forEach(function (o) { o.classList.remove('is-on'); });
                t.classList.add('is-on');
                var full = t.getAttribute('data-full');
                var th = t.querySelector('img');
                if (main && full) {
                    main.setAttribute('src', full);
                    if (th) { main.setAttribute('alt', th.getAttribute('alt') || ''); }
                }
                paint();
            });
        });
        /* أي تغيير في المقاس بيعيد بناء رسالة الطلب بالتصميم الحالي */
        card.addEventListener('click', function () { window.requestAnimationFrame(paint); });
        paint();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* كارت الحلة وكارت المقلاة: المقاس بيغيّر السعر وسطر السلة، واللون بيغيّر الصورة والاسم.
   المقلاة بقت زي الحلة: شريط الألوان بيسحب لوحده، والمقاس بيتختار من زراره، والاتنين مش بيرجّعوا بعض. */
(function () {
    [].slice.call(document.querySelectorAll('.pcard--pot, .pcard--pan')).forEach(function (card) {
        var prices = JSON.parse(card.getAttribute('data-prices') || '{}');
        var priceEl = card.querySelector('[data-price]');
        var colourEl = card.querySelector('[data-colour-name]');
        var sizeEl = card.querySelector('[data-size-name]');
        var btn = card.querySelector('[data-wa-msg]');
        var sizes = [].slice.call(card.querySelectorAll('.hsz-b'));
        var inputs = [].slice.call(card.querySelectorAll('.colour-input'));
        var tpl = btn ? btn.getAttribute('data-wa-msg') : '';
        var titleEl = card.querySelector('h3');
        var titleTpl = card.getAttribute('data-title') || '';
        function clean(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
        function labelOf(input) { return input ? card.querySelector('label[for="' + input.id + '"]') : null; }
        function sizeBtnFor(val) { return card.querySelector('.hsz-b[data-val="' + val + '"]'); }
        function sizeText() { var on = card.querySelector('.hsz-b.is-on'); return on ? clean(on.textContent) : ''; }
        function colourText() {
            var on = card.querySelector('.colour-input:checked');
            var l = labelOf(on);
            if (l) { return clean(l.getAttribute('data-name') || l.textContent); }
            /* الكروت اللي بقت شريط صور: اللون هو الصورة الظاهرة */
            var cur = card.querySelector('.pgal-slide.is-current');
            return cur ? clean(cur.getAttribute('data-name')) : '';
        }
        /* لو اللون مربوط بمقاس، بنعرف من data-size على اللابل */
        var linked = inputs.some(function (i) {
            var l = labelOf(i);
            return !!(l && l.getAttribute('data-size'));
        });
        function setSize(val) {
            var b = sizeBtnFor(val);
            if (!b) { return; }
            sizes.forEach(function (x) { x.classList.remove('is-on'); });
            b.classList.add('is-on');
        }
        function setColourForSize(val) {
            if (!linked) { return; }
            inputs.forEach(function (i) {
                var l = labelOf(i);
                if (l && l.getAttribute('data-size') === String(val)) { i.checked = true; }
            });
        }
        function update() {
            var size = sizeText();
            var colour = colourText();
            var price = prices[size.replace(/[^\d]/g, '')] || '';
            if (priceEl) { priceEl.textContent = price; }
            if (titleEl && titleTpl) { titleEl.textContent = titleTpl.replace('{size}', size); }
            if (sizeEl) { sizeEl.textContent = size; }
            if (colourEl) { colourEl.textContent = colour; }
            for (var i = 0; i < inputs.length; i++) {
                var l = labelOf(inputs[i]);
                if (l) { l.classList.toggle('is-on', inputs[i].checked); }
            }
            if (btn) {
                btn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(
                    tpl.replace('{size}', size).replace('{colour}', colour).replace('{price}', price)));
            }
        }
        sizes.forEach(function (b) {
            b.addEventListener('click', function () {
                setSize(b.getAttribute('data-val'));
                setColourForSize(b.getAttribute('data-val'));
                /* لو اللون بقى شريط صور: بنودّي الشريط على صورة نفس المقاس */
                var gal = card.querySelector('[data-gallery]');
                if (gal && !card.querySelector('.colour-input')) {
                    var sl = [].slice.call(gal.querySelectorAll('.pgal-slide'));
                    for (var k = 0; k < sl.length; k++) {
                        if (sl[k].getAttribute('data-size') === b.getAttribute('data-val')) {
                            gal.dispatchEvent(new CustomEvent('gal:to', { detail: { index: k } }));
                            break;
                        }
                    }
                }
                update();
            });
        });
        inputs.forEach(function (input) {
            input.addEventListener('change', function () {
                var l = labelOf(input);
                var d = l ? l.getAttribute('data-size') : '';
                if (d) { setSize(d); }
                update();
            });
        });
        /* سحب شريط الألوان بيعيد حساب اللون والسعر ورسالة الطلب من غير ما يلمس المقاس */
        var galEl = card.querySelector('[data-gallery]');
        if (galEl) {
            galEl.addEventListener('gal:change', function () { update(); });
        }
        /* لينك من البحث فيه المقاس: ?size=28#p-44 */
        var m = (location.search || '').match(/[?&]size=(\d+)/);
        if (m) {
            var want = sizeBtnFor(m[1]);
            if (want) {
                setSize(m[1]);
                setColourForSize(m[1]);
            }
        }
        update();
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* كارت السجاد: سكرول أفقي طبيعي بـ scroll-snap (المتصفح هو اللي بيدير السحب والمومنتوم والمطاطية).
   الصور: الحالية واللي جنبها بس اللي ليهم src. النقط وسطر اللون بيتحدّثوا من موضع السكرول. */
(function () {
    [].slice.call(document.querySelectorAll('[data-gallery]')).forEach(function (gal) {
        var card = gal.closest('.pcard');
        var track = gal.querySelector('.pgal-track');
        var slides = [].slice.call(track.children);
        if (slides.length < 2) { return; }
        var h3 = card.querySelector('h3');
        var colourEl = card.querySelector('[data-colour-name]');
        var mode = gal.getAttribute('data-gallery-mode') || 'name';
        var dotsBox = card.querySelector('.pgal-dots');
        var countBox = card.querySelector('.pgal-count');
        /* العدّاد بأرقام إنجليزية (1 / 4) في كل الكروت */
        var warmMode = gal.getAttribute('data-gallery-warm') || 'all';
        function fmtNum(n) { return String(n); }
        var waBtn = card.querySelector('[data-wa-msg]');
        var tpl = waBtn ? waBtn.getAttribute('data-wa-msg') : '';
        var rtl = getComputedStyle(gal).direction === 'rtl';
        var i = 0, ticking = false;

        function width() { return gal.clientWidth || 1; }
        function pos(n) { return (rtl ? -1 : 1) * n * width(); }

        var dots = slides.map(function (s, k) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pgal-dot' + (k === 0 ? ' is-on' : '');
            var im0 = s.querySelector('img');
            b.setAttribute('aria-label', s.getAttribute('data-name') || (im0 && im0.getAttribute('alt')) || ('#' + (k + 1)));
            b.addEventListener('click', function () { goTo(k, true); });
            if (dotsBox) { dotsBox.appendChild(b); }
            return b;
        });

        function makeNav(dir, label, d) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pgal-nav pgal-nav--' + dir;
            b.setAttribute('aria-label', label);
            b.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); goTo(i + (dir === 'next' ? 1 : -1), true); });
            (gal.parentNode || gal).appendChild(b);
            return b;
        }
        var navPrev = makeNav('prev', 'السابق', 'M15 6l-6 6 6 6');
        var navNext = makeNav('next', 'التالي', 'M9 6l6 6-6 6');

        /* بس الصورة الحالية واللي جنبها اللي ليهم src */
        function ensure(n) {
            var a = Math.max(0, n - 1), b = Math.min(slides.length - 1, n + 1);
            for (var k = a; k <= b; k++) {
                var im = slides[k].querySelector('img');
                if (!im) { continue; }
                if (!im.getAttribute('src') && im.getAttribute('data-src')) {
                    im.setAttribute('src', im.getAttribute('data-src'));
                }
            }
        }
        function meta() {
            var name = slides[i].getAttribute('data-name') || '';
            /* المقلاة: اللون مربوط بالمقاس، فالسحب بيظبط المقاس والسعر مع الصورة */
            var sz = slides[i].getAttribute('data-size');
            if (sz) {
                var chip = card.querySelector('.hsz-b[data-val="' + sz + '"]');
                if (chip && !chip.classList.contains('is-on')) { chip.click(); }
            }
            /* كوفرتات: الصورة نفسها هي النوع، فالسحب بيختار النوع والسعر مع الصورة */
            var st = slides[i].getAttribute('data-set');
            if (st) {
                var sw = card.querySelector('.ksw[data-val="' + st + '"]');
                if (sw && !sw.classList.contains('is-on')) { sw.click(); }
                else if (!sw) {
                    /* مفيش مربعات ألوان: الشريحة نفسها بتظبط النوع والسعر واسم اللون */
                    var ss = card.querySelector('select[data-set]');
                    if (ss && ss.value !== st) { ss.value = st; ss.dispatchEvent(new Event('change')); }
                }
            }
            if (h3 && name && mode === 'name') { h3.textContent = name; }
            if (colourEl && name) { colourEl.textContent = name; }
            slides.forEach(function (s, k) { s.classList.toggle('is-current', k === i); });
            dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
            if (countBox) { countBox.textContent = fmtNum(i + 1) + ' / ' + fmtNum(slides.length); }
            gal.dispatchEvent(new CustomEvent('gal:change', { detail: { index: i, name: name } }));
            if (navPrev) { navPrev.disabled = (i === 0); }
            if (navNext) { navNext.disabled = (i === slides.length - 1); }
            if (waBtn && tpl) {
                waBtn.setAttribute('href', 'https://wa.me/201144302173?text=' + encodeURIComponent(tpl.replace('{name}', name).replace('{colour}', name)));
            }
        }
        var pending = -1, pendingAt = 0;
        function update() {
            var n = Math.round(Math.abs(gal.scrollLeft) / width());
            n = Math.max(0, Math.min(slides.length - 1, n));
            /* سكرول برمجي لسه ماشي: ما نصدّقش الموضع القديم، وإلا الاختيار بيرجع لورا */
            if (pending >= 0) {
                if (n === pending) { pending = -1; }
                else if (Date.now() - pendingAt < 800) { return; }
                else { pending = -1; }
            }
            if (n === i) { return; }
            i = n;
            ensure(i);
            meta();
        }
        function goTo(n, smooth) {
            n = Math.max(0, Math.min(slides.length - 1, n));
            /* لو الكارت برّه الشاشة، السكرول الناعم ما بيتنفذش والاختيار بيرجع لغلط */
            var r = gal.getBoundingClientRect();
            var onScreen = r.bottom > 0 && r.top < (window.innerHeight || 0);
            pending = n; pendingAt = Date.now();
            gal.scrollTo({ left: pos(n), behavior: (smooth && onScreen) ? 'smooth' : 'auto' });
            if (n !== i) { i = n; ensure(i); meta(); }
        }
        gal.addEventListener('scroll', function () {
            if (ticking) { return; }
            ticking = true;
            window.requestAnimationFrame(function () { ticking = false; update(); });
        }, { passive: true });

        /* صورة واحدة بس بتاخد src في الأول؛ الباقي بيتحمّل لما يحتاج وقت السحب */
        function stripAll(keep) {
            slides.forEach(function (s, k) {
                if (k === keep) { return; }
                var im = s.querySelector('img');
                if (im && im.getAttribute('src')) {
                    im.setAttribute('data-src', im.getAttribute('src'));
                    im.removeAttribute('src');
                }
            });
        }
        var m = (location.search || '').match(/[?&]design=(\d+)/);
        var start = (m && mode !== 'colour') ? (parseInt(m[1], 10) - 1) : 0;
        i = Math.max(0, Math.min(slides.length - 1, start));
        stripAll(i);
        ensure(i);
        meta();
        /* الصورة الحالية واللي جنبها بس — مفيش تحميل مسبق لكل صور الكارت */
        function warm() {
            var im = slides[i].querySelector('img');
            if (im) { im.loading = 'eager'; }
            ensure(i);
        }
        if (gal.getBoundingClientRect().top < (window.innerHeight || 0) + 1200) { warm(); }
        gal.addEventListener('pointerdown', warm, { passive: true });
        gal.addEventListener('touchstart', warm, { passive: true });
        gal.addEventListener('mouseenter', warm, { passive: true });
        /* الكارت لما يقرب من الشاشة: الصورة الحالية واللي جنبها، وبعدها بنبطّل المراقبة */
        if (window.IntersectionObserver) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) { if (en.isIntersecting) { warm(); io.unobserve(en.target); } });
            }, { rootMargin: '1200px 0px' });
            io.observe(gal);
        } else { warm(); }
        if (start > 0) { goTo(start, false); }
        gal.addEventListener('gal:to', function (e) {
            var n = e && e.detail && typeof e.detail.index === 'number' ? e.detail.index : 0;
            goTo(n, true);
        });
        gal.addEventListener('gal:go', function (e) {
            var n = e && e.detail && typeof e.detail.index === 'number' ? e.detail.index : 0;
            goTo(n, true);
            var top = card.getBoundingClientRect().top + window.pageYOffset - 90;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });
        window.addEventListener('resize', function () { goTo(i, false); });
        window.addEventListener('load', function () { goTo(i, false); });
    });
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {

/* سجاد المحراب: اسم التصميم بيتغيّر مع الصورة اللي في الشريط */
(function () {
    var card = document.getElementById("p-2");
    if (!card) { return; }
    var gal = card.querySelector("[data-gallery]");
    var el = card.querySelector("[data-design]");
    if (!gal || !el) { return; }
    function set() {
        var cur = gal.querySelector(".pgal-slide.is-current");
        var d = cur && cur.getAttribute("data-design-name");
        if (d) { el.textContent = d; }
    }
    gal.addEventListener("gal:change", set);
    set();
})();

} catch (e) { /* مش شرط يشتغل على صفحة منتج واحدة */ }

try {
  /* في RTL: سهم الشمال بيودّي للصورة اللي بعدها، وسهم اليمين بيرجّع */
  var L_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var R_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var n = document.querySelector('.pdp .pgal-nav--next');
  var p = document.querySelector('.pdp .pgal-nav--prev');
  if (n) { n.innerHTML = L_ICON; n.setAttribute('aria-label', 'الصورة التالية'); }
  if (p) { p.innerHTML = R_ICON; p.setAttribute('aria-label', 'الصورة السابقة'); }
} catch (e) {}

try {
  var COL = {"أبيض":"#ffffff","أحمر":"#b3261e","أخضر غامق":"#1f4d2b","أزرق":"#2f5fa8","أسود":"#1a1a1a","بنفسجي":"#6a3d9a","بني":"#6b4a2f","بني فاتح":"#a8794f","بيج":"#d8c3a5","بيج غامق":"#b99b74","تيل":"#17706e","جملي":"#a48b6a","جنزاري":"#6e2b2b","رمادي":"#8a8a8a","رمادي غامق":"#5a5a5a","رمادي فاتح":"#b9b9b9","روز":"#d98c9a","زيتي":"#6b7a3a","فضي":"#b8bcc0","فضي غامق":"#8c9196","فضي فاتح":"#d6d9dc","كافيه":"#8b6f52","كحلي":"#1f2a52","كشمير":"#d9c7b4","موف":"#8b6aa8","نبيتي":"#7b1f2b","وردي":"#e08fa0"};
  function THUMB(u) {
    var p = String(u).replace(/^https?:\/\/[^\/]+/, '');
    p = p.replace(/^\/assets\/(img|md)\//, '').replace(/\//g, '__').replace(/\.(jpe?g|png|webp)$/i, '.jpg');
    return '/assets/thumbs/' + p;
  }
  [].slice.call(document.querySelectorAll('.pdp .pcard')).forEach(function (card) {
    var gal = card.querySelector('[data-gallery]');
    if (!gal) { return; }
    var slides = [].slice.call(gal.querySelectorAll('.pgal-slide'));
    if (slides.length < 2) { return; }
    var mode = gal.getAttribute('data-gallery-mode') || 'name';
    var box = document.createElement('div');
    box.className = 'pdp-opts';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', mode === 'design' ? 'التصاميم' : 'الألوان');
    slides.forEach(function (s, i) {
      var nm = s.getAttribute('data-name') || '';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pdp-sw';
      b.setAttribute('aria-label', nm || ('صورة ' + (i + 1)));
      b.title = nm;
      /* مربع صغير بصورة المنتج نفسها في اللون/التصميم ده — مش بلوك لون */
      var src = s.querySelector('img');
      var u = src ? (src.getAttribute('src') || src.getAttribute('data-src')) : '';
      var th = document.createElement('img');
      th.alt = '';
      th.loading = 'lazy';
      th.decoding = 'async';
      if (u) { th.src = THUMB(u); th.onerror = function () { th.onerror = null; th.src = u; }; }
      b.appendChild(th);
      b.className += ' pdp-sw--thumb';
      b.addEventListener('click', function () {
        gal.dispatchEvent(new CustomEvent('gal:to', { detail: { index: i } }));
      });
      box.appendChild(b);
    });
    function sync() {
      var cur = -1;
      slides.forEach(function (s, i) { if (s.classList.contains('is-current')) { cur = i; } });
      [].slice.call(box.children).forEach(function (b, i) { b.classList.toggle('is-on', i === cur); });
      if (cur >= 0 && box.children[cur] && box.children[cur].scrollIntoView) {
        box.children[cur].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
    gal.addEventListener('gal:change', sync);
    /* الشريط ومعاه سهمين للتنقل (بينظروا على اللابتوب بس) */
    var row = document.createElement('div');
    row.className = 'pdp-opts-row';
    var A_L = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var A_R = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var nb = document.createElement('button');
    nb.type = 'button'; nb.className = 'pdp-opts-nav pdp-opts-nav--next';
    nb.setAttribute('aria-label', 'صور تانية'); nb.innerHTML = A_L;
    var pb = document.createElement('button');
    pb.type = 'button'; pb.className = 'pdp-opts-nav pdp-opts-nav--prev';
    pb.setAttribute('aria-label', 'صور اللي فاتت'); pb.innerHTML = A_R;
    function pageStrip(dir) {
      var step = Math.max(100, Math.round(box.clientWidth * 0.8));
      var rtl = (getComputedStyle(box).direction === 'rtl');
      box.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: 'smooth' });
    }
    nb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); pageStrip(1); });
    pb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); pageStrip(-1); });
    /* في العربي أول عنصر بيقعد على اليمين: اليمين = رجوع (سهم لليمين)،
       الشمال = تقدّم (سهم للشمال) */
    row.appendChild(pb);
    row.appendChild(box);
    row.appendChild(nb);

    var count = card.querySelector('.pgal-count');
    if (count && count.parentNode) { count.parentNode.insertBefore(row, count.nextSibling); }
    else { gal.parentNode.appendChild(row); }
    /* على اللابتوب الشريط بينتقل للعمود الشمال فوق الاسم، والصورة تفضل لوحدها على اليمين */
    var hostBody = card.querySelector('.pcard-body');
    function placeOpts() {
      var wide = window.matchMedia('(min-width: 1000px)').matches;
      if (wide && hostBody) {
        if (row.parentNode !== hostBody || hostBody.firstChild !== row) { hostBody.insertBefore(row, hostBody.firstChild); }
      } else if (count && count.parentNode && row.previousElementSibling !== count) {
        count.parentNode.insertBefore(row, count.nextSibling);
      }
    }
    placeOpts();
    window.addEventListener('resize', placeOpts);
    /* التقليب يبقى فوري: بنحمّل الصورة اللي قبل واللي بعد، وبنفضل نعرض الصورة
       القديمة لحد ما الجديدة تخلص تحميل — مفيش فريم فاضي */
    function preloadAt(k) {
      var s2 = slides[k];
      if (!s2) { return; }
      var im2 = s2.querySelector('img');
      if (!im2) { return; }
      var u2 = im2.getAttribute('data-src') || im2.getAttribute('src');
      if (!u2) { return; }
      var p2 = new Image();
      p2.decoding = 'async';
      p2.src = u2;
    }
    function curIdx() {
      var c = -1;
      slides.forEach(function (s2, i2) { if (s2.classList.contains('is-current')) { c = i2; } });
      return c;
    }
    var lastShown = '';
    function paint() {
      var c = curIdx();
      if (c < 0) { return; }
      var im3 = slides[c].querySelector('img');
      if (im3) {
        if (im3.complete && im3.naturalWidth) {
          lastShown = im3.currentSrc || im3.src;
          gal.style.backgroundImage = '';
        } else if (lastShown) {
          gal.style.backgroundImage = 'url("' + lastShown + '")';
          gal.style.backgroundSize = 'contain';
          gal.style.backgroundPosition = 'center';
          gal.style.backgroundRepeat = 'no-repeat';
          im3.addEventListener('load', function () { gal.style.backgroundImage = ''; }, { once: true });
        }
      }
      preloadAt(c + 1);
      preloadAt(c - 1);
    }
    gal.addEventListener('gal:change', paint);
    gal.addEventListener('gal:to', function () { setTimeout(paint, 0); });
    paint();
    var dots = card.querySelector('.pgal-dots');
    if (dots) { dots.style.display = 'none'; }
    sync();
    /* ارتفاع صندوق الصورة يتبع الصورة الظاهرة بالظبط (مفيش فراغ كريمي تحتها) */
    function fitGal() {
      var im = gal.querySelector('.pgal-slide.is-current img');
      var w = gal.clientWidth;
      if (!im || !w || !im.naturalWidth) { return; }
      var h = w * im.naturalHeight / im.naturalWidth;
      gal.style.height = Math.min(h, Math.round(window.innerHeight * 0.7)) + 'px';
    }
    gal.addEventListener('gal:change', fitGal);
    window.addEventListener('resize', fitGal);
    [].slice.call(gal.querySelectorAll('.pgal-slide img')).forEach(function (im) {
      if (im.complete) { return; }
      im.addEventListener('load', fitGal, { once: true });
    });
    fitGal();
    setTimeout(fitGal, 400);
    setTimeout(fitGal, 1500);
  });
} catch (e) {}

/* SHARE — زرار مشاركة المنتج (share sheet على الموبايل، ونسخ اللينك على الديسكتوب) */
(function () {
    var card = document.querySelector('main .pdp .pcard');
    if (!card) { return; }
    var body = card.querySelector('.pcard-body');
    if (!body) { return; }
    var en = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0;
    var h3 = card.querySelector('h3');
    var name = h3 ? h3.textContent.replace(/\s+/g, ' ').trim() : document.title;
    var wrapEl = document.createElement('div');
    wrapEl.className = 'pdp-share-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pdp-share';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/>' +
        '<path d="M8.3 10.7 15.7 6.3M8.3 13.3l7.4 4.4"/></svg><span>' +
        (en ? 'Share this product' : 'شارك المنتج') + '</span>';
    var msg = document.createElement('span');
    msg.className = 'pdp-share-msg';
    msg.hidden = true;
    msg.textContent = en ? 'Link copied ✓' : 'تم نسخ اللينك ✓';
    function copy(url) {
        function ok() { msg.hidden = false; window.setTimeout(function () { msg.hidden = true; }, 2200); }
        function fb() {
            var t = document.createElement('textarea');
            t.value = url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
            document.body.appendChild(t); t.select();
            try { document.execCommand('copy'); ok(); } catch (e) {}
            document.body.removeChild(t);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(ok, fb);
        } else { fb(); }
    }
    btn.addEventListener('click', function () {
        var url = location.href.split('#')[0];
        if (navigator.share) {
            navigator.share({ title: name, url: url }).catch(function (err) {
                if (err && err.name === 'AbortError') { return; }
                copy(url);
            });
            return;
        }
        copy(url);
    });
    wrapEl.appendChild(btn);
    wrapEl.appendChild(msg);
    body.appendChild(wrapEl);
})();

/* PDP-ACC-JS-START — أكورديون «الشحن والتوصيل» و«سياسة الاسترجاع والاستبدال» */
(function () {
  if (document.querySelector('.pdp-acc')) { return; }
  var host = document.querySelector('.pdp');
  if (!host) { return; }
  var en = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    ship: 'Shipping & delivery',
    shipItems: [
      'We ship after the order is confirmed, within 1-4 days depending on the governorate.',
      'Cash on delivery.',
      'You can inspect your order before you pay.',
      'Shipping cost is confirmed on WhatsApp when the order is confirmed, depending on the governorate.'
    ],
    ret: 'Return & exchange policy',
    retItems: [
      'You can exchange or return the item within 14 days of receiving it, no reason needed, and we refund you.',
      'The item must be in its original condition and packaging.',
      'Custom-sized items made to your order are not returnable.',
      'If the item is faulty or not as described: exchange or full refund within 30 days, shipping on us.',
      'Contact for returns: WhatsApp 0114 430 2173'
    ]
  } : {
    ship: 'الشحن والتوصيل',
    shipItems: [
      'بنشحن بعد تأكيد الطلب خلال ١-٤ أيام حسب المحافظة.',
      'الدفع عند الاستلام.',
      'تقدر تعاين طلبك قبل ما تدفع.',
      'تكلفة الشحن بتتحدد عند تأكيد الطلب على واتساب، حسب المحافظة.'
    ],
    ret: 'سياسة الاسترجاع والاستبدال',
    retItems: [
      'تقدر تستبدل أو ترجع المنتج خلال ١٤ يوم من يوم ما تستلمه، من غير ما تذكر سبب، ونرجّعلك فلوسك.',
      'المنتج لازم يكون بحالته الأصلية وبتغليفه.',
      'المنتجات المخصصة بمقاسات حسب طلبك مش بترجع.',
      'لو المنتج فيه عيب أو وصل مش زي الوصف: استبدال أو استرداد كامل خلال ٣٠ يوم، والشحن علينا.',
      'للتواصل والاسترجاع: واتساب 0114 430 2173'
    ]
  };

  function block(title, items) {
    var box = document.createElement('div');
    box.className = 'pdp-acc';

    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'pdp-acc-head';
    head.setAttribute('aria-expanded', 'false');
    var label = document.createElement('span');
    label.textContent = title;
    head.appendChild(label);
    var chev = document.createElement('span');
    chev.className = 'chev';
    chev.setAttribute('aria-hidden', 'true');
    head.appendChild(chev);

    var panel = document.createElement('div');
    panel.className = 'pdp-acc-panel';
    var ul = document.createElement('ul');
    items.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
    panel.appendChild(ul);

    box.appendChild(head);
    box.appendChild(panel);

    var animating = false;
    function open() {
      box.classList.add('is-open');
      head.setAttribute('aria-expanded', 'true');
      panel.style.height = panel.scrollHeight + 'px';
      window.setTimeout(function () {
        if (box.classList.contains('is-open')) { panel.style.height = 'auto'; }
      }, 300);
    }
    function close() {
      box.classList.remove('is-open');
      head.setAttribute('aria-expanded', 'false');
      panel.style.height = panel.scrollHeight + 'px';
      void panel.offsetHeight;
      panel.style.height = '0px';
    }
    head.addEventListener('click', function () {
      if (animating) { return; }
      if (box.classList.contains('is-open')) { close(); } else { open(); }
      animating = true;
      window.setTimeout(function () { animating = false; }, 320);
    });

    return box;
  }

  var anchor = host.querySelector('.pdp-details');
  var ship = block(T.ship, T.shipItems);
  var ret = block(T.ret, T.retItems);
  var wrap = host.parentElement;
  if (wrap && wrap.classList && wrap.classList.contains('pdp-wrap')) {
    wrap.insertBefore(ship, host.nextSibling);
    wrap.insertBefore(ret, ship.nextSibling);
  } else {
    host.appendChild(ship);
    host.appendChild(ret);
  }
})();
/* PDP-ACC-JS-END */
