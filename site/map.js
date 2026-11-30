/* Equirectangular: 140–155 E, 25–48 S, 450 × 690. */
const mapProject=(lat,lon)=>[(lon-140)*30,(-25-lat)*30];
(()=>{
 const ns='http://www.w3.org/2000/svg',wall=document.querySelector('.building-back');
 const poster=document.createElement('div');poster.className='travel-map';poster.innerHTML='<img src="assets/map/au_southeast.svg" alt="澳大利亚东南部旅行地图"><svg viewBox="0 0 450 690" preserveAspectRatio="none" class="map-progress"></svg><i></i><i></i><i></i><i></i>';wall.append(poster);
 const svg=poster.querySelector('svg');
 const coords=Array.from({length:25},(_,i)=>i<6?[-27.47,153.03]:i<13?[-33.87,151.21]:i<20?[-37.81,144.96]:[-42.88,147.33]);
 Object.assign(coords,{8:[-33.89,151.27],11:[-33.73,150.31],17:[-37.92,144.99],19:[-38.66,143.10],21:[-42.15,148.30],22:[-41.68,145.95],24:[-46.5,147.5]});
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;return e}
 // Fixed, collision-free stamp positions. Leaders retain exact geographic anchors.
 const stampSlots={
  1:[321,148],2:[287,128],3:[266,94],4:[267,54],5:[302,32],6:[343,28],
  7:[347,315],8:[309,312],9:[405,287],10:[279,282],11:[280,242],12:[247,204],13:[317,216],
  14:[126,421],15:[85,416],16:[51,391],17:[52,350],18:[190,423],19:[88,324],20:[77,463],
  21:[188,559],22:[296,514],23:[145,490],24:[264,579],25:[225,645]
 };
 function slot(n){return stampSlots[n]}
 let signature='',back=false;
 function seen(){return state.mapStampsSeen||[]}
 function update(){const day=todayDay(),preview=state.sim!=='real';const ids=preview?Array.from({length:day},(_,i)=>i+1):[...new Set(state.opened)].filter(n=>n>=1&&n<=day).sort((a,b)=>a-b);if(!state.opened.length&&state.mapStampsSeen?.length){state.mapStampsSeen=[];persist()}const sig=[state.sim,day,...ids].join(',');poster.dataset.mapDay=String(day);poster.dataset.mapMode=preview?'preview':'progress';if(sig===signature&&svg.childNodes.length)return;signature=sig;svg.replaceChildren();
 let previous=null;for(const n of ids){const [x,y]=slot(n),[gx,gy]=mapProject(...coords[n-1]);const g=el('g',{'data-map-day':n,class:'map-day'+(n===day?' map-current':'')+(!preview&&!seen().includes(n)?' pending':'')});
 g.append(el('title',{},`Dec ${n} · ${DAYS[n-1].place}`));if(previous&&(previous[0]!==gx||previous[1]!==gy))g.append(el('path',{d:`M${previous[0]} ${previous[1]}L${gx} ${gy}`,class:'map-route'}));g.append(el('path',{d:`M${gx} ${gy}L${x} ${y}`,class:'map-leader'}));g.append(el('circle',{cx:gx,cy:gy,r:2,fill:'#3F6B5C'}));const stamp=el('g',{class:'map-stamp',style:`transform-origin:${x}px ${y}px`});stamp.append(el('circle',{cx:x,cy:y,r:17,fill:'none',stroke:'#A44436','stroke-width':1.5}));stamp.append(el('circle',{cx:x,cy:y,r:14,fill:'none',stroke:'#A44436','stroke-width':.6}));stamp.append(el('text',{x,y:y+3,'text-anchor':'middle','font-size':n===25?7:9,fill:'#A44436'},n===25?'AURORA':`DEC ${n}`));g.append(stamp);svg.append(g);previous=[gx,gy]}
 for(const [name,lat,lon] of [['Brisbane',-27.47,153.03],['Sydney',-33.87,151.21],['Melbourne',-37.81,144.96],['Hobart',-42.88,147.33]]){const [x,y]=mapProject(lat,lon);svg.append(el('text',{x:x-5,y:y-8,'text-anchor':'end','font-family':'Georgia,serif','font-size':12,fill:'#294e47'},name))}
 if(back)reveal();}
 function reveal(){const pending=[...svg.querySelectorAll('.pending')];if(!pending.length)return;pending.forEach(g=>{g.classList.remove('pending');g.classList.add('stamp-new')});state.mapStampsSeen=[...new Set([...seen(),...pending.map(g=>Number(g.dataset.mapDay))])];persist()}
 const rotor=document.querySelector('#buildingRotor');new MutationObserver(()=>{const a=((parseFloat(rotor.style.getPropertyValue('--house-angle'))%360)+360)%360;back=a>105&&a<255;if(back)reveal()}).observe(rotor,{attributes:true,attributeFilter:['style']});
 new MutationObserver(update).observe(document.querySelector('#windows'),{childList:true});update();
})();
