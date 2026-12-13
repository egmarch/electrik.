// Set the counter number after the owner supplies it. No network calls in preview.
(() => {
  const id = 0;
  if (!id || !['xn---54-qddplbe1ct1j.xn--p1ai','www.xn---54-qddplbe1ct1j.xn--p1ai'].includes(location.hostname)) return;
  window.ym ||= function(){ (window.ym.a ||= []).push(arguments); };
  window.ym.l = Date.now();
  const script = document.createElement('script');
  script.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.append(script);
  window.ym(id,'init',{trackLinks:true,accurateTrackBounce:true});
  const goal = name => window.ym(id,'reachGoal',name);
  document.addEventListener('click', e => {
    const a = e.target.closest('a,button');
    if (!a) return;
    if (a.hasAttribute('data-request')) goal('request_open');
    if (a.classList.contains('copy-request')) goal('request_copy_click');
    if (a.dataset.channel && a.closest('dialog')?.querySelector('#size')?.validity.valid) {
      goal('request_'+a.dataset.channel+'_click');
      goal(a.dataset.channel+'_click');
    }
    if (a.id === 'callbackTg' || a.id === 'callbackWa') goal('callback_click');
    if (a.id === 'copy') goal('calc_copy_click');
    if (a.id === 'tgBtn' || a.id === 'waBtn') goal('calc_share_click');
    if (a.dataset.type) goal('calc_start_offer');
    if (a.hostname === 'www.avito.ru') goal('avito_reviews_click');
    if (a.protocol === 'tel:') goal('phone_click');
    if (a.hostname === 't.me') goal('telegram_click');
    if (a.hostname === 'wa.me') goal('whatsapp_click');
  });
  const form=document.querySelector('#calcForm');
  form?.addEventListener('input',()=>goal('calc_start'),{once:true});
  form?.addEventListener('change',()=>goal('calc_change'));
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) if(entry.isIntersecting){
      goal(entry.target.id+'_view');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('#projects,#estimate,#reviews').forEach(el=>observer.observe(el));
})();
