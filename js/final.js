const FINAL_WORDS = [
  'rec1',   // 1. reč (level 1)
  'rec2',   // 2. reč (level 2)
  'rec3',   // 3. reč (level 3)
  'rec4',   // 4. reč (level 4)
  'rec5',   // 5. reč (level 5)
  'rec6',   // 6. reč (level 6)
  'rec7',   // 7. reč (level 7)
  'rec8',   // 8. reč (level 8)
];

const FINAL_PAGE = 'final.html';   // stranica na koju se ide kad je šifra tačna

(function () {
  const normalize = str => str.toLowerCase().replace(/[\s\-]+/g, '');
  const getInput  = () => document.getElementById('password');

  function isFinalAnswer() {
    const input = getInput();
    if (!input) return false;
    return normalize(input.value) === normalize(FINAL_WORDS.join(''));
  }

  function unlock() {
    try { localStorage.setItem('final_unlocked', 'true'); } catch (e) {}
    const fb = document.getElementById('feedback');
    if (fb) fb.textContent = '// pristup odobren';
    setTimeout(() => { window.location.href = FINAL_PAGE; }, 700);
  }

  // Capture faza: radi pre postojećeg koda iz index.js.
  // Ako šifra nije finalna, ništa se ne dira i index.js radi kao do sada.
  document.addEventListener('click', e => {
    if (!e.target.closest('#submit-btn')) return;
    if (!isFinalAnswer()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    unlock();
  }, true);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.target !== getInput()) return;
    if (!isFinalAnswer()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    unlock();
  }, true);
})();
