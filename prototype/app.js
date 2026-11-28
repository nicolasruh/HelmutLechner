const pages = document.querySelectorAll('[data-page]');
const gallery = document.querySelector('.gallery');
const galleryWindow = document.querySelector('.gallery-window');
const galleryTrack = document.querySelector('.gallery-track');
const gallerySlider = document.querySelector('.gallery-slider');
const viewer = document.querySelector('.viewer');
const viewerThumbnails = document.querySelector('.viewer-thumbnails');
const viewerFooter = document.querySelector('.viewer-footer');
const viewerImage = document.querySelector('#viewer-image');
const imageError = document.querySelector('#image-error');
const imageCount = document.querySelector('#image-count');
const routeError = document.querySelector('.route-error');
const menu = document.querySelector('.menu');
const stageContainer = document.querySelector('.stage-container');
const stage = document.querySelector('.stage');
const playButton = document.querySelector('#play');
const person = document.querySelector('.person');
const personText = document.querySelector('.person-text');
const personSlider = document.querySelector('.person-slider');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const numbers = [...Array.from({ length: 18 }, (_, i) => i + 1), 20, 19, ...Array.from({ length: 17 }, (_, i) => i + 21)];
const files = numbers.map((number) => `Leinwand${String(number).padStart(3, '0')}.jpg`);
let currentIndex = 0;
let slideshowTimer = null;
let viewerIdleTimer = null;
let openStackItem = null;
let stackFollowsSelection = false;
let stackPointerActive = false;

function scaleStage() {
  stage.style.setProperty('--stage-scale', stageContainer.getBoundingClientRect().width / 1000);
}

window.addEventListener('resize', scaleStage);
scaleStage();

menu.addEventListener('click', (event) => {
  if (event.detail > 0 && menu.contains(document.activeElement)) {
    document.activeElement.blur();
  }
});

const filterDefinitions = document.querySelector('.filter-definitions defs');
const frameFilterTemplate = document.querySelector('#frame-distortion-template');
const stackFilterTemplate = document.querySelector('#stack-edge-distortion-template');
document.querySelectorAll('.tile-frame').forEach((frame, index) => {
  const filter = frameFilterTemplate.cloneNode(true);
  filter.id = `frame-distortion-${index + 1}`;
  filter.querySelector('feTurbulence').setAttribute('seed', index + 1);
  filterDefinitions.append(filter);
  frame.style.setProperty('--frame-distortion', `url(#${filter.id})`);
});

function stackNoise(x, seed) {
  const left = Math.floor(x);
  const t = x - left;
  const fade = t * t * t * (t * (t * 6 - 15) + 10);
  const gradient = (point) => {
    let hash = Math.imul(point ^ seed, 0x45d9f3b);
    hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
    return (hash ^ (hash >>> 16)) & 1 ? 1 : -1;
  };
  return gradient(left) * t * (1 - fade) + gradient(left + 1) * (t - 1) * fade;
}

function addGallerySwing(link, string, length) {
  let frame = null;
  let previousTime = null;
  let startTime = null;
  let strength = 0;

  function reset() {
    link.style.transform = '';
    string.setAttribute('d', `M 55 0 Q 55.7 ${length / 2} 55 ${length}`);
    previousTime = null;
    startTime = null;
    strength = 0;
  }

  function animate(time) {
    frame = null;
    if (reducedMotion.matches || gallery.hidden) {
      reset();
      return;
    }
    const active = link.matches(':hover') || link.matches(':focus-visible');
    if (previousTime === null) {
      previousTime = time;
      startTime = time;
    }
    const elapsed = Math.min((time - previousTime) / 1000, .1);
    previousTime = time;
    strength += ((active ? 1 : 0) - strength) * Math.min(elapsed * 5, 1);
    if (!active && strength < .005) {
      reset();
      return;
    }
    const angle = Math.sin((time - startTime) / 560) * .045 * strength;
    const x = length * Math.sin(angle);
    const y = length * (Math.cos(angle) - 1);
    link.style.transform = `translateX(-50%) translate(${x}px, ${y}px) rotate(${-angle}rad)`;
    string.setAttribute('d', `M 55 0 Q ${55.7 + x * .4} ${length / 2} ${55 + x} ${length + y}`);
    frame = requestAnimationFrame(animate);
  }

  function start() {
    if (frame === null && !reducedMotion.matches) frame = requestAnimationFrame(animate);
  }

  link.addEventListener('mouseenter', start);
  link.addEventListener('mouseleave', start);
  link.addEventListener('focus', start);
  link.addEventListener('blur', start);
  reducedMotion.addEventListener('change', start);
}

