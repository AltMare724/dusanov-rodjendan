const LEVELS = {
  1: { title: 'Level 1', url: 't1.html', word: 'Jusuf', hasFakeAd: false },
  2: { title: 'Level 2', url: 't2.html', word: 'CATalog', hasFakeAd: false },
  3: { title: 'Level 3', url: 't3.html', word: 'Cile', hasFakeAd: true  },
  4: { title: 'Level 4', url: 't4.html', word: 'Lapurlidon', hasFakeAd: false },
  5: { title: 'Level 5', url: 't5.html', word: 'Željka', hasFakeAd: false },
  6: { title: 'Level 6', url: 't6.html', word: 'Škafiškafnjak', hasFakeAd: false },
  7: { title: 'Level 7', url: 't7.html', word: 'Squad_Buster_Shelly', hasFakeAd: false },
  8: { title: 'Level 8', url: 't8.html', word: 'Naša_Kalina', hasFakeAd: false },
};

const CAT_DATA = [
  { id: 1, lsKey: 'cat1', emoji: '🐱', name: 'Maca #1', hint: '?' },
  { id: 2, lsKey: 'cat2', emoji: '🐈', name: 'Maca #2', hint: '?' },
  { id: 3, lsKey: 'cat3', emoji: '😺', name: 'Maca #3', hint: '?' },
  { id: 4, lsKey: 'cat4', emoji: '🐈‍⬛', name: 'Maca #4', hint: '?' },
];

const LS = {
  TUTORIAL: 'tutorialCompleted',          // 'true' when done
  LEVEL_CLEARED: (n) => `level_${n}_cleared`, // 'true' per level
  ALL_ANIM: 'allClearedAnimPlayed',       // 'true' once the finale animation ran
};

const tutorialCard  = document.getElementById('tutorial-card');
const tutorialInner = document.getElementById('tutorial-inner');
const clearedState  = document.getElementById('cleared-state');
const gridHint      = document.getElementById('grid-hint');
const fakeAd        = document.getElementById('fake-ad');

const levelCards = Array.from(
  document.querySelectorAll('.level-card[data-index]')
);

(function init() {
  const tutorialDone = localStorage.getItem(LS.TUTORIAL) === 'true';

  if (tutorialDone) {
    applyClearedTutorial(false);
    levelCards.forEach(card => {
      const idx     = parseInt(card.dataset.index, 10);
      const cleared = localStorage.getItem(LS.LEVEL_CLEARED(idx)) === 'true';
      if (cleared) {
        applyLevelCleared(card, false);
      } else {
        unlockCard(card, false);
      }
    });
  } else {
    attachTutorialNavigation();
  }

  buildCatalog();
  checkAllCleared();
})();


function checkAllCleared() {
  const tutorialDone = localStorage.getItem(LS.TUTORIAL) === 'true';
  const allCleared = tutorialDone && Object.keys(LEVELS).every(
    n => localStorage.getItem(LS.LEVEL_CLEARED(n)) === 'true'
  );

  if (!allCleared) {
    document.body.classList.remove('all-cleared');
    localStorage.removeItem(LS.ALL_ANIM);
    return;
  }

  document.body.classList.add('all-cleared');
  if (gridHint) gridHint.style.display = 'none';

  let line = document.querySelector('.ac-line');
  if (!line) {
    line = document.createElement('div');
    line.className = 'ac-line';
    line.setAttribute('aria-hidden', 'true');
    gridHint.insertAdjacentElement('beforebegin', line);
  }

  if (localStorage.getItem(LS.ALL_ANIM) === 'true') {
    line.classList.add('ac-line--static');
    return;
  }
  localStorage.setItem(LS.ALL_ANIM, 'true');
  setTimeout(playAllClearedAnimation, 400);
}

