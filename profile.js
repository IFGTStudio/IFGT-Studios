(() => {
 const $ = id => document.getElementById(id);
 const read = () => { try {return JSON.parse(localStorage.getItem('ifgtProfile') || '{}')} catch {return {}} };
 let profile = read(), onlyFavorites = false;
 if (!Array.isArray(profile.favorites)) profile.favorites = [];
 const save = () => {try {localStorage.setItem('ifgtProfile', JSON.stringify(profile));return true} catch {return false} };
 function sync() {
   window.IFGT_LOCAL_NAME = profile.name || '';
   $('localName').value = profile.name || '';
   if (!$('profileEmail')?.textContent && $('account')) $('account').textContent = profile.name ? 'Profilim' : 'Hesap oluştur ↗';
 }
 $('localForm').onsubmit = e => {
   e.preventDefault(); profile.name = $('localName').value.trim();
   $('localStatus').textContent = save() ? 'Profil kaydedildi.' : 'Tarayıcı kayda izin vermedi.'; sync();
 };
 $('clearLocal').onclick = () => {
   profile = {favorites:[]}; try {localStorage.removeItem('ifgtProfile')} catch {}
   $('localStatus').textContent = 'Yerel profil ve favoriler silindi.'; sync(); updateFavorites();
 };
 const cards = [...document.querySelectorAll('.card')];
 let filter;
 if (cards.length) {
   filter = document.createElement('button');filter.className='favFilter';filter.textContent='☆ Favorilerim';filter.setAttribute('aria-pressed','false');
   $('cards').before(filter);
   filter.onclick = () => {onlyFavorites = !onlyFavorites;filter.setAttribute('aria-pressed',String(onlyFavorites));filter.textContent=onlyFavorites?'Tüm araçları göster':'☆ Favorilerim';updateFavorites()};
   cards.forEach((card,i) => {
     const b = document.createElement('button');b.className='favorite';b.type='button';b.setAttribute('aria-label',card.querySelector('h3').textContent+' favori');
     card.parentElement; // Button is a sibling of the link for keyboard accessibility.
     const holder = document.createElement('div');holder.style.position='relative';card.before(holder);holder.append(card,b);holder.dataset.toolId=String(i);
     b.onclick = () => {const id=String(i);profile.favorites=profile.favorites.includes(id)?profile.favorites.filter(x=>x!==id):[...profile.favorites,id];save();updateFavorites()};
   });
   $('search').addEventListener('input', updateFavorites);
 }
 function updateFavorites() {
   cards.forEach((card,i) => {
     const active=profile.favorites.includes(String(i)), holder=card.parentElement,b=holder.querySelector('button');
     b.textContent=active?'★':'☆';b.setAttribute('aria-pressed',String(active));
     holder.hidden=card.hidden || (onlyFavorites && !active);
   });
   if(cards.length) $('empty').hidden=cards.some(c=>!c.parentElement.hidden);
 }
 sync();updateFavorites();
})();
