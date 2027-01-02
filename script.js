const BOT_URL = 'https://t.me/lustylailabot';
const selected = new Set();

const folders = [
  { name: 'GTA 01', size: '100 Videos' },
  { name: 'GTA 02', size: '100 Videos' },
  { name: 'GTA 03', size: '100 Videos' },
  { name: 'GTA 04', size: '100 Videos' },
  { name: 'GTA 05', size: '100 Videos' },
  { name: 'GTA 06', size: '100 Videos' },
  { name: 'GTA 07', size: '100 Videos' },
  { name: 'GTA 08', size: '100 Videos' },
  { name: 'GTA 09', size: '100 Videos' },
  { name: 'GTA 10', size: '100 Videos' },
  { name: 'GTA 11', size: '100 Videos' },
  { name: 'GTA 12', size: '100 Videos' },
  { name: 'GTA 13', size: '100 Videos' },
  { name: 'GTA 14', size: '100 Videos' },
  { name: 'GTA 15', size: '100 Videos' },
  { name: 'GTA 16', size: '100 Videos' },
  { name: 'GTA 17', size: '100 Videos' },
  { name: 'GTA 18', size: '100 Videos' },
  { name: 'GTA 19', size: '100 Videos' },
  { name: 'GTA 20', size: '100 Videos' },
  { name: 'GTA 21', size: '100 Videos' },
  { name: 'GTA 22', size: '100 Videos' },
  { name: 'GTA 23', size: '100 Videos' },
  { name: 'GTA 24', size: '100 Videos' },
  { name: 'GTA 25', size: '100 Videos' },
  { name: 'GTA 26', size: '100 Videos' },
  { name: 'GTA 27', size: '100 Videos' },
  { name: 'GTA 28', size: '100 Videos' },
  { name: 'GTA 29', size: '100 Videos' },
  { name: 'GTA 30', size: '100 Videos' },
  { name: 'GTA 31', size: '100 Videos' },
  { name: 'GTA 32', size: '100 Videos' },
  { name: 'GTA 33', size: '100 Videos' },
  { name: 'GTA 34', size: '100 Videos' },
  { name: 'GTA 35', size: '100 Videos' },
  { name: 'GTA 36', size: '100 Videos' },
  { name: 'GTA 37', size: '100 Videos' },
  { name: 'GTA 38', size: '100 Videos' },
  { name: 'GTA 39', size: '100 Videos' },
  { name: 'GTA 40', size: '100 Videos' },
  { name: 'GTA 41', size: '100 Videos' },
  { name: 'GTA 42', size: '100 Videos' },
  { name: 'GTA 43', size: '100 Videos' },
  { name: 'GTA 44', size: '100 Videos' },
  { name: 'GTA 45', size: '100 Videos' },
  { name: 'GTA 46', size: '100 Videos' },
  { name: 'GTA 47', size: '100 Videos' },
  { name: 'GTA 48', size: '100 Videos' },
  { name: 'GTA 49', size: '100 Videos' },
  { name: 'GTA 50', size: '100 Videos' },
  { name: 'GTA 51', size: '100 Videos' },
  { name: 'GTA 52', size: '100 Videos' },
  { name: 'GTA 53', size: '100 Videos' },
  { name: 'GTA 54', size: '100 Videos' },
  { name: 'GTA 55', size: '100 Videos' },
  { name: 'GTA 56', size: '100 Videos' },
  { name: 'GTA 57', size: '100 Videos' },
  { name: 'GTA 58', size: '100 Videos' },
  { name: 'GTA 59', size: '100 Videos' },
  { name: 'GTA 60', size: '100 Videos' },
  { name: 'GTA 61', size: '100 Videos' },
  { name: 'GTA 62', size: '100 Videos' },
  { name: 'GTA 63', size: '100 Videos' },
  { name: 'GTA 64', size: '100 Videos' },
  { name: 'GTA 65', size: '100 Videos' },
  { name: 'GTA 66', size: '100 Videos' },
  { name: 'GTA 67', size: '100 Videos' },
  { name: 'GTA 68', size: '100 Videos' },
  { name: 'GTA 69', size: '100 Videos' },
  { name: 'GTA 70', size: '100 Videos' },
  { name: 'GTA 71', size: '100 Videos' },
  { name: 'GTA 72', size: '100 Videos' },
  { name: 'GTA 73', size: '100 Videos' },
  { name: 'GTA 74', size: '100 Videos' },
  { name: 'GTA 75', size: '100 Videos' },
  { name: 'GTA 76', size: '100 Videos' },
  { name: 'GTA 77', size: '100 Videos' },
  { name: 'GTA 78', size: '100 Videos' },
  { name: 'GTA 79', size: '100 Videos' },
  { name: 'GTA 80', size: '100 Videos' },
  { name: 'GTA 81', size: '100 Videos' },
  { name: 'GTA 82', size: '100 Videos' },
  { name: 'GTA 83', size: '100 Videos' },
  { name: 'GTA 84', size: '100 Videos' },
  { name: 'GTA 85', size: '100 Videos' },
  { name: 'GTA 86', size: '100 Videos' },
  { name: 'GTA 87', size: '100 Videos' },
  { name: 'GTA 88', size: '100 Videos' },
  { name: 'GTA 89', size: '100 Videos' },
  { name: 'GTA 90', size: '100 Videos' },
  { name: 'GTA 91', size: '100 Videos' },
  { name: 'GTA 92', size: '100 Videos' },
  { name: 'GTA 93', size: '100 Videos' },
  { name: 'GTA 94', size: '100 Videos' },
  { name: 'GTA 95', size: '100 Videos' },
  { name: 'GTA 96', size: '100 Videos' },
  { name: 'GTA 97', size: '100 Videos' },
  { name: 'GTA 98', size: '100 Videos' },
  { name: 'GTA 99', size: '100 Videos' },
  { name: 'GTA 100', size: '100 Videos' },
  { name: 'GTA 101', size: '100 Videos' },
  { name: 'GTA 102', size: '100 Videos' },
  { name: 'GTA 103', size: '100 Videos' },
  { name: 'GTA 104', size: '100 Videos' },
  { name: 'GTA 105', size: '100 Videos' }
];

