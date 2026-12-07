const PASSWORD_WORDS = [
  'Jusuf',
  'CATalog',
  'Kiša',
  'Lapurlidon',
  'Željka',
  'Škafiškafnjak',
  'Squad_Buster_Shelly',
  'Naša_Kalina'
];


const normalize = t => t.toLowerCase().replace(/[\s-]+/g, '');
const FINAL_PASSWORD = normalize(PASSWORD_WORDS.join(''));


(function init() {
  if (localStorage.getItem('hubAccessed') === 'true') {
    document.getElementById('hub-shortcut').style.display = 'block';
    const sl = document.getElementById('secret-link');
    if (sl) sl.style.display = 'none';
  }
})();

function handleSubmit() {
  const input   = document.getElementById('password');
  const entered = input.value.trim();
  if (!entered) return;

  if (normalize(entered) === FINAL_PASSWORD) {
    // finalna lozinka -> direktno na finalnu stranicu
    showFeedback('PRISTUP ODOBREN', 'green');
    localStorage.setItem('hubAccessed', 'true');
    setTimeout(() => { window.location.href = 'final.html'; }, 800);
  } else {
    showFeedback('POGREŠNO', 'red');
    input.value = '';
    input.focus();
  }
}

function showFeedback(msg, color) {
  const fb = document.getElementById('feedback');
  fb.textContent = msg;
  fb.style.color = color === 'green' ? '#00cc66' : '';
  fb.classList.add('visible');
  setTimeout(() => fb.classList.remove('visible'), 2000);
}

document.getElementById('password').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSubmit();
});

const secretLink = document.getElementById('secret-link');

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
    revealSecretLink();
  }
});

function revealSecretLink() {
  secretLink.classList.add('revealed');
  secretLink.removeAttribute('aria-hidden');
  secretLink.setAttribute('tabindex', '0');
}

if (localStorage.getItem('secretFound') === 'true') {
  revealSecretLink();
}

secretLink.addEventListener('click', () => {
  localStorage.setItem('secretFound', 'true');
  localStorage.setItem('hubAccessed', 'true');
  secretLink.style.display = 'none';
});

const shortcutLink = document.getElementById('hub-shortcut-link');
if (shortcutLink) {
  shortcutLink.addEventListener('click', () => {
    localStorage.setItem('hubAccessed', 'true');
  });
}
