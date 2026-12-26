(() => {
  const file = document.getElementById('dosya');
  const drop = document.getElementById('alan');
  if (file && drop) {
    drop.tabIndex = 0;
    drop.setAttribute('role', 'button');
    drop.setAttribute('aria-label', 'Dosya seç');
    drop.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); }
    });
    file.addEventListener('change', () => { file.value = ''; });
    if (location.pathname.split('/').includes('fotograf')) {
      file.accept = 'image/png,image/jpeg,image/webp';
      const heading = document.querySelector('#don .panelHeading');
      if (heading) {
        heading.querySelector('h2').textContent = 'Fotoğraf düzenleme ve küçültme';
        heading.querySelector('p').textContent = 'JPG, PNG veya WebP seç. Düzenleme ve boyut seçenekleri dosyayı seçince açılır.';
      }
      const hint = drop.querySelector('small');
      if (hint) hint.textContent = 'JPG, PNG veya WebP · Sürükle bırak ya da yapıştır';
    }
  }
  for (const key of ['t','m']) {
    const buttons = [...document.querySelectorAll('[data-'+key+']')];
    if (!buttons.length) continue;
    const active = key === 't' && location.pathname.split('/').includes('belgeler')
      ? buttons.find(b => b.dataset.t === 'dilekce') : buttons[0];
    const select = b => buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (active) select(active);
    buttons.forEach(b => b.addEventListener('click', () => select(b)));
  }
})();
