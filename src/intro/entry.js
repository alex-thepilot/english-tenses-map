(() => {
  'use strict';
  const dialog=document.getElementById('courseIntro');
  const frame=document.getElementById('courseIntroFrame');
  const loading=document.getElementById('courseIntroLoading');
  const replay=document.getElementById('courseIntroReplay');
  let opened=false,previousFocus=null,previousOverflow='',intro=null;

  function cleanup(){
    if(!opened)return;
    opened=false;
    frame.srcdoc=''; // Unload the player so its audio stops even if it missed the close message.
    document.documentElement.removeAttribute('data-intro-pending');
    document.body.style.overflow=previousOverflow;
    if(!location.hash){try{history.replaceState(null,'','#home-top');}catch{location.hash='home-top';}}
    const target=previousFocus&&previousFocus!==document.body&&previousFocus.isConnected?previousFocus:document.querySelector('.tabpanel:not([hidden]) h1');
    if(target){if(!target.hasAttribute('tabindex')&&!target.matches('button,a,input'))target.tabIndex=-1;target.focus({preventScroll:true});}
  }
  function dismiss(){
    if(!opened)return;
    if(typeof dialog.close==='function'&&dialog.open)dialog.close();else dialog.removeAttribute('open');
    cleanup();
  }
  function openIntro(){
    if(opened)return;
    document.dispatchEvent(new CustomEvent('course:intro-open'));
    previousFocus=document.activeElement;previousOverflow=document.body.style.overflow;
    opened=true;document.documentElement.setAttribute('data-intro-pending','');document.body.style.overflow='hidden';loading.hidden=false;
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
    if(intro===null)intro=JSON.parse(document.getElementById('courseIntroDocument').textContent);
    frame.srcdoc=intro;frame.focus({preventScroll:true});
  }
  window.addEventListener('message',event=>{
    if(event.source!==frame.contentWindow||!event.data||event.data.type!=='english-course-intro:close')return;
    dismiss();
  });
  frame.addEventListener('load',()=>{if(opened&&frame.contentDocument?.getElementById('watch'))loading.hidden=true;});
  document.getElementById('courseIntroSkip').addEventListener('click',dismiss);
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  dialog.addEventListener('close',()=>{if(!dialog.open)cleanup();});
  replay?.addEventListener('click',openIntro);
  if(document.documentElement.hasAttribute('data-intro-pending'))openIntro();
})();