const $ = id => document.getElementById(id);
const grid = $('folderGrid');
let currentOrderId = '';
let previewIdx = 1;
let activeLayer = 'A';
const imgCache = new Map();

function amount(n) {
  if (n < 1) return null;
  if (n === 1) return 50;
  if (n <= 5) return 200;
  if (n <= 15) return 500;
  if (n <= 50) return 1200;
  return 1999;
}
function sorted() { return [...selected].sort((a, b) => a - b); }
function totalVideos() {
  const sum = sorted().reduce((acc, i) => acc + parseInt(String(folders[i - 1].size).match(/(\d+)/)?.[1] || '100', 10), 0);
  return `${sum} Videos`;
}
function ensureOrderId() {
  if (!currentOrderId) currentOrderId = 'LL-' + Date.now().toString(36).toUpperCase().slice(-6);
  return currentOrderId;
}
function makeSummary() {
  const id = ensureOrderId();
  const n = selected.size;
  const p = amount(n);
  const list = sorted().map((i, idx) => `${idx + 1}. ${folders[i - 1].name} (${folders[i - 1].size})`);
  return [
    'NEW FOLDER ORDER',
    `Order ID: ${id}`,
    `Folders (${n}):`,
    ...list,
    `Total Videos: ${totalVideos()}`,
    `Total Price: ₹${p}`
  ].join('\n');
}

