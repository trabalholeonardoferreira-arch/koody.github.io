/* Koody Fluid 7.0 — local, time-based wheel smoothing. */
(()=>{
 const root=document.documentElement, motion=matchMedia('(prefers-reduced-motion: reduce)'), mouse=matchMedia('(hover: hover) and (pointer: fine)');
 let frame=0,target=0,pos=0,last=0,expected=0;
 const max=()=>Math.max(0,document.scrollingElement.scrollHeight-root.clientHeight);
 const clamp=(v)=>Math.max(0,Math.min(max(),v));
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;root.classList.remove('fluid-active');}
 function tick(t){frame=0;if(motion.matches||!mouse.matches||document.hidden){stop();return;}
 const dt=last?Math.min(50,t-last):8.33;last=t;target=clamp(target);pos+=(target-pos)*(1-Math.exp(-dt/85));
 if(Math.abs(target-pos)<0.6)pos=target;
 expected=pos;window.scrollTo({top:pos,behavior:'instant'});
 if(pos!==target)frame=requestAnimationFrame(tick);else stop();}
 function native(e){for(const el of e.composedPath()){if(!(el instanceof Element))continue;if(el.matches('input,textarea,select,button,[contenteditable],iframe,[data-native-scroll]'))return true;if(el===root||el===document.body)continue;const s=getComputedStyle(el);if(/auto|scroll|overlay/.test(s.overflowY)&&el.scrollHeight>el.clientHeight+1)return true;}return false;}
 addEventListener('wheel',e=>{if(motion.matches||!mouse.matches||e.ctrlKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||native(e)){stop();return;}
 // Small pixel deltas are usually precision trackpads; retain their native inertia.
 if(e.deltaMode===0&&Math.abs(e.deltaY)<40&&!frame)return;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?root.clientHeight:1);if(!delta)return;
 e.preventDefault();if(!frame){pos=target=expected=scrollY;last=0;root.classList.add('fluid-active');}target=clamp(target+delta);if(!frame)frame=requestAnimationFrame(tick);
 },{passive:false});
 addEventListener('scroll',()=>{if(frame&&Math.abs(scrollY-expected)>2)stop();},{passive:true});
 for(const name of ['pointerdown','touchstart','keydown','hashchange','popstate','pagehide','resize'])addEventListener(name,stop,{passive:true});
 document.addEventListener('visibilitychange',stop);motion.addEventListener('change',stop);mouse.addEventListener('change',stop);
})();
