/* SIZE-CALC-START — حاسبة مقاس حافظة السجادة
   العميل بيكتب عرض وطول الأوضة بالمتر، وإحنا بنطلعله أكبر مقاس حافظة بيسيب 60-75 سم من كل ناحية،
   وتحتها شريط تصاميم حافظات 7D: يختار تصميم فيدخل مع المقاس في رسالة الواتساب. */
(function () {
    var box = document.querySelector('[data-size-calc]');
    if (!box) { return; }

    var form = box.querySelector('.sc-form');
    var out = box.querySelector('.sc-out');
    var resEl = box.querySelector('.sc-res');
    var noteEl = box.querySelector('.sc-note');
    var errEl = box.querySelector('.sc-err');
    var priceEl = box.querySelector('.sc-price');
    var waEl = box.querySelector('.sc-wa');
    var stripEl = box.querySelector('.sc-strip');
    var pickEl = box.querySelector('.sc-dsel');

    /* مقاسات حافظات 7D وأسعارها — نفس اللي على صفحة المنتج p-35 */
    var SIZES = [
        { w: 200, l: 400, label: '٢ × ٤ متر', price: 850 },
        { w: 200, l: 300, label: '٢ × ٣ متر', price: 620 },
        { w: 100, l: 400, label: '١ × ٤ متر', price: 390 },
        { w: 160, l: 220, label: '١٦٠ × ٢٢٠ سم', price: 480 },
        { w: 100, l: 300, label: '١ × ٣ متر', price: 350 },
        { w: 100, l: 200, label: '١ × ٢ متر', price: 300 }
    ];
    /* التصاميم: لو الصفحة فيها جاليري منتج بناخده منه (نفس الترتيب والصور)، وإلا بنستخدم قائمة 7D */
    function designsFromGallery() {
        var figs = [].slice.call(document.querySelectorAll('.pgal-slide'));
        var list = [];
        figs.forEach(function (f) {
            var im = f.querySelector('img');
            if (!im) { return; }
            var src = im.getAttribute('src') || im.getAttribute('data-src') || im.getAttribute('data-full') || '';
            if (!src) { return; }
            list.push({ n: f.getAttribute('data-name') || ('تصميم ' + (list.length + 1)), img: src, abs: 1 });
        });
        return list.length ? list : null;
    }
    /* تصاميم حافظات 7D — نفس ترتيب صفحة المنتج p-35 */
    var DESIGNS_7D = [
        { n: 'تصميم ١', img: 'hafzat__d6.jpg' },
        { n: 'تصميم ٢', img: 'hafzat__d7.jpg' },
        { n: 'تصميم ٣', img: 'hafzat__d8.jpg' },
        { n: 'تصميم ٤', img: 'hafzat__d9.jpg' },
        { n: 'تصميم ٥', img: 'hafzat__d10.jpg' },
        { n: 'تصميم ٦', img: 'hafzat__d12.jpg' },
        { n: 'تصميم ٧', img: 'hafzat__d13.jpg' },
        { n: 'تصميم ٨', img: 'hafzat__d14.jpg' },
        { n: 'تصميم ٩', img: 'hafzat__d15.jpg' },
        { n: 'تصميم ١٠', img: 'hafzat__d16.jpg' },
        { n: 'تصميم ١١', img: 'hafzat__d17.jpg' },
        { n: 'تصميم ١٢', img: 'hafzat__d18.jpg' },
        { n: 'تصميم ١٣', img: 'hafzat__d19.jpg' },
        { n: 'تصميم ١٤', img: 'hafzat__d20.jpg' },
        { n: 'تصميم ١٥', img: 'hafzat__d21.jpg' },
        { n: 'تصميم ١٦', img: 'hafzat__d22.jpg' },
        { n: 'تصميم ١٧', img: 'hafzat__d23.jpg' },
        { n: 'تصميم ١٨', img: 'hafzat__d24.jpg' },
        { n: 'تصميم ١٩', img: 'hafzat__d25.jpg' },
        { n: 'تصميم ٢٠', img: 'hafzat__d26.jpg' },
        { n: 'تصميم ٢١', img: 'hafzat__d27.jpg' },
        { n: 'تصميم ٢٢', img: 'hafzat__d28.jpg' },
        { n: 'تصميم ٢٣', img: 'hafzat__d29.jpg' },
        { n: 'تصميم ٢٤', img: 'hafzat__d30.jpg' },
        { n: 'تصميم ٢٥', img: 'hafzat__d31.jpg' },
        { n: 'تصميم ٢٦', img: 'hafzat__d32.jpg' },
        { n: 'تصميم ٢٧', img: 'hafzat__d33.jpg' },
        { n: 'تصميم ٢٨', img: 'hafzat__d34.jpg' },
        { n: 'تصميم ٢٩', img: 'hafzat__d35.jpg' },
        { n: 'تصميم ٣٠', img: 'hafzat__d36.jpg' },
        { n: 'تصميم ٣١', img: 'hafzat__d37.jpg' },
        { n: 'تصميم ٣٢', img: 'hafzat__d38.jpg' },
        { n: 'تصميم ٣٣', img: 'hafzat__d39.jpg' },
        { n: 'تصميم ٣٤', img: 'hafzat__d40.jpg' },
        { n: 'تصميم ٣٥', img: 'hafzat__d41.jpg' },
        { n: 'تصميم ٣٦', img: 'hafzat__d42.jpg' },
        { n: 'تصميم ٣٧', img: 'hafzat__d43.jpg' },
        { n: 'تصميم ٣٨', img: 'hafzat__d44.jpg' },
        { n: 'تصميم ٣٩', img: 'hafzat__d45.jpg' },
        { n: 'تصميم ٤٠', img: 'hafzat__d46.jpg' },
        { n: 'تصميم ٤١', img: 'hafzat__d47.jpg' },
        { n: 'تصميم ٤٢', img: 'hafzat__d48.jpg' },
        { n: 'تصميم ٤٣', img: 'hafzat__d49.jpg' },
        { n: 'تصميم ٤٤', img: 'hafzat__d50.jpg' },
        { n: 'تصميم ٤٥', img: 'hafzat__d51.jpg' },
        { n: 'تصميم ٤٦', img: 'hafzat__d52.jpg' },
        { n: 'تصميم ٤٧', img: 'hafzat__d53.jpg' },
        { n: 'تصميم ٤٨', img: 'hafzat__d54.jpg' },
        { n: 'تصميم ٤٩', img: 'hafzat__d55.jpg' },
        { n: 'تصميم ٥٠', img: 'hafzat__d56.jpg' },
        { n: 'تصميم ٥١', img: 'hafzat__d57.jpg' },
        { n: 'تصميم ٥٢', img: 'hafzat__d58.jpg' },
        { n: 'تصميم ٥٣', img: 'hafzat__d59.jpg' },
        { n: 'تصميم ٥٤', img: 'hafzat__d60.jpg' }
    ];
    var DESIGNS = designsFromGallery() || DESIGNS_7D;
    var ITEM = box.getAttribute('data-item') || 'حافظة سجادة';
    var PLACE = box.getAttribute('data-place') || 'أوضتك';
    var PLACE_ADJ = box.getAttribute('data-place-adj') || 'صغيرة';
    var CLEAR = 1.2;   /* أقل مسافة نسيبها: 60 سم من كل ناحية */
    var WA_BASE = 'https://wa.me/201144302173?text=';

    var IMG_BASE = box.getAttribute('data-img-base') || 'assets/md/';

    var current = null;    /* المقاس المختار */
    var chosen = -1;       /* التصميم المختار */

    function num(v) {
        var n = parseFloat(String(v).replace(/[٠-٩]/g, function (d) {
            return String(d.charCodeAt(0) - 0x0660);
        }).replace(',', '.'));
        return isFinite(n) ? n : NaN;
    }
    function cm(m) { return Math.round(m * 100); }

    function buildStrip() {
        if (stripEl.childElementCount) { return; }
        DESIGNS.forEach(function (d, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'sc-d';
            b.setAttribute('aria-pressed', 'false');
            b.setAttribute('aria-label', d.n);
            b.innerHTML = '<img src="' + (d.abs ? d.img : IMG_BASE + d.img) + '" alt="' + d.n + '" width="46" height="58"' +
                (i < 8 ? '' : ' loading="lazy"') + ' decoding="async">';
            b.addEventListener('click', function () { choose(i); });
            stripEl.appendChild(b);
        });
    }

    function choose(i) {
        chosen = i;
        [].slice.call(stripEl.children).forEach(function (el, k) {
            el.classList.toggle('is-on', k === i);
            el.setAttribute('aria-pressed', k === i ? 'true' : 'false');
        });
        pickEl.textContent = 'التصميم المختار: ' + DESIGNS[i].n;
        pickEl.hidden = false;
        updateWa();
    }

    function updateWa() {
        if (!current) { return; }
        var txt = 'السلام عليكم، عايز أطلب ' + ITEM + ' مقاس ' + current.label;
        if (chosen >= 0) { txt += '، ' + DESIGNS[chosen].n; }
        waEl.setAttribute('href', WA_BASE + encodeURIComponent(txt + '.'));
    }

    function fail(msg) {
        errEl.textContent = msg;
        errEl.hidden = false;
        out.hidden = true;
    }

    function run() {
        var w = num(form.elements.w.value);
        var l = num(form.elements.l.value);

        if (!isFinite(w) || !isFinite(l) || w <= 0 || l <= 0) {
            fail('اكتب عرض وطول الأوضة بالمتر الأول.');
            return;
        }
        if (w > 20 || l > 20) {
            fail('اكتب المقاس بالمتر، مثال: 4 (مش 400).');
            return;
        }
        if (w < 1 || l < 1) {
            fail('المقاس صغير أوي، اتأكد إنك كاتبه بالمتر.');
            return;
        }

        var roomW = cm(w), roomL = cm(l);
        var pick = null, small = false;

        for (var i = 0; i < SIZES.length; i++) {
            var s = SIZES[i];
            if (s.w <= roomW - CLEAR * 100 && s.l <= roomL - CLEAR * 100) {
                pick = s;
                break;
            }
        }
        if (!pick) {
            pick = SIZES[SIZES.length - 1];
            small = true;
        }
        current = pick;

        resEl.innerHTML =
            '<span class="sc-res-l">المقاس المناسب ل' + PLACE + '</span>' +
            '<b class="sc-size">' + pick.label + '</b>' +
            '<span class="sc-tag">' + ITEM + '</span>';

        if (small) {
            noteEl.textContent = PLACE + ' ' + PLACE_ADJ + ' على المقاسات الأكبر، وده أصغر مقاس عندنا.';
        } else {
            noteEl.textContent = 'بنسيب من 60 لـ75 سم من كل ناحية، والمقاس ده أكبر مقاس بيسيب المسافة دي في ' + PLACE + '.';
        }

        priceEl.textContent = pick.price + ' جنيه';
        updateWa();
        buildStrip();

        errEl.hidden = true;
        errEl.textContent = '';
        out.hidden = false;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        run();
    });
})();
/* SIZE-CALC-END */
