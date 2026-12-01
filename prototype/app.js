const pages = document.querySelectorAll('[data-page]');
const gallery = document.querySelector('.gallery');
const galleryWindow = document.querySelector('.gallery-window');
const galleryTrack = document.querySelector('.gallery-track');
const gallerySlider = document.querySelector('.gallery-slider');
const figurative = document.querySelector('.figurative');
const figurativeWindow = document.querySelector('.figurative-window');
const figurativeTrack = document.querySelector('.figurative-track');
const figurativeSlider = document.querySelector('.figurative-slider');
const figurativeError = document.querySelector('.figurative-error');
const abstrakta = document.querySelector('.abstrakta');
const abstraktaWindow = document.querySelector('.abstrakta-window');
const abstraktaTrack = document.querySelector('.abstrakta-track');
const abstraktaSlider = document.querySelector('.abstrakta-slider');
const abstraktaError = document.querySelector('.abstrakta-error');
const akt = document.querySelector('.akt');
const aktBackground = document.querySelector('.akt-background');
const aktItems = document.querySelector('.akt-items');
const aktError = document.querySelector('.akt-error');
const miniaturen = document.querySelector('.miniaturen');
const miniaturenWindow = document.querySelector('.miniaturen-window');
const miniaturenTrack = document.querySelector('.miniaturen-track');
const miniaturenSlider = document.querySelector('.miniaturen-slider');
const miniaturenError = document.querySelector('.miniaturen-error');
const tusche = document.querySelector('.tusche');
const tuscheGrid = document.querySelector('.tusche-grid');
const tuscheError = document.querySelector('.tusche-error');
const kreideItems = document.querySelector('.kreide-items');
const kreideError = document.querySelector('.kreide-error');
const studienItems = document.querySelector('.studien-items');
const studienError = document.querySelector('.studien-error');
const portraitsItems = document.querySelector('.portraits-items');
const portraitsError = document.querySelector('.portraits-error');
const drucke = document.querySelector('.drucke');
const druckeItems = document.querySelector('.drucke-items');
const druckeSlider = document.querySelector('.drucke-slider');
const druckeError = document.querySelector('.drucke-error');
const figuren = document.querySelector('.figuren');
const figurenItems = document.querySelector('.figuren-items');
const figurenError = document.querySelector('.figuren-error');
const skulpturen = document.querySelector('.skulpturen');
const skulpturenItems = document.querySelector('.skulpturen-items');
const skulpturenPreview = document.querySelector('.skulpturen-preview');
const skulpturenError = document.querySelector('.skulpturen-error');
const relief = document.querySelector('.relief');
const reliefGallery = document.querySelector('.relief-gallery');
const reliefClipUse = document.querySelector('.relief-clip-use');
const reliefError = document.querySelector('.relief-error');
const fundgrube = document.querySelector('.fundgrube');
const fundgrubeItems = document.querySelector('.fundgrube-items');
const fundgrubeTitle = document.querySelector('.fundgrube-title');
const fundgrubeError = document.querySelector('.fundgrube-error');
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
const fullscreenToggle = document.querySelector('.fullscreen-toggle');
const fullscreenError = document.querySelector('.fullscreen-error');
const playButton = document.querySelector('#play');
const person = document.querySelector('.person');
const personText = document.querySelector('.person-text');
const personSlider = document.querySelector('.person-slider');
const zuhause = document.querySelector('.zuhause');
const zuhauseText = document.querySelector('.zuhause-text');
const zuhauseSlider = document.querySelector('.zuhause-slider');
const zuhausePreview = document.querySelector('.zuhause-preview');
const zuhausePreviewImage = zuhausePreview.querySelector('img');
const zuhauseItems = document.querySelector('.zuhause-items');
const zuhauseError = document.querySelector('.zuhause-error');
const katalog = document.querySelector('.katalog');
const katalogPages = [...document.querySelectorAll('.katalog-page')];
const katalogPrevious = document.querySelector('.katalog-previous');
const katalogNext = document.querySelector('.katalog-next');
const katalogSheet = document.querySelector('.katalog-sheet');
const katalogSheetFront = document.querySelector('.katalog-sheet-front');
const katalogSheetBack = document.querySelector('.katalog-sheet-back');
const katalogLupe = document.querySelector('.katalog-lupe');
const katalogHint = document.querySelector('.katalog-hint');
const katalogCount = document.querySelector('.katalog-count');
const katalogError = document.querySelector('.katalog-error');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rotatedScreen = window.matchMedia('(pointer: coarse) and (orientation: portrait)');
const siteRoot = new URL('.', document.currentScript.src);

document.addEventListener('fullscreenchange', () => {
  fullscreenToggle.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
  fullscreenError.hidden = true;
});

fullscreenToggle.addEventListener('click', async () => {
  fullscreenError.hidden = true;
  if (!document.fullscreenEnabled) {
    fullscreenError.textContent = 'Der Vollbildmodus wird von diesem Browser nicht unterstützt.';
    fullscreenError.hidden = false;
    return;
  }
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch (error) {
    console.error('Vollbildmodus konnte nicht geändert werden:', error);
    fullscreenError.textContent = 'Der Vollbildmodus konnte nicht geändert werden.';
    fullscreenError.hidden = false;
  }
});

function routeUrl(route) {
  return new URL(route && route !== 'start' ? `${route}/` : '.', siteRoot).href;
}

function assetUrl(path) {
  return new URL(path, siteRoot).href;
}

function setRoute(link, route) {
  link.dataset.route = route;
  link.setAttribute('href', routeUrl(route));
}

document.querySelectorAll('[data-src]').forEach((element) => {
  element.dataset.src = new URL(element.dataset.src, location.href).href;
});
document.querySelectorAll('[href]').forEach((element) => {
  const value = element.getAttribute('href');
  if (/^(?:\.\.?\/)*assets\//.test(value)) {
    element.setAttribute('href', new URL(value, location.href).href);
  }
});
document.querySelectorAll('a[data-route]').forEach((link) => {
  setRoute(link, link.dataset.route);
});
Object.values(galleries).forEach((config) => {
  config.path = assetUrl(config.path);
  if (config.thumbnailPath) config.thumbnailPath = assetUrl(config.thumbnailPath);
});

function routeParts() {
  const path = location.pathname.slice(siteRoot.pathname.length).replace(/(?:^|\/)index\.html$/, '');
  return path.split('/').filter(Boolean);
}

function normalizeLocation() {
  const hashRoute = location.hash.slice(1).replace(/^\/+|\/+$/g, '');
  const hashPage = hashRoute.split('/')[0];
  if (location.hash.startsWith('#/') ||
      (location.hash && (hashPage === 'start' || pageRoutes.includes(hashPage) || Object.hasOwn(galleries, hashPage)))) {
    let route = hashRoute;
    if (/^[a-z0-9/-]*$/i.test(route)) {
      const parts = route.split('/');
      const gallery = Object.hasOwn(galleries, parts[0]) ? galleries[parts[0]] : null;
      const number = Number(parts[1]);
      if (gallery && parts.length === 2 && Number.isInteger(number) && number >= 1 && number <= gallery.files.length) {
        route = `${parts[0]}/${number}`;
      }
      history.replaceState(null, '', `${routeUrl(route)}${location.search}`);
    }
  } else if (location.pathname.endsWith('/index.html')) {
    const path = location.pathname.slice(0, -'index.html'.length);
    history.replaceState(null, '', `${path}${location.search}${location.hash}`);
  }
}

function navigate(route, replace = false) {
  const target = routeUrl(route);
  if (location.href === target) return;
  if (replace) history.replaceState(null, '', target);
  else history.pushState(null, '', target);
  render();
}

document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a[data-route]') : null;
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      link.hasAttribute('download') || (link.getAttribute('target') && link.getAttribute('target') !== '_self')) return;
  event.preventDefault();
  const section = link.closest('[data-page]');
  const [key, number] = link.dataset.route.split('/');
  if (event.detail === 0 && section && section.dataset.page === key &&
      Object.hasOwn(galleries, key) && number) {
    viewerReturnTarget = link;
  }
  navigate(link.dataset.route);
});
let currentIndex = 0;
let viewerGallery = null;
let viewerFilters = [];
let slideshowTimer = null;
let viewerIdleTimer = null;
let openStackItem = null;
let stackFollowsSelection = false;
let stackPointerActive = false;
let viewerReturnTarget = null;

function scaleStage() {
  stage.style.setProperty('--stage-scale', parseFloat(getComputedStyle(stageContainer).width) / 1000);
}

