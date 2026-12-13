// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  toggle.textContent = open ? '✕' : '☰';
});

// Close the menu after picking a link on mobile
links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (links.classList.contains('open')) toggle.click();
  });
});

// Featured project screenshot gallery
const mainImage = document.getElementById('gallery-image');
const caption = document.getElementById('gallery-caption');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    mainImage.src = thumb.dataset.src;
    mainImage.alt = thumb.dataset.caption;
    caption.textContent = thumb.dataset.caption;
    thumbs.forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

// Keep the footer year current
document.getElementById('year').textContent = new Date().getFullYear();
