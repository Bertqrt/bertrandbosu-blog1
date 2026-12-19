// All of the site's behavior lives here. Every block checks that its
// element exists first, so this one file is safe to load on every page.
// (The theme is set by a small inline script in the <head> instead, so the
// page never flashes the wrong colors before this file loads.)

// Swap a button's label for a moment ("Copied", "Link copied"), then set it
// back to `resetTo`, or to whatever it said before.
function flashLabel(btn, text, className, resetTo) {
  var old = resetTo || btn.textContent;
  btn.textContent = text;
  if (className) btn.classList.add(className);
  setTimeout(function () {
    btn.textContent = old;
    if (className) btn.classList.remove(className);
  }, 1800);
}

// Copy text to the clipboard and confirm on the button that was clicked.
function copyWithFeedback(btn, text) {
  navigator.clipboard.writeText(text).then(function () {
    flashLabel(btn, 'Copied', 'copied', 'Copy');
  }).catch(function () {});
}

// Light/dark toggle in the header.
(function () {
  var toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', function () {
    var html = document.documentElement;
    var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

// Back-to-top button with a scroll progress ring. The ring fills clockwise
// from 12 o'clock as you scroll: empty at the top, a full circle at the bottom.
(function () {
  var btn = document.getElementById('back-to-top');
  if (!btn) return;
  var circle = btn.querySelector('.ring .progress');
  var CIRCUMFERENCE = 150.8; // 2 * pi * 24, the ring's radius
  var SHOW_AFTER = 500;      // px scrolled before the button appears
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lastProgress = -1;
  var lastVisible = null;
  var ticking = false;

  function update() {
    ticking = false;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    progress = Math.round(progress * 1000) / 1000;

    // Only touch the DOM when something actually changed.
    if (progress !== lastProgress) {
      lastProgress = progress;
      circle.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
    }
    var visible = scrollY > SHOW_AFTER;
    if (visible !== lastVisible) {
      lastVisible = visible;
      btn.classList.toggle('visible', visible);
      btn.tabIndex = visible ? 0 : -1; // keep keyboard focus off it while hidden
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
  update();

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    btn.blur();
  });
})();

// Homepage: build the email address only when clicked, so bots scraping
// the page don't find it.
(function () {
  var link = document.querySelector('.email-link');
  if (!link) return;
  link.addEventListener('click', function (e) {
    e.preventDefault();
    window.location.href = 'mailto:' + link.dataset.user + '@' + link.dataset.domain;
  });
})();

// Homepage: hide the "new" label once the latest post is older than
// `new_post_days` in _config.yml.
document.querySelectorAll('.new-label').forEach(function (label) {
  var days = parseFloat(label.dataset.days) || 3;
  var daysSince = (Date.now() - new Date(label.dataset.date)) / (1000 * 60 * 60 * 24);
  if (daysSince > days) {
    label.remove();
  }
});

// Post page: "Share this Thought" uses the phone's share sheet, or copies
// the link where that isn't available.
(function () {
  var btn = document.querySelector('.share-btn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var data = { title: btn.dataset.title, url: window.location.href };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(data.url).then(function () {
        flashLabel(btn, 'Link copied');
      }).catch(function () {});
    }
  });
})();

// Post page: add a Copy button to every code block.
(function () {
  if (!navigator.clipboard) return;
  document.querySelectorAll('.post-content pre').forEach(function (pre) {
    var wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code');
    wrapper.appendChild(btn);

    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      copyWithFeedback(btn, code.innerText.replace(/\n$/, ''));
    });
  });
})();

// RSS page: copy the feed link.
(function () {
  var btn = document.querySelector('.feed-copy');
  if (!btn) return;
  if (!navigator.clipboard) { btn.remove(); return; }
  btn.addEventListener('click', function () {
    copyWithFeedback(btn, document.querySelector('.feed-url code').textContent);
  });
})();
