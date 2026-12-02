/* CORA · motion.js
   Microinteracciones compartidas. Todo es progresivo: si este archivo falla,
   la interfaz sigue funcionando y se ve en su estado final. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* Inclinación 3D sutil que sigue al puntero, suavizada con interpolación.
     Solo en dispositivos con puntero fino y sin preferencia de movimiento reducido. */
  function initTilt(el) {
    var max = parseFloat(el.getAttribute('data-tilt')) || 8;
    var target = { x: 0, y: 0 }, current = { x: 0, y: 0 }, raf = null;
    var host = el.closest('[data-tilt-host]') || el.parentElement || el;

    function frame() {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      // Se exponen como variables CSS para que cada componente componga su propia transformación.
      el.style.setProperty('--tilt-x', current.x.toFixed(2) + 'deg');
      el.style.setProperty('--tilt-y', current.y.toFixed(2) + 'deg');
      if (Math.abs(target.x - current.x) > 0.01 || Math.abs(target.y - current.y) > 0.01) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = null;
      }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    host.addEventListener('pointermove', function (e) {
      if (reduceMotion.matches || !finePointer.matches) return;
      var r = el.getBoundingClientRect();
      var px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      target.x = Math.max(-1, Math.min(1, px)) * max;
      target.y = Math.max(-1, Math.min(1, py)) * -max;
      kick();
    });
    host.addEventListener('pointerleave', function () { target.x = 0; target.y = 0; kick(); });
  }

  /* Estado de carga en formularios tradicionales (el envío sigue siendo nativo). */
  function initFormLoading(form) {
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type="submit"], button:not([type])');
      if (btn) btn.classList.add('is-loading');
    });
  }
  // Al volver con el botón "atrás", el navegador puede restaurar la página con el spinner activo.
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.btn.is-loading').forEach(function (b) { b.classList.remove('is-loading'); });
  });

  function init() {
    document.querySelectorAll('[data-tilt]').forEach(initTilt);
    document.querySelectorAll('form[data-loading]').forEach(initFormLoading);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.CORA = window.CORA || {};
  window.CORA.reduceMotion = function () { return reduceMotion.matches; };
})();