window.addEventListener('resize', scaleStage);
new ResizeObserver(scaleStage).observe(stageContainer);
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
    const angle = Math.sin((time - startTime) / 470) * .052 * strength;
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
    <a href="${routeUrl(`leinwand/${index + 1}`)}" data-route="leinwand/${index + 1}" style="top: ${top}px" aria-label="Bild ${index + 1} öffnen">
      <img src="${assetUrl(`assets/leinwand/Thumbs/${file}`)}" alt="" loading="lazy">
    </a>`;
  addGallerySwing(item.querySelector('a'), item.querySelector('.gallery-string path'), top);
  item.querySelector('img').addEventListener('error', (event) => {
    event.currentTarget.alt = `Bild ${index + 1} nicht verfügbar`;
  });
  galleryTrack.append(item);
});
galleryTrack.style.width = `${40 + (files.length - 1) * 85 + 120}px`;

function configureViewer(key) {
  const config = galleries[key];
  viewerGallery = key;
  openStack(null);
  viewerFilters.forEach((filter) => filter.remove());
  viewerFilters = [];
  viewerThumbnails.replaceChildren();
  viewerThumbnails.style.setProperty('--stack-step', `${Math.min(11, 410 / (config.files.length - 1))}px`);
  setRoute(document.querySelector('.viewer-back'), key);
  const thumbnailPath = config.thumbnailPath || `${config.path}/Thumbs`;

  config.files.forEach((file, index) => {
    const thumbnail = document.createElement('a');
    setRoute(thumbnail, `${key}/${index + 1}`);
    thumbnail.setAttribute('aria-label', `Bild ${index + 1} anzeigen`);
    thumbnail.style.setProperty('--stack-offset', `${stackNoise(index / 5 + .31, 23) * 28 + stackNoise(index / 2.5 + .47, 71) * 8}px`);
    const filter = stackFilterTemplate.cloneNode(true);
    filter.id = `stack-edge-distortion-${index + 1}`;
    filter.querySelector('feTurbulence').setAttribute('seed', index + 1);
    filterDefinitions.append(filter);
    viewerFilters.push(filter);
    const edge = document.createElement('span');
    edge.className = 'stack-edge';
    edge.style.setProperty('--stack-distortion', `url(#${filter.id})`);
    edge.style.backgroundImage = `linear-gradient(rgba(230, 230, 230, .3), rgba(230, 230, 230, .3)), url("${thumbnailPath}/${file}")`;
    const image = document.createElement('img');
    image.alt = '';
    image.addEventListener('load', () => {
      thumbnail.style.setProperty('--stack-width', `${80 * image.naturalWidth / image.naturalHeight}px`);
    });
    image.addEventListener('error', () => {
      image.alt = `Bild ${index + 1} nicht verfügbar`;
    });
    image.src = `${thumbnailPath}/${file}`;
    const preview = document.createElement('span');
    preview.className = 'stack-preview';
    preview.append(image);
    thumbnail.append(edge, preview);
    viewerThumbnails.append(thumbnail);
  });
}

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

function changeImage(offset, replace = false) {
  const parts = routeParts();
  const number = Number(parts[1]);
  const config = Object.hasOwn(galleries, parts[0]) ? galleries[parts[0]] : null;
  if (!config || parts.length !== 2 ||
      !Number.isInteger(number) || number < 1 || number > config.files.length) return;
  currentIndex = (number - 1 + offset + config.files.length) % config.files.length;
  navigate(`${parts[0]}/${currentIndex + 1}`, replace);
}

