(() => {
  if (!window.HTMLDialogElement?.prototype.showModal) return;
  const options = {
    flat: 'Электрика в квартире',
    novostroyka: 'Электрика в новостройке',
    zamena: 'Замена проводки',
    dom: 'Электрика в частном доме',
    com: 'Электрика в коммерческом помещении',
    proekt: 'Монтаж по дизайн-проекту',
    kuhnya: 'Электрика на кухне',
    schit: 'Сборка щита',
    partneram: 'Сотрудничество по объекту',
    vyezd: 'Выезд на объект',
    other: 'Другая задача'
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'request-dialog';
  dialog.setAttribute('aria-labelledby', 'request-title');
  dialog.innerHTML = `
    <button class="dismiss" aria-label="Закрыть">×</button>
    <h2 id="request-title">Написать Денису</h2>
    <p>Заполните только то, что знаете. План можно прикрепить в чате перед отправкой.</p>
    <label>Что нужно сделать?<select id="job"></select></label>
    <div class="request-pair">
      <label>Район или ЖК<input id="district" maxlength="60" placeholder="Например, Кольцово"></label>
      <label>Площадь, м²<input id="size" inputmode="decimal" type="number" step="any" min="0.01" max="10000" placeholder="Например, 54"></label>
    </div>
    <label>Когда хотите начать?<input id="start-date" maxlength="55" placeholder="Например, после получения ключей"></label>
    <label>Детали<input id="wishes" maxlength="220" placeholder="Что важно учесть при расчёте?"></label>
    <div class="draft"></div>
    <div class="channels">
      <button data-channel="telegram">Telegram ↗</button>
      <button data-channel="whatsapp">WhatsApp ↗</button>
    </div>
    <button class="copy-request">Скопировать текст</button>
    <div role="status"></div>
  `;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const job = find('#job'), size = find('#size'), draft = find('.draft');
  const status = find('[role=status]');
  for (const [id,label] of Object.entries(options)) job.add(new Option(label,id));
  const rooms = document.querySelector('.room-list');
  const selected = () => Array.from(rooms?.querySelectorAll('input:checked') || [],input=>input.parentElement.textContent.trim());
  if(rooms){
    const key='electrik.rooms.v1';
    const inputs=[...rooms.querySelectorAll('input')];
    let saved=true;
    try {
      const values=JSON.parse(localStorage.getItem(key) || '[]');
      if(Array.isArray(values)) inputs.forEach(input=>input.checked=values.includes(input.value));
    } catch { saved=false; }
    const update=()=>{
      rooms.querySelector('[role=status]').textContent='Выбрано '+selected().length+' из '+inputs.length+(saved?'':' · Только до закрытия страницы');
    };
    rooms.addEventListener('change',()=>{
      try { localStorage.setItem(key,JSON.stringify(inputs.filter(i=>i.checked).map(i=>i.value))); }
      catch { saved=false; }
      update();
    });
    update();
  }
  function compose(){
    const lines = ['Здравствуйте, Денис!', options[job.value]];
    const district = find('#district').value.trim(), date = find('#start-date').value.trim();
    if (district) lines.push('Район или ЖК — '+district);
    if (size.value && size.validity.valid) lines.push('Площадь — '+size.value.replace('.',',')+' м²');
    if (date) lines.push('Начало работ — '+date);
    const items=selected();
    if(items.length) lines.push('Хочу учесть в проекте',...items.map(t=>'• '+t));
    for (const [value,title] of [['main','Включить в основную смету'],['extra','Прошу оценить отдельно']]){
      const work=[...document.querySelectorAll('.kit-option select')].filter(s=>s.value===value);
      if(work.length) lines.push(title,...work.map(s=>'• '+s.previousElementSibling.textContent));
    }
    if(job.value==='partneram'){
      document.querySelectorAll('.partner-note label').forEach(label=>{
        const value=label.querySelector('input,select').value.trim();
        if(value && value!=='Не указана') lines.push(label.firstChild.textContent+' — '+value);
      });
    }
    const wishes = find('#wishes').value.trim();
    if (wishes) lines.push(wishes);
    lines.push(job.value==='vyezd' ? 'Подскажите стоимость и удобное время выезда.' :
      job.value==='partneram' ? 'Давайте обсудим условия сотрудничества.' :
      'Подскажите, что ещё нужно для предварительной сметы?');
    draft.textContent = lines.join('\n');
    status.textContent = '';
  }
  dialog.addEventListener('input', compose);
  let first = true;
  document.querySelectorAll('[data-request]').forEach(link=>{
    link.addEventListener('click', event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if(first){
        const page = link.dataset.request;
        const calc = document.getElementById('obj');
        job.value = Object.hasOwn(options,page) ? page : ({house:'dom',com:'com'}[calc?.value] || 'flat');
        first = false;
      }
      compose();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  find('.dismiss').onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
  const urls = {telegram:'https://t.me/+79513669105?text=',whatsapp:'https://wa.me/79513669105?text='};
  dialog.querySelectorAll('[data-channel]').forEach(btn=>btn.onclick=()=>{
    if(!size.reportValidity()) return;
    compose();
    window.open(urls[btn.dataset.channel]+encodeURIComponent(draft.textContent),'_blank','noopener,noreferrer');
  });
  find('.copy-request').onclick=async()=>{
    if(!size.reportValidity()) return;
    compose();
    try {
      await navigator.clipboard.writeText(draft.textContent);
      status.textContent='Текст скопирован. Вставьте его в переписку с Денисом.';
    } catch {
      window.getSelection()?.selectAllChildren(draft);
      status.textContent='Скопируйте выделенный текст вручную.';
    }
  };
})();