function updateSummary() {
  const n = selected.size;
  const p = amount(n);
  $('countVal').textContent = String(n);
  $('videosVal').textContent = totalVideos();
  $('priceVal').textContent = p === null ? '—' : `₹${p}`;
  $('proceedBtn').disabled = n < 1;
  $('slabNote').textContent =
    n === 0 ? 'Select at least 1 folder.'
    : n === 1 ? '1 folder · ₹50'
    : n <= 5 ? '5 folders · ₹200'
    : n <= 15 ? '15 folders · ₹500'
    : n <= 50 ? '50 folders · ₹1,200'
    : 'All 105 folders · ₹1,999';
}

function renderFolders() {
  const q = ($('search')?.value || '').trim().toLowerCase();
  const frag = document.createDocumentFragment();
  folders.forEach((f, idx) => {
    const i = idx + 1;
    if (q && !f.name.toLowerCase().includes(q) && !String(i).includes(q)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'folder' + (selected.has(i) ? ' selected' : '');
    btn.dataset.idx = String(i);

    const label = document.createElement('span');
    label.textContent = `${f.name} · ${f.size}`;

    const chip = document.createElement('span');
    chip.className = 'folder-preview';
    chip.textContent = 'Preview';
    chip.addEventListener('click', e => {
      e.stopPropagation();
      openPreview(i);
    });

    btn.append(label, chip);
    btn.addEventListener('click', () => {
      if (selected.has(i)) selected.delete(i);
      else selected.add(i);
      currentOrderId = '';
      btn.classList.toggle('selected', selected.has(i));
      updateSummary();
    });
    frag.appendChild(btn);
  });
  grid.innerHTML = '';
  grid.appendChild(frag);
  updateSummary();
}

function openModal(id) {
  const el = $(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  if (id === 'mediaModal') {
    const v = $('mediaVideo');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
  }
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
}

// Instant preloading cache (±3 neighbors) for zero-lag switching
function preloadNeighbor(idx) {
  const total = folders.length;
  const norm = ((idx - 1 + total) % total) + 1;
  const src = `CATEGORY/cat${norm}.jpg`;
  if (imgCache.has(src)) return;
  const im = new Image();
  im.decoding = 'async';
  im.src = src;
  imgCache.set(src, im);
}

function swapPreviewImage(src) {
  const imgA = $('previewImgA');
  const imgB = $('previewImgB');
  const incoming = activeLayer === 'A' ? imgB : imgA;
  const outgoing = activeLayer === 'A' ? imgA : imgB;
  const commit = () => {
    incoming.classList.add('active');
    outgoing.classList.remove('active');
    activeLayer = activeLayer === 'A' ? 'B' : 'A';
  };
  incoming.onload = commit;
  incoming.onerror = commit;
  incoming.src = src;
  if (incoming.complete && incoming.naturalWidth > 0) commit();
}

function openPreview(idx) {
  const total = folders.length;
  previewIdx = ((idx - 1 + total) % total) + 1;
  const f = folders[previewIdx - 1];
  $('previewMeta').textContent = `${String(previewIdx).padStart(2, '0')} / ${total} · ${f.size}`;
  $('previewTitle').textContent = f.name;
  swapPreviewImage(`CATEGORY/cat${previewIdx}.jpg`);
  const sel = selected.has(previewIdx);
  $('togglePreviewSelect').textContent = sel ? 'SELECTED ✓' : 'SELECT';
  openModal('previewModal');
  // Preload neighbors for instant switching
  [1, -1, 2, -2, 3, -3].forEach(offset => preloadNeighbor(previewIdx + offset));
}

$('search').addEventListener('input', renderFolders);
$('selectAll').addEventListener('click', () => {
  for (let i = 1; i <= folders.length; i++) selected.add(i);
  currentOrderId = '';
  renderFolders();
});
$('clearAll').addEventListener('click', () => {
  selected.clear();
  currentOrderId = '';
  renderFolders();
});

$('proceedBtn').addEventListener('click', async () => {
  if (!selected.size) return;
  const summary = makeSummary();
  try { await navigator.clipboard.writeText(summary); } catch (_) {}
  const list = $('orderList');
  list.innerHTML = '';
  sorted().forEach(i => {
    const tag = document.createElement('span');
    tag.textContent = folders[i - 1].name;
    list.appendChild(tag);
  });
  $('orderIdBadge').textContent = `ORDER ID: ${ensureOrderId()} · COPIED`;
  $('orderSummaryText').textContent = `${selected.size} folders · ${totalVideos()}`;
  $('orderTotalText').textContent = `₹${amount(selected.size)}`;
  $('telegramOrderLink').href = `${BOT_URL}?start=folders`;
  openModal('orderModal');
});

$('prevFolder').addEventListener('click', () => openPreview(previewIdx - 1));
$('nextFolder').addEventListener('click', () => openPreview(previewIdx + 1));
$('togglePreviewSelect').addEventListener('click', () => {
  if (selected.has(previewIdx)) selected.delete(previewIdx);
  else selected.add(previewIdx);
  currentOrderId = '';
  $('togglePreviewSelect').textContent = selected.has(previewIdx) ? 'SELECTED ✓' : 'SELECT';
  renderFolders();
});
$('previewDoneBtn').addEventListener('click', () => {
  closeModal('previewModal');
  $('proceedBtn').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Keyboard navigation inside preview modal
document.addEventListener('keydown', e => {
  if ($('previewModal').classList.contains('open')) {
    if (e.key === 'ArrowLeft') openPreview(previewIdx - 1);
    if (e.key === 'ArrowRight') openPreview(previewIdx + 1);
  }
  if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
});

// Demo + Guide + Proof media viewer
document.querySelectorAll('[data-guide]').forEach(btn => {
  btn.addEventListener('click', () => {
    $('mediaTitle').textContent = btn.dataset.title || 'GUIDE';
    $('mediaImg').hidden = true;
    const v = $('mediaVideo');
    v.hidden = false;
    v.src = btn.dataset.guide;
    v.play().catch(() => {});
    openModal('mediaModal');
  });
});

document.querySelectorAll('.proof-card, .demo-card').forEach(btn => {
  btn.addEventListener('click', () => {
    $('mediaTitle').textContent = btn.dataset.title || btn.querySelector('span')?.textContent || 'PREVIEW';
    const v = $('mediaVideo');
    const img = $('mediaImg');
    if (btn.dataset.type === 'video') {
      img.hidden = true;
      v.hidden = false;
      v.src = btn.dataset.media;
      v.play().catch(() => {});
    } else {
      v.pause();
      v.hidden = true;
      img.hidden = false;
      img.src = btn.dataset.media;
    }
    openModal('mediaModal');
  });
});

document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.close)));
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in-view');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in-view'));
}