function render() {
  const parts = routeParts();
  let page = parts[0] || 'start';
  let valid = true;
  const galleryKey = Object.hasOwn(galleries, page) ? page : null;
  if (galleryKey && parts.length === 2) {
    const number = Number(parts[1]);
    if (Number.isInteger(number) && number >= 1 && number <= galleries[galleryKey].files.length) {
      currentIndex = number - 1;
      page = 'viewer';
    } else {
      valid = false;
    }
  } else if (!['start', ...pageRoutes, ...Object.keys(galleries)].includes(page) || parts.length > 1) {
    valid = false;
  }

  if (!valid) page = 'start';
  const leavingViewer = page !== 'viewer' && !viewer.hidden;
  const enteringViewer = page === 'viewer' && (viewer.hidden || viewerGallery !== galleryKey);
  const stackHasFocus = viewerThumbnails.contains(document.activeElement);
  const enteringKatalog = page === 'katalog' && katalog.hidden;
  const enteringFundgrube = page === 'fundgrube' && fundgrube.hidden;
  if (page === 'viewer' && viewerGallery !== galleryKey) {
    stopSlideshow();
    configureViewer(galleryKey);
  }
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
  if (page !== 'figurative') stopFigurativeScroll();
  if (page !== 'abstrakta') stopAbstraktaScroll();
  if (page !== 'akt') resetAktSelection();
  if (page !== 'miniaturen') stopMiniaturenScroll();
  if (page !== 'tusche' && !tusche.hidden) resetTusche();
  if (page !== 'drucke') stopDruckeScroll();
  if (page !== 'figuren' && !figuren.hidden) stopFiguren();
  if (page !== 'skulpturen') skulpturenPreview.hidden = true;
  if (page !== 'relief') relief.classList.remove('has-selection');
  if (page !== 'zuhause') zuhausePreview.hidden = true;
  if (page !== 'katalog') {
    resetKatalogTurn();
    katalogLupe.hidden = true;
  }
  menu.dataset.theme = page;
  routeError.hidden = valid;
  pages.forEach((section) => { section.hidden = section.dataset.page !== page; });
  const activePage = document.querySelector(`[data-page="${page}"]`);
  activePage.querySelectorAll('[data-src]').forEach((element) => {
    const attribute = element.localName === 'image' ? 'href' : 'src';
    element.setAttribute(attribute, element.dataset.src);
    delete element.dataset.src;
  });
  const titles = { start: 'Startseite', person: 'Zur Person', malerei: 'Malerei', grafik: 'Grafik', plastik: 'Plastik', leinwand: 'Leinwand', figurative: 'Figurative', abstrakta: 'Abstrakta', akt: 'Akt', miniaturen: 'Miniaturen', tusche: 'Tusche', kreide: 'Kreide', studien: 'Studien', portraits: 'Portraits', drucke: 'Drucke', figuren: 'Figuren', skulpturen: 'Skulpturen', relief: 'Relief', fundgrube: 'Fundgrube', zuhause: 'Home = Zuhause', memoriam: 'IN MEMORIAM', ausstellungen: 'Ausstellungen', katalog: 'Katalog', kontakt: 'Kontakt', viewer: galleryKey ? galleries[galleryKey].title : '' };
  document.title = `Helmut Lechner – ${titles[page]}`;

  if (page === 'viewer') {
    if (enteringViewer) {
      stackFollowsSelection = true;
      stackPointerActive = false;
    }
    if (stackFollowsSelection) openStack(viewerThumbnails.children[currentIndex]);
    imageError.hidden = true;
    viewerImage.hidden = false;
    const config = galleries[galleryKey];
    viewerImage.alt = `Werk ${currentIndex + 1} aus der Galerie ${config.title}`;
    viewerImage.src = `${config.path}/${config.files[currentIndex]}`;
    imageCount.textContent = `${currentIndex + 1} / ${config.files.length}`;
    viewerThumbnails.querySelectorAll('a').forEach((link, index) => {
      if (index === currentIndex) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      link.tabIndex = index === currentIndex ? 0 : -1;
    });
    if ((enteringViewer && viewerReturnTarget) || stackHasFocus) {
      viewerThumbnails.children[currentIndex].focus();
    }
  } else if (page === 'leinwand') {
    syncGallerySlider();
  } else if (page === 'figurative') {
    initFigurative();
    syncFigurativeSlider();
  } else if (page === 'abstrakta') {
    initAbstrakta();
    syncAbstraktaSlider();
  } else if (page === 'miniaturen') {
    initMiniaturen();
    syncMiniaturenSlider();
  } else if (page === 'tusche') {
    initTusche();
  } else if (page === 'kreide') {
    initKreide();
  } else if (page === 'studien') {
    initStudien();
  } else if (page === 'portraits') {
    initPortraits();
  } else if (page === 'drucke') {
    initDrucke();
  } else if (page === 'figuren') {
    initFiguren();
  } else if (page === 'skulpturen') {
    initSkulpturen();
  } else if (enteringFundgrube) {
    initFundgrube();
  } else if (page === 'person') {
    syncPersonSlider();
  } else if (page === 'zuhause') {
    syncZuhauseSlider();
  } else if (enteringKatalog) {
    showKatalogSpread(0);
  }
  if (leavingViewer && viewerReturnTarget) {
    if (activePage.contains(viewerReturnTarget)) viewerReturnTarget.focus();
    viewerReturnTarget = null;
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
  changeImage(1, true);
  slideshowTimer = setInterval(() => changeImage(1, true), 6000);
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

let figurativeInitialized = false;
let figurativeDirection = 0;
let figurativeFrame = null;
let figurativeTime = null;

function initFigurative() {
  if (figurativeInitialized) return;
  figurativeInitialized = true;
  const config = galleries.figurative;
  const ready = [];
  const rowX = [20, 20];
  let next = 0;
  figurativeTrack.hidden = false;

  function placeReadyImages() {
    while (ready[next]) {
      const { link, width, height } = ready[next];
      const row = rowX[0] < rowX[1] ? 0 : 1;
      const scale = Math.min(110 / width, 90 / height) + Math.sin(next * 2.4 + 1) * .01;
      const w = width * scale;
      const h = height * scale;
      const offset = stackNoise(next / 8 + .31, 23) * 55;
      link.style.left = `${rowX[row]}px`;
      link.style.top = `${(row === 0 ? 135 - h : 165) + offset + 25}px`;
      link.style.width = `${w}px`;
      link.style.height = `${h}px`;
      link.style.visibility = 'visible';
      rowX[row] += w + 20;
      next += 1;
    }
    figurativeTrack.style.width = `${Math.max(...rowX) + 20}px`;
    if (!figurative.hidden) syncFigurativeSlider();
  }

  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'figurative-item';
    setRoute(link, `figurative/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Figurative öffnen`);
    const image = document.createElement('img');
    image.alt = '';
    link.append(image);
    figurativeTrack.append(link);
    image.addEventListener('load', () => {
      ready[index] = { link, width: image.naturalWidth, height: image.naturalHeight };
      placeReadyImages();
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      figurativeError.hidden = false;
      ready[index] = { link, width: 75, height: 90 };
      placeReadyImages();
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
  });
}

function syncFigurativeSlider() {
  const maxScroll = figurativeWindow.scrollWidth - figurativeWindow.clientWidth;
  figurativeSlider.value = maxScroll > 0 ? Math.round(figurativeWindow.scrollLeft / maxScroll * 1000) : 0;
}

function stopFigurativeScroll() {
  figurativeDirection = 0;
  if (figurativeFrame !== null) cancelAnimationFrame(figurativeFrame);
  figurativeFrame = null;
  figurativeTime = null;
}

function scrollFigurative(time) {
  figurativeFrame = null;
  if (figurative.hidden || !figurativeDirection) {
    figurativeTime = null;
    return;
  }
  if (figurativeTime !== null) {
    const maxScroll = figurativeWindow.scrollWidth - figurativeWindow.clientWidth;
    figurativeWindow.scrollLeft += figurativeDirection * maxScroll * .06 * Math.min((time - figurativeTime) / 1000, .1);
  }
  figurativeTime = time;
  figurativeFrame = requestAnimationFrame(scrollFigurative);
}

figurativeSlider.addEventListener('input', () => {
  figurativeWindow.scrollLeft = Number(figurativeSlider.value) / 1000 * (figurativeWindow.scrollWidth - figurativeWindow.clientWidth);
});
figurativeWindow.addEventListener('scroll', syncFigurativeSlider);
figurative.addEventListener('wheel', (event) => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  const maxScroll = figurativeWindow.scrollWidth - figurativeWindow.clientWidth;
  if (delta < 0 ? figurativeWindow.scrollLeft > 0 : figurativeWindow.scrollLeft < maxScroll) {
    event.preventDefault();
    figurativeWindow.scrollLeft += delta;
  }
}, { passive: false });
document.querySelectorAll('[data-figurative-scroll]').forEach((button) => {
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    figurativeDirection = Number(button.dataset.figurativeScroll);
    if (figurativeFrame === null) figurativeFrame = requestAnimationFrame(scrollFigurative);
  });
  button.addEventListener('pointerleave', stopFigurativeScroll);
  button.addEventListener('click', () => {
    figurativeWindow.scrollBy({ left: Number(button.dataset.figurativeScroll) * 340, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
});
window.addEventListener('keydown', (event) => {
  if (figurative.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  const maxScroll = figurativeWindow.scrollWidth - figurativeWindow.clientWidth;
  if (event.key === 'PageUp') figurativeWindow.scrollLeft = 0;
  else if (event.key === 'PageDown') figurativeWindow.scrollLeft = maxScroll;
  else if (event.key === 'ArrowLeft') figurativeWindow.scrollLeft -= maxScroll * .08;
  else if (event.key === 'ArrowRight') figurativeWindow.scrollLeft += maxScroll * .08;
  else return;
  event.preventDefault();
});
window.addEventListener('blur', stopFigurativeScroll);

let abstraktaInitialized = false;
let abstraktaDirection = 0;
let abstraktaFrame = null;
let abstraktaTime = null;

function initAbstrakta() {
  if (abstraktaInitialized) return;
  abstraktaInitialized = true;
  const config = galleries.abstrakta;
  const ready = [];
  const columnY = [20, 20];
  let next = 0;

  function placeReadyImages() {
    while (ready[next]) {
      const { link, width, height } = ready[next];
      const column = columnY[0] < columnY[1] ? 0 : 1;
      const h = 80 * height / width;
      link.style.left = `${column === 0 ? 105 : 285}px`;
      link.style.top = `${columnY[column]}px`;
      link.style.height = `${h}px`;
      link.style.visibility = 'visible';
      columnY[column] += h + 20;
      next += 1;
    }
    abstraktaTrack.style.height = `${Math.max(...columnY) + 20}px`;
    if (!abstrakta.hidden) syncAbstraktaSlider();
  }

  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'abstrakta-item';
    setRoute(link, `abstrakta/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Abstrakta öffnen`);
    const image = document.createElement('img');
    image.alt = '';
    link.append(image);
    abstraktaTrack.append(link);
    image.addEventListener('load', () => {
      ready[index] = { link, width: image.naturalWidth, height: image.naturalHeight };
      placeReadyImages();
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      abstraktaError.hidden = false;
      ready[index] = { link, width: 80, height: 80 };
      placeReadyImages();
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
  });
}

function syncAbstraktaSlider() {
  const maxScroll = abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight;
  abstraktaSlider.value = maxScroll > 0 ? Math.round(abstraktaWindow.scrollTop / maxScroll * 1000) : 0;
}

function stopAbstraktaScroll() {
  abstraktaDirection = 0;
  if (abstraktaFrame !== null) cancelAnimationFrame(abstraktaFrame);
  abstraktaFrame = null;
  abstraktaTime = null;
}

function scrollAbstrakta(time) {
  abstraktaFrame = null;
  if (abstrakta.hidden || !abstraktaDirection) {
    abstraktaTime = null;
    return;
  }
  if (abstraktaTime !== null) {
    const maxScroll = abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight;
    abstraktaWindow.scrollTop += abstraktaDirection * maxScroll * .06 * Math.min((time - abstraktaTime) / 1000, .1);
    if ((abstraktaDirection < 0 && abstraktaWindow.scrollTop <= 0) ||
        (abstraktaDirection > 0 && abstraktaWindow.scrollTop >= maxScroll - 1)) {
      stopAbstraktaScroll();
      return;
    }
  }
  abstraktaTime = time;
  abstraktaFrame = requestAnimationFrame(scrollAbstrakta);
}

abstraktaSlider.addEventListener('input', () => {
  abstraktaWindow.scrollTop = Number(abstraktaSlider.value) / 1000 * (abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight);
});
abstraktaWindow.addEventListener('scroll', syncAbstraktaSlider);
abstrakta.addEventListener('wheel', (event) => {
  const maxScroll = abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight;
  if (event.deltaY < 0 ? abstraktaWindow.scrollTop > 0 : abstraktaWindow.scrollTop < maxScroll) {
    event.preventDefault();
    abstraktaWindow.scrollTop += event.deltaY;
  }
}, { passive: false });
document.querySelectorAll('[data-abstrakta-scroll]').forEach((button) => {
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    abstraktaDirection = Number(button.dataset.abstraktaScroll);
    if (abstraktaFrame === null) abstraktaFrame = requestAnimationFrame(scrollAbstrakta);
  });
  button.addEventListener('pointerleave', stopAbstraktaScroll);
  button.addEventListener('click', () => {
    const maxScroll = abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight;
    abstraktaWindow.scrollTop += Number(button.dataset.abstraktaScroll) * maxScroll * .08;
  });
});
window.addEventListener('keydown', (event) => {
  if (abstrakta.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  const maxScroll = abstraktaWindow.scrollHeight - abstraktaWindow.clientHeight;
  if (event.key === 'PageUp') abstraktaWindow.scrollTop = 0;
  else if (event.key === 'PageDown') abstraktaWindow.scrollTop = maxScroll;
  else if (event.key === 'ArrowUp') abstraktaWindow.scrollTop -= maxScroll * .08;
  else if (event.key === 'ArrowDown') abstraktaWindow.scrollTop += maxScroll * .08;
  else return;
  event.preventDefault();
});
window.addEventListener('blur', stopAbstraktaScroll);

let miniaturenInitialized = false;
let miniaturenDirection = 0;
let miniaturenFrame = null;
let miniaturenTime = null;

function selectMiniatur(selected) {
  [...miniaturenTrack.children].forEach((link, index) => {
    link.classList.toggle('is-left', index < selected);
    link.classList.toggle('is-selected', index === selected);
    link.style.zIndex = galleries.miniaturen.files.length - Math.abs(index - selected);
  });
}

function initMiniaturen() {
  if (miniaturenInitialized) return;
  miniaturenInitialized = true;
  const config = galleries.miniaturen;
  miniaturenTrack.style.width = `${10 + (config.files.length - 1) * 20 + 140}px`;
  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'miniaturen-item';
    setRoute(link, `miniaturen/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Miniaturen öffnen`);
    link.style.left = `${10 + index * 20}px`;
    link.style.top = `${25 + stackNoise(index / 8 + .31, 23) * 5}px`;
    const image = document.createElement('img');
    image.alt = '';
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      miniaturenError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.append(image);
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') selectMiniatur(index);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) selectMiniatur(index);
    });
    miniaturenTrack.append(link);
  });
  selectMiniatur(0);
}

function syncMiniaturenSlider() {
  const maxScroll = miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth;
  miniaturenSlider.value = maxScroll > 0 ? Math.round(miniaturenWindow.scrollLeft / maxScroll * 1000) : 0;
}

function stopMiniaturenScroll() {
  miniaturenDirection = 0;
  if (miniaturenFrame !== null) cancelAnimationFrame(miniaturenFrame);
  miniaturenFrame = null;
  miniaturenTime = null;
}

