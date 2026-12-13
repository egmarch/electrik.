(() => {
  // Просмотр фото объектов в полном размере: крестик, Escape, стрелки, клик по фону.
  const shots = [...document.querySelectorAll('.work-grid .real .shot img')];
  if (shots.length && typeof HTMLDialogElement === 'function') {
    const dlg = document.createElement('dialog');
    dlg.className = 'lb';
    dlg.setAttribute('aria-label', 'Просмотр фото');
    dlg.innerHTML = '<button class="lb-close" type="button" aria-label="Закрыть">×</button><div class="lb-in"><img alt=""><div class="lb-bar"><button type="button" data-d="-1" aria-label="Предыдущее фото">←</button><span></span><button type="button" data-d="1" aria-label="Следующее фото">→</button></div></div>';
    document.body.append(dlg);
    const img = dlg.querySelector('img'), cap = dlg.querySelector('.lb-bar span');
    let i = 0, opener = null;
    const show = n => {
      i = (n + shots.length) % shots.length;
      const s = shots[i];
      img.src = s.currentSrc || s.src; img.alt = s.alt;
      cap.textContent = (i + 1) + ' / ' + shots.length + ' · ' + (s.closest('figure').querySelector('figcaption')?.textContent || '');
    };
    shots.forEach((s, n) => {
      const f = s.closest('figure');
      f.tabIndex = 0; f.setAttribute('role', 'button');
      f.setAttribute('aria-label', 'Открыть фото: ' + (f.querySelector('figcaption')?.textContent || s.alt));
      const open = () => { opener = f; show(n); dlg.showModal(); };
      f.addEventListener('click', open);
      f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    dlg.addEventListener('click', e => {
      if (e.target.closest('.lb-close') || e.target === dlg) dlg.close();
      const b = e.target.closest('[data-d]'); if (b) show(i + +b.dataset.d);
    });
    dlg.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
    });
    dlg.addEventListener('close', () => opener && opener.focus());
    let x0 = null;
    dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
    dlg.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    });
  }
  // Телефон: быстрый переход к итогу расчёта.
  const total = document.querySelector('#calc .total'), form = document.querySelector('#calcForm');
  if (total && form) {
    const a = document.createElement('a');
    a.className = 'calc-jump'; a.href = '#sum'; a.innerHTML = 'Перейти к итогу<b aria-hidden="true">↓</b>';
    a.addEventListener('click', e => { e.preventDefault(); total.scrollIntoView({behavior: 'smooth', block: 'start'}); });
    form.querySelector('.chips').after(a);
  }
})();
