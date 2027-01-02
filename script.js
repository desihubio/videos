
const UPI_ID = 'santoshkumarkgg321@okhdfcbank';
const selected = new Set();

// Edit each folder's name and size independently below.
const folders = [
   { name: 'Aunty Lover', size: '107 Videos' },
  { name: 'bdsm', size: '163 Videos' },
  { name: 'BEST MOM_SON', size: '183 Videos' },
  { name: 'Bhabhi Collection', size: '132 Videos' },
  { name: 'Bhabhi Special', size: '154 Videos' },
  { name: 'Bhabhi Videos 01', size: '110 Videos' },
  { name: 'breastmilk fantasy', size: '93 Videos' },
  { name: 'bro - siss', size: '95 Videos' },
  { name: 'Bro_sis collection1', size: '111 Videos' },
  { name: 'Bro_sis collection2', size: '96 Videos' },
  { name: 'BROOO SISS', size: '38 Videos' },
  { name: 'bro-siss', size: '116 Videos' },
  { name: 'Campus Girls Collection', size: '120 Videos' },
  { name: 'Collage Girl Zone', size: '130 Videos' },
  { name: 'Collage Girls', size: '122 Videos' },
  { name: 'Collage Special', size: '96 Videos' },
  { name: 'CREAMPIE', size: '146 Videos' },
  { name: 'Cuckold Special', size: '129 Videos' },
  { name: 'Cuckold Videos', size: '112 Videos' },
  { name: 'Cute Girls', size: '119 Videos' },
  { name: 'Dehati special', size: '87 Videos' },
  { name: 'Desi Amature', size: '118 Videos' },
  { name: 'Desi Bhabhi Hub', size: '132 Videos' },
  { name: 'desi clear HINDI audio', size: '130 Videos' },
  { name: 'Desi Cuckold collection', size: '140 Videos' },
  { name: 'Desi Gf Collection', size: '111 Videos' },
  { name: 'Desi GROUP SEX', size: '96 Videos' },
  { name: 'Desi Hardcore Collection', size: '113 Videos' },
  { name: 'Desi Hub', size: '80 Videos' },
  { name: 'desi leaks HOT collection', size: '68 Videos' },
  { name: 'Desi Outdoor', size: '117 Videos' },
  { name: 'Desi part 1', size: '85 Videos' },
  { name: 'Desi part 2', size: '120 Videos' },
  { name: 'Desi Special', size: '127 Videos' },
  { name: 'Desi teen', size: '62 Videos' },
  { name: 'Desi Threesome', size: '154 Videos' },
  { name: 'Desi Village girls', size: '90 Videos' },
  { name: 'domination', size: '137 Videos' },
  { name: 'fashion Collection', size: '170 Videos' },
  { name: 'female domination', size: '66 Videos' },
  { name: 'Full Desi Collection', size: '110 Videos' },
  { name: 'gayy', size: '57 Videos' },
  { name: 'GF videos', size: '96 Videos' },
  { name: 'girlfriend (5)', size: '135 Videos' },
  { name: 'Girlfriend Special', size: '111 Videos' },
  { name: 'Group Sex', size: '96 Videos' },
  { name: 'HArdcore Group S3X', size: '87 Videos' },
  { name: 'Hardcore Special', size: '104 Videos' },
  { name: 'HOTEL collection', size: '136 Videos' },
  { name: 'Incist Spy', size: '112 Videos' },
  { name: 'Indi Cutiess', size: '111 Videos' },
  { name: 'indi open', size: '91 Videos' },
  { name: 'indi pedomom', size: '20 Videos' },
  { name: 'indi sis', size: '127 Videos' },
  { name: 'indi Sleeping spy', size: '128 Videos' },
  { name: 'Indian Bhabhi Zone', size: '130 Videos' },
  { name: 'Indian Campus Girls', size: '112 Videos' },
  { name: 'Indian Desi Collection', size: '98 Videos' },
  { name: 'Indian Girlfriend', size: '128 Videos' },
  { name: 'Indian Hardcore', size: '142 Videos' },
  { name: 'indian mom fantasy', size: '27 Videos' },
  { name: 'MOM-Photoes', size: '245 Videos' },
  { name: 'Outdoor collection', size: '130 Videos' },
  { name: 'pationate', size: '107 Videos' },
  { name: 'pedo0-mom', size: '134 Videos' },
  { name: 'Petite Collection', size: '119 Videos' },
  { name: 'Petite Special', size: '115 Videos' },
  { name: 'Public place', size: '143 Videos' },
  { name: 'Public S3X', size: '140 Videos' },
  { name: 'roleplay', size: '130 Videos' },
  { name: 'ROUGH', size: '112 Videos' },
  { name: 'secret rec', size: '68 Videos' },
  { name: 'S33X IN PUBLIC', size: '127 Videos' },
  { name: 'shemale', size: '128 Videos' },
  { name: 'Sleeping special', size: '128 Videos' },
  { name: 'Sleeping-2', size: '136 Videos' },
  { name: 'sleepinggg', size: '129 Videos' },
  { name: 'spy on m0m and SISS', size: '179 Videos' },
  { name: 'Spy-Cam', size: '101 Videos' },
  { name: 'Spy-Cam part 2', size: '112 Videos' },
  { name: 'submissive', size: '78 Videos' },
  { name: 'Tamil Collection1', size: '79 Videos' },
  { name: 'Tamil Collection2', size: '104 Videos' },
  { name: 'Tamil Collection3', size: '96 Videos' },
  { name: 'Tamil Collection4', size: '141 Videos' },
  { name: 'teen (5)', size: '145 Videos' },
  { name: 'Teen Girls part1', size: '135 Videos' },
  { name: 'Teen Girls part2', size: '160 Videos' },
  { name: 'teenage Special', size: '140 Videos' },
  { name: 'tied-up collection', size: '65 Videos' },
  { name: 'uniform', size: '21 Videos' },
  { name: 'Village part1', size: '127 Videos' },
  { name: 'Village part2', size: '142 Videos' },
  { name: 'village1', size: '63 Videos' },
  { name: 'Wife Sharing Fantasy', size: '128 Videos' },
  { name: 'Forced', size: '134 Videos' },
  { name: 'RP FOLDER NO.3', size: '107 Videos' },
  { name: 'RP FOLDER NO.4', size: '61 Videos' },
  { name: 'forced And Caught Mix', size: '239 Videos' },
  { name: 'R - p File', size: '102 Videos' },
  { name: 'coming soon', size: '00 Videos' },
  { name: 'coming soon', size: '00 Videos' },
  { name: 'coming soon', size: '00 Videos' },
  { name: 'coming soon', size: '00 Videos' },
  { name: 'coming soon', size: '00 Videos' },
];