// Active nav link sync
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks.map(a => ({ a, el: document.querySelector(a.getAttribute('href')) })).filter(x => x.el);
let lockHash = '', lockTimer = null;
navLinks.forEach(a => a.addEventListener('click', () => {
  lockHash = a.getAttribute('href');
  navLinks.forEach(n => n.classList.toggle('current', n === a));
  clearTimeout(lockTimer);
  lockTimer = setTimeout(() => lockHash = '', 900);
}));
window.addEventListener('scroll', () => {
  if (lockHash) return;
  const y = window.scrollY + 140;
  let cur = '#top';
  for (const s of sections) if (s.el.offsetTop <= y) cur = s.a.getAttribute('href');
  navLinks.forEach(n => n.classList.toggle('current', n.getAttribute('href') === cur));
}, { passive: true });

// Age gate
$('confirmAdult').addEventListener('click', () => {
  try { sessionStorage.setItem('llAdultOk', '1'); } catch (_) {}
  document.body.classList.remove('age-locked');
});
$('leaveSite').addEventListener('click', () => {
  document.querySelector('.age-gate-card').innerHTML = '<h2>18+ Required</h2><p>Please close this tab.</p>';
});
try { if (sessionStorage.getItem('llAdultOk') === '1') document.body.classList.remove('age-locked'); } catch (_) {}

renderFolders();
