/* MARQUEE — شريط الفئات بيلف لوحده، وبيتسحب بالإيد في الاتجاهين */
(function () {
    var mq = document.querySelector('[data-mq]');
    if (!mq) return;
    var track = mq.querySelector('.mq-track');
    if (!track) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    var items = [].slice.call(track.children);
    if (!items.length) return;
    items.forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        var a = c.querySelector('a');
        if (a) a.setAttribute('tabindex', '-1');
        track.appendChild(c);
    });
    [].slice.call(track.querySelectorAll('a, img')).forEach(function (el) {
        el.setAttribute('draggable', 'false');
    });
    mq.addEventListener('dragstart', function (e) { e.preventDefault(); });

    var sign = getComputedStyle(mq).direction === 'rtl' ? 1 : -1;
    var half = 0, tx = 0, velocity = 0, ramp = 0, resumeAt = 0;
    var dragging = false, pointerId = null;
    var startX = 0, startTx = 0, moved = 0, samples = [], suppressClick = false, captured = false;
    var lastFrame = 0;

    function autoSpeed() { return window.innerWidth < 820 ? 38 : 52; }

    function norm(v) {
        if (!half) return 0;
        v = v % half;
        if (sign < 0) { if (v > 0) v -= half; }
        else { if (v < 0) v += half; }
        return v;
    }

    function apply() {
        track.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, 0, 0)';
    }

    function measure() {
        var w = track.scrollWidth;
        half = w ? w / 2 : 0;
        tx = norm(tx);
        apply();
    }

    function frame(now) {
        window.requestAnimationFrame(frame);
        if (!lastFrame) lastFrame = now;
        var dt = Math.min(64, now - lastFrame);
        lastFrame = now;
        if (!half || dragging || document.hidden) return;

        if (velocity) {
            tx = norm(tx + velocity * dt);
            velocity *= Math.pow(0.93, dt / 16.7);
            if (Math.abs(velocity) < 0.015) { velocity = 0; resumeAt = now + 500; }
            apply();
            return;
        }
        if (now < resumeAt) return;
        if (ramp < 1) ramp = Math.min(1, ramp + dt / 280);
        tx = norm(tx + sign * autoSpeed() * (dt / 1000) * ramp);
        apply();
    }

    mq.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerId = e.pointerId;
        dragging = true;
        moved = 0;
        velocity = 0;
        ramp = 0;
        startX = e.clientX;
        startTx = tx;
        samples = [{ x: e.clientX, t: e.timeStamp }];
        mq.classList.add('is-dragging');
    });

    mq.addEventListener('pointermove', function (e) {
        if (!dragging || e.pointerId !== pointerId) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > moved) moved = Math.abs(dx);
        /* مش بنمسك المؤشر غير لما يبقى ده سحب حقيقي — المسك من أول لمسة بيمنع
           الكليك إنه يوصل للينك جوه الكارت، فالكارت مبيفتحش */
        if (!captured && Math.abs(dx) > 6) {
            captured = true;
            try { mq.setPointerCapture(e.pointerId); } catch (err) {}
        }
        tx = norm(startTx + dx);
        apply();
        samples.push({ x: e.clientX, t: e.timeStamp });
        while (samples.length > 2 && e.timeStamp - samples[0].t > 140) samples.shift();
    });

    function endDrag(e) {
        if (!dragging) return;
        if (e && e.pointerId !== pointerId) return;
        dragging = false;
        mq.classList.remove('is-dragging');
        if (captured) {
            try { mq.releasePointerCapture(pointerId); } catch (err) {}
            captured = false;
        }

        velocity = 0;
        if (samples.length >= 2) {
            var a = samples[0], b = samples[samples.length - 1];
            var dt = b.t - a.t;
            if (dt > 8) {
                var v = (b.x - a.x) / dt;
                if (Math.abs(v) > 0.12) velocity = Math.max(-3, Math.min(3, v));
            }
        }
        resumeAt = performance.now() + (velocity ? 650 : 450);
        ramp = 0;

        suppressClick = moved > 6;
        if (suppressClick) {
            window.setTimeout(function () { suppressClick = false; }, 0);
        }
    }

    mq.addEventListener('pointerup', endDrag);
    mq.addEventListener('pointercancel', endDrag);

    mq.addEventListener('click', function (e) {
        if (!suppressClick) return;
        e.preventDefault();
        e.stopPropagation();
    }, true);

    document.addEventListener('visibilitychange', function () { lastFrame = 0; });

    measure();
    mq.classList.add('mq--ready');
    apply();
    window.requestAnimationFrame(frame);
    window.addEventListener('load', measure);
    window.addEventListener('resize', measure);
})();
