/* keen. — Lead Intake Systems Case Study Microsite
   Shared behaviour (ported from Clever's microsite + interactive helpers) */
(function () {
  'use strict';

  /* ============================================================
     LOOM CONFIGURATION — embedded Loom walkthrough URL
     ============================================================ */
  var LOOM_EMBED_URL = 'https://www.loom.com/embed/c41e73315c6f417eb8bb08e67d73591c';

  /* ---------- URL params: ?name=Luke ---------- */
  var qs = new URLSearchParams(location.search);
  var rawName = (qs.get('name') || '').trim();
  var unresolvedName = /[\[\]{}<>§]/.test(rawName);
  var resolvedName = unresolvedName ? '' : rawName;
  var first = resolvedName ? resolvedName.split(/\s+/)[0] : '';
  first = first ? first.charAt(0).toUpperCase() + first.slice(1) : '';

  window.KEEN = { first: first, qs: qs, loomUrl: LOOM_EMBED_URL };

  document.querySelectorAll('[data-greet]').forEach(function (el) {
    el.textContent = first ? 'Hi ' + first + '!' : 'Hi Clever team!';
  });
  document.querySelectorAll('[data-name]').forEach(function (el) {
    el.textContent = first || 'team';
  });
  if (first) {
    document.title = document.title.replace('Clever Team', first);
  }

  /* carry ?name across internal links */
  document.querySelectorAll('a[data-carry]').forEach(function (a) {
    if (!first) return;
    var href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http')) return;
    var parts = href.split('#');
    var base = parts[0];
    var hash = parts[1] ? '#' + parts[1] : '';
    var sep = base.indexOf('?') === -1 ? '?' : '&';
    a.setAttribute('href', base + sep + 'name=' + encodeURIComponent(resolvedName) + hash);
  });

  /* ---------- Loom slot hydration (real Loom shown immediately; click-gated until reader scrolls) ---------- */
  var loomUnlocked = false;

  function mountLiveLoomSlots() {
    if (!LOOM_EMBED_URL) return;
    document.querySelectorAll('[data-loom-slot]').forEach(function (slot) {
      if (slot.dataset.mounted === '1') return;
      slot.dataset.mounted = '1';
      slot.classList.add('has-embed');
      slot.innerHTML =
        '<iframe class="loom-frame" src="' + LOOM_EMBED_URL + '" allowfullscreen allow="autoplay; fullscreen; picture-in-picture" title="3-minute Loom walkthrough"></iframe>' +
        '<div class="loom-gate-shield" data-loom-shield aria-label="Loom walkthrough (best watched after reading)"></div>' +
        '<span class="st-hint-pill" data-loom-badge>Best watched after reading ↓</span>';
      var shield = slot.querySelector('[data-loom-shield]');
      if (shield) {
        shield.addEventListener('click', function (e) {
          e.stopPropagation();
          handleLoomClick();
        });
      }
    });
  }

  function launchLoomDirectly() {
    if (LOOM_EMBED_URL) {
      mountLiveLoomSlots();
      document.querySelectorAll('[data-loom-slot]').forEach(function (slot) {
        slot.classList.add('is-unlocked');
      });
    } else {
      var modal = document.getElementById('loomModal');
      if (modal) modal.classList.add('open');
    }
  }

  function unlockLoom(autoLaunch) {
    loomUnlocked = true;
    document.querySelectorAll('[data-loom-badge]').forEach(function (el) {
      el.textContent = '✓ Ready to watch';
      el.classList.add('is-ready');
    });
    document.querySelectorAll('[data-loom-slot]').forEach(function (slot) {
      slot.classList.add('is-unlocked');
    });
    if (autoLaunch && !LOOM_EMBED_URL) launchLoomDirectly();
  }

  window.KEEN.unlockLoom = unlockLoom;
  window.KEEN.isLoomUnlocked = function () { return loomUnlocked; };

  function handleLoomClick() {
    if (loomUnlocked) {
      launchLoomDirectly();
    } else {
      var gate = document.getElementById('loomGateModal');
      if (gate) gate.classList.add('open');
      else unlockLoom(true);
    }
  }

  mountLiveLoomSlots();

  document.querySelectorAll('[data-loom-slot]').forEach(function (slot) {
    slot.addEventListener('click', function () {
      if (loomUnlocked && LOOM_EMBED_URL) return;
      handleLoomClick();
    });
    slot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (loomUnlocked && LOOM_EMBED_URL) return;
        e.preventDefault();
        handleLoomClick();
      }
    });
  });

  /* Modal close handlers */
  document.querySelectorAll('[data-modal-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var m = btn.closest('.modal');
      if (m) m.classList.remove('open');
    });
  });
  document.querySelectorAll('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (e.target === m) m.classList.remove('open');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach(function (m) { m.classList.remove('open'); });
    }
  });

  /* ---------- Mobile menu ---------- */
  var mbtn = document.querySelector('[data-mbtn]');
  var mmenu = document.querySelector('[data-mmenu]');
  if (mbtn && mmenu) {
    mbtn.addEventListener('click', function () {
      var open = mmenu.classList.toggle('open');
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mmenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mmenu.classList.remove('open'); });
    });
  }

  /* ---------- nav shadow ---------- */
  var nav = document.querySelector('.nav');
  var onScroll = function () { if (nav) nav.classList.toggle('stuck', window.scrollY > 12); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- scroll reveal ---------- */
  var revealables = document.querySelectorAll('.rv, .prail, .tcard, .trial-grid');
  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach(function (el) { rio.observe(el); });
    setTimeout(function () { revealables.forEach(function (el) { el.classList.add('in'); }); }, 4000);
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- active section in nav + dot rail + tnav ---------- */
  var sections = [].slice.call(document.querySelectorAll('[data-sect]'));
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"], .nav-center a[href^="#"], .dotrail a[href^="#"], .tnav a[href^="#"]'));
  if (sections.length && links.length && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* ---------- count-up stats ---------- */
  function fmt(el, v) {
    var dec = +(el.dataset.dec || 0);
    var n = dec > 0 ? v.toFixed(dec) : Math.round(v).toString();
    var p = n.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (el.dataset.prefix || '') + p.join('.') + (el.dataset.suffix || '');
  }
  function countUp(el) {
    var target = parseFloat(el.dataset.target), dur = 1600, t0 = performance.now();
    el.classList.remove('pop');
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(el, target * e);
      if (p < 1) requestAnimationFrame(step);
      else { el.textContent = fmt(el, target); void el.offsetWidth; el.classList.add('pop'); }
    })(t0);
  }
  var bigs = [].slice.call(document.querySelectorAll('.big[data-target]'));
  if (bigs.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          var el = en.target;
          if (en.isIntersecting && !el._ran) { el._ran = true; countUp(el); }
        });
      }, { threshold: 0.4 });
      bigs.forEach(function (b) { cio.observe(b); });
    }
  }

  /* ---------- generic segmented tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = group.querySelectorAll('[data-tab]');
    var panels = group.querySelectorAll('[data-panel]');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.tab;
        tabs.forEach(function (t) {
          var active = t === btn;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.dataset.panel === key);
        });
      });
    });
  });

})();