function scrollMiniaturen(time) {
  miniaturenFrame = null;
  if (miniaturen.hidden || !miniaturenDirection) {
    miniaturenTime = null;
    return;
  }
  if (miniaturenTime !== null) {
    const maxScroll = miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth;
    miniaturenWindow.scrollLeft += miniaturenDirection * maxScroll * .24 * Math.min((time - miniaturenTime) / 1000, .1);
    if ((miniaturenDirection < 0 && miniaturenWindow.scrollLeft <= 0) ||
        (miniaturenDirection > 0 && miniaturenWindow.scrollLeft >= maxScroll - 1)) {
      stopMiniaturenScroll();
      return;
    }
  }
  miniaturenTime = time;
  miniaturenFrame = requestAnimationFrame(scrollMiniaturen);
}

miniaturenSlider.addEventListener('input', () => {
  miniaturenWindow.scrollLeft = Number(miniaturenSlider.value) / 1000 * (miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth);
});
miniaturenWindow.addEventListener('scroll', syncMiniaturenSlider);
miniaturen.addEventListener('wheel', (event) => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  const maxScroll = miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth;
  if (delta < 0 ? miniaturenWindow.scrollLeft > 0 : miniaturenWindow.scrollLeft < maxScroll) {
    event.preventDefault();
    miniaturenWindow.scrollLeft += delta;
  }
}, { passive: false });
document.querySelectorAll('[data-miniaturen-scroll]').forEach((button) => {
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    miniaturenDirection = Number(button.dataset.miniaturenScroll);
    if (miniaturenFrame === null) miniaturenFrame = requestAnimationFrame(scrollMiniaturen);
  });
  button.addEventListener('pointerleave', stopMiniaturenScroll);
  button.addEventListener('click', () => {
    miniaturenWindow.scrollLeft += Number(button.dataset.miniaturenScroll) *
      (miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth) * .08;
  });
});
window.addEventListener('keydown', (event) => {
  if (miniaturen.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  const maxScroll = miniaturenWindow.scrollWidth - miniaturenWindow.clientWidth;
  if (event.key === 'PageUp') miniaturenWindow.scrollLeft = 0;
  else if (event.key === 'PageDown') miniaturenWindow.scrollLeft = maxScroll;
  else if (event.key === 'ArrowLeft') miniaturenWindow.scrollLeft -= maxScroll * .08;
  else if (event.key === 'ArrowRight') miniaturenWindow.scrollLeft += maxScroll * .08;
  else return;
  event.preventDefault();
});
window.addEventListener('blur', stopMiniaturenScroll);

const aktRegions = [
  { hit: [18, 50, 91, 91], frame: [18, 50, 91, 91], color: '#bf4d43' },
  { hit: [18, 156.9, 91, 81.17], frame: [18.2, 156.9, 91, 82.7], color: '#d02416' },
  { hit: [18, 251.95, 91, 91], frame: [18.7, 251.25, 91, 91], color: '#c73e2e' },
  { hit: [19, 354.95, 91, 91], frame: [18.2, 354.25, 91, 91], color: '#ff5f13' },
  { hit: [129.85, 49.8, 91.32, 155.29], frame: [131.2, 49.4, 91, 157.77], color: '#57321f' },
  { hit: [247, 50, 91, 99.01], frame: [247.7, 48.5, 91, 102.52], color: '#956a4a' },
  { hit: [501.35, 121.7, 89.18, 88.54], frame: [500.2, 119.75, 91, 91], color: '#107aa1' },
  { hit: [618.95, 74.95, 87, 91], frame: [617.2, 74.25, 91, 91], color: '#631b31' },
  { hit: [629.05, 323.9, 76.78, 103.09], frame: [628.2, 321.75, 80.02, 106.96], color: '#322e51' },
  { hit: [767.95, 46.95, 91, 91], frame: [767.15, 48.25, 91, 91], color: '#5970b6' },
  { hit: [779.85, 404.05, 77.17, 106.72], frame: [777.65, 404.05, 80, 106.42], color: '#3a0000' },
  { hit: [876.8, 41.95, 85.32, 184.95], frame: [875.15, 39.45, 88, 187.64], color: '#3b3865' },
  { hit: [873.1, 270.95, 91, 91], frame: [873.15, 269.75, 91, 91], color: '#786aa7' },
  { hit: [873.1, 364.95, 91, 91], frame: [873.15, 365.25, 91, 91], color: '#090834' },
  { hit: [873.1, 459.95, 91, 126.97], frame: [873.15, 462.1, 91, 124.33], color: '#a19ba5' },
];
let aktHovered = null;
let aktFocused = null;
let aktActive = null;

function updateAktSelection() {
  const active = aktHovered || aktFocused;
  if (aktActive === active) return;
  if (aktActive) aktActive.classList.remove('is-active');
  aktActive = active;
  akt.classList.toggle('has-active', !!active);
  if (active) {
    active.classList.add('is-active');
    akt.style.setProperty('--akt-color', active.dataset.color);
  }
}

function resetAktSelection() {
  aktHovered = null;
  aktFocused = null;
  updateAktSelection();
}

aktRegions.forEach(({ hit, frame, color }, index) => {
  const [x, y, width, height] = hit;
  const [frameX, frameY, frameWidth, frameHeight] = frame;
  const link = document.createElement('a');
  link.className = 'akt-item';
  setRoute(link, `akt/${index + 1}`);
  link.setAttribute('aria-label', `Bild ${index + 1} aus Akt öffnen`);
  link.dataset.color = color;
  link.style.left = `${x}px`;
  link.style.top = `${y}px`;
  link.style.width = `${width}px`;
  link.style.height = `${height}px`;
  link.style.setProperty('--image-x', `${-x}px`);
  link.style.setProperty('--image-y', `${-y}px`);
  link.style.setProperty('--frame-x', `${frameX - x - 2}px`);
  link.style.setProperty('--frame-y', `${frameY - y - 2}px`);
  link.style.setProperty('--frame-width', `${frameWidth + 4}px`);
  link.style.setProperty('--frame-height', `${frameHeight + 4}px`);
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    aktHovered = link;
    updateAktSelection();
  });
  link.addEventListener('pointerleave', () => {
    if (aktHovered === link) aktHovered = null;
    updateAktSelection();
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) aktFocused = link;
    updateAktSelection();
  });
  link.addEventListener('blur', () => {
    if (aktFocused === link) aktFocused = null;
    updateAktSelection();
  });
  aktItems.append(link);
});
aktBackground.addEventListener('error', () => { aktError.hidden = false; });
aktBackground.dataset.src = assetUrl('assets/backgrounds/aktgallerie.jpg');

const tuscheItems = [];
let tuscheSelection = null;
let tuscheNoiseSeed = 0;

function layoutTusche() {
  const selected = tuscheItems[tuscheSelection];
  const extraWidth = selected ? selected.width * .8 : 0;
  const extraHeight = selected ? selected.height * .8 : 0;
  const cellWidth = (620 - 8 * 17 - extraWidth) / 9;
  const cellHeight = (490 - 4 * 15 - extraHeight) / 5;

  tuscheItems.forEach((item, index) => {
    const column = index % 9;
    const row = Math.floor(index / 9);
    const selectedColumn = selected && column === tuscheSelection % 9;
    const selectedRow = selected && row === Math.floor(tuscheSelection / 9);
    const width = cellWidth + (selectedColumn ? extraWidth : 0);
    const height = cellHeight + (selectedRow ? extraHeight : 0);
    const x = column * (cellWidth + 17) + (selected && column > tuscheSelection % 9 ? extraWidth : 0) + item.dx;
    const y = row * (cellHeight + 15) + (selected && row > Math.floor(tuscheSelection / 9) ? extraHeight : 0) + item.dy;
    const scale = Math.min(width / item.width, height / item.height);
    item.link.style.left = `${x}px`;
    item.link.style.top = `${y}px`;
    item.link.style.width = `${width}px`;
    item.link.style.height = `${height}px`;
    item.image.style.width = `${item.width * scale}px`;
    item.image.style.height = `${item.height * scale}px`;
    item.image.style.borderWidth = `${6 * scale}px`;
  });
}

function resetTusche() {
  if (!tuscheItems.length) return;
  tuscheSelection = null;
  tuscheNoiseSeed += 1;
  tuscheItems.forEach((item, index) => {
    const column = index % 9;
    const row = Math.floor(index / 9);
    item.dx = Math.max(0, Math.min(10, (stackNoise(column / 4 + row / 7 + .31, 23 + tuscheNoiseSeed) + .5) * 10));
    item.dy = Math.max(0, Math.min(10, (stackNoise(row / 3 + column / 9 + .47, 71 + tuscheNoiseSeed) + .5) * 10));
  });
  layoutTusche();
}

function selectTusche(index) {
  if (tuscheSelection === index) return;
  tuscheSelection = index;
  layoutTusche();
}

function initTusche() {
  if (tuscheItems.length) return;
  const config = galleries.tusche;
  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'tusche-item';
    setRoute(link, `tusche/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Tusche öffnen`);
    const image = document.createElement('img');
    image.alt = '';
    const item = { link, image, width: 128, height: 180, dx: 0, dy: 0 };
    tuscheItems.push(item);
    image.addEventListener('load', () => {
      item.width = image.naturalWidth;
      item.height = image.naturalHeight;
      layoutTusche();
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      tuscheError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') selectTusche(index);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) selectTusche(index);
    });
    link.append(image);
    tuscheGrid.append(link);
  });
  resetTusche();
}

