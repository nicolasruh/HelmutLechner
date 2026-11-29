const numbers = [...Array.from({ length: 18 }, (_, i) => i + 1), 20, 19, ...Array.from({ length: 17 }, (_, i) => i + 21)];
const files = numbers.map((number) => `Leinwand${String(number).padStart(3, '0')}.jpg`);
const galleries = {
  leinwand: { title: 'Leinwand', path: 'assets/leinwand', files },
  figurative: {
    title: 'Figurative',
    path: 'assets/figurative',
    files: Array.from({ length: 56 }, (_, i) => `Figurative${String(i + 1).padStart(3, '0')}.jpg`),
  },
  abstrakta: {
    title: 'Abstrakta',
    path: 'assets/abstrakta',
    files: Array.from({ length: 42 }, (_, i) => `Abstrakta${String(i + 1).padStart(3, '0')}.jpg`),
  },
  akt: {
    title: 'Akt',
    path: 'assets/akt',
    files: Array.from({ length: 15 }, (_, i) => `Akt${i + 1}.jpg`),
  },
  miniaturen: {
    title: 'Miniaturen',
    path: 'assets/miniaturen',
    files: Array.from({ length: 72 }, (_, i) => `Miniaturen${String(i + 1).padStart(3, '0')}.jpg`),
  },
  tusche: {
    title: 'Tusche',
    path: 'assets/tusche',
    files: Array.from({ length: 45 }, (_, i) => `Tusche${String(i + 1).padStart(3, '0')}.jpg`),
  },
  kreide: {
    title: 'Kreide',
    path: 'assets/kreide',
    files: Array.from({ length: 28 }, (_, i) => `Kreide${String(i + 1).padStart(3, '0')}.jpg`),
  },
  studien: {
    title: 'Studien',
    path: 'assets/studien',
    files: Array.from({ length: 28 }, (_, i) => `Studien${String(i + 1).padStart(3, '0')}.jpg`),
  },
  portraits: {
    title: 'Portraits',
    path: 'assets/portraits',
    files: Array.from({ length: 17 }, (_, i) => `Portraits${String(i + 1).padStart(3, '0')}.jpg`),
  },
  drucke: {
    title: 'Drucke',
    path: 'assets/drucke',
    files: [
      ...Array.from({ length: 43 }, (_, i) => i + 1),
      ...Array.from({ length: 18 }, (_, i) => i + 56),
      ...Array.from({ length: 12 }, (_, i) => i + 44),
    ].map((number) => `Druck${String(number).padStart(3, '0')}.jpg`),
  },
  figuren: {
    title: 'Figuren',
    path: 'assets/figuren',
    files: Array.from({ length: 14 }, (_, i) => `Figuren${String(i + 1).padStart(3, '0')}.png`),
  },
  skulpturen: {
    title: 'Skulpturen',
    path: 'assets/skulpturen',
    files: Array.from({ length: 19 }, (_, i) => `Plastik${String(i + 1).padStart(3, '0')}.png`),
  },
  relief: {
    title: 'Relief',
    path: 'assets/relief',
    files: Array.from({ length: 13 }, (_, i) => `Relief${String(i + 1).padStart(3, '0')}.jpg`),
  },
  fundgrube: {
    title: 'Fundgrube',
    path: 'assets/fundgrube',
    files: Array.from({ length: 51 }, (_, i) => `Fundgrube${String(i + 1).padStart(3, '0')}.jpg`),
  },
  zuhause: {
    title: 'Home = Zuhause',
    path: 'assets/zuhause',
    thumbnailPath: 'assets/zuhause',
    files: Array.from({ length: 10 }, (_, i) => `pic${String(i + 1).padStart(3, '0')}.jpg`),
  },
};
const pageRoutes = ['person', 'malerei', 'grafik', 'plastik', 'memoriam', 'ausstellungen', 'katalog', 'kontakt'];

if (typeof module !== 'undefined') module.exports = { galleries, pageRoutes };