const $ = id => document.getElementById(id);
const grid = $('folderGrid');

document.querySelectorAll('video').forEach(video =>
  video.addEventListener('contextmenu', event => event.preventDefault())
);

// Require an explicit 18+ confirmation before exposing any page content.
const ageGate = $('ageGate');
function unlockAgeGate() {
  try { sessionStorage.setItem('studyMaterialAdultConfirmed', 'yes'); } catch (e) {}
  if (ageGate) {
    ageGate.hidden = true;
    ageGate.style.display = 'none';
    ageGate.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('age-locked');
  document.body.style.overflow = '';
}
function lockForAge() {
  let accepted = false;
  try { accepted = sessionStorage.getItem('studyMaterialAdultConfirmed') === 'yes'; } catch (e) {}
  if (accepted) {
    unlockAgeGate();
  } else if (ageGate) {
    ageGate.hidden = false;
    ageGate.style.display = '';
    document.body.classList.add('age-locked');
  }
}
document.addEventListener('click', event => {
  const confirmBtn = event.target.closest('#confirmAdult');
  if (confirmBtn) {
    event.preventDefault();
    unlockAgeGate();
    return;
  }
  const leaveBtn = event.target.closest('#leaveSite');
  if (leaveBtn) {
    event.preventDefault();
    if (ageGate) {
      ageGate.innerHTML =
        '<div class="age-gate-card"><div class="age-gate-mark">18<span>+</span></div><h1>Access <i>restricted.</i></h1><p>This portal is strictly for adults aged 18 and above. You cannot continue.</p></div>';
    }
    document.body.classList.add('age-locked');
  }
});
lockForAge();

function amount(n) {
  if (n < 1) return null;
  if (n === 1) return 100;
  if (n <= 5) return 300;
  if (n <= 10) return 500;
  if (n <= 20) return 700;
  return 1000;
}
function sorted() {
  return [...selected].sort((a, b) => a - b);
}
function parseVideoCount(sizeStr) {
  const m = String(sizeStr || '').match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 100;
}
function totalSizeLabel() {
  const total = sorted().reduce((sum, i) => sum + parseVideoCount(folders[i - 1].size), 0);
  return `${total} Videos`;
}


function render() {
  const q = ($('search')?.value || '').trim().toLowerCase();
  const prevScrollTop = grid ? grid.scrollTop : 0;
  const frag = document.createDocumentFragment();
  folders.forEach((folder, index) => {
    const i = index + 1;
    const title = folder.name;
    if (
      q &&
      !title.toLowerCase().includes(q) &&
      !String(i).includes(q) &&
      !folder.size.toLowerCase().includes(q)
    ) {
      return;
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'folder' + (selected.has(i) ? ' selected' : '');
    b.dataset.folderIndex = String(i);

    const topRow = document.createElement('div');
    topRow.className = 'folder-top';

    const textWrap = document.createElement('div');
    textWrap.className = 'folder-meta folder-meta-inline';
    const name = document.createElement('span');
    name.textContent = title;
    const size = document.createElement('small');
    size.className = 'folder-inline-videos';
    size.textContent = folder.size;
    textWrap.append(name, size);

    const previewBtn = document.createElement('span');
    previewBtn.className = 'folder-preview-chip';
    previewBtn.setAttribute('role', 'button');
    previewBtn.tabIndex = 0;
    previewBtn.textContent = 'Preview';
    previewBtn.setAttribute('aria-label', `Preview ${title}`);
    const openPreview = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.openFolderPreview === 'function') window.openFolderPreview(i);
    };
    previewBtn.addEventListener('click', openPreview);
    previewBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openPreview(e);
    });

    topRow.append(textWrap, previewBtn);
    b.appendChild(topRow);
    b.setAttribute('aria-pressed', String(selected.has(i)));
    b.addEventListener('click', () => {
      const nowSelected = !selected.has(i);
      if (nowSelected) selected.add(i);
      else selected.delete(i);
      currentOrderId = '';
      b.classList.toggle('selected', nowSelected);
      b.setAttribute('aria-pressed', String(nowSelected));
      updateSelectionUI();
    });
    frag.appendChild(b);
  });
  grid.innerHTML = '';
  grid.appendChild(frag);
  if (grid && prevScrollTop > 0) {
    grid.scrollTop = prevScrollTop;
  }
  updateSelectionUI();
}