tuscheGrid.addEventListener('pointerleave', () => {
  if (!tuscheGrid.querySelector(':focus-visible')) resetTusche();
});
tuscheGrid.addEventListener('focusout', (event) => {
  if (!tuscheGrid.contains(event.relatedTarget) && !tuscheGrid.matches(':hover')) resetTusche();
});

function initKreide() {
  if (kreideItems.children.length) return;
  const config = galleries.kreide;
  const rows = [30, 130, 350, 450];
  config.files.forEach((file, index) => {
    const rowY = rows[Math.floor(index / 7)];
    const link = document.createElement('a');
    link.className = 'kreide-item';
    setRoute(link, `kreide/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Kreide öffnen`);
    link.style.left = `${155 + index % 7 * 740 / 7}px`;
    link.style.top = `${rowY}px`;
    const crop = document.createElement('span');
    crop.className = 'kreide-crop';
    const image = document.createElement('img');
    image.alt = '';
    image.hidden = true;
    image.addEventListener('load', () => {
      const scale = Math.max((740 / 7) / image.naturalWidth, 100 / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      image.style.width = `${width}px`;
      image.style.height = `${height}px`;
      image.style.left = `${40 - width / 2}px`;
      image.style.top = `${Math.min(Math.max(rowY + 40 - height / 2, 10), 580 - height) - rowY}px`;
      image.hidden = false;
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      image.hidden = false;
      kreideError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    crop.append(image);
    link.append(crop);
    kreideItems.append(link);
  });
}

const studienLayout = [
  [580,93,46,74], [364,300,40,13], [293,62,50,81], [208,28,50,100],
  [472,41,61,69], [240,356,50,31.25], [375,29,43,44], [347,124,40,56],
  [426,157,43,78], [506,238,53,65], [235,178,40,31], [637,21,47,44],
  [202,289,50,37], [875,24,38,82], [893,331,30,65], [761,304,28,39],
  [698,125,66,52], [638,174,91,82], [766,105,102,65], [706,384,61,91],
  [820,410,60,100], [278,460,61,95], [366,430,57,87], [427,469,59,82],
  [540,471,56,91], [612,414,57,91], [680,451,69,91], [848,487,50,85],
];

function initStudien() {
  if (studienItems.children.length) return;
  const config = galleries.studien;
  config.files.forEach((file, index) => {
    const [x, y, scale, alpha] = studienLayout[index];
    const link = document.createElement('a');
    link.className = 'studien-item';
    setRoute(link, `studien/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Studien öffnen`);
    link.style.setProperty('--x', `${x}px`);
    link.style.setProperty('--y', `${y}px`);
    link.style.setProperty('--scale', scale / 100);
    link.style.setProperty('--alpha', alpha / 100);
    const cutout = document.createElement('img');
    cutout.className = 'studien-cutout';
    cutout.alt = '';
    cutout.addEventListener('error', () => { studienError.hidden = false; }, { once: true });
    cutout.src = `${config.path}/cutouts/${file.replace('.jpg', '.png')}`;
    const image = document.createElement('img');
    image.className = 'studien-original studien-original-shadow';
    image.alt = '';
    image.addEventListener('load', () => {
      const { naturalWidth: width, naturalHeight: height } = image;
      const halfWidth = width * (1 - scale / 100) / 2;
      const halfHeight = height * (1 - scale / 100) / 2;
      const expandedX = x + width > 980 ? 980 - width : x < halfWidth + 20 ? 20 : x - halfWidth;
      const expandedY = y + height > 570 ? 570 - height : y < halfHeight + 20 ? 20 : y - halfHeight;
      link.style.setProperty('--width', `${width}px`);
      link.style.setProperty('--height', `${height}px`);
      link.style.setProperty('--expanded-x', `${expandedX}px`);
      link.style.setProperty('--expanded-y', `${expandedY}px`);
    }, { once: true });
    image.addEventListener('error', () => { studienError.hidden = false; }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    const foreground = document.createElement('img');
    foreground.className = 'studien-original';
    foreground.alt = '';
    foreground.src = image.src;
    link.append(cutout, image, foreground);
    studienItems.append(link);
  });
}

const portraitsPositions = [
  [130,180], [17,88], [7,225], [568,117], [482,245], [699,140],
  [459,103], [628,209], [794,195], [386,306], [257,240], [158,297],
  [238,108], [32,339], [886,136], [800,113], [364,140],
];
let portraitsDepth = portraitsPositions.length + 1;

function initPortraits() {
  if (portraitsItems.children.length) return;
  const config = galleries.portraits;
  const gradient = `<svg xmlns="http://www.w3.org/2000/svg" width="141" height="181">
    <defs>
      <linearGradient id="r"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="g" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
    </defs>
    <rect width="141" height="181" fill="url(#r)"/>
    <rect width="141" height="181" fill="url(#g)" style="mix-blend-mode:screen"/>
  </svg>`;
  const gradientUrl = `data:image/svg+xml,${encodeURIComponent(gradient)}`;
  config.files.forEach((file, index) => {
    const filter = document.querySelector('#portrait-distortion-template').cloneNode(true);
    filter.id = `portrait-distortion-${index + 1}`;
    const noise = filter.querySelector('feTurbulence');
    let seed = index + 1;
    noise.setAttribute('seed', seed);
    filter.querySelector('feImage').setAttribute('href', gradientUrl);
    const displacement = filter.querySelector('feDisplacementMap');
    filterDefinitions.append(filter);

    const link = document.createElement('a');
    link.className = 'portraits-item';
    setRoute(link, `portraits/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Portraits öffnen`);
    link.style.left = `${portraitsPositions[index][0]}px`;
    link.style.top = `${portraitsPositions[index][1]}px`;
    link.style.zIndex = index === 8 ? portraitsDepth : index + 1;
    const image = document.createElement('img');
    image.alt = '';
    image.style.filter = `url(#${filter.id})`;
    image.addEventListener('load', () => {
      const scale = Math.min(140 / image.naturalWidth, 180 / image.naturalHeight);
      link.style.width = `${image.naturalWidth * scale}px`;
      link.style.height = `${image.naturalHeight * scale}px`;
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      portraitsError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    const clip = document.createElement('span');
    clip.className = 'portraits-image-clip';
    clip.append(image);
    link.append(clip);
    portraitsItems.append(link);

    let hovered = false;
    let focused = false;
    let level = 3;
    let frame = null;
    let previousTime = null;

    function setLevel(value) {
      level = value;
      displacement.setAttribute('scale', level * 20);
    }

    function animate(time) {
      frame = null;
      if (previousTime === null) previousTime = time;
      const step = Math.min(time - previousTime, 250) * 12 / 1000;
      previousTime = time;
      const target = hovered || focused ? 0 : 3;
      setLevel(target === 0 ? Math.max(0, level - step) : Math.min(3, level + step));
      if (level !== target) {
        frame = requestAnimationFrame(animate);
      } else {
        previousTime = null;
        if (target === 0) {
          link.classList.add('is-unfolded');
          noise.setAttribute('seed', seed += portraitsPositions.length);
        }
      }
    }

    function update() {
      const active = hovered || focused;
      link.classList.toggle('is-active', active);
      if (!active) link.classList.remove('is-unfolded');
      if (active) link.style.zIndex = ++portraitsDepth;
      if (reducedMotion.matches) {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        previousTime = null;
        setLevel(active ? 0 : 3);
        link.classList.toggle('is-unfolded', active);
      } else if (frame === null) {
        frame = requestAnimationFrame(animate);
      }
    }

    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      update();
    });
    link.addEventListener('pointerleave', () => { hovered = false; update(); });
    link.addEventListener('focus', () => { focused = link.matches(':focus-visible'); update(); });
    link.addEventListener('blur', () => { focused = false; update(); });
    reducedMotion.addEventListener('change', update);
  });
}

let druckePosition = 0;
let druckeDistance = 393;
let druckeDirection = 0;
let druckeFrame = null;
let druckeTime = null;

function layoutDrucke() {
  const offset = druckePosition * druckeDistance;
  [...druckeItems.children].forEach((link, index) => {
    const image = link.querySelector('img');
    if (!image.naturalWidth) return;
    const x = 100 + 15 * index - offset;
    const y = 20 + x / 2.3;
    const scale = (126.8 + x) / 1000 + .2;
    link.style.left = `${x}px`;
    link.style.top = `${y}px`;
    link.style.width = `${image.naturalWidth}px`;
    link.style.height = `${image.naturalHeight}px`;
    link.style.setProperty('--closed', `matrix(${scale / 3}, ${-40 * scale / image.naturalWidth}, 0, ${scale}, 0, 0)`);
    const openX = Number(link.dataset.openX || 0);
    const openY = Number(link.dataset.openY || 0);
    link.style.setProperty('--opened', `matrix(${scale}, 0, 0, ${scale}, ${openX}, ${openY})`);
  });
  druckeSlider.value = Math.round(druckePosition * 1000);
  druckeSlider.style.setProperty('--thumb-size', `${34 + 51 * druckePosition}px`);
}

function setDruckePosition(position) {
  druckePosition = Math.max(0, Math.min(1, position));
  layoutDrucke();
}

function initDrucke() {
  if (druckeItems.children.length) return;
  const config = galleries.drucke;
  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'drucke-item';
    setRoute(link, `drucke/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Drucke öffnen`);
    link.style.zIndex = index + 1;
    const image = document.createElement('img');
    image.alt = '';
    image.addEventListener('load', () => {
      if (index === config.files.length - 1) {
        const lastX = 100 + 15 * index;
        // Fit the fully opened last image inside the diagonal gallery window.
        const maxXByWidth = (827 - 8 - image.naturalWidth * .3268) / (1 + image.naturalWidth / 1000);
        const maxXByHeight = (507 - 8 - 20 - image.naturalHeight * .3268) / (1 / 2.3 + image.naturalHeight / 1000);
        druckeDistance = Math.max(0, lastX - Math.min(maxXByWidth, maxXByHeight));
      }
      layoutDrucke();
    }, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      druckeError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.append(image);

    function open(event) {
      if (!image.naturalWidth) return;
      const x = 100 + 15 * index - druckePosition * druckeDistance;
      const y = 20 + x / 2.3;
      const scale = (126.8 + x) / 1000 + .2;
      let openX = -image.naturalWidth * scale * 2 / 3 + 10;
      let openY = 0;
      if (event && event.pointerType !== 'touch') {
        const rect = druckeItems.getBoundingClientRect();
        const stageScale = rect.width / 827;
        const mouseX = (event.clientX - rect.left) / stageScale;
        const mouseY = (event.clientY - rect.top) / stageScale;
        openX = mouseX - x - image.naturalWidth * scale + 10;
        openY = Math.min(0, mouseY - y - 5);
      } else {
        openX = Math.max(-x, Math.min(openX, 827 - x - image.naturalWidth * scale));
        openY = Math.max(-y, Math.min(openY, 507 - y - image.naturalHeight * scale));
      }
      link.dataset.openX = openX;
      link.dataset.openY = openY;
      layoutDrucke();
      link.classList.add('is-active');
    }

    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') open(event);
    });
    link.addEventListener('pointerleave', () => {
      if (!link.matches(':focus-visible')) link.classList.remove('is-active');
    });
    link.addEventListener('focus', () => {
      if (!link.matches(':focus-visible')) return;
      const x = 100 + 15 * index - druckePosition * druckeDistance;
      if (x < 40 || x > 750) setDruckePosition((100 + 15 * index - 500) / druckeDistance);
      open();
    });
    link.addEventListener('blur', () => {
      if (!link.matches(':hover')) link.classList.remove('is-active');
    });
    druckeItems.append(link);
  });
  layoutDrucke();
}

function stopDruckeScroll() {
  druckeDirection = 0;
  if (druckeFrame !== null) cancelAnimationFrame(druckeFrame);
  druckeFrame = null;
  druckeTime = null;
}

function scrollDrucke(time) {
  druckeFrame = null;
  if (drucke.hidden || !druckeDirection) {
    druckeTime = null;
    return;
  }
  if (druckeTime !== null) {
    setDruckePosition(druckePosition + druckeDirection * .24 * Math.min((time - druckeTime) / 1000, .1));
    if (druckePosition === 0 || druckePosition === 1) {
      stopDruckeScroll();
      return;
    }
  }
  druckeTime = time;
  druckeFrame = requestAnimationFrame(scrollDrucke);
}

druckeSlider.addEventListener('input', () => setDruckePosition(Number(druckeSlider.value) / 1000));
drucke.addEventListener('wheel', (event) => {
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (delta < 0 ? druckePosition > 0 : druckePosition < 1) {
    event.preventDefault();
    setDruckePosition(druckePosition + delta / 5000);
  }
}, { passive: false });
document.querySelectorAll('[data-drucke-scroll]').forEach((button) => {
  button.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    druckeDirection = Number(button.dataset.druckeScroll);
    if (druckeFrame === null) druckeFrame = requestAnimationFrame(scrollDrucke);
  });
  button.addEventListener('pointerleave', stopDruckeScroll);
  button.addEventListener('click', () => setDruckePosition(druckePosition + Number(button.dataset.druckeScroll) * .08));
});
window.addEventListener('keydown', (event) => {
  if (drucke.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  if (event.key === 'PageUp') setDruckePosition(0);
  else if (event.key === 'PageDown') setDruckePosition(1);
  else if (event.key === 'ArrowLeft') setDruckePosition(druckePosition - .08);
  else if (event.key === 'ArrowRight') setDruckePosition(druckePosition + .08);
  else return;
  event.preventDefault();
});
window.addEventListener('blur', stopDruckeScroll);

const figurenEntries = [];
const figurenCurrent = { x: 0, y: 0, z: 1 };
const figurenTarget = { x: 0, y: 0, z: 1 };
let figurenHovered = null;
let figurenFocused = null;
let figurenActive = null;
let figurenPointer = { x: 500, y: 472 };
let figurenFrame = null;
let figurenTime = null;
let figurenStep = 15;

function layoutFiguren() {
  figurenEntries.forEach(({ link, image, depth, dh, dv }) => {
    if (!image.naturalWidth) return;
    const ratio = depth / figurenCurrent.z;
    const visible = figurenCurrent.z + .00001 >= depth;
    const scale = 1 - figurenCurrent.z + depth;
    link.style.left = `${500 + (figurenCurrent.x - dh) * 600 * ratio}px`;
    link.style.top = `${50 + (figurenCurrent.y - dv) * 300 * ratio}px`;
    link.style.width = `${image.naturalWidth}px`;
    link.style.height = `${image.naturalHeight}px`;
    link.style.transform = `translate(-50%, -50%) scale(${scale})`;
    link.style.opacity = visible ? Math.min(1, ratio) : 0;
    link.style.pointerEvents = visible ? '' : 'none';
  });
}

function animateFiguren(time) {
  figurenFrame = null;
  if (figuren.hidden) return;
  if (figurenTime !== null) {
    const elapsed = Math.min(time - figurenTime, 100);
    const fraction = 1 - Math.pow(1 - 1 / figurenStep, elapsed * 12 / 1000);
    for (const axis of ['x', 'y', 'z']) {
      figurenCurrent[axis] += (figurenTarget[axis] - figurenCurrent[axis]) * fraction;
    }
    layoutFiguren();
  }
  figurenTime = time;
  if (['x', 'y', 'z'].some((axis) => Math.abs(figurenCurrent[axis] - figurenTarget[axis]) > .0001)) {
    figurenFrame = requestAnimationFrame(animateFiguren);
  } else {
    Object.assign(figurenCurrent, figurenTarget);
    figurenTime = null;
    layoutFiguren();
  }
}

function moveFiguren() {
  if (reducedMotion.matches) {
    if (figurenFrame !== null) cancelAnimationFrame(figurenFrame);
    figurenFrame = null;
    figurenTime = null;
    Object.assign(figurenCurrent, figurenTarget);
    layoutFiguren();
  } else if (figurenFrame === null) {
    figurenTime = null;
    figurenFrame = requestAnimationFrame(animateFiguren);
  }
}

function selectFigur() {
  const selected = figurenHovered || figurenFocused;
  if (figurenActive !== selected) {
    if (figurenActive) figurenActive.link.classList.remove('is-active');
    figurenActive = selected;
    if (selected) selected.link.classList.add('is-active');
  }
  if (selected) {
    const point = figurenHovered ? figurenPointer : { x: 500, y: 295 };
    figurenTarget.x = (point.x - 500) / 600 + selected.dh;
    figurenTarget.y = (point.y - 50) / 300 + selected.dv;
    figurenTarget.z = selected.depth;
    figurenStep = 15;
  } else {
    figurenTarget.x = .5 - figurenPointer.x / 1000;
    figurenTarget.y = .8 - figurenPointer.y / 590;
    figurenTarget.z = 1;
    figurenStep = 20;
  }
  moveFiguren();
}

function stopFiguren() {
  if (figurenFrame !== null) cancelAnimationFrame(figurenFrame);
  figurenFrame = null;
  figurenTime = null;
  if (figurenActive) figurenActive.link.classList.remove('is-active');
  figurenHovered = null;
  figurenFocused = null;
  figurenActive = null;
  Object.assign(figurenCurrent, { x: 0, y: 0, z: 1 });
  Object.assign(figurenTarget, figurenCurrent);
  layoutFiguren();
}

function initFiguren() {
  if (figurenEntries.length) return;
  const config = galleries.figuren;
  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'figuren-item';
    setRoute(link, `figuren/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Figuren öffnen`);
    const image = document.createElement('img');
    image.alt = '';
    const dh = (index % 2 ? -1 : 1) * (stackNoise(index * 2.7 + .31, 23) + .5) * .8;
    const dv = -1 + (stackNoise(index * 3.1 + .47, 71) + .5) * .2;
    const entry = { link, image, dh, dv, depth: 1 - index * .05 };
    link.style.zIndex = Math.round(entry.depth * 1000);
    image.addEventListener('load', layoutFiguren, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      figurenError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.append(image);
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      setFigurenPointer(event);
      figurenHovered = entry;
      selectFigur();
    });
    link.addEventListener('pointerleave', (event) => {
      if (figuren.hidden || event.pointerType === 'touch') return;
      setFigurenPointer(event);
      if (figurenHovered === entry) figurenHovered = null;
      selectFigur();
    });
    link.addEventListener('focus', () => {
      if (!link.matches(':focus-visible')) return;
      figurenFocused = entry;
      figurenHovered = null;
      selectFigur();
      Object.assign(figurenCurrent, figurenTarget);
      figuren.scrollLeft = stage.scrollLeft = stageContainer.scrollLeft = 0;
      figuren.scrollTop = stage.scrollTop = stageContainer.scrollTop = 0;
      layoutFiguren();
    });
    link.addEventListener('blur', () => {
      if (figurenFocused === entry) figurenFocused = null;
      if (!figuren.hidden) selectFigur();
    });
    figurenEntries.push(entry);
    figurenItems.append(link);
  });
  layoutFiguren();
}

