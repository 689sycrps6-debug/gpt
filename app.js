const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const booking="https://app.urable.com/virtual-shop/fcSmhJ8TA0j3ECDbtTOX";
const google="https://www.google.com/maps/place/DaytonDetails/@45.6277929,-122.5714591,10z/data=!4m8!3m7!1s0xaea656c90a96956b:0xcad16976dfcbb1cb!8m2!3d45.627793!4d-122.5714591!9m1!1b1!16s%2Fg%2F11x7k3fhfm?entry=ttu";
all('[data-book],[data-maps]').forEach(a=>{a.href=a.hasAttribute('data-book')?booking:google;a.target='_blank';a.rel='noopener noreferrer'});
all('.reviews figure').forEach(el=>el.insertAdjacentHTML('afterbegin','<span class="stars" aria-label="5 stars"></span>'));
all('.stars').forEach(el=>el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1 3.34 6.95 7.66 1.1-5.52 5.42L18.8 22 12 18.45 5.2 22l1.32-7.53L1 9.05l7.66-1.1Z"/></svg>'.repeat(5));
const photos = {
41:'BMW SUV in the sun',42:'BMW headlight and hood',43:'BMW alloy wheel',44:'BMW after an exterior detail',46:'Ferrari 296 GTS after paint correction',47:'Ferrari 296 GTS front view',48:'Blue Ferrari 296 GTS',49:'Ferrari rear deck and center stripe',50:'Ferrari wheel and fender',51:'Ferrari 296 GTS side profile'
};
// Limit the visible viewport to the vehicle, excluding social controls.
function shot(id,center){
 const y=center?center-310-(id<46?356:374):0;
 const height=center?620:730;
 return `<svg class="shot" viewBox="0 ${y} 707 ${height}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${photos[id]}"><image width="707" height="${id<46?756:738}" href="photos/${id}.webp"/></svg>`
}
let featured=[48,41,47,50],current=0;
function feature(index){
 current=(index+featured.length)%featured.length;
 const id=featured[current];
 $('#feature').innerHTML=shot(id, id===41?760:id===47?750:738);
 all('#bars button').forEach((b,i)=>b.setAttribute('aria-pressed',i===current));
}
featured.forEach((id,i)=>{let b=document.createElement('button');b.setAttribute('aria-label','Show '+photos[id]);b.onclick=()=>feature(i);$('#bars').append(b)});
feature(0);
$('.controls .prev').onclick=()=>feature(current-1);
$('.controls .next').onclick=()=>feature(current+1);
const services=[
 [42,796,'Full detail','A deep clean for seats, carpets and interior surfaces, paired with an exterior wash and wheel cleaning.'],
 [49,731,'Paint correction','Polishing reduces swirls and light scratches so the paint reflects more light and looks clearer.'],
 [50,691,'Ceramic coating','A protective layer helps water bead up and makes dirt easier to rinse off between washes.']
];
$('.services').innerHTML=services.map(([id,center,title,desc])=>`<article class="service"><div class="image">${shot(id,center)}</div><div class="info"><h3>${title}</h3><p>${desc}</p><button class="inline" data-quote="${title}" aria-label="Get a quote for ${title.toLowerCase()}">Get a quote</button></div></article>`).join('');
const order=[47,43,49,44,50,42,51,41,48,46],photo=$('#photo'),quote=$('#quote');
let active=order,shown=0;
function gallery(filter){
 active=order.filter(id=>filter==='All'||(id<46?'BMW':'Ferrari')===filter);
 $('.gallery').innerHTML=active.map(id=>`<button aria-label="Enlarge ${photos[id]}">${shot(id)}</button>`).join('');
 all('.gallery button').forEach((b,i)=>b.onclick=()=>{enlarge(i);photo.showModal()});
}
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));gallery(b.textContent)});
gallery('All');
function enlarge(i){
 shown=(i+active.length)%active.length;
 $('#large').innerHTML=shot(active[shown]);
 $('.viewer span').textContent=photos[active[shown]]+' · '+(shown+1)+' / '+active.length;
}
$('#photo .prev').onclick=()=>enlarge(shown-1);
$('#photo .next').onclick=()=>enlarge(shown+1);
photo.onkeydown=e=>{if(e.key==='ArrowRight')enlarge(shown+1);if(e.key==='ArrowLeft')enlarge(shown-1)};
function swipe(element,cb){
 let start;
 element.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
 element.addEventListener('touchend',e=>{if(!start)return;const end=e.changedTouches[0],dx=start.clientX-end.clientX;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(start.clientY-end.clientY))cb(Math.sign(dx));start=null},{passive:true})
}
swipe($('#large'),d=>enlarge(shown+d));swipe($('.heroInner'),d=>feature(current+d));
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
});
const f=$('#request'),output=$('#message textarea');
function edit(){f.hidden=false;$('#message').hidden=true;quote.scrollTop=0}
all('[data-quote]').forEach(b=>b.onclick=()=>{
 edit();if(b.dataset.quote)f.elements.service.value=b.dataset.quote;
 quote.showModal();
});
f.onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(f),notes=data.get('notes').trim();
 const message=`Hi DaytonDetails! I'm ${data.get('name').trim()}. Could I get a quote for my ${data.get('car').trim()}?\nService: ${data.get('service')}${notes?'\n'+notes:''}`;
 output.value=message;
 $('#sms').href='sms:+13608526024'+(/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(message);
 f.hidden=true;$('#message').hidden=false;$('#copy').textContent='Copy text';$('#copy').focus();quote.scrollTop=0;
};
$('#edit').onclick=()=>{edit();f.elements.name.focus()};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(output.value);$('#copy').textContent='Copied'}catch{output.focus();output.select();$('#copy').textContent='Text selected'}};
const menu=$('#menu'),links=$('#links');
function nav(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.innerHTML=open?'<svg class="icon"><use href="#close"/></svg>':'<svg class="icon"><path d="M2 7h20M2 16h20"/></svg>'}
menu.onclick=()=>nav(!links.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&links.classList.contains('open'))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){nav(false);menu.focus()}});