function updateSelectionUI() {
  const n = selected.size;
  const p = amount(n);
  const left = Math.max(0, 1 - n);
  const sz = totalSizeLabel();
  $('cartCount').textContent = n;
  $('selectedNum').textContent = n;
  if ($('selectionHint')) $('selectionHint').textContent = n ? `${n} folder${n === 1 ? '' : 's'} selected` : 'No folders selected yet.';
  if ($('pickerFoldersCount')) $('pickerFoldersCount').textContent = String(n);
  if ($('pickerSizeTotal')) $('pickerSizeTotal').textContent = sz;
  if ($('pickerPriceTotal')) $('pickerPriceTotal').textContent = p === null ? '₹0' : `₹${p}`;
  if ($('remainingText')) $('remainingText').textContent = left
    ? 'Choose at least 1 folder to continue'
    : n === folders.length
      ? 'All folders selected'
      : 'Selection updated';
  if ($('progressPercent')) $('progressPercent').textContent = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
  if ($('progressBar')) $('progressBar').style.width = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
  if ($('selectedSize')) $('selectedSize').textContent = sz;
  $('estimatedTotal').textContent = p === null ? '—' : `₹${p}`;
  const mBar = $('mobileCartBar');
  if (mBar) {
    if (n > 0) {
      $('mobileCartCount').textContent = `${n} folder${n === 1 ? '' : 's'} selected`;
      $('mobileCartMeta').textContent = `${sz} · ₹${p}`;
    }
    syncMobileCartBar();
  }
  $('pricingNote').textContent =
    n === 0
      ? 'Select folders to see your total.'
      : n === 1
        ? '1 folder · ₹100'
        : n <= 5
          ? '5 folders · ₹300'
          : n <= 10
            ? '10 folders · ₹500'
            : n <= 20
              ? '20 folders · ₹700'
              : 'All 105 folders · ₹1,000';
  $('reviewOrder').disabled = !(n >= 1 && p !== null);
}

let currentOrderId = '';
let qrTimerInterval = null;
const QR_DURATION = 300; // 5 minutes

function ensureOrderId() {
  if (!currentOrderId) {
    currentOrderId = 'SM-' + Date.now().toString(36).toUpperCase().slice(-6);
  }
  const el = $('currentOrderId');
  if (el) el.textContent = currentOrderId;
  return currentOrderId;
}

function stopQrTimer() {
  if (qrTimerInterval) {
    clearInterval(qrTimerInterval);
    qrTimerInterval = null;
  }
}

function startQrTimer() {
  stopQrTimer();
  let left = QR_DURATION;
  const timerEl = $('qrTimer');
  const barEl = $('qrProgressBar');
  const renderTimer = () => {
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = `${m}:${s}`;
    if (barEl) barEl.style.width = `${Math.max(0, (left / QR_DURATION) * 100)}%`;
  };
  const box = $('qrStatusBox');
  const title = $('qrStatusTitle');
  const sub = $('qrStatusSub');
  const btn = $('sendOrderToTelegram');
  if (box) box.classList.remove('expired');
  if (title) title.textContent = 'Waiting for payment verification…';
  if (sub) sub.textContent = "If you have already paid and weren't redirected automatically, tap below to copy your Order ID & send it manually so our bot can verify your payment.";
  if (btn) btn.classList.remove('attention');
  renderTimer();
  qrTimerInterval = setInterval(() => {
    left--;
    if (left <= 0) {
      left = 0;
      renderTimer();
      stopQrTimer();
      if (timerEl) timerEl.textContent = '00:00';
      const box = $('qrStatusBox');
      const title = $('qrStatusTitle');
      const sub = $('qrStatusSub');
      const btn = $('sendOrderToTelegram');
      if (box) box.classList.add('expired');
      if (title) title.textContent = 'Payment not verified yet.';
      if (sub) sub.textContent = 'If you have already paid and were not redirected automatically, click the button below to manually send your Order ID — our bot will verify your payment.';
      if (btn) btn.classList.add('attention');
      return;
    }
    renderTimer();
  }, 1000);
}

function syncMobileCartBar() {
  const mBar = $('mobileCartBar');
  if (!mBar) return;
  const anyModalOpen = !!document.querySelector('.modal.open, .lightbox.open');
  const catalogEl = $('catalog');
  let inCatalog = true;
  if (catalogEl) {
    const rect = catalogEl.getBoundingClientRect();
    inCatalog = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
  }
  if (selected.size > 0 && !anyModalOpen && inCatalog) {
    mBar.hidden = false;
  } else {
    mBar.hidden = true;
  }
}

