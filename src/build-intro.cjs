const fs=require('node:fs');
const path=require('node:path');
const {createIntro,stripEntry}=require('./intro/build.cjs');
const root=path.resolve(__dirname,'..');
const file=path.join(root,'index.html');
const source=stripEntry(fs.readFileSync(file,'utf8'));
const intro=createIntro(source);
const css=fs.readFileSync(path.join(__dirname,'intro/entry.css'),'utf8');
const script=fs.readFileSync(path.join(__dirname,'intro/entry.js'),'utf8');
const head=`<!-- COURSE_INTRO_HEAD_BEGIN -->
<script>if(window.top===window.self&&!location.hash)document.documentElement.setAttribute('data-intro-pending','');</script>
<style>${css}</style>
<!-- COURSE_INTRO_HEAD_END -->
`;
const entry=`<!-- COURSE_INTRO_BEGIN -->
<dialog class="course-intro" id="courseIntro" aria-label="Знакомство с методичкой" aria-modal="true">
  <div class="course-intro__loading" id="courseIntroLoading"><p>Знакомство с методичкой</p><span>Готовлю ролик…</span><button type="button" id="courseIntroSkip">Перейти к методичке</button></div>
  <iframe id="courseIntroFrame" title="Как пользоваться методичкой" allow="autoplay" referrerpolicy="no-referrer"></iframe>
</dialog>
<script type="application/json" id="courseIntroDocument">${JSON.stringify(intro).replaceAll('<','\\u003c')}</script>
<script>${script}</script>
<!-- COURSE_INTRO_END -->
`;
if(!source.includes('<meta charset="utf-8">')||!source.includes('</body>'))throw Error('Unexpected guide markup');
const output=source.replace('<meta charset="utf-8">','<meta charset="utf-8">\n'+head).replace('</body>',entry+'</body>');
fs.writeFileSync(file,output);
console.log('index.html with introduction: '+Buffer.byteLength(output)+' bytes');
