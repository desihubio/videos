
const UPI_ID = 'santoshkumarkgg321@okhdfcbank';
const selected = new Set();

// Edit each folder's name and size independently below.
const folders = [
  {name:'BEST MOM_SON',size:'1.6GB'},
 {name:'mum son 8 ind 166 videos',size:'1GB'},
 {name:'Indian pedomom',size:'1.5GB'},
 {name:'mum son 8 ind 166 videos',size:'1.3GB'},
 {name:'PED0MOM 1 68v',size:'1.4GB'},
 {name:'Sleepingg m0mm 112 vid.zip',size:'1.3GB'},
 {name:'M0m sleeping rec.zip',size:'704MB'},
 {name:'mom & son.zip',size:'1.4GB'},
 {name:'young MuM with son',size:'1.2GB'},
 {name:'desi BHABHI collection by omen',size:'1GB'},
 {name:'desi new',size:'1.6GB'},
 {name:'DESUU LEAKS HOT COLLECTION',size:'715MB'},
 {name:'SPY ON M00m',size:'939MB'},
 {name:'BEST INDi CiPi',size:'1.7GB'},
 {name:'Cipi-8',size:'1.2GB'},
 {name:'Desi c',size:'1.1GB'},
 {name:'C13',size:'410MB'},
 {name:'C12',size:'525MB'},
 {name:'CP📂26 107 videos',size:'1.7GB'},
 {name:'C1',size:'1.1GB'},
 {name:'C5',size:'1.9GB'},
 {name:'C9',size:'869MB'},
 {name:'Cipe by rxgnar',size:'1.7GB'},
 {name:'Cp 6 by- D1pak.zip',size:'1.4GB'},
 {name:'New c.p. premium collection (2)',size:'1.9GB'},
 {name:'New CPP hot collection.zip',size:'1.3GB'},
 {name:'cpp4',size:'1.4GB'},
 {name:'100 VIDEO CP (1)',size:'869MB'},
 {name:'cipii1',size:'832MB'},
 {name:'indian cppp',size:'1.1GB'},
 {name:'INDIAN ciipii DATABASE',size:'1.7GB'},
 {name:'CP 10 ind 26 videos',size:'1GB'},
 {name:'best CP collection',size:'866MB'},
 {name:'NEW CP 19 (160 Vids)',size:'1.1GB'},
 {name:'NEW CP 21 (110 Vids)',size:'1.2GB'},
 {name:'Indian Cp1',size:'929MB'},
 {name:'5 must primium ©️ 𝙋 collection ❤️',size:'1.5GB'},
 {name:'4 must primium ©️ 𝙋 collection ❤️',size:'1.6GB'},
 {name:'2 must primium ©️ 𝙋 collection ❤️',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection ❤️',size:'1GB'},
 {name:'Foreign Cp2',size:'1.6GB'},
 {name:'Foreign Cp',size:'1.5GB'},
 {name:'Foreignn Cipi BEST',size:'1.9GB'},
 {name:'R@ppe Best Collection',size:'1.8GB'},
 {name:'tied up collection',size:'1.5 GB'},
 {name:'premium Rp @roman69',size:'1GB'},
 {name:'jungle RP special',size:'1.6GB'},
 {name:'rp 1',size:'888MB'},
 {name:'Rp 5',size:'1.4GB'},
 {name:'rp3',size:'877MB'},
 {name:'rp2',size:'526MB'},
 {name:'F#RECD',size:'1.4GB'},
 {name:'Forced new',size:'1GB'},
 {name:'indian cp',size:'1.5 GB'},
 {name:'F#RECD',size:'1.5 GB'},
 {name:'grapexrapz1',size:'1.2GB'},
 {name:'new RP folder',size:'723MB'},
 {name:'real RP2',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.2GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.2GB'},
 {name:'hot sℹ️s',size:'1GB'},
 {name:'sis 6',size:'985MB'},
 {name:'sis 5',size:'873MB'},
 {name:'sis 7',size:'890MB'},
 {name:'real sℹ️s 3',size:'1.4GB'},
 {name:'real sℹ️s 2',size:'1GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.9GB'},
 {name:'Pakistani bro sis',size:'348MB'},
 {name:'best br0 s!s by raxgnar',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection 💖 (2)',size:'1.5 GB'},
 {name:'Candidd collection by rxgnar',size:'934MB'},
 {name:'INDIAN CANDID',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.1GB'},
 {name:'teen Rp1',size:'1.2GB'},
 {name:'grapexrapz1',size:'848MB'},
 {name:'hot mms desi',size:'1.3GB'},
 {name:'candiddd Foreign by itsscoutt98',size:'264MB'},
 {name:'hola sisyy',size:'1.1GB'},
 {name:'SISTERR7',size:'456MB'},
 {name:'Forced new',size:'1.5 GB'},
 {name:'sipi-7',size:'1.5 GB'},
  { name: 'AMATUREEE indian hd', size: '1GB' },
  { name: 'BREASTMILK fantasy part 2', size: '1.1GB' },
  { name: 'BREASTMILK fantasy', size: '1.7GB' },
  { name: 'desi BHABHI collection by omen', size: '985MB' },
  { name: 'DESII LEKKS HOT COLLECTION', size: '715MB' },
  { name: 'female_domination', size: '1.1GB' },
  { name: 'JUNGLE KAND', size: '1.4GB' },
  { name: 'jungle RP special', size: '1.6GB' },
  { name: 'OYOOO leakss HIGH QUALITY', size: '1.4GB' },
  { name: 'Romace with audio', size: '1.2GB' },
  { name: 'UNIFORM sexx', size: '1.1GB' },
  { name: 'zoop0rn', size: '1.7GB' },
  { name: 'femboy domination 108 vid', size: '1GB' },
  { name: 'outdoor by rxgnar', size: '1GB' },
  { name: 'premium Rp @roman69', size: '720MB' },
  { name: 'SHOWERR S3xx', size: '1.1GB' },
  { name: 'TEEN indi studentsss', size: '1.1GB' },
  { name: 'TUTION collection', size: '546MB' },
  { name: 'TELGU HOTT COLLECTION', size: '1.5GB' },
  { name: 'telgu clear audio', size: '869MB' },
  { name: 'trans foreign', size: '881MB' },
  { name: 'TRANS hotyy', size: '602MB' },
  { name: 'best br0 s!s by raxgnar', size: '1.1GB' },
  { name: 'bhabhi collection', size: '934MB' }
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
function parseSizeGB(sizeStr) {
  const m = String(sizeStr || '').match(/([\d.]+)\s*(gb|mb)/i);
  if (!m) return 0;
  const val = parseFloat(m[1]);
  return m[2].toLowerCase() === 'mb' ? val / 1024 : val;
}
function totalSizeLabel() {
  const total = sorted().reduce((sum, i) => sum + parseSizeGB(folders[i - 1].size), 0);
  return total === 0 ? '0 GB' : `~${Number.isInteger(total) ? total : total.toFixed(1)} GB`;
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
    const name = document.createElement('span');
    name.textContent = title;
    name.style.display = 'block';
    const size = document.createElement('small');
    size.textContent = folder.size;
    size.style.display = 'block';
    size.style.marginTop = '4px';
    size.style.opacity = '.8';
    b.append(name, size);
    b.setAttribute('aria-pressed', String(selected.has(i)));
    b.addEventListener('click', () => {
      const nowSelected = !selected.has(i);
      if (nowSelected) selected.add(i);
      else selected.delete(i);
      currentOrderId = '';
      // Fast in-place toggle: no DOM rebuild, no blink, no scroll jump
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
  $('remainingText').textContent = left
    ? 'Choose at least 1 folder to continue'
    : n === folders.length
      ? 'All folders selected'
      : 'Selection updated';
  $('progressPercent').textContent = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
  $('progressBar').style.width = `${Math.min(100, Math.round((n / folders.length) * 100))}%`;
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
          ? '2–5 folders · ₹300'
          : n <= 10
            ? '6–10 folders · ₹500'
            : n <= 20
              ? '11–20 folders · ₹700'
              : '21–105 folders · ₹1,000';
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
    `💾 Total Size: ${totalSizeLabel()}`,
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
    '.membership-feature, .catalog-section .section-heading, .catalog-main, .cart-panel, .preview, .bot-support-cta, .sales-grid a'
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


// Six premium demo categories, five videos per category (video1.mp4 to video30.mp4).
(() => {
  const categoryModal = document.getElementById('demoCategoryModal');
  const categoryTitle = document.getElementById('demoCategoryTitle');
  const categoryGrid = document.getElementById('demoVideoGrid');
  const categoryClose = document.getElementById('demoCategoryClose');
  const videoModal = document.getElementById('videoModal');
  const player = document.getElementById('previewVideo');
  const videoClose = document.getElementById('videoModalClose');
  const caption = document.getElementById('videoModalCaption');
  if (!categoryModal || !categoryGrid || !videoModal || !player || !categoryClose || !videoClose) return;

  const categories = [
    { name: 'EXCLUSIVE DESI LEAKS DEMO', start: 1 },
    { name: 'M0M_S0N DEMO', start: 6 },
    { name: 'BR0_SIS DEMO', start: 11 },
    { name: 'SLEEPING SPY DEMO', start: 16 },
    { name: 'CUCKK-FANTASY DEMO', start: 21 },
    { name: 'SPECIAL DEMO', start: 26 }
  ];

  let activeCategoryIndex = 0;
  const nextCategoryBtn = document.getElementById('demoNextCategory');

  function openCategory(index) {
    activeCategoryIndex = (index + categories.length) % categories.length;
    const category = categories[activeCategoryIndex];
    if (!category) return;
    categoryTitle.innerHTML = category.name.replace(' DEMO', ' <i>DEMO VIDEOS</i>');
    categoryGrid.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const number = category.start + i;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'video-tile';
      tile.setAttribute('aria-label', `Play demo video ${number}`);
      tile.innerHTML = `<video class="video-thumb" src="video${number}.mp4" muted playsinline preload="metadata"></video><span class="video-play">▶</span><span class="video-tile-label">CLIP ${String(i + 1).padStart(2, '0')} · SHORT PREVIEW</span>`;
      const thumb = tile.querySelector('video');
      thumb.addEventListener('loadedmetadata', () => {
        try { thumb.currentTime = Math.min(0.2, thumb.duration / 3); } catch (_) {}
      }, { once: true });
      thumb.addEventListener('seeked', () => thumb.pause(), { once: true });
      thumb.addEventListener('error', () => {
        tile.disabled = true;
        tile.innerHTML = `<div class="video-fallback"><b>CLIP ${String(i + 1).padStart(2, '0')}</b><span>Preview updating soon</span></div>`;
      }, { once: true });
      tile.addEventListener('click', () => {
        if (!tile.disabled) openPlayer(number, category.name);
      });
      categoryGrid.appendChild(tile);
    }
    categoryModal.classList.add('open');
    categoryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  if (nextCategoryBtn) {
    nextCategoryBtn.addEventListener('click', () => {
      openCategory(activeCategoryIndex + 1);
    });
  }

  function closeCategory() {
    categoryModal.classList.remove('open');
    categoryModal.setAttribute('aria-hidden', 'true');
    if (!videoModal.classList.contains('open')) document.body.style.overflow = '';
  }

  async function openPlayer(number, category) {
    player.pause();
    player.src = `video${number}.mp4`;
    player.load();
    caption.textContent = `${category} · VIDEO ${String(number).padStart(2, '0')}`;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    try { await player.play(); } catch (_) {}
  }

  function closePlayer() {
    player.pause();
    player.removeAttribute('src');
    player.load();
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = categoryModal.classList.contains('open') ? 'hidden' : '';
  }

  document.querySelectorAll('[data-demo-category]').forEach(button => button.addEventListener('click', () => openCategory(Number(button.dataset.demoCategory))));
  categoryClose.addEventListener('click', closeCategory);
  categoryModal.addEventListener('click', event => { if (event.target === categoryModal) closeCategory(); });
  videoClose.addEventListener('click', closePlayer);
  videoModal.addEventListener('click', event => { if (event.target === videoModal) closePlayer(); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (videoModal.classList.contains('open')) closePlayer();
    else if (categoryModal.classList.contains('open')) closeCategory();
  });
})();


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
    'singleGuideModal'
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
  const callout = document.getElementById('demoExclusiveCallout');
  const jumpBtn = document.getElementById('goToExclusiveFoldersBtn');
  const catModal = document.getElementById('demoCategoryModal');

  function syncSpecialCallout() {
    if (!callout) return;
    const isSpecial = String(document.getElementById('demoCategoryTitle')?.textContent || '').toUpperCase().includes('SPECIAL');
    callout.hidden = !isSpecial;
  }

  document.querySelectorAll('[data-demo-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.demoCategory);
      if (callout) callout.hidden = idx !== 5;
      setTimeout(syncSpecialCallout, 20);
    });
  });

  document.getElementById('demoNextCategory')?.addEventListener('click', () => {
    setTimeout(syncSpecialCallout, 20);
  });

  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      if (catModal) {
        catModal.classList.remove('open');
        catModal.setAttribute('aria-hidden', 'true');
      }
      document.body.style.overflow = '';
    });
  }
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
