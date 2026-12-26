(()=>{
 const frame=document.querySelector('.signature'),v=frame.querySelector('video'),toggle=frame.querySelector('button');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let inside=false,finished=false,hold=false,userPlay=false,started=false;
 function controls(){
  const action=finished?'replay':v.paused?'play':'pause';
  toggle.dataset.action=action;
  const label={play:'تشغيل حركة الشعار',pause:'إيقاف حركة الشعار مؤقتًا',replay:'إعادة حركة الشعار'}[action];
  toggle.setAttribute('aria-label',label);toggle.title=label;
 }
 function still(){frame.classList.remove('live')}
 function fail(){still();toggle.hidden=true;hold=true}
 function sync(){
  if(!inside||document.hidden||hold||finished||(reduce.matches&&!userPlay)){
   if(!v.paused)v.pause();if(!inside||document.hidden)still();controls();return
  }
  v.play().catch(e=>{if(e.name==='AbortError')return;still();hold=true;controls()});
 }
 v.addEventListener('playing',()=>{if(inside){started=true;frame.classList.add('live')}controls()});
 v.addEventListener('pause',controls);
 v.addEventListener('ended',()=>{finished=true;still();controls()});
 v.addEventListener('error',fail);
 toggle.addEventListener('click',()=>{
  if(!v.paused){hold=true;v.pause();return}
  if(finished){v.currentTime=0;finished=false}
  userPlay=true;hold=false;inside=true;sync()
 });
 new IntersectionObserver(([e],obs)=>{
  if(e.isIntersecting){if(!reduce.matches&&!navigator.connection?.saveData)v.preload='auto';obs.disconnect()}
 },{rootMargin:'65% 0px'}).observe(frame);
 new IntersectionObserver(([e])=>{
  const next=e.intersectionRatio>=(inside?.14:.56);
  if(next===inside)return;
  inside=next;
  if(!inside&&started&&!hold){finished=true;userPlay=false}
  if(inside&&hold&&started&&!finished)frame.classList.add('live');
  sync();
 },{threshold:[0,.14,.56,1]}).observe(frame);
 reduce.addEventListener('change',()=>{userPlay=false;still();sync()});
 document.addEventListener('visibilitychange',sync);
 controls();if(v.error)fail();else toggle.hidden=false;
})();