function playAllClearedAnimation() {
  // clockwise around the ring, centre last
  const order = ['tl', 't', 'tr', 'r', 'br', 'b', 'bl', 'l', 'center'];
  order.forEach((slot, i) => {
    const card = document.querySelector(`.level-card[data-slot="${slot}"]`);
    if (!card) return;
    card.style.setProperty('--ac-delay', `${i * 90}ms`);
    card.classList.add('ac-pulse');
  });
  const line = document.querySelector('.ac-line');
  if (line) line.classList.add('ac-line--draw');
  setTimeout(() => {
    document.querySelectorAll('.ac-pulse').forEach(c => c.classList.remove('ac-pulse'));
  }, 2200);
}


function attachTutorialNavigation() {
  if (!tutorialCard) return;
  tutorialCard.style.cursor = 'pointer';
  tutorialCard.addEventListener('click', function(e) {
    window.location.href = 'tutorial.html';
  });
}

window.completeTutorial = function () {
  if (localStorage.getItem(LS.TUTORIAL) === 'true') return;
  localStorage.setItem(LS.TUTORIAL, 'true');
  applyClearedTutorial(true);
  levelCards.forEach((card, i) => {
    setTimeout(() => unlockCard(card, true), i * 80);
  });
};

function applyClearedTutorial(animate) {
  tutorialInner.style.display = 'none';
  clearedState.style.display  = 'flex';
  tutorialCard.classList.add('cleared');
  tutorialCard.classList.remove('tutorial-card');
  tutorialCard.style.cursor   = 'default';
  tutorialCard.style.pointerEvents = 'none';

  gridHint.textContent = 'savetujem ti da ostavis osmi level za kraj';
  gridHint.classList.add('updated');

  if (animate) {
    clearedState.style.opacity = '0';
    requestAnimationFrame(() => {
      clearedState.style.transition = 'opacity 400ms';
      clearedState.style.opacity    = '1';
    });
  }
}

function unlockCard(card, animate) {
  card.classList.remove('locked');
  card.removeAttribute('aria-disabled');
  card.classList.add('unlocked');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');

  // Swap lock icon for play arrow
  const lockEl = card.querySelector('.lock-icon');
  if (lockEl) { lockEl.textContent = '▶'; lockEl.style.filter = 'none'; lockEl.style.opacity = '0.7'; }

  // Swap status label
  const subEl = card.querySelector('.level-sub');
  if (subEl) subEl.textContent = 'DOSTUPNO';

  attachLevelListeners(card);

  if (animate) {
    card.classList.add('unlock-anim');
    card.addEventListener('animationend', () => card.classList.remove('unlock-anim'), { once: true });
  }
}

function applyLevelCleared(card, animate) {
  card.classList.remove('locked', 'unlocked', 'unlock-anim');
  card.removeAttribute('aria-disabled');

  card.classList.add('level-cleared');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');

  const inner = card.querySelector('.card-inner');
  if (inner) {
    const idx   = card.dataset.index;
    const label = card.dataset.title || `NIVO ${idx.padStart(2,'0')}`;
    inner.innerHTML = `
      <div class="card-cleared-icon" aria-hidden="true">★</div>
      <span class="level-label">${label}</span>
      <span class="level-sub" style="color:var(--gold)">REŠENO</span>
    `;
  }

  attachLevelListeners(card);

  if (animate) {
    card.style.opacity = '0';
    requestAnimationFrame(() => {
      card.style.transition = 'opacity 500ms';
      card.style.opacity    = '1';
    });
  }
}

function attachLevelListeners(card) {
  // Remove old listeners by cloning the node (simple & safe)
  const fresh = card.cloneNode(true);
  card.parentNode.replaceChild(fresh, card);

  fresh.addEventListener('click',   () => handleLevelClick(fresh));
  fresh.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') handleLevelClick(fresh);
  });

  // Update our reference in levelCards array
  const idx = parseInt(fresh.dataset.index, 10) - 1;
  levelCards[idx] = fresh;
}

