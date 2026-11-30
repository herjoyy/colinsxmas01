/* The sky is isolated from the hotel and its existing animation timelines. */
let skyDay=0, skyBloom=false;
function skyFrame(day){
 const data=DAYS[day-1].sky,frame=document.createElement('div');
 frame.className='sky-frame sky-'+data.effect;frame.dataset.effect=data.effect;
 for(const [k,v] of Object.entries({top:data.top,mid:data.mid,horizon:data.horizon,orb:data.orb.color,cloud:data.clouds.color})) frame.style.setProperty('--sky-'+k,v);
 frame.style.setProperty('--orb-size',`${data.orb.size*100}%`);frame.style.setProperty('--orb-y',`${data.orb.height*100}%`);
 frame.style.setProperty('--cloud-speed',`${data.clouds.speed}s`);frame.style.setProperty('--cloud-direction',data.clouds.direction);
 frame.dataset.night=String(data.effectParams.night);frame.dataset.cloud=data.clouds.style;
 if(data.effect==='splitSky') data.effectParams.right.forEach((color,i)=>frame.style.setProperty(`--split-${i}`,color));
 if(data.orb.type!=='none'){let orb=document.createElement('i');orb.className='sky-orb '+data.orb.type;frame.append(orb);if(data.orb.type==='multi'){for(let i=0;i<2;i++){let x=document.createElement('i');x.className='sky-extra-orb extra-'+i;frame.append(x)}}}
 if(data.clouds.amount){let clouds=document.createElement('div');clouds.className='sky-clouds';clouds.style.opacity=data.clouds.amount*.6;for(let i=0;i<4;i++){let c=document.createElement('i');c.style.left=(i*27-8)+'%';c.style.top=(12+(i%3)*15)+'%';clouds.append(c)}frame.append(clouds)}
 let stars=document.createElement('div');stars.className='sky-stars';stars.style.setProperty('--stars-opacity',String(data.stars));frame.append(stars);
 let fx=document.createElement('div');fx.className='sky-effect';frame.append(fx);
 if(['bokeh','farSnow','waltzStars','auroraLeaves','rewind'].includes(data.effect)){for(let i=0;i<12;i++){let x=document.createElement('i');x.style.left=((i*37+13)%94)+'%';x.style.top=((i*23+7)%62)+'%';x.style.animationDelay=-(i%5)*1.1+'s';fx.append(x)}}
 if(data.effect==='splitSky'){for(let i=0;i<3;i++){let x=document.createElement('i');x.style.top=(20+i*5)+'%';x.style.animationDelay=(i*.7)+'s';fx.append(x)}}
 frame.classList.toggle('is-bloomed',day===14&&state.opened.includes(14));return frame;
}
function renderSky(day){
 const root=document.querySelector('#skyLayer');if(!root)return;
 const opened=day===14&&state.opened.includes(14);
 if(skyDay===day){let frame=root.querySelector('.sky-frame:last-child');if(frame){if(opened&&!skyBloom){frame.classList.add('bloom-animate')}frame.classList.toggle('is-bloomed',opened)}skyBloom=opened;return}
 root.replaceChildren();const frame=skyFrame(day);root.append(frame);
 // Automatic dates receive one transition per date; preview changes remain immediate.
 if(state.sim==='real'&&day>1){try{const stamp=`${new Date(Date.now()+config.utcOffsetHours*3600000).toISOString().slice(0,10)}:${day}`,key='colins-sky-seen';if(localStorage.getItem(key)!==stamp){localStorage.setItem(key,stamp);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let old=skyFrame(day-1);old.classList.add('sky-previous');root.append(old);old.addEventListener('animationend',()=>old.remove(),{once:true})}}}catch{}}
 skyDay=day;skyBloom=opened;
}
