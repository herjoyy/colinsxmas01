/* Reveal header only: the printer and artwork are untouched. */
let marqueeResizeObserver;
function renderMarquee(day){
 const box=document.querySelector('.screen-art'),title=document.querySelector('#film'),meta=document.querySelector('#filmMeta');
 marqueeResizeObserver?.disconnect();
 box.classList.add('cinema-marquee');box.classList.remove('marquee-playing');
 box.querySelector('.eyebrow').textContent=`NOW SHOWING · DEC ${day}`;
 const name=DAYS[day-1].film.zh.replace(/[《》]/g,'');
 title.replaceChildren();title.setAttribute('aria-label',name);
 [...name].forEach((letter,i)=>{const span=document.createElement('span');span.className='marquee-letter';span.setAttribute('aria-hidden','true');span.textContent=letter===' '?'\u00a0':letter;span.style.setProperty('--letter-delay',`${i*.06}s`);title.append(span)});
 const detail=filmMeta[day-1].join(' · ').toUpperCase();
 meta.replaceChildren();meta.setAttribute('aria-label',detail);
 [...detail].forEach((letter,i)=>{const span=document.createElement('span');span.className='marquee-letter';span.setAttribute('aria-hidden','true');span.textContent=letter===' '?' ':letter;span.style.setProperty('--letter-delay',`${i*.06}s`);meta.append(span)});
 function layout(animate){
  box.querySelector('.marquee-bulbs')?.remove();const bulbs=document.createElement('div');bulbs.className='marquee-bulbs';bulbs.setAttribute('aria-hidden','true');
  const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
  const nx=Math.max(2,Math.round((w-20)/14)),ny=Math.max(2,Math.round((h-20)/14)),points=[];
  for(let i=0;i<nx;i++)points.push([10+i*(w-20)/nx,10]);
  for(let i=0;i<ny;i++)points.push([w-10,10+i*(h-20)/ny]);
  for(let i=0;i<nx;i++)points.push([w-10-i*(w-20)/nx,h-10]);
  for(let i=0;i<ny;i++)points.push([10,h-10-i*(h-20)/ny]);
  const lit=(points.length-1)*.02+.1,finish=lit+.6+(Math.max(name.length,detail.length)-1)*.06+.45;
  box.style.setProperty('--bulbs-lit',`${lit}s`);
  points.forEach(([x,y],i)=>{const b=document.createElement('i');b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--on',`${i*.02}s`);b.style.setProperty('--chase',`${finish+i/points.length*3}s`);bulbs.append(b)});
  box.append(bulbs);if(animate){void box.offsetWidth;box.classList.add('marquee-playing')}else box.classList.remove('marquee-playing');
 }
 layout(true);
 let lastWidth=box.clientWidth;
 marqueeResizeObserver=new ResizeObserver(()=>{if(box.clientWidth&&Math.abs(box.clientWidth-lastWidth)>1){lastWidth=box.clientWidth;layout(false)}});marqueeResizeObserver.observe(box);
 const initialHeight=box.clientHeight;document.fonts?.ready.then(()=>{if(Math.abs(box.clientHeight-initialHeight)>1&&box.isConnected&&document.querySelector('#film').getAttribute('aria-label')===name)layout(false)});
}
