const $ = id => document.getElementById(id);
const normalize = s => s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
$('search').addEventListener('input', () => {
  const q = normalize($('search').value.trim());
  let count = 0;
  document.querySelectorAll('.card').forEach(c => {
    const show = normalize(c.textContent + ' ' + c.dataset.key).includes(q);
    c.hidden = !show;
    if (show) count++;
  });
  $('empty').hidden = count > 0;
});
let mode = 'signup', auth, sdk, current;
function render() {
  const signed = !!current;
  $('account').textContent = signed ? 'Hesabım' : (window.IFGT_LOCAL_NAME ? 'Profilim' : 'Hesap oluştur ↗');
  $('authTitle').textContent = signed ? 'Hesabım' : mode === 'signup' ? 'Hesap oluştur' : 'Giriş yap';
  $('authDesc').textContent = signed ? 'IFGT Studio hesabın' : 'IFGT Studio ile devam et.';
  for (const el of [$('google'), document.querySelector('.divider'), $('authForm'), $('switch')]) el.hidden = signed;
  $('profile').hidden = !signed;
  $('profileEmail').textContent = current?.email || '';
  $('submit').textContent = mode === 'signup' ? 'Hesap oluştur' : 'Giriş yap';
  $('switch').textContent = mode === 'signup' ? 'Zaten hesabın var mı? Giriş yap' : 'Hesabın yok mu? Hesap oluştur';
  $('password').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
}
$('account').onclick = () => { $('authMessage').textContent = ''; render(); $('auth').showModal(); };
$('close').onclick = () => $('auth').close();
$('switch').onclick = () => { mode = mode === 'signup' ? 'login' : 'signup'; $('authMessage').textContent = ''; render(); };
const config = window.IFGT_FIREBASE_CONFIG;
let ready;
async function connect() {
  if (!config) throw new Error('Google ve e-posta ile giriş henüz etkinleştirilmedi. Site yöneticisinin hesap bağlantısını tamamlaması gerekiyor.');
  if (!ready) ready = (async () => {
    const app = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js');
    sdk = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js');
    auth = sdk.getAuth(app.initializeApp(config));
    sdk.onAuthStateChanged(auth, user => { current = user; render(); });
  })().catch(e => { ready = null; throw e; });
  return ready;
}
async function run(action) {
  $('authMessage').textContent = 'Lütfen bekle…';
  try { await connect(); await action(); $('authMessage').textContent = ''; }
  catch (e) {
    $('authMessage').textContent = !config ? e.message : 'İşlem tamamlanamadı. Bilgilerini kontrol edip tekrar dene.';
  }
}
$('google').onclick = () => run(() => sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider()));
$('authForm').onsubmit = e => {
  e.preventDefault();
  run(async () => {
    const fn = mode === 'signup' ? sdk.createUserWithEmailAndPassword : sdk.signInWithEmailAndPassword;
    await fn(auth, $('email').value.trim(), $('password').value);
    $('password').value = '';
  });
};
$('logout').onclick = () => run(() => sdk.signOut(auth));
render();
if (config) connect().catch(() => {});

if (location.hash === '#hesap') $('account').click();
if (!config) $('authDesc').textContent = 'Yerel profilini kullanabilirsin. Google ve e-posta hesabı için site bağlantısı henüz kurulmadı.';
