// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
});

// Close the menu when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Gallery lightbox (only initializes on the gallery page)
const galleryTriggers = document.querySelectorAll('.gallery-trigger');

if (galleryTriggers.length) {
  const images = Array.from(galleryTriggers).map((trigger) => {
    const figure = trigger.closest('figure');
    const img = trigger.querySelector('img');
    return {
      src: img.getAttribute('src'),
      alt: img.alt,
      caption: figure.querySelector('.gallery-caption').textContent.trim(),
      index: figure.querySelector('.gallery-index').textContent.trim()
    };
  });

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Photo viewer');
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close photo viewer">&times;</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous photo">&#8249;</button>
    <figure class="lightbox-figure">
      <img class="lightbox-image" alt="" />
      <figcaption class="lightbox-caption"></figcaption>
    </figure>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next photo">&#8250;</button>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector('.lightbox-image');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeButton = lightbox.querySelector('.lightbox-close');
  let activeIndex = 0;
  let lastFocused = null;

  const show = (index) => {
    activeIndex = (index + images.length) % images.length;
    const image = images[activeIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${image.index}  ·  ${image.caption}`;
  };

  const open = (index) => {
    lastFocused = document.activeElement;
    show(index);
    lightbox.classList.add('open');
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };

  const close = () => {
    lightbox.classList.remove('open');
    document.body.classList.remove('lightbox-open');
    lightboxImage.removeAttribute('src');
    if (lastFocused) lastFocused.focus();
  };

  galleryTriggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => open(index));
  });

  closeButton.addEventListener('click', close);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(activeIndex - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(activeIndex + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(activeIndex - 1);
    if (event.key === 'ArrowRight') show(activeIndex + 1);
  });
}
