(() => {
  const callback = encodeURIComponent('Здравствуйте, Денис! Прошу перезвонить. Мой номер — …, удобное время по Новосибирску — …, объект — …');
  document.querySelector('#callbackTg').href = 'https://t.me/+79513669105?text=' + callback;
  document.querySelector('#callbackWa').href = 'https://wa.me/79513669105?text=' + callback;

  const input = document.querySelector('#lookup');
  const status = document.querySelector('#matches');
  const normalize = s => s.toLowerCase().replace(/ё/g,'е').replace(/щит(ок|ка|ки|а|ы|ов)/g,'щит').replace(/выключател(ь|я|и)/g,'выключател').replace(/розеток/g,'розетк').replace(/люстр[ыау]/g,'люстр').replace(/розетк[аиу]/g,'розетк').replace(/светильник[аи]/g,'светильник');
  const groups = Array.from(document.querySelectorAll('#rates details'), el => ({
    el,
    rows:Array.from(el.querySelectorAll('tbody tr'), row=>({row,name:normalize(row.cells[0].textContent)}))
  }));
  let searching=false;
  function filter(){
    const query=normalize(input.value.trim());
    const words=query.split(/\s+/);
    let total=0;
    for (const group of groups){
      if (!searching) group.wasOpen=group.el.open;
      let found=0;
      for (const {row,name} of group.rows){
        row.hidden=!words.every(word=>name.includes(word));
        if (!row.hidden) found++;
      }
      group.el.hidden=!found;
      group.el.open=query ? found>0 : group.wasOpen;
      total+=found;
    }
    searching=!!query;
    status.textContent=!query ? '' : total ? 'Найдено позиций — '+total : 'Совпадений нет. Попробуйте одно слово или уточните цену у Дениса.';
  }
  input.addEventListener('input',filter);
  filter();
})();
