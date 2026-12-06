(function () {
  var KEY = 'faculty-theme';
  var root = document.documentElement;

  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function current() {
    return root.getAttribute('data-theme') || localStorage.getItem(KEY) || systemTheme();
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var dark = theme === 'dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
      /* Lucide Icons - ISC License https://lucide.dev */
      btn.innerHTML = dark
        ? '<svg class="theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
        : '<svg class="theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'light' || saved === 'dark' ? saved : systemTheme());

  function mount() {
    var nav = document.querySelector('nav');
    if (!nav) return;

    var links = nav.querySelector('.nav-links');
    if (!links) {
      links = document.createElement('div');
      links.className = 'nav-links';
      var nodes = Array.prototype.slice.call(nav.children);
      nodes.forEach(function (child) {
        if (child.id === 'nav-actions' || (child.classList && child.classList.contains('nav-actions'))) return;
        if (child.tagName === 'A') links.appendChild(child);
      });
      nav.insertBefore(links, nav.firstChild);
    }

    var actions = document.getElementById('nav-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.id = 'nav-actions';
      actions.className = 'nav-actions';
      nav.appendChild(actions);
    }

    if (!document.getElementById('signin-btn')) {
      var signin = document.createElement('button');
      signin.type = 'button';
      signin.id = 'signin-btn';
      signin.className = 'signin-btn';
      signin.setAttribute('aria-label', 'Sign in');
      signin.title = 'Sign in';
      signin.innerHTML = '<svg class="signin-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg><span>Sign in</span>';
      signin.addEventListener('click', openComingSoon);
      actions.appendChild(signin);
    }

    if (!document.getElementById('theme-toggle')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'theme-toggle';
      btn.className = 'theme-toggle';
      btn.addEventListener('click', function () {
        apply(current() === 'dark' ? 'light' : 'dark');
      });
      actions.appendChild(btn);
    }

    apply(current());
  }

  function closeComingSoon() {
    var modal = document.getElementById('coming-soon-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    window.setTimeout(function () { modal.hidden = true; }, 220);
  }

  function openComingSoon() {
    var modal = document.getElementById('coming-soon-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'coming-soon-modal';
      modal.className = 'modal coming-soon-modal';
      modal.hidden = true;
      modal.innerHTML =
        '<div class="modal-backdrop" data-close="coming-soon"></div>' +
        '<div class="modal-panel coming-soon-panel" role="dialog" aria-modal="true" aria-labelledby="coming-soon-title">' +
          '<button type="button" class="modal-close" data-close="coming-soon" aria-label="Close">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
          '<div class="coming-soon-body">' +
            '<div class="coming-soon-icon" aria-hidden="true">' +
              '<img src="icons/hard-hat.svg" alt="" width="40" height="40">' +
              '<img class="coming-soon-icon-badge" src="icons/cone-striped.svg" alt="" width="18" height="18">' +
            '</div>' +
            '<p class="modal-kicker">Faculty portal</p>' +
            '<h3 id="coming-soon-title">In progress</h3>' +
            '<p class="mu">Sign-in will be available once the backend is connected.</p>' +
            '<button type="button" class="btn" data-close="coming-soon">OK</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) {
        var t = e.target.closest('[data-close="coming-soon"]');
        if (t) closeComingSoon();
      });
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeComingSoon();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      var manual = null;
      try { manual = localStorage.getItem(KEY); } catch (err) {}
      if (manual !== 'light' && manual !== 'dark') apply(e.matches ? 'dark' : 'light');
    });
  }
})();