function openModal(id) {
  $(id).classList.add('open');
  $(id).setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (id === 'paymentModal') {
    ensureOrderId();
    startQrTimer();
  }
  syncMobileCartBar();
  if (id === 'supportModal') {
    ['supportHelpVideo', 'supportHelpVideo2'].forEach(vidId => {
      const video = $(vidId);
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }
}
function closeModal(id) {
  $(id).classList.remove('open');
  $(id).setAttribute('aria-hidden', 'true');
  if (id === 'supportModal') {
    ['supportHelpVideo', 'supportHelpVideo2'].forEach(vidId => {
      const video = $(vidId);
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }
  if (id === 'paymentModal') stopQrTimer();
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
  syncMobileCartBar();
}

function updateOrder() {
  const n = selected.size;
  const p = amount(n);
  $('modalFolderList').innerHTML = '';
  sorted().forEach(i => {
    const item = document.createElement('span');
    item.textContent = `${folders[i - 1].name} · ${folders[i - 1].size}`;
    $('modalFolderList').appendChild(item);
  });
  $('reviewCount').textContent = `${n} folder${n === 1 ? '' : 's'} · ${totalSizeLabel()}`;
  $('reviewTotal').textContent = `₹${p}`;
  $('payAmount').textContent = p;
  ensureOrderId();
  $('payUpi').textContent = UPI_ID;
  if ($('upiPayAmount')) $('upiPayAmount').textContent = p;
  if ($('upiPay')) $('upiPay').href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Gyan Kumar Gupta')}&am=${p}&cu=INR&tn=${encodeURIComponent('Study Material Order')}`;
}

$('search').addEventListener('input', render);
$('clearSelection').addEventListener('click', () => {
  selected.clear();
  currentOrderId = '';
  if (grid) {
    grid.querySelectorAll('.folder.selected').forEach(el => {
      el.classList.remove('selected');
      el.setAttribute('aria-pressed', 'false');
    });
  }
  updateSelectionUI();
});
$('selectAll').addEventListener('click', () => {
  for (let i = 1; i <= folders.length; i++) selected.add(i);
  currentOrderId = '';
  if (grid) {
    grid.querySelectorAll('.folder').forEach(el => {
      el.classList.add('selected');
      el.setAttribute('aria-pressed', 'true');
    });
  }
  updateSelectionUI();
});
if ($('mobileReviewBtn')) $('mobileReviewBtn').addEventListener('click', () => { updateOrder(); openModal('reviewModal'); });
$('reviewOrder').addEventListener('click', () => {
  updateOrder();
  openModal('reviewModal');
});
const toDetailsEl = $('toDetails');
if (toDetailsEl) {
  toDetailsEl.addEventListener('click', event => {
    if (!selected.size) {
      event.preventDefault();
      alert('Please select at least one folder first.');
      return;
    }
    updateOrder();
    const orderId = ensureOrderId();
    const summary = makeOrderSummary();
    toDetailsEl.href = 'https://t.me/lustylailabot?start=folders';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    try {
      const temp = document.createElement('textarea');
      temp.value = summary;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    } catch (e) {}
    const badge = $('reviewOrderBadge');
    if (badge) badge.textContent = `ORDER ID: ${orderId} · COPIED`;
    const status = $('reviewCopyStatus');
    if (status) status.textContent = `Copied (${orderId}) — paste into @lustylailabot and send.`;
  });
}
$('copyUpi').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(UPI_ID);
    $('copyUpi').textContent = 'COPIED ✓';
  } catch (e) {
    alert('UPI ID: ' + UPI_ID);
  }
});

function makeOrderSummary() {
  const orderId = ensureOrderId();
  const n = selected.size;
  const p = amount(n);
  const items = sorted().map((i, index) => `${index + 1}. ${folders[i - 1].name} (${folders[i - 1].size})`);
  return [
    '━━━━━━━━━━━━━━━━━━━━━━',
    '🛍️ NEW EXCLUSIVE FOLDER ORDER',
    '━━━━━━━━━━━━━━━━━━━━━━',
    `🆔 Order ID: ${orderId}`,
    '',
    `📂 Selected Folders (${n}):`,
    ...items,
    '',
    `📦 Total Quantity: ${n} folder${n === 1 ? '' : 's'}`,
    `🎬 Total Videos: ${totalSizeLabel()}`,
    `💰 Total Price: ₹${p}`,
    '━━━━━━━━━━━━━━━━━━━━━━'
  ].join('\n');
}

$('sendOrderToTelegram').addEventListener('click', async () => {
  if (!selected.size) {
    alert('Please select at least one folder first.');
    return;
  }
  const orderId = ensureOrderId();
  const summary = makeOrderSummary();
  try {
    await navigator.clipboard.writeText(summary);
  } catch (error) {
    const temp = document.createElement('textarea');
    temp.value = summary;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.focus();
    temp.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(temp);
  }
  stopQrTimer();
  closeModal('paymentModal');
  openModal('finalModal');
});

document.querySelectorAll('[data-close]').forEach(b =>
  b.addEventListener('click', () => closeModal(b.dataset.close))
);
document.querySelectorAll('.modal').forEach(m =>
  m.addEventListener('click', e => {
    if (e.target === m) closeModal(m.id);
  })
);
const supportNavLink = $('supportNavLink');
if (supportNavLink) {
  supportNavLink.addEventListener('click', e => {
    e.preventDefault();
    openModal('supportModal');
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
  }
});

try {
  render();
} catch (error) {
  console.error('Folder list render failed:', error);
}

// In-page image/video lightbox
const gallerySets = {
  previews: [
    ...Array.from({ length: 4 }, (_, i) => ({
      src: `screenshot${i + 1}.png`,
      label: `PREVIEW ${String(i + 1).padStart(2, '0')}`,
      type: 'image'
    })),
    { src: 'screenshot.mp4', label: 'VIDEO PREVIEW', type: 'video' }
  ],
  sales: [
    ...['sale.png', 'sale2.png', 'sale3.png', 'sale4.png'].map((src, i) => ({
      src,
      label: `SALE / ${String(i + 1).padStart(2, '0')}`,
      type: 'image'
    })),
    { src: 'sale.mp4', label: 'SALE VIDEO', type: 'video' }
  ]
};
let activeGallery = 'previews',
  activeImage = 0,
  touchStartX = 0;
const lightbox = $('lightbox');

function showGalleryImage() {
  const item = gallerySets[activeGallery][activeImage];
  const img = $('lightboxImage');
  const video = $('lightboxVideo');
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (item.type === 'video') {
    img.hidden = true;
    video.hidden = false;
    video.src = item.src;
    video.load();
    const play = video.play();
    if (play && play.catch) play.catch(() => {});
  } else {
    video.hidden = true;
    img.hidden = false;
    img.src = item.src;
    img.alt = item.label;
  }
  $('lightboxCaption').textContent = `${item.label}  ·  ${activeImage + 1} / ${gallerySets[activeGallery].length}`;
}
function openGallery(name, index) {
  activeGallery = name;
  activeImage = index;
  showGalleryImage();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeGallery() {
  const video = $('lightboxVideo');
  video.pause();
  video.removeAttribute('src');
  video.load();
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function moveGallery(step) {
  const count = gallerySets[activeGallery].length;
  activeImage = (activeImage + step + count) % count;
  showGalleryImage();
}

document.querySelectorAll('.gallery-open').forEach(el =>
  el.addEventListener('click', e => {
    e.preventDefault();
    openGallery(el.dataset.gallery, Number(el.dataset.index));
  })
);
$('lightboxClose').addEventListener('click', closeGallery);
$('lightboxPrev').addEventListener('click', () => moveGallery(-1));
$('lightboxNext').addEventListener('click', () => moveGallery(1));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeGallery();
});
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') moveGallery(-1);
  if (e.key === 'ArrowRight') moveGallery(1);
});
lightbox.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 45) moveGallery(dx < 0 ? 1 : -1);
}, { passive: true });