function handleLevelClick(card) {
  const index   = parseInt(card.dataset.index, 10);
  const data    = LEVELS[index];
  const cleared = localStorage.getItem(LS.LEVEL_CLEARED(index)) === 'true';

  if (cleared) {
    openWordModal(index, data);
    return;
  }

  if (data.hasFakeAd) {
    showFakeAd(() => { window.location.href = data.url; });
    return;
  }

  window.location.href = data.url;
}

function openWordModal(index, data) {
  document.getElementById('wm-level-name').textContent = data.title;
  document.getElementById('wm-word').textContent       = data.word;
  // Dugačke reči (Level 6 i 7) dobijaju šire polje i manji tekst
  const wordBox = document.querySelector('#word-modal .word-modal-box');
  if (wordBox) wordBox.classList.toggle('long-word', data.word.length > 11);
  // Show "Igraj Ponovo" only for level 8
  const playAgainBtn = document.getElementById('wm-play-again');
  if (playAgainBtn) {
    playAgainBtn.style.display = (index === 8) ? 'inline-block' : 'none';
  }
  const modal = document.getElementById('word-modal');
  modal.style.display = 'flex';
}

function closeWordModal(event) {
  // Close when clicking the overlay itself (not the box)
  if (event && event.target !== document.getElementById('word-modal')) return;
  document.getElementById('word-modal').style.display = 'none';
}

function buildCatalog() {
  const grid = document.getElementById('cat-grid');
  if (!grid) return;
  grid.innerHTML = '';

  CAT_DATA.forEach(cat => {
    const found = localStorage.getItem(cat.lsKey) === 'true';
    const slot  = document.createElement('div');
    slot.className = `cat-slot${found ? ' found' : ''}`;
    slot.innerHTML = `
      <span class="cat-emoji">${cat.emoji}</span>
      <span class="cat-name">${found ? cat.name : '???'}</span>
    `;
    grid.appendChild(slot);
  });
}

function openCatalog() {
  buildCatalog(); // refresh state each time
  document.getElementById('catalog-modal').style.display = 'flex';
}

function closeCatalog(event) {
  if (event && event.target !== document.getElementById('catalog-modal')) return;
  document.getElementById('catalog-modal').style.display = 'none';
}


let _adCallback = null;

function showFakeAd(callback) {
  _adCallback = callback || null;
  fakeAd.style.display = 'block';
  // Shake animation restarts each show
  fakeAd.style.animation = 'none';
  requestAnimationFrame(() => {
    fakeAd.style.animation = '';
  });
}

function closeFakeAd() {
  fakeAd.style.display = 'none';
  if (typeof _adCallback === 'function') {
    _adCallback();
    _adCallback = null;
  }
}

window.clearLevel = function (index) {
  localStorage.setItem(LS.LEVEL_CLEARED(index), 'true');
  // Re-apply visual if hub is the current page
  const card = levelCards.find(c => parseInt(c.dataset.index, 10) === index);
  if (card) applyLevelCleared(card, true);
  checkAllCleared();
};


window.resetProgress = function () {
  localStorage.removeItem(LS.TUTORIAL);
  localStorage.removeItem('secretFound');
  localStorage.removeItem(LS.ALL_ANIM);
  for (let i = 1; i <= 8; i++) localStorage.removeItem(LS.LEVEL_CLEARED(i));
  CAT_DATA.forEach(c => localStorage.removeItem(c.lsKey));
  console.log('[DEV] Sve obrisano. Stranica se ponovo učitava...');
  location.reload();
};

window.resetLevel = function (n) {
  localStorage.removeItem(LS.LEVEL_CLEARED(n));
  localStorage.removeItem(LS.ALL_ANIM);
  console.log(`[DEV] Nivo ${n} resetovan.`);
  location.reload();
};

window.debugFindCat = function (n) {
  const cat = CAT_DATA[n - 1];
  if (!cat) return console.warn('[DEV] Nema mace sa tim brojem.');
  localStorage.setItem(cat.lsKey, 'true');
  console.log(`[DEV] ${cat.name} pronađena!`);
  buildCatalog();
};