files.forEach((file, index) => {
  const top = index % 2 === 0 ? 281 : 151;
  const item = document.createElement('div');
  item.className = 'gallery-item';
  item.style.left = `${40 + index * 85}px`;
  item.innerHTML = `
    <svg class="gallery-string" viewBox="0 0 110 ${top + 6}" width="110" height="${top + 6}" aria-hidden="true">
      <path d="M 55 0 Q 55.7 ${top / 2} 55 ${top}" />
    </svg>
    <a href="#/leinwand/${index + 1}" style="top: ${top}px" aria-label="Bild ${index + 1} öffnen">
      <img src="assets/leinwand/Thumbs/${file}" alt="" loading="lazy">
    </a>`;
  addGallerySwing(item.querySelector('a'), item.querySelector('.gallery-string path'), top);
  item.querySelector('img').addEventListener('error', (event) => {
    event.currentTarget.alt = `Bild ${index + 1} nicht verfügbar`;
  });
  galleryTrack.append(item);

  const thumbnail = document.createElement('a');
  thumbnail.href = `#/leinwand/${index + 1}`;
  thumbnail.setAttribute('aria-label', `Bild ${index + 1} anzeigen`);
  thumbnail.style.setProperty('--stack-offset', `${stackNoise(index / 5 + .31, 23) * 28 + stackNoise(index / 2.5 + .47, 71) * 8}px`);
  const filter = stackFilterTemplate.cloneNode(true);
  filter.id = `stack-edge-distortion-${index + 1}`;
  filter.querySelector('feTurbulence').setAttribute('seed', index + 1);
  filterDefinitions.append(filter);
  const edge = document.createElement('span');
  edge.className = 'stack-edge';
  edge.style.setProperty('--stack-distortion', `url(#${filter.id})`);
  edge.style.backgroundImage = `linear-gradient(rgba(230, 230, 230, .3), rgba(230, 230, 230, .3)), url("assets/leinwand/Thumbs/${file}")`;
  const image = document.createElement('img');
  image.alt = '';
  image.addEventListener('load', () => {
    thumbnail.style.setProperty('--stack-width', `${80 * image.naturalWidth / image.naturalHeight}px`);
  });
  image.addEventListener('error', () => {
    image.alt = `Bild ${index + 1} nicht verfügbar`;
  });
  image.src = `assets/leinwand/Thumbs/${file}`;
  const preview = document.createElement('span');
  preview.className = 'stack-preview';
  preview.append(image);
  thumbnail.append(edge, preview);
  viewerThumbnails.append(thumbnail);
});
galleryTrack.style.width = `${40 + (files.length - 1) * 85 + 120}px`;

function openStack(item) {
  if (openStackItem === item) return;
  if (openStackItem) openStackItem.classList.remove('is-open');
  openStackItem = item;
  if (openStackItem) openStackItem.classList.add('is-open');
}

window.addEventListener('pointermove', (event) => {
  if (viewer.hidden || event.pointerType === 'touch') return;
  const item = event.target instanceof Element ? event.target.closest('.viewer-thumbnails a') : null;
  if (item) {
    stackPointerActive = true;
    stackFollowsSelection = false;
    openStack(item);
  } else if (stackPointerActive) {
    stackPointerActive = false;
    openStack(viewerThumbnails.querySelector('a:focus-visible'));
  }
});

document.addEventListener('pointerout', (event) => {
  if (event.relatedTarget === null && stackPointerActive) {
    stackPointerActive = false;
    openStack(viewerThumbnails.querySelector('a:focus-visible'));
  }
});

viewerThumbnails.addEventListener('focusin', (event) => {
  const item = event.target.closest('a');
  if (item) {
    stackFollowsSelection = false;
    openStack(item);
  }
});
viewerThumbnails.addEventListener('focusout', (event) => {
  const next = event.relatedTarget instanceof Element ? event.relatedTarget.closest('.viewer-thumbnails a') : null;
  if (!next) openStack(stackPointerActive ? viewerThumbnails.querySelector('a:hover') : null);
});