// Lightweight mobile + PC interactions (v11)
(() => {
  const targets = document.querySelectorAll(
    '.membership-feature, .catalog-section .section-heading, .catalog-merged-box, .catalog-private-strip, .sales-section .section-heading, .sales-grid a, footer'
  );
  targets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('in-view'));
  }

  const bump = el => {
    if (!el) return;
    el.classList.remove('bump-anim');
    void el.offsetWidth;
    el.classList.add('bump-anim');
  };
  document.addEventListener('click', e => {
    if (e.target.closest('.folder, #selectAll, #clearSelection')) {
      bump(document.getElementById('cartCount'));
      bump(document.getElementById('selectedNum'));
      bump(document.getElementById('selectedSize'));
      bump(document.getElementById('estimatedTotal'));
    }
  });
})();


// Disable text copy, cut & right-click menu outside form inputs (v17)
(() => {
  const isEditable = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  document.addEventListener('selectstart', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('copy', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('cut', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('contextmenu', e => {
    if (!isEditable(e.target)) e.preventDefault();
  });
})();

window.addEventListener('scroll', syncMobileCartBar, { passive: true });
window.addEventListener('resize', syncMobileCartBar, { passive: true });


(() => {
  const openBtn = document.getElementById('openFolderPickerBtn');
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (typeof render === 'function') render();
      openModal('folderPickerModal');
    });
  }
})();


