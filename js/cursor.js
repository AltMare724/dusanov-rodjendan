(function () {
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

  var STYLE = document.createElement('style');
  STYLE.textContent = [
    '* { cursor: none !important; }',

    '#cc-cursor {',
    '  position: fixed; top: 0; left: 0;',
    '  width: 30px; height: 30px;',
    '  margin: -15px 0 0 -15px;',
    '  pointer-events: none;',
    '  z-index: 999999;',
    '  opacity: 0;',
    '  transition: opacity 200ms ease;',
    '  will-change: transform;',
    '}',
    '#cc-cursor.cc-visible { opacity: 1; }',
    '#cc-cursor svg { width: 100%; height: 100%; overflow: visible; display: block; }',

    '#cc-cursor .cc-arm {',
    '  stroke: #e8e8e8;',
    '  stroke-width: 1.6;',
    '  stroke-linecap: round;',
    '  transition: stroke 200ms ease;',
    '}',
    '#cc-cursor .cc-group {',
    '  transform-box: fill-box;',
    '  transform-origin: center;',
    '  transition: transform 240ms cubic-bezier(.4,0,.2,1);',
    '}',
    '#cc-cursor.cc-hover .cc-group { transform: rotate(25deg) scale(0.9); }',
    '#cc-cursor.cc-hover .cc-arm   { stroke: #cc3333; }',
    '#cc-cursor.cc-down  .cc-group { transform: rotate(25deg) scale(0.7); }'
  ].join('\n');
  document.head.appendChild(STYLE);

  var wrap = document.createElement('div');
  wrap.id = 'cc-cursor';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML =
    '<svg viewBox="0 0 30 30">' +
      '<g class="cc-group">' +
        '<line class="cc-arm" x1="15" y1="4"  x2="15" y2="26"></line>' +
        '<line class="cc-arm" x1="4"  y1="15" x2="26" y2="15"></line>' +
      '</g>' +
    '</svg>';

  var INTERACTIVE_SELECTOR = [
    'a', 'button', 'input', 'textarea', 'select', 'label',
    '[role="button"]', '[onclick]', '[tabindex]',
    '.level-card', '.cat-slot', '.hub-btn', '.action-btn',
    '.submit-btn', '.tut-btn', '.back-link', '.hub-shortcut-link',
    '.secret-link.revealed', '.fake-ad-cta', '.fake-ad-close',
    '.modal-close', '.wm-play-again'
  ].join(',');

  function isInteractive(el) {
    while (el && el !== document.body && el.nodeType === 1) {
      if (el.hasAttribute && el.hasAttribute('data-cc-plain')) return false;
      if (el.matches && el.matches(INTERACTIVE_SELECTOR)) return true;
      if (el.getAttribute && el.getAttribute('aria-disabled') === 'true') return false;
      el = el.parentElement;
    }
    return false;
  }

  var lastX = null, lastY = null, moved = false, visible = false, down = false;

  function ready() {
    document.body.appendChild(wrap);

    window.addEventListener('mousemove', function (e) {
      lastX = e.clientX; lastY = e.clientY;
      moved = true;
      if (!visible) { visible = true; wrap.classList.add('cc-visible'); }
    }, { passive: true });

    window.addEventListener('mousedown', function (e) {
      down = true; wrap.classList.add('cc-down');
    });
    window.addEventListener('mouseup', function () {
      down = false; wrap.classList.remove('cc-down');
    });
    document.addEventListener('mouseleave', function () {
      visible = false; wrap.classList.remove('cc-visible');
    });
    document.addEventListener('mouseenter', function () {
      if (lastX !== null) { visible = true; wrap.classList.add('cc-visible'); }
    });

    var lastHover = false;
    function tick() {
      if (moved && lastX !== null) {
        moved = false;
        wrap.style.transform = 'translate(' + lastX + 'px,' + lastY + 'px)';
        var el = document.elementFromPoint(lastX, lastY);
        var hit = !!isInteractive(el);
        if (hit !== lastHover) {
          lastHover = hit;
          wrap.classList.toggle('cc-hover', hit);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (document.body) ready();
  else document.addEventListener('DOMContentLoaded', ready);
})();
