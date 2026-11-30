/* Spin the existing facade as part of a small, CSS 3D architectural model. */
(() => {
  const house=document.querySelector('#building'),rotor=document.querySelector('#buildingRotor'),reset=document.querySelector('#buildingReset');
  // Keep the roof sign outside the front face's backface culling.
  const roof=house.querySelector('.roof');
  if(roof){roof.classList.add('roof-sign-front');rotor.append(roof);const rear=roof.cloneNode(true);rear.classList.remove('roof-sign-front');rear.classList.add('roof-sign-back');rear.setAttribute('aria-hidden','true');rotor.append(rear);for(const side of ['left','right']){const edge=document.createElement('div');edge.className='roof-sign-edge roof-sign-'+side;rotor.append(edge)}}
  let angle=-5,gesture=null,suppressClick=false;
  function setAngle(next){angle=next;rotor.style.setProperty('--house-angle',`${angle}deg`);const a=((angle%360)+360)%360;reset.classList.toggle('hidden',a<12||a>348);}
  function down(e){if(e.button!==0||!e.isPrimary)return;gesture={id:e.pointerId,x:e.clientX,start:angle,dragging:false};}
  function move(e){if(!gesture||e.pointerId!==gesture.id)return;const distance=e.clientX-gesture.x;if(!gesture.dragging&&Math.abs(distance)>7){gesture.dragging=true;house.classList.add('dragging');try{house.setPointerCapture(e.pointerId)}catch{}}if(gesture.dragging){e.preventDefault();setAngle(gesture.start+distance*.7);}}
  function up(e){if(!gesture||e.pointerId!==gesture.id)return;if(gesture.dragging){suppressClick=true;setTimeout(()=>{suppressClick=false},350);house.classList.remove('dragging')}gesture=null;}
  house.addEventListener('pointerdown',down);house.addEventListener('pointermove',move);house.addEventListener('pointerup',up);house.addEventListener('pointercancel',up);
  house.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false}},true);
  house.addEventListener('keydown',e=>{if(e.target!==house)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setAngle(angle+(e.key==='ArrowRight'?25:-25))}else if(e.key==='Home'){e.preventDefault();setAngle(-5)}});
  reset.addEventListener('click',()=>{setAngle(-5);house.focus()});setAngle(-5);
})();
