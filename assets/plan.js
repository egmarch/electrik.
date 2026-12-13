// Illustrative layouts. Amounts and labels always come from the price list in the HTML.
(() => {
  const root = document.querySelector('#from');
  const list = root?.querySelector('.fromgrid');
  const types = [...(list?.querySelectorAll('a[data-type]') || [])];
  const calculator = document.querySelector('#obj');
  if (!calculator || types.length !== 5) return;

  const symbols = `
    <defs>
      <g id="fp-bed">
        <rect width="68" height="82" rx="3"/><rect x="3" y="4" width="30" height="16" rx="3"/>
        <rect x="35" y="4" width="30" height="16" rx="3"/><path d="M1 22H67M1 28H67L48 22"/>
        <path d="M-19 0h16v16h-16zM71 0h16v16H71z"/><circle cx="-11" cy="8" r="4"/><circle cx="79" cy="8" r="4"/>
      </g>
      <g id="fp-seat">
        <rect width="36" height="88" rx="5"/><path d="M0 10H36M0 78H36M9 10V78M9 44H36"/>
        <path d="M3 11V77M1 9H35M1 79H35"/>
        <rect x="8" y="12" width="15" height="15" rx="2" transform="rotate(12 15 20)"/>
        <rect x="8" y="61" width="15" height="15" rx="2" transform="rotate(-12 15 68)"/>
      </g>
      <g id="fp-kitchen">
        <path d="M0 0h24v103H104v24H0zM24 24H0M24 48H0M24 77H0M24 103L0 127M38 103V127M66 103V127M93 103V127"/>
        <rect x="3" y="52" width="18" height="21" rx="4"/><circle cx="12" cy="63" r="2"/>
        <circle cx="45" cy="109" r="4"/><circle cx="58" cy="109" r="4"/>
        <circle cx="45" cy="121" r="4"/><circle cx="58" cy="121" r="4"/>
        <circle cx="86" cy="37" r="23"/>
        <path d="M76 11V6q10 -4 20 0v5zM76 63v5q10 4 20 0v-5zM60 27h-5q-5 10 0 20h5zM112 27h5q5 10 0 20h-5z"/>
      </g>
      <g id="fp-bath">
        <rect x="5" y="6" width="33" height="80"/><rect x="8" y="10" width="27" height="72" rx="11"/><circle cx="21" cy="18" r="2"/>
        <rect x="48" y="5" width="30" height="18" rx="4"/><ellipse cx="63" cy="14" rx="10" ry="6"/>
        <path d="M85 5h17v9H85zM85 14v9a8.5 9 0 0 0 17 0v-9z"/>
      </g>
      <g id="fp-desk">
        <path d="M0 0h57v25H0zM14 4h29v4H14zM19 11h20v7H19z"/>
        <rect x="18" y="25" width="21" height="15" rx="4"/><path d="M18 36H39"/>
      </g>
      <g id="fp-plant">
        <circle r="10"/><path d="M0 0Q-16 -5 -4 -7Q6 -4 0 0Q2 -12 7 -6Q9 2 0 0Q11 4 4 8Q0 10 0 0Q-3 10 -7 5Q-10 1 0 0"/>
      </g>
    </defs>`;
  const place = (id,x,y,angle=0) => `<use href="#fp-${id}" transform="translate(${x} ${y}) rotate(${angle})"/>`;
  const closet = (x,y,w) => `<path d="M${x} ${y}h${w}v24h-${w}z m0 0l${w} 24m0 -24l-${w} 24"/>`;
  const door = (x,y,a=0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0V-32M32 0A32 32 0 0 0 0 -32"/></g>`;
  const rooms = [
    {width:282, height:258, bays:[],           back:0},
    {width:317, height:270, bays:[140],      back:0},
    {width:430, height:270, bays:[140,280],  back:0},
    {width:556, height:270, bays:[140,280,416], back:0},
    {width:556, height:350, bays:[140,280,416], back:216}
  ];
  function draw(index) {
    const {width:w, height:h, bays,back} = rooms[index];
    const end=bays.at(-1), entrance=index<2?124: index===2?174:211;
    const cuts=[0,...(index?bays:[140]),w];
    const lamps=[[72,113],[62,219],[entrance+16,h-49]];
    const outlets=[[9,64],[66,154],[9,130],[114,191]];
    let walls=`M${entrance} ${h}H0V0H${w}V${h}H${entrance+32}
      M0 163H106V212M106 244V${back?270:h}`;
    let objects=place('kitchen',5,31)+place('bath',0,163)+door(106,212,90)+door(entrance,h);
    let measures='', windows='';
    cuts.forEach((v,i)=>{
      measures+=`M${v} -27V-9m-4 -5l8 -8`;
      if(i){
        const x=(v+cuts[i-1])/2;
        windows+=`M${x-32} 0h64`;
      }
    });
    if(index){
      walls+='M106 163H140V0';
      // Door from the hall into the kitchen.
      walls=walls.replace('M0 163H106','M0 163H61M93 163H106');
      objects+=door(61,163);
      bays.forEach((x,i)=>{
        if(x===end){
          walls+=`M${x} 163V183M${x} 215V${back||h}`;
          objects+=door(x,183,90);
          if(i) walls+=`M${x} 0V163`;
        }else{
          if(i) walls+=`M${x} 0V163`;
          walls+=`M${x} 163h26m32 0H${bays[i+1]}`;
          objects+=door(x+26,163);
        }
      });
    }
    if(index!==1){
      objects+=place('seat',148,30)+place('plant',159,15)+
        '<circle cx="222" cy="87" r="18"/><circle cx="222" cy="87" r="15"/><path d="M260 44h11v71h-11zM269 55v48"/>';
      lamps.push([213,52]);
      outlets.push([150,127],[272,72]);
    }
    if(!index){
      objects+=place('desk',276,252,180)+closet(168,229,40);
      outlets.push([248,248]);
    }else{
      objects+=place('bed',end+36,7)+place('plant',w-19,28);
      lamps.push([end+70,123]);
      outlets.push([end+24,8],[end+115,8]);
      if(!back){
        objects+=closet(w-103,h-30,96)+place('desk',w-6,156,90);
        outlets.push([w-9,173]);
      }else objects+=closet(w-92,back-29,87);
    }
    if(index>=3){
      objects+=place('desk',288,7)+closet(348,134,60)+'<rect x="369" y="7" width="39" height="87" rx="3"/><rect x="372" y="11" width="33" height="16" rx="3"/><path d="M369 30H408"/>';
      outlets.push([322,8],[407,109]);
      lamps.push([330,84],[291,192]);
    }
    if(index>=2) objects+=closet(entrance+43,h-29,index===2?55:82);
    if(back){
      walls+='M346 350V216H368M400 216H556M0 270H106V282M106 314V350';
      windows+='M414 350h66';
      objects+=door(400,216,180)+door(106,282,90)+closet(7,318,90)+place('seat',355,253)+place('desk',474,223)+place('plant',532,325);
      lamps.push([440,275],[57,295]);
      outlets.push([499,224],[355,244]);
    }
    const markers=lamps.map(([x,y],i)=>`<g transform="translate(${x} ${y})">
        <circle class="fp-pulse" style="--delay:${i*90}ms" r="10"/>
        <circle r="6"/><path d="M-4 -4L4 4M-4 4L4 -4"/></g>`).join('')+
      outlets.map(([x,y])=>`<g transform="translate(${x} ${y})"><rect x="-5" y="-4" width="10" height="8" rx="2"/><path d="M-2 0h1M1 0h1"/></g>`).join('');
    return `<svg viewBox="-38 -34 ${w+76} ${h+67}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${symbols}
      <g fill="none" stroke="#88acd5" stroke-width="1">
        <path opacity=".74" d="M-9 -18H${w+8} ${measures}
         M-18 -9V${h+8}M-26 0H-8M-26 163H-8M-26 ${h}H-8M-22 4l8 -8M-22 167l8 -8M-22 ${h+4}l8 -8"/>
        <path d="M${entrance+16} ${h+25}v-16l-5 6m5 -6l5 6" stroke="#01E7CA" stroke-width="2"/>
        <g stroke-width="1.35">${objects}</g>
        <path d="${walls}" stroke="#f5f7fa" stroke-width="5" stroke-linecap="square" stroke-linejoin="miter"/>
        <path d="${windows}" stroke="#054380" stroke-width="6"/><path d="${windows}" stroke="#d4f4ff" stroke-width="1.6"/>
        <g stroke="#01E7CA" fill="#00205B" stroke-width="2.3" stroke-linecap="round">${markers}</g>
      </g>
    </svg>`;
  }

  const frame=document.createElement('div');
  frame.className='fp';
  frame.innerHTML=`
    <div class="fp-board">
      <div class="fp-ident"><span>Условная планировка</span><b></b></div>
      <div class="fp-drawing"></div>
      <div class="fp-key"><span>Розетки</span><span>Освещение</span></div>
    </div>
    <div class="fp-menu">
      <div class="fp-picker"></div>
      <div class="fp-foot" aria-live="polite" aria-atomic="true"><span></span><b></b></div>
      <a class="fp-next" href="#calc">Уточнить в калькуляторе <span aria-hidden="true">↗</span></a>
    </div>`;
  const board=frame.querySelector('.fp-drawing');
  let active;
  function select(index){
    if(index<0||index===active) return;
    active=index;
    const price=types[index];
    types.forEach(a=>a.setAttribute('aria-pressed',String(a===price)));
    frame.querySelector('.fp-ident b').textContent='0'+(index+1)+' / 05';
    frame.querySelector('.fp-foot span').textContent=price.querySelector('span').textContent;
    frame.querySelector('.fp-foot b').textContent=price.querySelector('b').textContent;
    board.innerHTML=draw(index);
  }
  function sync(){
    select(types.findIndex(a=>a.dataset.type===calculator.value));
  }
  select(Math.max(0,types.findIndex(a=>a.dataset.type===calculator.value)));
  list.before(frame);
  frame.querySelector('.fp-picker').replaceWith(list);
  list.setAttribute('role','group');
  list.setAttribute('aria-label','Выберите тип квартиры');
  types.forEach((a,i)=>{
    a.setAttribute('role','button');
    a.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();a.click();}});
    a.addEventListener('click',e=>{
      // Preserve the calculator's existing click listener, defer scrolling to the CTA.
      if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
      e.preventDefault();
      select(i);
    });
  });
  calculator.addEventListener('change',sync);
  frame.querySelector('.fp-next').addEventListener('click',()=>{
    calculator.value=types[active].dataset.type;
    calculator.dispatchEvent(new Event('input',{bubbles:true}));
  });
})();