function setFigurenPointer(event) {
  const rect = figuren.getBoundingClientRect();
  figurenPointer = {
    x: (event.clientX - rect.left) / rect.width * 1000,
    y: (event.clientY - rect.top) / rect.height * 590,
  };
}

figuren.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch') return;
  setFigurenPointer(event);
  if (!figurenHovered && !figurenFocused) {
    figurenCurrent.x = figurenTarget.x = .5 - figurenPointer.x / 1000;
    figurenCurrent.y = figurenTarget.y = .8 - figurenPointer.y / 590;
    layoutFiguren();
  }
});

function zoomFiguren(delta) {
  figurenCurrent.z = figurenTarget.z = Math.max(.35, Math.min(1, figurenCurrent.z + delta));
  layoutFiguren();
}

figuren.addEventListener('wheel', (event) => {
  if (event.deltaY < 0 ? figurenCurrent.z > .35 : figurenCurrent.z < 1) {
    event.preventDefault();
    zoomFiguren(event.deltaY / 8000);
  }
}, { passive: false });
document.querySelectorAll('[data-figuren-zoom]').forEach((button) => {
  button.addEventListener('click', () => zoomFiguren(Number(button.dataset.figurenZoom) * .1));
});
window.addEventListener('keydown', (event) => {
  if (figuren.hidden || event.altKey || event.ctrlKey || event.metaKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  if (['ArrowUp', 'PageUp', '+', '='].includes(event.key)) zoomFiguren(-.1);
  else if (['ArrowDown', 'PageDown', '-'].includes(event.key)) zoomFiguren(.1);
  else return;
  event.preventDefault();
});
reducedMotion.addEventListener('change', () => {
  if (!figuren.hidden) moveFiguren();
});

const skulpturenLayout = [
  [562,257,32], [952,511,25], [589,327,25], [307,306,26], [825,95,47],
  [19,407,16], [503,440,31], [144,31,25], [600,141,17], [582,142,17],
  [440,225,46], [304,45,17], [262,45,19], [503,26,39], [343,49,16],
  [622,467,13], [584,463,13], [677,450,17], [717,437,18],
];

function showSkulpturenPreview(image) {
  skulpturenPreview.src = image.src;
  skulpturenPreview.style.width = `${image.naturalWidth * .9}px`;
  skulpturenPreview.style.height = `${image.naturalHeight * .9}px`;
  skulpturenPreview.hidden = false;
}

function resetSkulpturenPreview() {
  const link = skulpturen.hidden ? null : skulpturenItems.querySelector('.skulpturen-item:hover, .skulpturen-item:focus-visible');
  if (link) showSkulpturenPreview(link.querySelector('img'));
  else skulpturenPreview.hidden = true;
}

function initSkulpturen() {
  if (skulpturenItems.children.length) return;
  const config = galleries.skulpturen;
  config.files.forEach((file, index) => {
    const [x, y, scale] = skulpturenLayout[index];
    const link = document.createElement('a');
    link.className = 'skulpturen-item';
    setRoute(link, `skulpturen/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Skulpturen öffnen`);
    link.style.left = `${x}px`;
    link.style.top = `${y}px`;
    const image = document.createElement('img');
    image.alt = '';
    image.addEventListener('load', () => {
      link.style.width = `${image.naturalWidth * scale / 100}px`;
    }, { once: true });
    image.addEventListener('error', () => {
      skulpturenError.hidden = false;
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') showSkulpturenPreview(image);
    });
    link.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch') resetSkulpturenPreview();
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) showSkulpturenPreview(image);
    });
    link.addEventListener('blur', resetSkulpturenPreview);
    link.append(image);
    skulpturenItems.append(link);
  });
}