function stopSlideshow() {
  clearInterval(slideshowTimer);
  slideshowTimer = null;
  viewer.classList.remove('slideshow');
  playButton.setAttribute('aria-pressed', 'false');
}

function changeImage(offset) {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const number = Number(parts[1]);
  if (parts[0] !== 'leinwand' || parts.length !== 2 ||
      !Number.isInteger(number) || number < 1 || number > files.length) return;
  currentIndex = (number - 1 + offset + files.length) % files.length;
  location.hash = `#/leinwand/${currentIndex + 1}`;
}

function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let page = parts[0] || 'start';
  let valid = true;
  if (page === 'leinwand' && parts.length === 2) {
    const number = Number(parts[1]);
    if (Number.isInteger(number) && number >= 1 && number <= files.length) {
      currentIndex = number - 1;
      page = 'viewer';
    } else {
      valid = false;
    }
  } else if (!['start', 'person', 'malerei', 'grafik', 'plastik', 'leinwand'].includes(page) || parts.length > 1) {
    valid = false;
  }

  if (!valid) page = 'start';
  const enteringViewer = page === 'viewer' && viewer.hidden;
  if (page !== 'leinwand') {
    galleryHoverDirection = 0;
    galleryKeys.clear();
    stopGalleryScroll();
  }
  if (page !== 'viewer') {
    stopSlideshow();
    clearTimeout(viewerIdleTimer);
    viewerIdleTimer = null;
    viewer.classList.remove('controls-idle');
    stackFollowsSelection = false;
    stackPointerActive = false;
    openStack(null);
  }
  menu.dataset.theme = page;
  routeError.hidden = valid;
  pages.forEach((section) => { section.hidden = section.dataset.page !== page; });
  const titles = { start: 'Startseite', person: 'Zur Person', malerei: 'Malerei', grafik: 'Grafik', plastik: 'Plastik', leinwand: 'Leinwand', viewer: 'Leinwand' };
  document.title = `Helmut Lechner – ${titles[page]}`;

  if (page === 'viewer') {
    if (enteringViewer) {
      stackFollowsSelection = true;
      stackPointerActive = false;
    }
    if (stackFollowsSelection) openStack(viewerThumbnails.children[currentIndex]);
    imageError.hidden = true;
    viewerImage.hidden = false;
    viewerImage.alt = `Werk ${currentIndex + 1} aus der Galerie Leinwand`;
    viewerImage.src = `assets/leinwand/${files[currentIndex]}`;
    imageCount.textContent = `${currentIndex + 1} / ${files.length}`;
    viewerThumbnails.querySelectorAll('a').forEach((link, index) => {
      if (index === currentIndex) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  } else if (page === 'leinwand') {
    syncGallerySlider();
  } else if (page === 'person') {
    syncPersonSlider();
  }
}

function syncPersonSlider() {
  const maxScroll = personText.scrollHeight - personText.clientHeight;
  personSlider.value = maxScroll > 0 ? Math.round(personText.scrollTop / maxScroll * 1000) : 0;
}

personSlider.addEventListener('input', () => {
  personText.scrollTop = Number(personSlider.value) / 1000 * (personText.scrollHeight - personText.clientHeight);
});
personText.addEventListener('scroll', syncPersonSlider);
person.addEventListener('wheel', (event) => {
  if (personText.contains(event.target) || personSlider.contains(event.target)) return;
  const canScroll = event.deltaY < 0 ? personText.scrollTop > 0 : personText.scrollTop < personText.scrollHeight - personText.clientHeight;
  if (canScroll) {
    event.preventDefault();
    personText.scrollTop += event.deltaY;
  }
}, { passive: false });
window.addEventListener('keydown', (event) => {
  if (person.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  const amount = { ArrowUp: -40, ArrowDown: 40, PageUp: -personText.clientHeight, PageDown: personText.clientHeight }[event.key];
  if (amount) {
    event.preventDefault();
    personText.scrollTop += amount;
  }
});

viewerImage.addEventListener('error', () => {
  viewerImage.hidden = true;
  imageError.hidden = false;
});

function noteViewerInteraction() {
  clearTimeout(viewerIdleTimer);
  viewer.classList.remove('controls-idle');
  viewerIdleTimer = setTimeout(() => viewer.classList.add('controls-idle'), 2000);
}

viewer.addEventListener('click', (event) => {
  noteViewerInteraction();
  if (event.detail > 0 && viewerFooter.contains(document.activeElement)) {
    document.activeElement.blur();
  }
});

window.addEventListener('keydown', (event) => {
  if (viewer.hidden) return;
  noteViewerInteraction();
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  const direction = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
  if (direction) {
    event.preventDefault();
    stackFollowsSelection = false;
    stackPointerActive = false;
    openStack(null);
    changeImage(direction);
  }
});

document.querySelector('#previous').addEventListener('click', () => changeImage(-1));
document.querySelector('#next').addEventListener('click', () => changeImage(1));
document.querySelector('#pause').addEventListener('click', stopSlideshow);
playButton.addEventListener('click', () => {
  if (slideshowTimer !== null) return;
  viewer.classList.add('slideshow');
  playButton.setAttribute('aria-pressed', 'true');
  changeImage(1);
  slideshowTimer = setInterval(() => changeImage(1), 6000);
});

function syncGallerySlider() {
  const maxScroll = galleryWindow.scrollWidth - galleryWindow.clientWidth;
  gallerySlider.value = maxScroll > 0 ? Math.round(galleryWindow.scrollLeft / maxScroll * 1000) : 0;
}

let galleryHoverDirection = 0;
const galleryKeys = new Set();
let galleryScrollFrame = null;
let galleryScrollTime = null;

function stopGalleryScroll() {
  if (galleryScrollFrame !== null) cancelAnimationFrame(galleryScrollFrame);
  galleryScrollFrame = null;
  galleryScrollTime = null;
}

function scrollGallery(time) {
  galleryScrollFrame = null;
  const direction = galleryKeys.size
    ? Number(galleryKeys.has('ArrowRight')) - Number(galleryKeys.has('ArrowLeft'))
    : galleryHoverDirection;
  if (gallery.hidden || !direction) {
    galleryScrollTime = null;
    return;
  }
  if (galleryScrollTime !== null) {
    const before = galleryWindow.scrollLeft;
    galleryWindow.scrollLeft += direction * 300 * Math.min((time - galleryScrollTime) / 1000, .1);
    if (galleryWindow.scrollLeft === before) {
      galleryScrollTime = null;
      return;
    }
  }
  galleryScrollTime = time;
  galleryScrollFrame = requestAnimationFrame(scrollGallery);
}

function startGalleryScroll() {
  if (galleryScrollFrame === null && !gallery.hidden) galleryScrollFrame = requestAnimationFrame(scrollGallery);
}

gallerySlider.addEventListener('input', () => {
  const maxScroll = galleryWindow.scrollWidth - galleryWindow.clientWidth;
  galleryWindow.scrollLeft = Number(gallerySlider.value) / 1000 * maxScroll;
});
galleryWindow.addEventListener('scroll', () => {
  syncGallerySlider();
  if (galleryHoverDirection || galleryKeys.size) startGalleryScroll();
});
document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    galleryHoverDirection = Number(button.dataset.scroll);
    startGalleryScroll();
  });
  button.addEventListener('pointerleave', () => {
    galleryHoverDirection = 0;
  });
  button.addEventListener('click', () => {
    galleryWindow.scrollBy({ left: Number(button.dataset.scroll) * 340, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
});
window.addEventListener('keydown', (event) => {
  if (gallery.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  event.preventDefault();
  if (!galleryKeys.has(event.key)) {
    galleryWindow.scrollLeft += event.key === 'ArrowRight' ? 24 : -24;
  }
  galleryKeys.add(event.key);
  startGalleryScroll();
});
window.addEventListener('keyup', (event) => {
  galleryKeys.delete(event.key);
});
window.addEventListener('blur', () => {
  galleryHoverDirection = 0;
  galleryKeys.clear();
  stopGalleryScroll();
});
galleryWindow.addEventListener('wheel', (event) => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  const canScroll = delta < 0 ? galleryWindow.scrollLeft > 0 : galleryWindow.scrollLeft < galleryWindow.scrollWidth - galleryWindow.clientWidth;
  if (canScroll) {
    event.preventDefault();
    galleryWindow.scrollLeft += delta;
  }
}, { passive: false });
window.addEventListener('hashchange', render);
render();