(() => {
  let isMembershipPayment = false;
  let handlingPopState = false;
  const trackedModals = [
    'demoCategoryModal',
    'videoModal',
    'folderPickerModal',
    'reviewModal',
    'paymentModal',
    'finalModal',
    'supportModal',
    'singleGuideModal',
    'folderPreviewModal'
  ];

  const origOpenModal = typeof openModal === 'function' ? openModal : null;
  const origCloseModal = typeof closeModal === 'function' ? closeModal : null;

  function getOpenTrackedModal() {
    for (let i = trackedModals.length - 1; i >= 0; i--) {
      const id = trackedModals[i];
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.classList.contains('open')) return id;
    }
    return null;
  }

  function pushModalHistory(id) {
    if (handlingPopState) return;
    try {
      history.pushState({ modalId: id }, '', window.location.href);
    } catch (_) {}
  }

  // Wrap openModal & closeModal for history support (keep both window and local bindings safe)
  if (origOpenModal && origCloseModal) {
    const wrappedOpenModal = function(id) {
      origOpenModal(id);
      if (trackedModals.includes(id)) pushModalHistory(id);
    };
    const wrappedCloseModal = function(id) {
      origCloseModal(id);
    };
    window.openModal = wrappedOpenModal;
    window.closeModal = wrappedCloseModal;
    try { openModal = wrappedOpenModal; } catch (_) {}
    try { closeModal = wrappedCloseModal; } catch (_) {}
  }

  try {
    if (!history.state || !history.state.siteRoot) {
      history.replaceState({ siteRoot: true }, '', window.location.href);
    }
  } catch (_) {}

  // Also hook demoCategoryModal & videoModal open/close via MutationObserver so back button closes them too
  const demoCatEl = document.getElementById('demoCategoryModal');
  const vidModEl = document.getElementById('videoModal');
  [demoCatEl, vidModEl].forEach(el => {
    if (!el) return;
    let wasOpen = el.classList.contains('open');
    const obs = new MutationObserver(() => {
      const nowOpen = el.classList.contains('open');
      if (nowOpen && !wasOpen && !handlingPopState) {
        pushModalHistory(el.id);
      }
      wasOpen = nowOpen;
    });
    obs.observe(el, { attributes: true, attributeFilter: ['class'] });
  });

  window.addEventListener('popstate', () => {
    const openId = getOpenTrackedModal();
    if (!openId) return;
    handlingPopState = true;
    try {
      if (openId === 'videoModal') {
        document.getElementById('videoModalClose')?.click();
      } else if (openId === 'demoCategoryModal') {
        document.getElementById('demoCategoryClose')?.click();
      } else if (openId === 'singleGuideModal') {
        const gModal = document.getElementById('singleGuideModal');
        const gVideo = document.getElementById('singleGuideVideo');
        if (gVideo) {
          gVideo.pause();
          gVideo.removeAttribute('src');
          gVideo.load();
        }
        if (gModal) {
          gModal.classList.remove('open');
          gModal.setAttribute('aria-hidden', 'true');
        }
        if (!document.querySelector('.modal.open, .demo-category-modal.open, .video-modal.open')) {
          document.body.style.overflow = '';
        }
      } else {
        window.closeModal(openId);
      }
    } finally {
      setTimeout(() => { handlingPopState = false; }, 60);
    }
  });

  // Membership ₹49 QR Payment flow
  const memBtn = document.getElementById('openMembershipPayBtn');
  let postPaymentRedirectTimer = null;

  function clearPostPaymentRedirect() {
    if (postPaymentRedirectTimer) {
      clearTimeout(postPaymentRedirectTimer);
      postPaymentRedirectTimer = null;
    }
  }

  function scheduleSafeTelegramRedirect(targetUrl) {
    clearPostPaymentRedirect();
    const allowed = new Set([
      'https://t.me/lustylailabot?start=vip',
      'https://t.me/lustylailabot?start=folders'
    ]);
    if (!allowed.has(targetUrl)) return;
    postPaymentRedirectTimer = setTimeout(() => {
      try {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } catch (_) {}
    }, 1800);
  }

  function setMembershipQrMode(active) {
    isMembershipPayment = active;
    clearPostPaymentRedirect();
    const autoNote = document.querySelector('.qr-gw-auto-note');
    const continueBtn = document.getElementById('sendOrderToTelegram');
    const foot = document.querySelector('.qr-gw-foot');
    const telegramLink = document.getElementById('openTelegramBot');
    const handoffMsg = document.getElementById('telegramHandoffMessage');
    const finalEyebrow = document.querySelector('#finalModal .eyebrow');
    const finalSmall = document.querySelector('#finalModal .final-card > small');
    const upiPayBtn = document.getElementById('upiPay');
    const statusBox = document.getElementById('qrStatusBox');

    if (active) {
      const randPart = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(2, 5);
      const timePart = Date.now().toString(36).toUpperCase().slice(-3);
      const orderId = `MEM-${timePart}${randPart}`;
      const idEl = document.getElementById('currentOrderId');
      if (idEl) idEl.textContent = orderId;
      if (document.getElementById('payAmount')) document.getElementById('payAmount').textContent = '49';
      if (document.getElementById('payUpi')) document.getElementById('payUpi').textContent = UPI_ID;
      if (upiPayBtn) {
        upiPayBtn.style.display = '';
        upiPayBtn.textContent = 'PAY ₹49 WITH UPI APP';
        upiPayBtn.href = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Lusty Laila')}&am=49&cu=INR&tn=${encodeURIComponent('VIP Membership')}`;
      }
      if (autoNote) autoNote.style.display = 'none';
      if (statusBox) statusBox.style.display = 'none';
      if (continueBtn) continueBtn.innerHTML = 'CONTINUE TO TELEGRAM';
      if (foot) foot.textContent = 'Tap Continue to Telegram and send your payment screenshot or UTR in the bot.';
      if (telegramLink) {
        telegramLink.href = 'https://t.me/lustylailabot?start=vip';
        telegramLink.style.display = '';
      }
      if (finalEyebrow) finalEyebrow.textContent = `ORDER ID: ${orderId}`;
      if (handoffMsg) handoffMsg.textContent = 'Tap Continue to Telegram and send your payment screenshot or UTR in the bot.';
      if (finalSmall) finalSmall.textContent = 'Keep this button visible if your browser blocks automatic redirects.';
    } else {
      if (upiPayBtn) {
        upiPayBtn.style.display = '';
        upiPayBtn.innerHTML = 'PAY ₹<span id="upiPayAmount">100</span> WITH UPI APP';
      }
      if (autoNote) {
        autoNote.style.display = '';
        autoNote.innerHTML = "<b>You'll be redirected automatically</b><span>Once payment is complete, you'll get direct Google Drive access.</span>";
      }
      if (statusBox) statusBox.style.display = '';
      if (telegramLink) {
        telegramLink.href = 'https://t.me/lustylailabot?start=folders';
        telegramLink.style.display = '';
      }
      if (continueBtn) continueBtn.innerHTML = 'COPY ORDER ID & CONTINUE';
      if (foot) foot.textContent = 'After payment, open Telegram, paste the copied order details, and then send the payment screenshot when the bot asks.';
      if (finalEyebrow) finalEyebrow.textContent = 'ORDER DETAILS COPIED';
      if (handoffMsg) handoffMsg.textContent = 'After payment, open Telegram, paste the copied order details, and then send the payment screenshot when the bot asks.';
      if (finalSmall) finalSmall.textContent = 'Keep this button visible if your browser blocks automatic redirects.';
    }
  }

  if (memBtn) {
    memBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://t.me/lustylailabot?start=vip', '_blank', 'noopener,noreferrer');
    });
  }

  // Reset to folder mode when opening payment from folder checkout
  const toDetailsBtn = document.getElementById('toDetails');
  if (toDetailsBtn) {
    toDetailsBtn.addEventListener('click', () => {
      setMembershipQrMode(false);
    }, true);
  }

  // Handle continue button in membership QR mode: open #finalModal and stay there (no auto-redirect)
  const sendBtn = document.getElementById('sendOrderToTelegram');
  if (sendBtn) {
    sendBtn.addEventListener('click', async (e) => {
      if (!isMembershipPayment) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      clearPostPaymentRedirect();
      const liveOrderId = (document.getElementById('currentOrderId')?.textContent || '').trim() || ('MEM-' + Date.now().toString(36).toUpperCase().slice(-6));
      const finalEyebrow = document.querySelector('#finalModal .eyebrow');
      if (finalEyebrow) finalEyebrow.textContent = `ORDER ID: ${liveOrderId}`;
      const telegramLink = document.getElementById('openTelegramBot');
      if (telegramLink) telegramLink.href = 'https://t.me/lustylailabot?start=vip';
      if (typeof stopQrTimer === 'function') stopQrTimer();
      window.closeModal('paymentModal');
      window.openModal('finalModal');
    }, true);
  }

  // Folder checkout: keep #finalModal visible without auto-redirecting away
  const origMakeOrderSummary = typeof makeOrderSummary === 'function' ? makeOrderSummary : null;
  if (origMakeOrderSummary && sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (isMembershipPayment) return;
      clearPostPaymentRedirect();
      const telegramLink = document.getElementById('openTelegramBot');
      if (telegramLink) telegramLink.href = 'https://t.me/lustylailabot?start=folders';
    }, false);
  }
})();


