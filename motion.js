/* =========================================================
   motion.js — пружины, жесты 1:1, инерция и прерываемость
   Основано на apple-design: WWDC "Designing Fluid Interfaces"
   ========================================================= */

const Motion = (() => {
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const transparencyQuery = window.matchMedia('(prefers-reduced-transparency: reduce)');

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  // Apple: проекция точки покоя по скорости жеста
  function project(initialVelocity, decelerationRate = 0.998) {
    return (initialVelocity / 1000) * decelerationRate / (1 - decelerationRate);
  }

  // Apple: мягкое сопротивление на границах
  function rubberband(overshoot, dimension, constant = 0.55) {
    return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
  }

  /**
   * Пружина с параметрами damping ratio и response (не "длительность").
   * Всегда стартует из текущего экранного значения и принимает скорость
   * на входе, поэтому жест можно перехватить и развернуть в любой момент.
   */
  function spring({ from = 0, to = 0, velocity = 0, damping = 1, response = 0.4, onUpdate, onComplete } = {}) {
    let value = from;
    let vel = velocity;
    let target = to;
    let raf = 0;
    let last = 0;
    const omega = (2 * Math.PI) / response;
    const k = omega * omega;
    const c = 2 * damping * omega;

    function tick(ts) {
      if (!last) last = ts;
      const dt = Math.min((ts - last) / 1000, 1 / 30);
      last = ts;
      const steps = Math.max(1, Math.ceil(dt / 0.008));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const acceleration = -k * (value - target) - c * vel;
        vel += acceleration * h;
        value += vel * h;
      }
      if (onUpdate) onUpdate(value, vel);
      if (Math.abs(value - target) < 0.4 && Math.abs(vel) < 4) {
        value = target;
        vel = 0;
        if (onUpdate) onUpdate(value, 0);
        raf = 0;
        if (onComplete) onComplete();
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return {
      get value() { return value; },
      get velocity() { return vel; },
      get target() { return target; },
      retarget(next, nextVelocity) {
        target = next;
        if (typeof nextVelocity === 'number') vel = nextVelocity;
        if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
      },
      stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    };
  }

  function pointerVelocity(history) {
    if (history.length < 2) return 0;
    const last = history[history.length - 1];
    let first = history[0];
    for (let i = history.length - 1; i >= 0; i--) {
      if (last.t - history[i].t > 100) { first = history[i]; break; }
    }
    const dt = (last.t - first.t) / 1000;
    return dt > 0 ? (last.p - first.p) / dt : 0;
  }

  /**
   * Перетаскивание одной оси с захватом указателя, гистерезисом,
   * резиновыми границами, проекцией инерции и прерываемой пружиной.
   */
  function createDrag(el, opts) {
    const axis = opts.axis === 'y' ? 'y' : 'x';
    const coord = (e) => (axis === 'x' ? e.clientX : e.clientY);
    const threshold = opts.threshold ?? 8;
    const dimension = opts.dimension ?? 600;
    let min = opts.min ?? 0;
    let max = opts.max ?? 0;
    let snaps = opts.snaps ?? [0];
    let value = opts.value ?? 0;
    let activeSpring = null;
    let pressed = false;
    let dragging = false;
    let pointerId = null;
    let startPointer = 0;
    let startValue = 0;
    let history = [];
    let suppressClick = false;

    function apply(v) { value = v; opts.onChange(v); }

    function nearest(v) {
      if (!snaps.length) return clamp(v, min, max);
      return snaps.reduce((best, candidate) =>
        Math.abs(candidate - v) < Math.abs(best - v) ? candidate : best, snaps[0]);
    }

    function stopSpring() {
      if (activeSpring) { activeSpring.stop(); activeSpring = null; }
    }

    function animateTo(target, velocity = 0, onComplete) {
      stopSpring();
      if (reducedQuery.matches) {
        apply(target);
        if (onComplete) onComplete();
        return null;
      }
      activeSpring = spring({
        from: value,
        to: target,
        velocity,
        damping: opts.momentumDamping ?? 0.8,
        response: opts.response ?? 0.32,
        onUpdate: apply,
        onComplete: () => { activeSpring = null; if (onComplete) onComplete(); }
      });
      return activeSpring;
    }

    function settle(velocity) {
      if (reducedQuery.matches) {
        apply(nearest(value));
        if (opts.onEnd) opts.onEnd(value, 0);
        return;
      }
      const projected = value + project(velocity);
      const target = nearest(projected);
      animateTo(target, velocity, () => { if (opts.onEnd) opts.onEnd(value, 0); });
    }

    function onDown(e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      stopSpring();
      pointerId = e.pointerId;
      pressed = true;
      dragging = false;
      startPointer = coord(e);
      startValue = value;
      history = [{ p: startPointer, t: performance.now() }];
      if (opts.onPress) opts.onPress();
    }

    function onMove(e) {
      if (!pressed || e.pointerId !== pointerId) return;
      const p = coord(e);
      const delta = p - startPointer;
      if (!dragging) {
        if (Math.abs(delta) < threshold) return;
        dragging = true;
        el.classList.add('is-dragging');
        try { el.setPointerCapture(pointerId); } catch (_) {}
        if (opts.onDragStart) opts.onDragStart();
      }
      history.push({ p, t: performance.now() });
      if (history.length > 6) history.shift();
      let next = startValue + delta;
      if (next < min) next = min - rubberband(min - next, dimension);
      if (next > max) next = max + rubberband(next - max, dimension);
      apply(next);
      e.preventDefault();
    }

    function finish(e) {
      if (!pressed || (e && e.pointerId !== pointerId)) return;
      pressed = false;
      if (pointerId !== null) {
        try { if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId); } catch (_) {}
      }
      pointerId = null;
      if (!dragging) { if (opts.onTap) opts.onTap(); return; }
      dragging = false;
      el.classList.remove('is-dragging');
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 80);
      const velocity = pointerVelocity(history);
      if (opts.onDragEnd) opts.onDragEnd(value, velocity);
      settle(velocity);
    }

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove, { passive: false });
    el.addEventListener('pointerup', finish);
    el.addEventListener('pointercancel', finish);
    el.addEventListener('click', (e) => {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
    }, true);

    return {
      get value() { return value; },
      setBounds(next) {
        if (typeof next.min === 'number') min = next.min;
        if (typeof next.max === 'number') max = next.max;
        if (Array.isArray(next.snaps)) snaps = next.snaps;
        value = clamp(value, min, max);
      },
      setValue(v) { stopSpring(); apply(v); },
      animateTo,
      stop: stopSpring
    };
  }

  // Мгновенная обратная связь на нажатие — до события click
  function initPressFeedback() {
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest && e.target.closest('.pressable');
      if (target) target.classList.add('is-pressed');
    }, true);
    ['pointerup', 'pointercancel'].forEach((type) => {
      document.addEventListener(type, (e) => {
        const target = e.target.closest && e.target.closest('.pressable');
        if (target) target.classList.remove('is-pressed');
      }, true);
    });
    document.addEventListener('pointerleave', () => {
      document.querySelectorAll('.pressable.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
    });
  }

  return {
    project,
    rubberband,
    spring,
    createDrag,
    initPressFeedback,
    prefersReduced: () => reducedQuery.matches,
    prefersReducedTransparency: () => transparencyQuery.matches,
    reducedQuery
  };
})();
