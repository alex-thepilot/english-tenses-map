const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=__dirname;

function stripEntry(html){
  return html.replace(/\n?<!-- COURSE_INTRO_HEAD_BEGIN -->[\s\S]*?<!-- COURSE_INTRO_HEAD_END -->\n?/g,'')
    .replace(/<!-- COURSE_INTRO_BEGIN -->[\s\S]*?<!-- COURSE_INTRO_END -->\n?/g,'');
}

function createIntro(guide){
  const script=fs.readFileSync(path.join(root,'hud.js'),'utf8');
  new vm.Script(script);
  const steps=[...script.matchAll(/text:'([^']+)'/g)].map(m=>m[1]);
  const timing=JSON.parse(fs.readFileSync(path.join(root,'audio/timing.json'),'utf8'));
  if(!(timing.duration>0)||timing.cues.length!==steps.length)throw Error('Incomplete introduction narration');
  timing.cues.forEach((cue,index)=>{
    if(cue.index!==index||cue.text!==steps[index])throw Error('Narration text mismatch at step '+index);
    if(cue.start<0||cue.start>=timing.duration||(index&&cue.start<=timing.cues[index-1].start))throw Error('Invalid narration cue');
  });
  const audioFile=path.resolve(root,'audio',timing.file);
  if(!audioFile.startsWith(path.resolve(root,'audio')+path.sep))throw Error('Invalid audio path');
  const narration={continuous:{duration:timing.duration,cues:timing.cues.map(({index,start})=>({index,start})),src:'data:'+timing.mime+';base64,'+fs.readFileSync(audioFile).toString('base64')}};
  let course=stripEntry(guide).replace(/<link\b[^>]*>/gi,'').replace(/\blocalStorage\b/g,'introStorage');
  const isolation=`<script>window.introStorage={values:{'eng-rules-theme':'dark'},getItem(k){return this.values[k]??null},setItem(k,v){this.values[k]=String(v)},removeItem(k){delete this.values[k]}};const originalMatchMedia=window.matchMedia.bind(window);window.matchMedia=q=>q.includes('prefers-reduced-motion')?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:originalMatchMedia(q);</script><style>html{scroll-behavior:auto!important}body{overflow-x:hidden}*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.home-stack__card{position:relative!important;top:auto!important}</style>`;
  course=course.replace('<head>','<head>'+isolation);
  course=course.replace('<head>','<head><script>Element.prototype.scrollIntoView=function(){};const introFocus=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(options){return introFocus.call(this,{...(options||{}),preventScroll:true});};</script>');
  return fs.readFileSync(path.join(root,'hud.template.html'),'utf8')
    .replace('/* INTRO_STYLES */',()=>fs.readFileSync(path.join(root,'hud.css'),'utf8'))
    .replace('/* COURSE_DOCUMENT */',()=>JSON.stringify(course).replaceAll('<','\\u003c'))
    .replace('/* NARRATION_DATA */',()=>JSON.stringify(narration).replaceAll('<','\\u003c'))
    .replace('/* INTRO_SCRIPT */',()=>script);
}
module.exports={createIntro,stripEntry};
