/* زر «السؤال غلط» */
(()=>{
const KEY='diw-reports',app=document.getElementById('app');
let mem=[];
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return mem}};
const save=l=>{mem=l;try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}};
const SKIP=['spy','crime','words'],SKIPN=['الجاسوس','خريطة الجريمة','تحدي المفردات','المزاد'];
const el=(tag,text,cls,fn)=>{const e=document.createElement(tag);e.textContent=text;e.className=cls||'';if(fn)e.addEventListener('click',fn);return e};
function list(){const l=load(),txt=l.map((r,i)=>`${i+1}. [${r.g}] ${r.q}`).join('\n');
app.innerHTML='<h2>الأسئلة المبلّغة</h2><textarea id="rtxt" readonly rows="12" style="width:100%;box-sizing:border-box;border-radius:14px;padding:10px;font:inherit"></textarea>';
const t=document.getElementById('rtxt');t.value=txt||'ما فيه بلاغات';
app.append(el('button','📋 انسخ الكل','main',e=>{t.select();const done=()=>e.target.textContent='انتسخ ✅';navigator.clipboard?navigator.clipboard.writeText(t.value).then(done,()=>{}):(document.execCommand('copy'),done())}),
el('button','🗑️ امسح القائمة','',()=>{save([]);list()}),el('button','الرئيسية','',()=>shelf()))}
function add(){
const home=app.querySelector('.shelf');
if(home){const n=load().length;if(n&&!app.querySelector('.rlist'))app.append(el('button',`📋 الأسئلة المبلّغة (${n})`,'rlist',list));return}
const q=app.querySelector('.q'),name=typeof cur!='undefined'?cur:'';
if(!q||app.querySelector('.rbtn')||SKIP.includes(document.body.dataset.t)||SKIPN.includes(name)||document.body.classList.contains('mafia'))return;
app.append(el('button','⚑ السؤال غلط','rbtn',e=>{
const parts=[...app.querySelectorAll('.q, h1, h2, .slot.open')].map(x=>{const i=x.querySelector('img');return (i?'[صورة] ':'')+x.textContent.trim()}).filter(t=>t&&!/^\d+$/.test(t));
const l=load(),item={g:name||document.body.dataset.t||'',q:parts.join(' | ').slice(0,300)};
if(!l.some(r=>r.q==item.q))save([...l,item]);e.target.textContent='انحفظ ✅';e.target.disabled=true}))}
new MutationObserver(add).observe(app,{childList:true});add();
})();
