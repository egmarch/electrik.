(() => {
  const kit=document.querySelector('#kit');
  const variant=kit.querySelector('#variant');
  const fields=[...kit.querySelectorAll('.kit-option select')];
  const presets={
    basic:[[0,1,2,3],[]],
    family:[[0,1,2,3,4,5,7],[9,10,11]],
    work:[[0,1,2,3,6,7],[4,8,11]],
    blank:[[],[]]
  };
  function update(){
    const count=value=>fields.filter(field=>field.value===value).length;
    kit.querySelector('output').textContent='В основной смете — '+count('main')+' · Отдельно — '+count('extra');
    fields.forEach(field=>field.parentElement.dataset.choice=field.value);
  }
  function apply(){
    const [main,extra]=presets[variant.value];
    fields.forEach((field,i)=>field.value=main.includes(i)?'main':extra.includes(i)?'extra':'skip');
    update();
  }
  variant.addEventListener('change',apply);
  kit.addEventListener('change',update);
  apply();
})();
