/* نظام اللاعبين: باركود واحد للسهرة كلها */
(()=>{
let HUB=null,pass=false,tmp=null;
const oPick=pickMode,oRoom=rRoom,oShelf=shelf;
if(T&&T.length>2)T.length=2;
const fab=document.createElement('button');fab.textContent='👥 اللاعبين';fab.hidden=true;fab.style.cssText='position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:40';fab.onclick=manage;document.body.appendChild(fab);
const set=()=>tmp||HUB.teams,playing=()=>R&&HUB&&R.url==HUB.url;
const teamOf=p=>tmp?tmp.indexOf(tmp.find(t=>t.ids.includes(p.id))):T.indexOf(HUB.teams[p.team]);
const small=()=>{const n=HUB.teams.map((t,i)=>HUB.p.filter(p=>p.team==i).length);return n.indexOf(Math.min(...n))};
const tell=p=>{if(p.c&&p.c.open)p.c.send({k:'',r:0,on:false,name:p.n+(HUB.mode=='teams'&&HUB.ready?' · '+HUB.teams[p.team].n:''),score:0,feed:[]})};
function seat(p){const i=R.k=='feud'?teamOf(p):0;let x=R.p.find(a=>a.id==p.id);if(R.k=='feud'&&(i<0||i>1)){if(!x)tell(p);return}if(x){x.c=p.c;if(R.k=='feud')x.team=i}else R.p.push({id:p.id,n:p.n,s:0,c:p.c,team:i})}
function conn(c){c.on('data',d=>{if(!HUB||!d)return;
if(d.join){const n=esc(String(d.join).trim().slice(0,14));let p=HUB.p.find(a=>a.id==d.id);
if(p)p.c=c;else{if(HUB.p.length>=12)return c.send({err:'الغرفة مليانة'});if(HUB.p.some(a=>a.n==n))return c.send({err:'الاسم مأخوذ، غيّره'});HUB.p.push(p={id:d.id,n,c,s:0,w:0,team:small()})}
if(playing()){seat(p);sync()}else tell(p);list();return}
const x=playing()&&R.p.find(a=>a.c==c);if(x)act(x,d)})}
function open(){awake();HUB={p:[],mode:'teams',ready:false,teams:[0,1].map(i=>({n:T&&T[i]?T[i].n:'الفريق '+(i+1),s:0,w:0}))};
const h=HUB;h.peer=new Peer();h.kill=h.peer.destroy.bind(h.peer);h.peer.destroy=()=>{};/* تبقى الغرفة مفتوحة بين الألعاب */h.peer.on('open',id=>{h.url=location.href.split('#')[0]+'#r-'+id;if(HUB==h&&$('lp'))lobby()});
h.peer.on('error',()=>{const e=$('lq');if(e&&!h.url)e.textContent='تعذر الاتصال، تأكد من النت'});h.peer.on('disconnected',()=>{if(!h.peer.destroyed)h.peer.reconnect()});h.peer.on('connection',conn);lobby()}
function single(){if(HUB){const h=HUB;HUB=tmp=null;h.kill();R=null}fab.hidden=true;MODE='';T=[0,1].map(i=>({n:'الفريق '+(i+1),s:0,w:0}));TM=T;oPick()}
const chips=()=>HUB.p.length?HUB.p.map(p=>HUB.mode=='teams'?btn(p.n+' · '+HUB.teams[p.team].n,()=>{p.team=(p.team+1)%HUB.teams.length;tell(p);list()},'tile'):`<span class="tile" style="padding:8px 14px">${p.n}</span>`).join(''):'<p>ننتظر أحد يدخل…</p>';
function list(){const e=$('lp');if(e)e.innerHTML=chips()}
const count=d=>{const n=HUB.teams.length+d;if(n<2||n>6)return;if(d>0)HUB.teams.push({n:'الفريق '+n,s:0,w:0});else HUB.teams.pop();HUB.p.forEach((p,i)=>p.team=i%n);lobby()};
const inputs=()=>set().map((t,i)=>`<input data-t="${i}" maxlength="14" value="${t.n}">`).join('');
function bind(root){root.oninput=e=>{const i=e.target.dataset.t;if(i==null)return;const t=set()[i],v=esc(e.target.value.trim());if(!v)return;const M=window.MAZAD&&MAZAD.M(),j=M?M.n.indexOf(t.n):-1;if(j>-1)M.n[j]=v;t.n=v;list()}}
function lobby(){cur='';HUB.ready=false;fab.hidden=true;const teams=HUB.mode=='teams';
show(`<h1>ادخلوا بجوالاتكم</h1><div id="lq">${HUB.url?qr(HUB.url):'جاري فتح الغرفة…'}</div><div class="row">${btn((teams?'✔ ':'')+'👥 أفرقة',()=>{HUB.mode='teams';lobby()},'tile')}${btn((teams?'':'✔ ')+'👤 كل واحد لحاله',()=>{HUB.mode='solo';lobby()},'tile')}</div>
${teams?`<h3>الأفرقة: ${HUB.teams.length}</h3><div class="row">${btn('➖',()=>count(-1))}${btn('➕',()=>count(1))}</div>${inputs()}<p>اضغط على اللاعب عشان تغير فريقه</p>`:''}<div id="lp" class="grid">${chips()}</div>
${btn('يلا ✔',()=>{if(HUB.p.length<2){tone(200,.2);return}HUB.ready=true;restore();home()},'main tile')}<p><small>لازم لاعبين على الأقل</small></p>${btn('📺 نلعب على شاشة وحدة',single)}`);bind(app);editBtn.hidden=true}
function manage(){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:60;overflow:auto;padding:24px 16px;text-align:center;background:var(--bg,#17142b);color:#fff';
const draw=()=>{o.innerHTML=`<h2>اللاعبين</h2>${tmp||HUB.mode=='teams'?inputs()+'<p>اضغط على اللاعب عشان تنقله</p>':''}<p>${HUB.p.map((p,i)=>`<button data-p="${i}">${p.n}${tmp?' · '+(tmp[teamOf(p)]||{n:'متفرج'}).n:HUB.mode=='teams'?' · '+HUB.teams[p.team].n:''}</button>`).join(' ')}</p>${qr(HUB.url)}<button data-x>تم ✔</button>`};
bind(o);o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x!=null){o.remove();if(playing())sync();return}const p=HUB.p[b.dataset.p];if(!p||!(tmp||HUB.mode=='teams'))return;
const x=playing()&&R.k=='feud'&&R.on&&R.p.find(a=>a.id==p.id);if(x&&R.p.filter(a=>a.team==x.team).length<2)return alert('لازم يبقى لاعب في الفريق');
if(tmp){const i=teamOf(p);tmp.forEach(t=>t.ids=t.ids.filter(a=>a!=p.id));tmp[(i+1)%tmp.length].ids.push(p.id)}else p.team=(p.team+1)%HUB.teams.length;
if(playing()){seat(p);if(R.k=='feud'&&teamOf(p)>1)R.p=R.p.filter(a=>a.id!=p.id);sync()}else tell(p);draw()};draw();document.body.appendChild(o)}
function restore(){tmp=null;R=null;MODE=HUB.mode;T=MODE=='teams'?HUB.teams:HUB.p;document.body.classList.toggle('solo',MODE=='solo');fab.hidden=false;HUB.p.forEach(tell)}
pickMode=()=>{if(HUB)return lobby();if(!hosted())return show(`<h1>ادخلوا بجوالاتكم</h1><p>الباركود ما يشتغل والملف مفتوح من الجهاز. ارفع كل الملفات على موقعك (رابط https) وافتح الرابط.</p>${btn('📺 نلعب على شاشة وحدة',oPick,'main tile')}`);open()};
rRoom=k=>{if(!HUB)return oRoom(k);stopNet();awake();peer=HUB.peer;cur=titleOf(k);R={k,p:[],on:false,end:false,round:0,feed:[],msg:'',sec:k=='feud'?10:5,url:HUB.url};HUB.p.forEach(seat);sync()};
shelf=()=>{if(!HUB||!HUB.ready)return oShelf();restore();const solo=MODE=='solo';if(solo)MODE='teams';oShelf();MODE=HUB.mode;
app.querySelectorAll('.shelf button.pick').forEach(b=>{const n=b.querySelector('.game-name').textContent;if(!solo&&/الجاسوس|المافيا/.test(n))b.remove()});
if(!solo&&T.length>2)[...app.querySelectorAll('button')].forEach(b=>{if(b.textContent.includes('كأس الديوانية'))b.remove()});
if(solo){const s=app.querySelector('.score');s.innerHTML=HUB.p.map(p=>`<div>${p.n}<b>${p.w}</b></div>`).join('');[...app.querySelectorAll('button')].forEach(b=>{if(b.textContent.includes('كأس الديوانية'))b.remove()});
s.insertAdjacentHTML('afterend',btn('🔔 جرس السرعة',()=>rRoom('bell'),'main tile'))}};
/* اختيار الأفرقة قبل اللعبة */
function split(name,run,n){const max=name.includes('المزاد')?Math.max(2,Math.min(6,HUB.p.length)):2;
let t=Array.from({length:n},(_,i)=>({n:'الفريق '+(i+1),s:0,w:0,ids:HUB.p.filter((p,j)=>j%n==i).map(p=>p.id)}));
const draw=()=>show(`<h2>${name}</h2><h3>قسموا أنفسكم</h3>${max>2?btn('➖ فريق',()=>{if(n>2)split(name,run,n-1)})+btn('➕ فريق',()=>{if(n<max)split(name,run,n+1)}):''}<div class="grid">${HUB.p.map(p=>{const i=t.findIndex(a=>a.ids.includes(p.id));return btn(p.n+' · '+t[i].n,()=>{t[i].ids=t[i].ids.filter(a=>a!=p.id);t[(i+1)%n].ids.push(p.id);draw()},'tile')}).join('')}</div>${btn('ابدأ',()=>{tmp=t;T=t;MODE='teams';document.body.classList.remove('solo');run()},'main tile')}<br>${btn('رجوع',home)}`);draw()}
function two(name,run){let s=[];const draw=()=>show(`<h2>${name}</h2><h3>أي فريقين بيلعبون؟</h3><div class="grid">${HUB.teams.map(t=>btn((s.includes(t)?'✔ ':'')+t.n,()=>{s=s.includes(t)?s.filter(a=>a!=t):[...s,t].slice(-2);draw()},'tile')).join('')}</div>${s.length==2?btn('ابدأ',()=>{T=s;run()},'main tile'):''}<br>${btn('رجوع',home)}`);draw()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.shelf button.pick');if(!b||pass||!HUB)return;
const name=b.querySelector('.game-name').textContent.replace(/^[^؀-ۿ]+/,'').trim(),k=TH[name],solo=HUB.mode=='solo',mz=name=='المزاد';
const run=()=>{if(mz&&window.MAZAD)MAZAD.M().n=T.map(t=>t.n);pass=true;b.click();pass=false};
const stop=()=>{e.stopPropagation();e.preventDefault()};
if(solo){if(/المافيا|خريطة الجريمة/.test(name))return;stop();if(k&&!['feud','majlis','words'].includes(k)){MODE='solo';rRoom(k)}else split(name,run,2)}
else if(HUB.teams.length>2&&!mz){stop();two(name,run)}else if(mz)MAZAD.M().n=T.map(t=>t.n)},true);
/* شاشة البداية انرسمت قبل تحميل هذا الملف، فنرسمها من جديد */
if(!location.hash){MODE='';home()}
})();
