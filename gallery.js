// Gallery filtering + lightbox
(function () {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const items = Array.from(grid.querySelectorAll('.gallery-item'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbCounter = document.getElementById('lbCounter');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let visibleItems = items.slice();
  let currentIndex = 0;
  let lastTrigger = null;

  function showCurrent() {
    if (!visibleItems.length) return;
    const figure = visibleItems[currentIndex];
    const trigger = figure.querySelector('.gallery-trigger');
    const img = trigger.querySelector('img');

    lbImage.src = img.getAttribute('src');
    lbImage.alt = img.getAttribute('alt') || '';
    lbCaption.textContent = figure.dataset.caption || '';
    lbCounter.textContent = (currentIndex + 1) + ' / ' + visibleItems.length;
  }

  function openLightbox(figure, trigger) {
    const index = visibleItems.indexOf(figure);
    if (index === -1) return;
    currentIndex = index;
    lastTrigger = trigger;
    showCurrent();
    lightbox.hidden = false;
    document.body.classList.add('lb-open');
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastTrigger) lastTrigger.focus();
  }

  function step(direction) {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
    showCurrent();
  }

  // Open a photo
  items.forEach(function (figure) {
    const trigger = figure.querySelector('.gallery-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      openLightbox(figure, trigger);
    });
  });

  // Filter photos
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      filterButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      visibleItems = items.filter(function (figure) {
        const match = filter === 'all' || figure.dataset.category === filter;
        figure.hidden = !match;
        return match;
      });

      if (!lightbox.hidden) {
        const activeFigure = visibleItems[currentIndex];
        if (!activeFigure) {
          closeLightbox();
        } else {
          showCurrent();
        }
      }
    });
  });

  // Lightbox controls
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (event) {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      step(-1);
    } else if (event.key === 'ArrowRight') {
      step(1);
    }
  });

  // Refresh an open lightbox when the language changes.
  document.addEventListener('bamhrhc:languagechange', function () {
    if (!lightbox.hidden) showCurrent();
  });
})();