(() => {
  function openPickerNow(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById('folderPickerModal');
    if (!modal) return;
    try { if (grid && !grid.children.length && typeof render === 'function') render(); else if (typeof updateSelectionUI === 'function') updateSelectionUI(); } catch (_) {}
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    try { history.pushState({ modalId: 'folderPickerModal' }, '', window.location.href); } catch (_) {}
  }
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('#openFolderPickerBtn')) {
      openPickerNow(e);
      return;
    }
    const reviewTarget = e.target && e.target.closest('#reviewOrder, #mobileReviewBtn');
    if (reviewTarget) {
      if (reviewTarget.id === 'reviewOrder' && reviewTarget.disabled) return;
      e.preventDefault();
      try { if (typeof updateOrder === 'function') updateOrder(); } catch (_) {}
      const revModal = document.getElementById('reviewModal');
      if (revModal) {
        revModal.classList.add('open');
        revModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        try { history.pushState({ modalId: 'reviewModal' }, '', window.location.href); } catch (_) {}
      }
    }
  }, true);
})();


(() => {
  const modal = document.getElementById('singleGuideModal');
  const titleEl = document.getElementById('singleGuideTitle');
  const videoEl = document.getElementById('singleGuideVideo');
  if (!modal || !titleEl || !videoEl) return;

  function openSingleGuide(src, title) {
    titleEl.textContent = title || 'VIDEO GUIDE';
    videoEl.pause();
    videoEl.src = src;
    videoEl.load();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    try { history.pushState({ modalId: 'singleGuideModal' }, '', window.location.href); } catch (_) {}
    const playAttempt = videoEl.play();
    if (playAttempt && playAttempt.catch) playAttempt.catch(() => {});
  }

  function stopSingleGuide() {
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest('[data-guide-video]');
    if (!btn) return;
    e.preventDefault();
    openSingleGuide(btn.dataset.guideVideo, btn.dataset.guideTitle);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) stopSingleGuide();
  });
  modal.querySelectorAll('[data-close="singleGuideModal"]').forEach(btn => {
    btn.addEventListener('click', stopSingleGuide);
  });
})();


