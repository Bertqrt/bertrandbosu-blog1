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

// Back-to-top button: shows after scrolling down, hides while it scrolls you up.
(function () {
  var backToTop = document.getElementById('back-to-top');
  if (!backToTop) return;
  var isScrollingToTop = false;

  function getScrollPosition() {
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  function checkScrollVisibility() {
    if (isScrollingToTop) return;
    if (getScrollPosition() > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', checkScrollVisibility, { passive: true });

  backToTop.addEventListener('click', function () {
    isScrollingToTop = true;
    backToTop.classList.remove('visible');
    backToTop.blur();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    var interval = setInterval(function () {
      if (getScrollPosition() <= 10) {
        clearInterval(interval);
        isScrollingToTop = false;
        backToTop.classList.remove('visible');
      }
    }, 50);

    setTimeout(function () {
      clearInterval(interval);
      isScrollingToTop = false;
      checkScrollVisibility();
    }, 1000);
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

// Homepage: hide the new-post dot once the latest post is older than
// `new_post_days` in _config.yml.
document.querySelectorAll('.new-dot').forEach(function (dot) {
  var days = parseFloat(dot.dataset.days) || 3;
  var daysSince = (Date.now() - new Date(dot.dataset.date)) / (1000 * 60 * 60 * 24);
  if (daysSince > days) {
    dot.remove();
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

// Post page: reading progress bar under the header.
(function () {
  var bar = document.querySelector('.reading-progress-bar');
  var content = document.querySelector('.post-content');
  var header = document.querySelector('.site-header');
  if (!bar || !content) return;
  var ticking = false;

  function update() {
    ticking = false;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var rect = content.getBoundingClientRect();
    var top = rect.top + scrollY - (header ? header.offsetHeight : 0);
    var end = rect.bottom + scrollY - window.innerHeight;
    var progress = end <= top ? 1 : (scrollY - top) / (end - top);
    progress = Math.min(1, Math.max(0, progress));
    bar.style.transform = 'scaleX(' + progress + ')';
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