function selectRelief(link) {
  if (link) reliefClipUse.setAttribute('href', `#relief-mask-${link.dataset.index}`);
  relief.classList.toggle('has-selection', Boolean(link));
}

function resetReliefSelection() {
  selectRelief(relief.hidden ? null : reliefGallery.querySelector('.relief-link:hover, .relief-link:focus-visible'));
}

reliefGallery.querySelectorAll('.relief-link').forEach((link) => {
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') selectRelief(link);
  });
  link.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') resetReliefSelection();
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) selectRelief(link);
  });
  link.addEventListener('blur', resetReliefSelection);
});
reliefGallery.querySelectorAll('image').forEach((image) => {
  image.addEventListener('error', () => { reliefError.hidden = false; }, { once: true });
  image.dataset.src = assetUrl('assets/backgrounds/relief.jpg');
});

const fundgrubeEntries = [];
let fundgrubePending = 0;

function stopFundgrubeAnimations() {
  [fundgrubeTitle, ...fundgrubeEntries.map(({ link }) => link)].forEach((element) => {
    element.getAnimations().forEach((animation) => animation.cancel());
  });
}

function drawFundgrube() {
  stopFundgrubeAnimations();
  const titleX = 200 + Math.random() * 600;
  const titleY = 120 + Math.random() * 350;
  fundgrubeTitle.style.left = `${titleX}px`;
  fundgrubeTitle.style.top = `${titleY}px`;
  fundgrubeTitle.hidden = false;
  fundgrube.classList.add('is-ready');
  if (!reducedMotion.matches) {
    fundgrubeTitle.animate([
      { left: `${-Math.random() * 200}px`, top: `${-Math.random() * 100}px`, width: '1500px', height: '800px', opacity: .3 },
      { left: `${titleX}px`, top: `${titleY}px`, width: '227px', height: '156px', opacity: 1 },
    ], { duration: 2100, easing: 'ease-in' });
  }
  fundgrubeEntries.forEach(({ link, image }) => {
    const width = image.naturalWidth || 120;
    const height = image.naturalHeight || 120;
    const scale = Math.min(120 / width, 120 / height);
    const scaledWidth = width * scale;
    const scaledHeight = height * scale;
    const margin = Math.hypot(scaledWidth, scaledHeight) * .65 + 4;
    const clampX = (value) => Math.max(margin, Math.min(1000 - margin, value));
    const clampY = (value) => Math.max(margin, Math.min(590 - margin, value));
    const startX = clampX(60 + Math.random() * 880);
    const startY = clampY(60 + Math.random() * 470);
    let dx = startX - titleX;
    const dy = startY - titleY;
    const limitX = 227 / 2 + scaledWidth / 2 + 30;
    const limitY = 156 / 2 + scaledHeight / 2 + 30;
    let endX = startX;
    let endY = startY;
    if (Math.abs(dx) < limitX && Math.abs(dy) < limitY) {
      if (!dx && !dy) dx = 1;
      const ratio = Math.min(dx ? limitX / Math.abs(dx) : Infinity, dy ? limitY / Math.abs(dy) : Infinity);
      endX = clampX(titleX + dx * ratio);
      endY = clampY(titleY + dy * ratio);
    }
    link.style.width = `${scaledWidth}px`;
    link.style.height = `${scaledHeight}px`;
    link.style.left = `${endX}px`;
    link.style.top = `${endY}px`;
    link.style.setProperty('--angle', `${(Math.random() - .5) * 30}deg`);
    if (!reducedMotion.matches && (endX !== startX || endY !== startY)) {
      link.animate([
        { left: `${startX}px`, top: `${startY}px` },
        { left: `${endX}px`, top: `${endY}px` },
      ], { delay: 1100, duration: 1600, easing: 'ease-in-out', fill: 'backwards' });
    }
  });
}

function initFundgrube() {
  if (fundgrubeEntries.length) {
    if (!fundgrubePending) drawFundgrube();
    return;
  }
  const config = galleries.fundgrube;
  fundgrubePending = config.files.length;
  config.files.forEach((file, index) => {
    const link = document.createElement('a');
    link.className = 'fundgrube-item';
    setRoute(link, `fundgrube/${index + 1}`);
    link.setAttribute('aria-label', `Bild ${index + 1} aus Fundgrube öffnen`);
    const image = document.createElement('img');
    image.alt = '';
    const finished = () => {
      fundgrubePending -= 1;
      if (!fundgrubePending && !fundgrube.hidden) drawFundgrube();
    };
    image.addEventListener('load', finished, { once: true });
    image.addEventListener('error', () => {
      image.alt = `Vorschaubild ${index + 1} nicht verfügbar`;
      fundgrubeError.hidden = false;
      finished();
    }, { once: true });
    image.src = `${config.path}/Thumbs/${file}`;
    link.append(image);
    fundgrubeItems.append(link);
    fundgrubeEntries.push({ link, image });
  });
}

fundgrubeTitle.addEventListener('click', drawFundgrube);
menu.querySelector('a[data-route="fundgrube"]').addEventListener('click', (event) => {
  if (!event.defaultPrevented && event.button === 0 &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
      !fundgrube.hidden && !fundgrubePending) {
    drawFundgrube();
  }
});
const fundgrubeTitleImage = fundgrubeTitle.querySelector('img');
fundgrubeTitleImage.addEventListener('error', () => { fundgrubeError.hidden = false; }, { once: true });
fundgrubeTitleImage.dataset.src = assetUrl('assets/original/fundgrube-titel.jpg');
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) stopFundgrubeAnimations();
});

