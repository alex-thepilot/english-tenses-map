(() => {
  'use strict';
  const $ = id=>document.getElementById(id);
  const frame=$('course-demo');
  const viewport=$('viewport');
  const camera=$('camera');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const COURSE_URL='https://alex-thepilot.github.io/english-tenses-map/#home-top';
  const chapters=[
    ['welcome','Знакомство'],['tabs','Вкладки'],['theory','Читаем правило'],['constructor','Конструктор'],
    ['quiz','Делаем задания'],['route','Идём дальше'],['top','Кнопка наверх'],['helper','Помощник'],['finish','Начинаем']
  ];
  const steps=[
    {group:'welcome',title:'Давай разберёмся, как всё работает',label:'Это твоя методичка',shot:'home',text:'Привет. Я твой проводник. Сейчас покажу, как пользоваться методичкой, на примере раздела «Времена».'},
    {group:'tabs',title:'Выбираем раздел в хедере',label:'Вкладки переключают темы',shot:'tabs',text:'Вверху находятся вкладки по темам. Допустим, сегодня занимаемся временами. Нажимаем «Времена» — открывается нужный раздел.'},
    {group:'tabs',title:'Остальные темы — в меню «Ещё»',label:'Здесь находятся остальные вкладки',shot:'more',text:'Часть тем видна сразу. Остальные находятся в меню «Ещё». Так можно перейти к нужному правилу из любого раздела.'},
    {group:'tabs',title:'Находим нужный пункт в оглавлении',label:'Оглавление ведёт к нужному блоку',shot:'toc',text:'Внутри раздела есть оглавление. Можно читать всё по порядку или сразу перейти к нужному блоку. Откроем Simple и начнём с Present Simple.'},
    {group:'theory',title:'Начинаем с объяснения',label:'Сначала читаем теорию',shot:'theory',text:'В начале каждого пункта — главная мысль и объяснение обычными словами. Сначала прочитай их. Задача — понять смысл, а не запомнить название.'},
    {group:'theory',title:'Смотрим, как правило работает',label:'Примеры с переводом помогают увидеть смысл',shot:'examples',text:'Дальше идут пояснения и примеры с переводом. Сравни английскую фразу с русской: так легче увидеть, что именно передаёт это правило.'},
    {group:'theory',title:'Проверяем, как собрать предложение',label:'Утверждение, отрицание и вопрос',shot:'forms',text:'Рядом есть схемы утверждения, отрицания и вопроса. На телефоне они расположены ниже. Возвращайся к ним, когда нужно проверить порядок слов.'},
    {group:'constructor',title:'Пробуем конструктор',label:'Нажимаем на клетку в таблице',shot:'matrix',text:'В разделе времён есть конструктор. Выбери клетку на пересечении «когда» и «как происходит действие». Например, настоящее и обычный факт.'},
    {group:'constructor',title:'Смотрим результат выбора',label:'Конструктор показывает пример и сборку',shot:'matrix-result',text:'Ниже появятся выбранное время, пример и подсказка, как собрать фразу. Кнопка «Разобрать» ведёт к подробному объяснению этого времени.'},
    {group:'quiz',title:'После теории проверяем себя',label:'Задания находятся под объяснением',shot:'question',text:'Под объяснением каждого времени находятся задания. Прочитай предложение и выбери один вариант ответа. Проверим тот же Present Simple.'},
    {group:'quiz',title:'Выбираем ответ и читаем разбор',label:'Ошибка показывает, что стоит уточнить',shot:'wrong',text:'Допустим, выбрали неправильный вариант. Он подсветится, а ниже появится объяснение твоего выбора и правильного ответа. Можно сразу понять, где ошибся.'},
    {group:'quiz',title:'Разбор есть и у правильного ответа',label:'Понимаем причину, а не просто видим цвет',shot:'feedback',text:'Если ответ верный, пояснение тоже появится. Не спеши дальше: прочитай, почему эта форма подходит. Здесь важно понять свой выбор.'},
    {group:'quiz',title:'Переходим к следующему заданию',label:'«Дальше» открывает следующий вопрос',shot:'next',text:'После разбора нажми «Дальше». Откроется следующее задание. Так проходишь весь набор под этим правилом, а затем переходишь к следующему пункту.'},
    {group:'route',title:'Отмечаем пройденный пункт',label:'«Отметить» помогает видеть свой маршрут',shot:'mark',text:'Когда разобрался с пунктом, его можно отметить как изученный. Отметка помогает видеть, что уже пройдено, и возвращаться к занятиям позже.'},
    {group:'route',title:'Закрепляем и сравниваем',label:'Сравнения и общая проверка — после уроков',shot:'compare',text:'После отдельных времён есть сравнения похожих случаев и общая проверка. Используй их, чтобы научиться выбирать между формами, а не узнавать одну по названию.'},
    {group:'route',title:'Возвращаемся к краткой подсказке',label:'Шпаргалка помогает быстро освежить правило',shot:'sheet',text:'А в шпаргалке всё собрано коротко. Она пригодится, когда правило уже знакомо и нужно быстро вспомнить нужную форму.'},
    {group:'top',title:'Быстро возвращаемся наверх',label:'Эта кнопка поднимает в начало страницы',shot:'top-button',text:'Если ушёл далеко вниз, не нужно долго листать обратно. Нажми кнопку со стрелкой вверх — она вернёт тебя в начало страницы.'},
    {group:'top',title:'Снова у начала раздела',label:'Можно выбрать другой пункт или тему',shot:'back-top',text:'Теперь снова видны начало раздела и вкладки. Можно продолжить по порядку или выбрать другую тему.'},
    {group:'helper',title:'Когда не помнишь, где нужное объяснение',label:'«Найти тему» открывает помощника',shot:'helper-open',text:'Не помнишь, где искать правило? Нажми «Найти тему». Это помощник по навигации: он подсказывает, где находится нужное объяснение.'},
    {group:'helper',title:'Спрашиваем своими словами',label:'Например: «отрицание в прошлом времени»',shot:'helper-query',text:'В поле можно написать своими словами. Например: «отрицание в прошлом времени». Не обязательно помнить точное название английского правила.'},
    {group:'helper',title:'Смотрим найденные объяснения',label:'Результаты содержат ссылки на нужные места',shot:'helper-results',text:'Нажимаем «Найти». Помощник показывает подходящие объяснения и ссылки на них. По запросу про отрицание в прошлом он находит нужные места в разделе времён.'},
    {group:'helper',title:'Открываем найденное место',label:'Ссылка ведёт прямо к объяснению',shot:'helper-link',text:'Нажимаешь на результат — и переходишь прямо к объяснению. Помощник ищет по методичке; переводить тексты или отвечать на посторонние вопросы он не будет.'},
    {group:'finish',title:'Ты готов к первому занятию',label:'Можно начинать',shot:'finish',text:'Вот и весь маршрут: выбери тему, прочитай объяснение, посмотри примеры и проверь себя в заданиях. Нажми «Начать» — откроется методичка.'}
  ];
  const escape=text=>text.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const narration=NARRATION_DATA.continuous;
  const recordingAudio=$('narration-audio');
  recordingAudio.src=narration.src;
  const total=narration.duration;
  for(const [index,step] of steps.entries()){
    step.start=narration.cues[index].start;
    step.duration=(narration.cues[index+1]?.start??total)-step.start;
  }
  const format=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  $('chapters').innerHTML=chapters.map(([key,label])=>`<button type="button" class="chapter" data-chapter="${key}">${escape(label)}</button>`).join('');
  $('transcript').innerHTML=chapters.map(([key,label])=>`<h2>${escape(label)}</h2>${steps.filter(s=>s.group===key).map(s=>'<p>'+escape(s.text)+'</p>').join('')}`).join('');
  const seek=$('seek');seek.max=String(total);seek.step='any';$('time-total').textContent=format(total);$('start-button').href=COURSE_URL;
  $('watch-duration').textContent=format(total)+' · Знакомство с методичкой';
  let ready=false,playing=false,started=false,position=0,animation=0,current=-1,viewToken=0;
  let soundOn=true;
  const doc=()=>frame.contentDocument;
  const win=()=>frame.contentWindow;
  const find=selector=>{const el=doc().querySelector(selector);if(!el)throw Error('Missing demonstration element: '+selector);return el;};
  function updateSound(){
    $('sound').disabled=!ready;
    $('sound').setAttribute('aria-pressed',String(soundOn));
    $('sound-label').textContent=soundOn?'Без звука':'Звук';
    $('sound').setAttribute('aria-label',soundOn?'Выключить звук':'Включить звук');
    $('sound-waves').setAttribute('d',soundOn?'M15 7q4 3 0 6M17 4q6 6 0 12':'m15 7 4 6m0-6-4 6');
    $('sound').title='Встроенная озвучка ролика';
    $('voice-status').textContent=!started?'Голосовой гид готов':!playing?'Показ на паузе':soundOn?'Озвучка включена':'Без звука';
    $('watch').innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 3 10 7-10 7Z"/></svg>'+(soundOn?'Смотреть со звуком':'Смотреть без звука');
  }
  function locate(time){let i=steps.findIndex(s=>time<s.start+s.duration);return i<0?steps.length-1:i;}
  function resetQuiz(kind='empty'){
    const root=find('#drill-present-simple');
    win().makeQuiz(root,win().eval('DRILL_A["present-simple"]'),{title:'Задание'});
    if(['wrong','next'].includes(kind))root.querySelector('[data-k="1"]').click();
    if(kind==='right')root.querySelector('[data-k="0"]').click();
    if(kind==='next')root.querySelector('[data-r="next"]').click();
  }
  function openHelper(query=false){
    find('#courseNavigatorButton').click();
    if(query){find('#courseNavigatorInput').value='отрицание в прошлом времени';find('#courseNavigatorForm').dispatchEvent(new (win().Event)('submit',{bubbles:true,cancelable:true}));}
  }
  function prepare(shot){
    const w=win();
    if(!find('#courseNavigator').hidden)find('#courseNavigatorClose').click();
    w.closeMoreMenu(false);
    w.setTab(shot==='home'?'home':'tenses',false);
    w.eval('done.delete("present-simple");paint()');
    let target='#t-hero',pointer=null,scroll=true,zoom=1;
    if(shot==='home'){target='.home-hero';}
    if(shot==='tabs'){w.scrollTo(0,0);target='.tab-dock';pointer='#tensesTab';scroll=false;}
    if(shot==='more'){w.scrollTo(0,0);w.openMoreMenu(false);target='#moreTabsMenu';pointer='#moreTabsButton';scroll=false;}
    if(shot==='toc'){target='#tToc a[href="#t-lvl1"]';pointer=target;}
    if(shot==='theory'){target='#present-simple .lead';zoom=1.12;}
    if(shot==='examples'){target='#present-simple-examples';zoom=1.08;}
    if(shot==='forms'){target='#present-simple-forms';zoom=1.2;}
    if(shot==='matrix'){target='#matrix [data-id="present-simple"]';pointer=target;find(target).click();zoom=1.16;}
    if(shot==='matrix-result'){find('#matrix [data-id="present-simple"]').click();target='#mxout';}
    if(shot==='question'){resetQuiz();target='#drill-present-simple';}
    if(shot==='wrong'){resetQuiz('wrong');target='#drill-present-simple .qz__fb';}
    if(shot==='feedback'){resetQuiz('right');target='#drill-present-simple .qz__fb';}
    if(shot==='next'){resetQuiz('next');target='#drill-present-simple';}
    if(shot==='mark'){find('[data-mark="present-simple"]').click();target='#present-simple .st__top';pointer='[data-mark="present-simple"]';}
    if(shot==='compare'){target='#t-duels .duel';}
    if(shot==='sheet'){target='#t-sheet .tbl-wrap';if(!doc().querySelector(target))target='#t-sheet';}
    if(shot==='top-button'){w.scrollTo(0,find('#t-sheet').getBoundingClientRect().top+w.scrollY);find('#totop').classList.add('on');target='#totop';pointer='#totop';scroll=false;}
    if(shot==='back-top'){find('#totop').click();target='#t-hero';scroll=false;}
    if(shot==='helper-open'){w.scrollTo(0,0);target='#courseNavigatorButton';pointer=target;scroll=false;}
    if(shot==='helper-query'){w.scrollTo(0,0);openHelper();find('#courseNavigatorInput').value='отрицание в прошлом времени';target='#courseNavigatorForm';scroll=false;}
    if(shot==='helper-results'){w.scrollTo(0,0);openHelper(true);target='#courseNavigatorResults a';const body=find('.course-nav__body'),link=find(target);body.scrollTop+=link.getBoundingClientRect().top-body.getBoundingClientRect().top-(body.clientHeight-link.offsetHeight)/2;scroll=false;}
    if(shot==='helper-link'){
      openHelper(true);const link=doc().querySelector('#courseNavigatorResults a');
      const href=link?link.getAttribute('href'):'#past-simple-form-n';
      target=href&&href.startsWith('#')&&doc().querySelector(href)?href:'#past-simple-form-n';
      find('#courseNavigatorClose').click();zoom=1.14;
    }
    if(shot==='finish'){target='#t-hero';}
    return {target,pointer,scroll,zoom};
  }
  function placeFocus(config,token){
    if(token!==viewToken)return;
    const w=win(),target=find(config.target);
    let rect=target.getBoundingClientRect();
    if(config.scroll){
      const horizontal=target.closest('.matrix');
      if(horizontal){horizontal.scrollLeft+=rect.left-horizontal.getBoundingClientRect().left-(horizontal.clientWidth-rect.width)/2;}
      rect=target.getBoundingClientRect();
      const header=find('.topbar').getBoundingClientRect().height;
      w.scrollTo({top:Math.max(0,rect.top+w.scrollY-header-30),behavior:'instant'});
      rect=target.getBoundingClientRect();
    }
    const width=viewport.clientWidth,height=viewport.clientHeight;
    const mobile=width<500;
    const padding=mobile?12:20;
    let zoom=Math.min(config.zoom,mobile?1.06:1.24);
    // Keep actual text at its normal size; pan vertically rather than shrinking a full page.
    const tx=Math.max(width-width*zoom,Math.min(0,width/2-(rect.left+rect.width/2)*zoom));
    let ty=Math.max(height-760*zoom,Math.min(0,height/2-(rect.top+Math.min(rect.height,height/zoom-60)/2)*zoom));
    if(config.scroll && config.target!=='.home-hero')ty=Math.min(ty,-(find('.topbar').getBoundingClientRect().height+12)*zoom);
    if(config.target==='.home-hero'){w.scrollTo(0,0);ty=0;}
    if(['tabs','more'].includes(steps[current].shot))ty=0;
    camera.style.transform=`translate(${tx}px,${ty}px) scale(${zoom})`;
    const box=$('focus-box');
    const left=Math.min(width-35,Math.max(5,rect.left*zoom+tx-padding/2)),top=Math.min(height-35,Math.max(5,rect.top*zoom+ty-padding/2));
    box.style.left=left+'px';box.style.top=top+'px';
    box.style.width=Math.max(30,Math.min(width-left-5,rect.width*zoom+padding))+'px';
    box.style.height=Math.max(30,Math.min(height-top-40,rect.height*zoom+padding))+'px';
    box.style.opacity=config.target==='.home-hero'||steps[current].shot==='finish'?'0':'1';
    const labelAtTop=rect.bottom*zoom+ty>height-64;
    $('shot-label').style.top=labelAtTop?'12px':'auto';
    $('shot-label').style.bottom=labelAtTop?'auto':'12px';
    const pointer=$('demo-pointer');pointer.classList.remove('click');
    if(config.pointer){
      const p=find(config.pointer).getBoundingClientRect();const x=(p.left+p.width*.6)*zoom+tx,y=(p.top+p.height*.55)*zoom+ty;
      pointer.style.left=x+'px';pointer.style.top=y+'px';pointer.style.opacity=x>0&&x<width-20&&y>0&&y<height-35?'1':'0';
      void pointer.offsetWidth;pointer.classList.add('click');
    }else pointer.style.opacity='0';
    camera.classList.add('ready');$('loading').hidden=true;
  }
  function enterStep(index){
    const token=++viewToken,step=steps[index];
    $('scene-title').textContent=step.title;$('caption-text').textContent=step.text;$('shot-label').textContent=step.label;
    $('step-counter').textContent=`Шаг ${index+1} из ${steps.length}`;
    $('ending').hidden=step.shot!=='finish';$('shot-label').hidden=step.shot==='finish';
    [...$('chapters').children].forEach(b=>{if(b.dataset.chapter===step.group)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    const config=prepare(step.shot);
    requestAnimationFrame(()=>placeFocus(config,token));
  }
  function render(force=false){
    if(!ready)return;
    const index=locate(position);
    if(index!==current||force){current=index;enterStep(index);}
    seek.value=String(position);seek.style.setProperty('--progress',position/total*100+'%');
    seek.setAttribute('aria-valuetext',`${format(position)} из ${format(total)}. ${steps[index].title}`);
    $('time-current').textContent=format(position);
  }
  function updatePlay(){document.body.classList.toggle('paused',!playing);$('play-label').textContent=playing?'Пауза':position>=total?'Повторить':'Смотреть';$('play').setAttribute('aria-label',playing?'Приостановить показ':position>=total?'Повторить показ':'Продолжить показ');$('play-icon').setAttribute('d',playing?'M6 4v12M14 4v12':'M6 3l10 7-10 7Z');updateSound();}
  function tick(){
    animation=0;if(!playing||!ready)return;
    // Audio is the only clock, so buffering or slower devices cannot shift the scenes.
    position=Math.min(total,recordingAudio.currentTime);render();
    if(position>=total||recordingAudio.ended){position=total;render();setPlaying(false);return;}
    animation=requestAnimationFrame(tick);
  }
  function setPlaying(value){
    if(!ready)return;
    if(value&&position>=total){position=0;current=-1;recordingAudio.currentTime=0;}
    playing=value;if(animation)cancelAnimationFrame(animation);animation=0;
    if(!playing){recordingAudio.pause();position=Math.min(total,recordingAudio.currentTime);if(total-position<.025)position=total;render();updatePlay();return;}
    started=true;$('intro-start').hidden=true;recordingAudio.muted=!soundOn;
    render(true);updatePlay();
    const result=recordingAudio.play();
    if(result)result.catch(error=>{if(error.name==='AbortError'||!playing)return;setPlaying(false);$('intro-start').hidden=false;$('voice-status').textContent='Нажми «Смотреть», чтобы запустить ролик';});
    animation=requestAnimationFrame(tick);
  }
  function jump(time){if(!ready)return;started=true;$('intro-start').hidden=true;position=Math.max(0,Math.min(total,time));if(total-position<.025)position=total;recordingAudio.currentTime=position;render(true);if(position>=total)setPlaying(false);updatePlay();}
  function restart(){jump(0);setPlaying(true);}
  $('play').addEventListener('click',()=>setPlaying(!playing));$('replay').addEventListener('click',restart);$('ending-replay').addEventListener('click',restart);
  $('watch').addEventListener('click',()=>setPlaying(true));
  seek.addEventListener('input',()=>jump(Number(seek.value)));
  $('chapters').addEventListener('click',event=>{const button=event.target.closest('[data-chapter]');if(button)jump(steps.find(s=>s.group===button.dataset.chapter).start);});
  $('sound').addEventListener('click',()=>{soundOn=!soundOn;recordingAudio.muted=!soundOn;updateSound();});
  function returnToCourse(event){
    if(window.parent===window||event?.ctrlKey||event?.metaKey||event?.shiftKey||event?.altKey)return;
    event?.preventDefault();event?.stopPropagation();
    setPlaying(false);recordingAudio.pause();
    window.parent.postMessage({type:'english-course-intro:close'},'*');
  }
  function escapeIntro(event){if(event.key==='Escape')returnToCourse(event);}
  document.querySelectorAll('.brand,.skip,#start-button').forEach(link=>link.addEventListener('click',returnToCourse));
  document.addEventListener('keydown',escapeIntro,true);
  recordingAudio.addEventListener('ended',()=>{position=total;render();setPlaying(false);});
  recordingAudio.addEventListener('error',()=>{setPlaying(false);$('voice-status').textContent='Не удалось открыть озвучку';});
  updatePlay();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false);});window.addEventListener('pagehide',()=>{setPlaying(false);recordingAudio.pause();});
  reduced.addEventListener('change',()=>{if(reduced.matches)setPlaying(false);});
  let resizeFrame=0;
  function resize(){
    if(resizeFrame)cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{
      resizeFrame=0;frame.style.width=viewport.clientWidth+'px';
      if(ready)requestAnimationFrame(()=>render(true));
    });
  }
  window.addEventListener('resize',resize);
  frame.addEventListener('load',()=>{
    if(!frame.contentDocument||!frame.contentDocument.querySelector('#t-hero'))return;
    frame.contentDocument.addEventListener('keydown',escapeIntro,true);
    ready=true;frame.style.width=viewport.clientWidth+'px';
    requestAnimationFrame(()=>{render(true);requestAnimationFrame(()=>{$('play').disabled=false;$('watch').disabled=false;seek.disabled=false;updatePlay();});});
  });
  $('play').disabled=true;seek.disabled=true;frame.style.width=viewport.clientWidth+'px';frame.srcdoc=COURSE_DOCUMENT;
})();