(() => {
  const modal = document.getElementById('folderPreviewModal');
  const titleEl = document.getElementById('folderPreviewTitle');
  const metaEl = document.getElementById('folderPreviewMeta');
  const imgEl = document.getElementById('folderPreviewImg');
  const prevBtn = document.getElementById('fpPrevBtn');
  const nextBtn = document.getElementById('fpNextBtn');
  const selectBtn = document.getElementById('fpSelectBtn');
  const cartCountEl = document.getElementById('fpCartCount');
  const cartVideosEl = document.getElementById('fpCartVideos');
  const cartAmountEl = document.getElementById('fpCartAmount');
  const cartNamesEl = document.getElementById('fpCartNames');
  const backBtn = document.getElementById('fpBackToListBtn');
  const videosEl = document.getElementById('folderPreviewVideos');
  const loadingEl = document.getElementById('fpLoadingPill');
  const doneBtn = document.getElementById('fpDoneBtn');
  if (!modal || !titleEl || !imgEl) return;

  let currentIdx = 1;
  let cameFromPicker = false;
  const preloaded = new Map();

  function preloadIdx(idx) {
    const total = folders.length;
    const norm = ((idx - 1 + total) % total) + 1;
    const src = `CATEGORY/cat${norm}.jpg`;
    if (preloaded.has(src)) return;
    const im = new Image();
    im.decoding = 'async';
    im.src = src;
    preloaded.set(src, im);
  }

  function syncMiniCart() {
    const list = sorted();
    const n = list.length;
    const p = amount(n);
    const sz = totalSizeLabel();
    if (cartCountEl) cartCountEl.textContent = String(n);
    if (cartVideosEl) cartVideosEl.textContent = sz;
    if (cartAmountEl) cartAmountEl.textContent = p === null ? '₹0' : `₹${p}`;
    if (cartNamesEl) {
      cartNamesEl.textContent = n === 0
        ? 'No folders selected yet.'
        : list.map(i => folders[i - 1].name).join(', ');
    }
  }

  function syncSelectBtn() {
    if (!selectBtn) return;
    const isSel = selected.has(currentIdx);
    selectBtn.textContent = isSel ? 'SELECTED ✓' : 'SELECT';
    selectBtn.classList.toggle('is-selected', isSel);
  }

  function showFolderPreview(idx) {
    const total = folders.length;
    currentIdx = ((idx - 1 + total) % total) + 1;
    const folder = folders[currentIdx - 1];
    titleEl.textContent = folder ? folder.name : `Folder ${currentIdx}`;
    if (videosEl) videosEl.textContent = folder ? folder.size : '100 Videos';
    if (metaEl) metaEl.textContent = `FOLDER ${String(currentIdx).padStart(2, '0')} / ${total}`;

    const nextSrc = `CATEGORY/cat${currentIdx}.jpg`;
    if (loadingEl) loadingEl.hidden = true;
    imgEl.style.opacity = '1';
    imgEl.decoding = 'async';
    imgEl.onload = () => {
      imgEl.style.opacity = '1';
      if (loadingEl) loadingEl.hidden = true;
    };
    imgEl.onerror = () => {
      if (loadingEl) loadingEl.hidden = true;
    };
    imgEl.src = nextSrc;

    preloadIdx(currentIdx + 1);
    preloadIdx(currentIdx - 1);
    syncSelectBtn();
    syncMiniCart();
  }

  window.openFolderPreview = function(idx) {
    const picker = document.getElementById('folderPickerModal');
    cameFromPicker = !!(picker && picker.classList.contains('open'));
    if (picker && picker.classList.contains('open')) {
      picker.classList.remove('open');
      picker.setAttribute('aria-hidden', 'true');
    }
    showFolderPreview(idx);
    if (typeof window.openModal === 'function') window.openModal('folderPreviewModal');
    else {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  function returnToPickerIfNeeded() {
    if (!cameFromPicker) return;
    cameFromPicker = false;
    const picker = document.getElementById('folderPickerModal');
    if (picker) {
      picker.classList.add('open');
      picker.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      setTimeout(returnToPickerIfNeeded, 20);
    });
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      setTimeout(returnToPickerIfNeeded, 20);
    }
  });

  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      cameFromPicker = false;
      if (typeof window.closeModal === 'function') window.closeModal('folderPreviewModal');
      else {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
      const proceedBtn = document.getElementById('reviewOrder');
      const target = proceedBtn || document.getElementById('catalog');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  if (prevBtn) prevBtn.addEventListener('click', () => showFolderPreview(currentIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showFolderPreview(currentIdx + 1));
  if (selectBtn) {
    selectBtn.addEventListener('click', () => {
      const nowSelected = !selected.has(currentIdx);
      if (nowSelected) selected.add(currentIdx);
      else selected.delete(currentIdx);
      currentOrderId = '';
      if (grid) {
        const btn = grid.querySelector(`.folder[data-folder-index="${currentIdx}"]`);
        if (btn) {
          btn.classList.toggle('selected', nowSelected);
          btn.setAttribute('aria-pressed', String(nowSelected));
        }
      }
      if (typeof updateSelectionUI === 'function') updateSelectionUI();
      syncSelectBtn();
      syncMiniCart();
    });
  }
})();


(() => {
  const doneBtn = document.getElementById('pickerDoneBtn');
  if (!doneBtn) return;
  doneBtn.addEventListener('click', () => {
    if (typeof window.closeModal === 'function') window.closeModal('folderPickerModal');
    else {
      const m = document.getElementById('folderPickerModal');
      if (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }
      document.body.style.overflow = '';
    }
    const proceedBtn = document.getElementById('reviewOrder');
    const target = proceedBtn || document.getElementById('catalog');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();


(() => {
  const fpImg = document.getElementById('folderPreviewImg');
  if (fpImg && fpImg.parentElement) {
    const parent = fpImg.parentElement;
    parent.classList.add('media-buf-wrap');
    const spinner = document.createElement('span');
    spinner.className = 'media-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    parent.appendChild(spinner);

    const hide = () => parent.classList.remove('is-buffering');
    const check = () => {
      const src = fpImg.getAttribute('src') || '';
      if (!src) { hide(); return; }
      if (fpImg.complete && fpImg.naturalWidth > 0) hide();
      else parent.classList.add('is-buffering');
    };

    fpImg.addEventListener('load', hide);
    fpImg.addEventListener('error', hide);
    const obs = new MutationObserver(check);
    obs.observe(fpImg, { attributes: true, attributeFilter: ['src'] });
    check();
  }

  ['singleGuideVideo', 'supportHelpVideo', 'supportHelpVideo2'].forEach(id => {
    const vid = document.getElementById(id);
    if (!vid || !vid.parentElement) return;
    const parent = vid.parentElement;
    parent.classList.add('media-buf-wrap');
    const spinner = document.createElement('span');
    spinner.className = 'media-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    parent.appendChild(spinner);

    const show = () => parent.classList.add('is-buffering');
    const hide = () => parent.classList.remove('is-buffering');
    vid.addEventListener('waiting', show);
    vid.addEventListener('playing', hide);
    vid.addEventListener('canplay', hide);
    vid.addEventListener('loadeddata', hide);
    vid.addEventListener('pause', hide);
    vid.addEventListener('ended', hide);
    vid.addEventListener('error', hide);
  });
})();


(() => {
  const navLinks = Array.from(document.querySelectorAll('#nav a.nav-pill:not(.nav-help-pill)'));
  if (!navLinks.length) return;
  let lockedHash = '';
  let lockTimer = null;

  function setCurrent(hash) {
    navLinks.forEach(a => a.classList.toggle('current', a.getAttribute('href') === hash));
  }

  navLinks.forEach(a => {
    a.addEventListener('click', () => {
      const h = a.getAttribute('href');
      if (!h) return;
      lockedHash = h;
      setCurrent(h);
      if (lockTimer) clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { lockedHash = ''; }, 950);
    });
  });

  const sections = [
    { hash: '#home', el: document.querySelector('#home') },
    { hash: '#membership', el: document.querySelector('#membership') },
    { hash: '#catalog', el: document.querySelector('#catalog') }
  ].filter(item => item.el);

  function syncByScroll() {
    if (lockedHash) return;
    const marker = window.scrollY + Math.min(180, window.innerHeight * 0.25);
    let current = '#home';
    for (const s of sections) {
      if (s.el.offsetTop <= marker) current = s.hash;
    }
    setCurrent(current);
  }

  window.addEventListener('scroll', syncByScroll, { passive: true });
  window.addEventListener('hashchange', () => {
    if (location.hash && navLinks.some(a => a.getAttribute('href') === location.hash)) {
      lockedHash = location.hash;
      setCurrent(location.hash);
      if (lockTimer) clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { lockedHash = ''; }, 600);
    }
  });
})();