const zuhausePositions = [
  [783, 0, 80, 60], [863, 0, 130, 165], [783, 60, 80, 105],
  [783, 165, 110, 240], [893, 165, 100, 100], [893, 265, 100, 80],
  [893, 345, 45, 60], [938, 345, 55, 175], [783, 405, 155, 115], [783, 520, 210, 70],
];

function syncZuhauseSlider() {
  const maxScroll = zuhauseText.scrollHeight - zuhauseText.clientHeight;
  zuhauseSlider.value = maxScroll > 0 ? Math.round(zuhauseText.scrollTop / maxScroll * 1000) : 0;
}

zuhauseSlider.addEventListener('input', () => {
  zuhauseText.scrollTop = Number(zuhauseSlider.value) / 1000 * (zuhauseText.scrollHeight - zuhauseText.clientHeight);
});
zuhauseText.addEventListener('scroll', syncZuhauseSlider);
zuhause.addEventListener('wheel', (event) => {
  if (zuhauseText.contains(event.target) || zuhauseSlider.contains(event.target)) return;
  const maxScroll = zuhauseText.scrollHeight - zuhauseText.clientHeight;
  if (event.deltaY < 0 ? zuhauseText.scrollTop > 0 : zuhauseText.scrollTop < maxScroll) {
    event.preventDefault();
    zuhauseText.scrollTop += event.deltaY;
  }
}, { passive: false });

zuhausePositions.forEach(([x, y, width, height], index) => {
  const link = document.createElement('a');
  link.className = 'zuhause-item';
  setRoute(link, `zuhause/${index + 1}`);
  link.setAttribute('aria-label', `Bild ${index + 1} aus Home = Zuhause öffnen`);
  link.style.cssText = `--x:${x}px;--y:${y}px;--w:${width}px;--h:${height}px`;
  const image = document.createElement('img');
  image.alt = '';
  image.addEventListener('error', () => { zuhauseError.hidden = false; });
  image.dataset.src = `${galleries.zuhause.path}/${galleries.zuhause.files[index]}`;
  link.append(image);
  const showPreview = () => {
    zuhausePreviewImage.src = image.src;
    zuhausePreview.hidden = false;
  };
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') showPreview();
  });
  link.addEventListener('pointerleave', () => {
    if (!link.matches(':focus-visible')) zuhausePreview.hidden = true;
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) showPreview();
  });
  link.addEventListener('blur', () => { zuhausePreview.hidden = true; });
  zuhauseItems.append(link);
});
zuhausePreviewImage.addEventListener('error', () => { zuhauseError.hidden = false; });

const katalogFiles = ['seite1a.jpg', 'seite2d.jpg', 'seite3a.jpg', 'seite4a.jpg'];
const katalogSpreads = [[null, 0], [1, 2], [3, null]];
let katalogSpread = 0;
let katalogTurn = null;
let katalogTurnTimer = null;

function setKatalogPage(side, pageNumber) {
  const page = katalogPages[side];
  page.hidden = pageNumber === null;
  if (pageNumber === null) return;
  const src = assetUrl(`assets/katalog/${katalogFiles[pageNumber]}`);
  page.href = src;
  page.querySelector('img').src = src;
  page.querySelector('img').alt = `Katalogseite ${pageNumber + 1}`;
  page.setAttribute('aria-label', `Katalogseite ${pageNumber + 1} in Originalgrösse öffnen`);
}

function showKatalogSpread(index) {
  katalogSpread = index;
  katalogLupe.hidden = true;
  katalogSpreads[index].forEach((pageNumber, side) => setKatalogPage(side, pageNumber));
  katalogPrevious.hidden = index === 0;
  katalogNext.hidden = index === katalogSpreads.length - 1;
  katalogHint.hidden = index !== 0;
  katalogCount.textContent = ['Katalogseite 1 von 4', 'Katalogseiten 2 und 3 von 4', 'Katalogseite 4 von 4'][index];
}

function resetKatalogTurn() {
  if (!katalogTurn) return;
  clearTimeout(katalogTurnTimer);
  katalogTurnTimer = null;
  katalogTurn = null;
  katalogSheet.hidden = true;
  katalogSheet.classList.remove('is-animating');
  showKatalogSpread(katalogSpread);
}

function startKatalogTurn(direction) {
  const next = katalogSpread + direction;
  if (katalogTurn || next < 0 || next >= katalogSpreads.length) return false;
  const side = direction > 0 ? 1 : 0;
  const front = katalogSpreads[katalogSpread][side];
  const back = katalogSpreads[next][1 - side];
  katalogTurn = { next, direction, angle: 0 };
  katalogLupe.hidden = true;
  katalogHint.hidden = true;
  katalogSheetFront.src = assetUrl(`assets/katalog/${katalogFiles[front]}`);
  katalogSheetBack.src = assetUrl(`assets/katalog/${katalogFiles[back]}`);
  katalogSheet.className = `katalog-sheet ${direction > 0 ? 'forward' : 'backward'}`;
  katalogSheet.style.transform = 'rotateY(0deg)';
  katalogSheet.hidden = false;
  setKatalogPage(side, katalogSpreads[next][side]);
  return true;
}

function finishKatalogTurn(commit) {
  if (!katalogTurn) return;
  const turn = katalogTurn;
  const complete = () => {
    katalogTurnTimer = null;
    katalogTurn = null;
    katalogSheet.hidden = true;
    katalogSheet.classList.remove('is-animating');
    showKatalogSpread(commit ? turn.next : katalogSpread);
  };
  if (reducedMotion.matches) {
    complete();
    return;
  }
  katalogSheet.getBoundingClientRect();
  katalogSheet.classList.add('is-animating');
  katalogSheet.style.transform = `rotateY(${commit ? -180 * turn.direction : 0}deg)`;
  katalogTurnTimer = setTimeout(complete, 300);
}

katalogPages.forEach((page) => {
  const image = page.querySelector('img');
  image.addEventListener('error', () => { katalogError.hidden = false; });
  page.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || katalogTurn) return;
    const rect = page.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 378;
    const y = (event.clientY - rect.top) / rect.height * 550;
    katalogLupe.style.left = `${(page === katalogPages[0] ? 0 : 378) + x - 211.5}px`;
    katalogLupe.style.top = `${y}px`;
    katalogLupe.style.backgroundImage = `url("${image.src}")`;
    katalogLupe.style.backgroundSize = '756px 1100px';
    katalogLupe.style.backgroundPosition = `${211.5 - x * 2}px ${-y * 2}px`;
    katalogLupe.hidden = false;
  });
  page.addEventListener('pointerleave', () => { katalogLupe.hidden = true; });
});
[katalogSheetFront, katalogSheetBack].forEach((image) => {
  image.addEventListener('error', () => { katalogError.hidden = false; });
});
[katalogPrevious, katalogNext].forEach((button) => {
  button.addEventListener('pointerdown', (event) => {
    const direction = button === katalogNext ? 1 : -1;
    if (event.button !== 0 || !startKatalogTurn(direction)) return;
    katalogTurn.pointerId = event.pointerId;
    katalogTurn.startX = rotatedScreen.matches ? event.clientY : event.clientX;
    katalogTurn.scale = parseFloat(getComputedStyle(stage).getPropertyValue('--stage-scale'));
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointermove', (event) => {
    if (!katalogTurn || katalogTurn.pointerId !== event.pointerId) return;
    const position = rotatedScreen.matches ? event.clientY : event.clientX;
    const distance = (katalogTurn.startX - position) * katalogTurn.direction / katalogTurn.scale;
    katalogTurn.angle = Math.max(0, Math.min(180, distance / 378 * 180));
    if (!reducedMotion.matches) katalogSheet.style.transform = `rotateY(${-katalogTurn.angle * katalogTurn.direction}deg)`;
  });
  button.addEventListener('pointerup', (event) => {
    if (!katalogTurn || katalogTurn.pointerId !== event.pointerId) return;
    const position = rotatedScreen.matches ? event.clientY : event.clientX;
    const distance = Math.abs(position - katalogTurn.startX);
    finishKatalogTurn(distance < 5 || katalogTurn.angle >= 45);
  });
  button.addEventListener('pointercancel', (event) => {
    if (katalogTurn && katalogTurn.pointerId === event.pointerId) finishKatalogTurn(false);
  });
  button.addEventListener('click', (event) => {
    if (event.detail !== 0) return;
    if (startKatalogTurn(button === katalogNext ? 1 : -1)) finishKatalogTurn(true);
  });
});

window.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))) return;
  if (!zuhause.hidden) {
    const amount = { ArrowUp: -40, ArrowDown: 40, PageUp: -zuhauseText.clientHeight, PageDown: zuhauseText.clientHeight }[event.key];
    if (amount) {
      event.preventDefault();
      zuhauseText.scrollTop += amount;
    }
  } else if (!katalog.hidden && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    if (startKatalogTurn(direction)) {
      event.preventDefault();
      finishKatalogTurn(true);
    }
  }
});

window.addEventListener('popstate', render);
window.addEventListener('hashchange', () => {
  normalizeLocation();
  render();
});
normalizeLocation();
render();
