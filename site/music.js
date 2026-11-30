/* Waltz for Colin plays across the site; credits reserve a separate music slot. */
(() => {
 const path=window.COLINS_CONFIG.projectMusic;
 const button=document.querySelector('#sound');
 const track=new Audio(path); // Fallback for browsers that cannot decode the Web Audio buffer.
 track.id='projectMusic';track.setAttribute('aria-hidden','true');track.preload='metadata';track.loop=true;track.volume=.8;document.body.append(track);
 let context,buffer,source,gain,loading,offset=0,startedAt=0,heldForCredits=false,usingFallback=false,request=0;
 const enabled=()=>Boolean(state.sound);
 const status=value=>{track.dataset.state=value;button.textContent=value==='playing'?'Ⅱ 暂停 Waltz':value==='loading'?'♪ 载入中':'▶ Waltz';button.setAttribute('aria-label',value==='playing'?'暂停背景音乐 Waltz for Colin':'播放背景音乐 Waltz for Colin');button.setAttribute('aria-pressed',value==='playing')};
 function stop(){
  if(source){offset=(context.currentTime-startedAt)%buffer.duration;try{source.stop()}catch{}source.disconnect();source=null}
  track.pause();usingFallback=false;status('paused');
 }
 async function load(){
  if(!context)context=new AudioContext();
  if(!loading)loading=fetch(path).then(r=>{if(!r.ok)throw Error(`Music HTTP ${r.status}`);return r.arrayBuffer()}).then(data=>context.decodeAudioData(data));
  buffer=await loading;
  const samples=buffer.getChannelData(0);let power=0,count=0;
  for(let i=0;i<Math.min(samples.length,buffer.sampleRate*12);i+=64){power+=samples[i]*samples[i];count++}
  track.dataset.level=Math.sqrt(power/count).toFixed(4);
  return buffer;
 }
 async function sync(){
  const token=++request;
  if(!enabled()||heldForCredits||document.hidden){stop();return}
  if(source||usingFallback)return;
  status('loading');
  try{
   context??=new AudioContext();
   await context.resume();
   await load();
   if(token!==request||!enabled()||heldForCredits||document.hidden)return;
   if(!gain){gain=context.createGain();gain.connect(context.destination)}gain.gain.value=.72;
   source=context.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(gain);
   startedAt=context.currentTime-offset;source.start(0,offset);status('playing');track.dataset.context=context.state;
  }catch(error){
   if(token!==request||!enabled()||heldForCredits)return;
   if(error?.name==='NotAllowedError'){status('paused');return}
   track.currentTime=offset;track.play().then(()=>{usingFallback=true;status('playing')}).catch(()=>{usingFallback=false;status('paused')});
  }
 }
 function pauseForCredits(){heldForCredits=true;request++;stop()}
 function resumeAfterCredits(){heldForCredits=false;sync()}
 // Own this control before the older sound-effects handler in app.js runs.
 button.addEventListener('click',event=>{
  event.stopImmediatePropagation();
  if(source||usingFallback){state.sound=false;persist();request++;stop();return}
  state.sound=true;persist();tone();sync();
 },true);
 document.addEventListener('click',e=>{if(e.target===button)return;if(enabled()&&!heldForCredits&&!source&&!usingFallback)sync()});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&enabled()&&!heldForCredits&&!source&&!usingFallback)sync()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){request++;stop()}else if(enabled()&&!heldForCredits)sync()});
 status('paused');
 window.COLINS_MUSIC={track,sync,pauseForCredits,resumeAfterCredits};
 // Try immediately. Browsers that block audible autoplay resume on the first page interaction.
 state.sound=true;persist();sync();
 setTimeout(()=>{if(!source&&!usingFallback)status('paused')},2500);
})();
