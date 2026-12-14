const GOOGLE_CLIENT_ID='';  // isi Client ID Google agar login Google aktif
const AI_UPDATE_URL='';     // isi link JSON [["Nama","https://...","Kategori"],...] untuk update daftar AI
const $=i=>document.getElementById(i),L=localStorage;
const J=(k,d)=>{try{const v=JSON.parse(L.getItem(k));return v==null?d:v}catch(e){return d}};
const W=(k,v)=>{try{L.setItem(k,JSON.stringify(v))}catch(e){toast('Penyimpanan penuh')}};
const toast=m=>{const t=$('toast');t.textContent=m;t.className='on';setTimeout(()=>t.className='',2800)};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="${p}"/></svg>`;
// ===== GAMBAR (SVG) =====
let gid=0;
const KC={tt:['#ff3d6e','#7c5cff'],mu:['#f59e0b','#ec4899'],ai:['#7c5cff','#22d3ee'],mc:['#16a34a','#0ea5e9'],fl:['#06b6d4','#6366f1'],st:['#64748b','#a855f7'],lg:['#7c5cff','#22d3ee']};
const SH={
tt:'<path d="M80 22v52l44-26z" fill="#fff"/><rect x="140" y="26" width="14" height="48" rx="5" fill="#fff" opacity=".4"/><rect x="162" y="40" width="14" height="34" rx="5" fill="#fff" opacity=".3"/>',
mu:[30,55,40,78,50,88,36].map((h,i)=>`<rect x="${58+i*17}" y="${96-h}" width="11" height="${h}" rx="5" fill="#fff" opacity="${.5+i%3*.2}"/>`).join(''),
ai:'<g stroke="#fff" stroke-width="2" opacity=".8"><path d="M60 30 110 62 162 24M110 62v32"/></g><g fill="#fff"><circle cx="60" cy="30" r="9"/><circle cx="110" cy="62" r="13"/><circle cx="162" cy="24" r="8"/><circle cx="110" cy="94" r="6"/></g>',
mc:'<g fill="#fff"><rect x="62" y="52" width="30" height="30" opacity=".9"/><rect x="92" y="52" width="30" height="30" opacity=".5"/><rect x="92" y="22" width="30" height="30" opacity=".75"/><rect x="122" y="52" width="30" height="30" opacity=".6"/></g>',
fl:'<rect x="56" y="20" width="84" height="58" rx="9" fill="#fff" opacity=".9"/><rect x="96" y="40" width="84" height="58" rx="9" fill="#fff" opacity=".45"/>',
st:'<circle cx="110" cy="55" r="30" fill="none" stroke="#fff" stroke-width="11" stroke-dasharray="13 7" opacity=".9"/><circle cx="110" cy="55" r="10" fill="#fff"/>',
lg:'<circle cx="40" cy="25" r="30" fill="#fff" opacity=".1"/><circle cx="190" cy="85" r="40" fill="#fff" opacity=".1"/><use href="#sh" x="75" y="10" width="70" height="70"/>'};
const art=k=>{const[a,b]=KC[k],i='g'+gid++;return `<svg viewBox="0 0 220 110" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="220" height="110" fill="url(#${i})"/>${SH[k]}</svg>`};
const mono=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return `<svg class="ic" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="hsl(${h},65%,45%)"/><text x="20" y="27" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${esc(n[0]||'?')}</text></svg>`};
const fav=(u,n)=>{let h='';try{h=new URL(u).hostname}catch(e){}return `<img class="ic" alt="${esc(n)}" src="https://www.google.com/s2/favicons?domain=${h}&sz=64" onerror="this.outerHTML=mono(this.alt)">`};
const kv=a=>`<div class="kv">${a.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
document.querySelectorAll('.bn').forEach(b=>b.innerHTML=art(b.dataset.k));
// ===== PENGATURAN =====
const WP=['linear-gradient(135deg,#0b0f1e,#241a6a 60%,#0a4a5c)','radial-gradient(circle at 20% 10%,#ff3d6e55,transparent 50%),radial-gradient(circle at 90% 90%,#22d3ee55,transparent 50%),#0b0f1e','linear-gradient(160deg,#052e16,#0c4a6e)','linear-gradient(160deg,#3b0764,#be185d 80%,#f59e0b)','linear-gradient(160deg,#020617,#1e293b)','radial-gradient(circle at 50% 0,#6366f188,transparent 55%),#0f172a'];
const AC=[['#7c5cff','#22d3ee'],['#ff3d6e','#f59e0b'],['#16a34a','#22d3ee'],['#ec4899','#8b5cf6'],['#f59e0b','#ef4444'],['#38bdf8','#6366f1']];
let S=J('rv8_set',{wp:0,ac:0});
function applySet(){const r=document.documentElement.style;r.setProperty('--a',AC[S.ac][0]);r.setProperty('--b',AC[S.ac][1]);$('bg').style.background=S.img?`url(${S.img}) center/cover`:WP[S.wp];
 $('sw').innerHTML=WP.map((w,i)=>`<div class="th ${!S.img&&S.wp==i?'on':''}" style="background:${w}" onclick="S.wp=${i};delete S.img;W('rv8_set',S);applySet()"></div>`).join('');
 $('sa').innerHTML=AC.map((c,i)=>`<div class="sw ${S.ac==i?'on':''}" style="background:linear-gradient(135deg,${c[0]},${c[1]})" onclick="S.ac=${i};W('rv8_set',S);applySet()"></div>`).join('')}
$('sf').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.img=c.toDataURL('image/jpeg',.7);W('rv8_set',S);applySet();toast('Wallpaper dipasang')};im.src=URL.createObjectURL(f)};
// ===== NAVIGASI & LOGIN =====
const MENU=[['tt','Download TikTok','MP4 · MP3 · HD'],['mu','Musik Tren 2026','1200+ lagu · putar di latar'],['ai','Susunan AI','90+ AI dunia · bisa update'],['mc','Minecraft Lengkap V2','Launcher & APK terbaru'],['fl','Apl Atas Layar','Jendela melayang multi-aplikasi'],['st','Pengaturan','Wallpaper & warna tema']];
$('hm').innerHTML=MENU.map(m=>`<div class="mc" onclick="go('${m[0]}')">${art(m[0])}<div><b>${m[1]}</b><span>${m[2]}</span></div></div>`).join('');
function go(id){document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));$(id).classList.add('on');scrollTo(0,0);({ai:rai,mc:mcInit,mu:muInit,fl:flInit}[id]||(()=>{}))()}
function enter(u){W('rv8_user',u);$('hi').textContent='Halo, '+u.name;$('av').innerHTML=u.pic?`<img src="${esc(u.pic)}">`:esc(u.name[0].toUpperCase());go('home')}
function loginLocal(){const n=$('nm').value.trim(),e=$('em').value.trim();if(!n)return toast('Isi nama dulu');if(e&&!/^\S+@\S+\.\S+$/.test(e))return toast('Email tidak valid');enter({name:n,email:e,mode:'akun'})}
function guest(){enter({name:'Tamu',mode:'tamu'})}
function logout(){L.removeItem('rv8_user');go('login')}
function loginGoogle(){
 if(!GOOGLE_CLIENT_ID)return toast('Isi GOOGLE_CLIENT_ID di app.js dulu');
 const run=()=>{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:r=>{try{const p=JSON.parse(decodeURIComponent(escape(atob(r.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));enter({name:p.name,email:p.email,pic:p.picture,mode:'google'})}catch(e){toast('Login Google gagal')}}});google.accounts.id.prompt()};
 if(window.google&&google.accounts)return run();
 const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=run;s.onerror=()=>toast('Tidak bisa memuat Google');document.head.appendChild(s)}
// ===== STATUS =====
const ping=async u=>{const t=performance.now();const ok=await Promise.race([fetch(u,{mode:'no-cors',cache:'no-store'}).then(()=>1,()=>0),new Promise(r=>setTimeout(()=>r(0),7000))]);return ok?Math.round(performance.now()-t):-1};
const stRows=(ms)=>[['Status',ms>=0?'Online':'Tidak terjangkau'],['Respon',ms>=0?ms+' ms':'-'],['Dicek',new Date().toLocaleTimeString('id-ID')]];
// ===== TIKTOK =====
async function tik(){
 const u=$('tu').value.trim(),b=$('tb'),r=$('tr');
 if(!/tiktok\.com/.test(u))return toast('Masukkan link TikTok yang benar');
 b.disabled=true;b.textContent='Memproses...';r.innerHTML='';
 try{
  const j=await(await fetch('https://www.tikwm.com/api/?hd=1&url='+encodeURIComponent(u))).json();
  if(!j.data)throw 0;const d=j.data,mp3=$('tf').value=='mp3';
  const src=mp3?d.music:($('tq').value=='hd'&&d.hdplay?d.hdplay:d.play);
  r.innerHTML=`<div class="card"><div class="row"><img class="cv" style="width:70px;height:70px" src="${esc(d.cover)}"><div><b>${esc((d.title||'Video TikTok').slice(0,70))}</b><div class="ver">@${esc(d.author&&d.author.unique_id)}</div></div></div><button class="btn" id="dl">Simpan ${mp3?'MP3':'MP4'}</button></div>`;
  $('dl').onclick=async()=>{try{const bl=await(await fetch(src)).blob(),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='RehanV8_'+d.id+(mp3?'.mp3':'.mp4');a.click();toast('Download dimulai')}catch(e){window.open(src,'_blank')}}
 }catch(e){toast('Gagal. Cek link atau koneksi')}
 b.disabled=false;b.textContent='Ambil & Download'}
// ===== AI =====
const CAT={C:'Chat',R:'Riset',K:'Coding',G:'Gambar',V:'Video',M:'Musik',S:'Suara',T:'Tulis'};
const AIS="Gemini|gemini.google.com|C;ChatGPT|chatgpt.com|C;Claude|claude.ai|C;Copilot|copilot.microsoft.com|C;Grok|grok.com|C;DeepSeek|chat.deepseek.com|C;Mistral Le Chat|chat.mistral.ai|C;Meta AI|www.meta.ai|C;Qwen|chat.qwen.ai|C;Kimi|www.kimi.com|C;Poe|poe.com|C;HuggingChat|huggingface.co/chat|C;Character.AI|character.ai|C;Pi|pi.ai|C;Z.ai GLM|chat.z.ai|C;Ernie|ernie.baidu.com|C;Doubao|www.doubao.com|C;LMArena|lmarena.ai|C;Replika|replika.com|C;Talkie|www.talkie-ai.com|C;Janitor AI|janitorai.com|C;Perplexity|www.perplexity.ai|R;You.com|you.com|R;Phind|www.phind.com|R;NotebookLM|notebooklm.google.com|R;Consensus|consensus.app|R;Elicit|elicit.com|R;Genspark|www.genspark.ai|R;Manus|manus.im|R;Felo|felo.ai|R;Cursor|cursor.com|K;GitHub Copilot|github.com/features/copilot|K;Replit|replit.com|K;v0|v0.app|K;Bolt|bolt.new|K;Lovable|lovable.dev|K;Blackbox AI|www.blackbox.ai|K;Windsurf|windsurf.com|K;Tabnine|www.tabnine.com|K;Devin|devin.ai|K;Google AI Studio|aistudio.google.com|K;Kiro|kiro.dev|K;Warp|www.warp.dev|K;Midjourney|www.midjourney.com|G;Leonardo AI|leonardo.ai|G;Ideogram|ideogram.ai|G;Adobe Firefly|firefly.adobe.com|G;Canva AI|www.canva.com|G;Stability AI|stability.ai|G;Playground|playground.com|G;Krea|www.krea.ai|G;Civitai|civitai.com|G;Bing Image Creator|www.bing.com/images/create|G;NightCafe|creator.nightcafe.studio|G;Freepik AI|www.freepik.com/ai|G;Sora|sora.com|V;Runway|runwayml.com|V;Pika|pika.art|V;Luma Dream Machine|lumalabs.ai|V;Kling AI|klingai.com|V;Hailuo AI|hailuoai.video|V;Google Flow|labs.google/flow|V;HeyGen|www.heygen.com|V;Synthesia|www.synthesia.io|V;CapCut|www.capcut.com|V;Higgsfield|higgsfield.ai|V;Suno|suno.com|M;Udio|www.udio.com|M;Mubert|mubert.com|M;AIVA|www.aiva.ai|M;Soundraw|soundraw.io|M;ElevenLabs|elevenlabs.io|S;Murf|murf.ai|S;Speechify|speechify.com|S;Descript|www.descript.com|S;Otter|otter.ai|S;Notion AI|www.notion.com/product/ai|T;Jasper|www.jasper.ai|T;Grammarly|www.grammarly.com|T;QuillBot|quillbot.com|T;Gamma|gamma.app|T;Copy.ai|www.copy.ai|T;Writesonic|writesonic.com|T;DeepL|www.deepl.com|T";
let AEX=J('rv8_ai_x',[]),af='Semua';
const aiAll=()=>AIS.split(';').map(x=>{const[a,b,c]=x.split('|');return[a,'https://'+b,CAT[c]]}).concat(AEX);
function rai(){const q=$('aq').value.toLowerCase(),l=aiAll(),cats=['Semua',...Object.values(CAT),'Kustom'];
 $('ach').innerHTML=cats.map(c=>`<span class="${c==af?'on':''}" onclick="af='${c}';rai()">${c}</span>`).join('');
 const f=l.filter(a=>(af=='Semua'||a[2]==af||(af=='Kustom'&&AEX.includes(a)))&&a[0].toLowerCase().includes(q));
 $('ac').textContent=f.length+' dari '+l.length+' AI';$('al').innerHTML='';
 f.forEach(a=>{const d=document.createElement('div');d.className='item';
  d.innerHTML=`<div class="row">${fav(a[1],a[0])}<div><b>${esc(a[0])}</b><div><span class="tag">${esc(a[2])}</span></div></div><span class="dot" style="margin-left:auto"></span></div><div class="det"><div class="kv st"></div><a href="${esc(a[1])}" target="_blank" rel="noopener"><button class="btn">Buka ${esc(a[0])}</button></a></div>`;
  d.onclick=async e=>{if(e.target.closest('a'))return;d.classList.toggle('open');if(!d.classList.contains('open'))return;const s=d.querySelector('.st'),dot=d.querySelector('.dot');s.outerHTML=kv([['Nama AI',esc(a[0])],['Kategori',esc(a[2])],['Situs',esc(new URL(a[1]).hostname)],['Status','Mengecek...']]).replace('class="kv"','class="kv st"');dot.className='dot';const ms=await ping(a[1]);dot.className='dot '+(ms>=0?'ok':'no');d.querySelector('.st').outerHTML=kv([['Nama AI',esc(a[0])],['Kategori',esc(a[2])],['Situs',esc(new URL(a[1]).hostname)],...stRows(ms)]).replace('class="kv"','class="kv st"')};
  $('al').appendChild(d)})}
function aiAdd(){const n=$('an').value.trim();let u=$('au').value.trim();if(!n||!u)return toast('Isi nama dan link');if(!/^https?:\/\//.test(u))u='https://'+u;try{new URL(u)}catch(e){return toast('Link tidak valid')}AEX.push([n,u,'Kustom']);W('rv8_ai_x',AEX);$('an').value=$('au').value='';$('aa').classList.remove('on');rai();toast('AI ditambahkan')}
async function aiUpd(){if(!AI_UPDATE_URL)return toast('Isi AI_UPDATE_URL di app.js untuk update otomatis');try{const j=await(await fetch(AI_UPDATE_URL,{cache:'no-store'})).json();let n=0;j.forEach(a=>{if(!aiAll().some(x=>x[0]==a[0])){AEX.push([a[0],a[1],a[2]||'Kustom']);n++}});W('rv8_ai_x',AEX);rai();toast(n+' AI baru')}catch(e){toast('Update gagal')}}
// ===== MINECRAFT =====
const MC=[["Minecraft Mojang","PE 26.40","APK (mcpedl)","Android","https://mcpedl.org/minecraft-pe-26-40-apk/"],["Minecraft TLauncher","26.4","Launcher Java","Windows / Mac / Linux","https://tlauncher.org/en/download_1/minecraft-26-4_32980.html"],["Minecraft Pojav Launcher","Terbaru","Launcher Java","Android","https://pojavlauncher.softonic-id.com/android"],["Minecraft Zalith Launcher 2","Terbaru","Launcher (GitHub)","Android","https://github.com/ZalithLauncher/ZalithLauncher2"],["Minecraft Pojav Mod Merah","Terbaru","Launcher Mod","Android","https://pojavlauncher.apk.dog/"],["Minecraft Pojav Nux Launcher V2","V2","Launcher","Android","https://www.nuxlauncher.site/#perbandingan"]];
let mcd=0;
function mcInit(){if(mcd)return;mcd=1;MC.forEach(m=>{const d=document.createElement('div');d.className='item',host=new URL(m[4]).hostname;
 const draw=ms=>{d.innerHTML=`<div class="row"><b style="font-size:18px">${m[0]}</b><span class="dot ${ms==null?'':ms>=0?'ok':'no'}" style="margin-left:auto"></span></div>`+kv([['Nama Aplikasi',m[0]],['Versi',m[1]],['Tipe',m[2]],['Platform',m[3]],['Sumber',host],...(ms==null?[['Status','Mengecek...']]:stRows(ms))])+`<div class="grid"><button class="btn g">Cek Ulang</button><a href="${m[4]}" target="_blank" rel="noopener"><button class="btn">Download</button></a></div>`;d.querySelector('.g').onclick=chk};
 const chk=async()=>{draw(null);draw(await ping(m[4]))};draw(null);chk();$('mm').appendChild(d)})}
// ===== MUSIK =====
const Q=['tiktok viral','trending','top hits','new release','viral','remix','dj','pop','hip hop','edm','r&b','rock','dangdut','kpop','latin','indie','lofi','house','afrobeats','jpop'],CC=['id','us','gb','kr','br','jp','mx','de','fr','in'],CB=[];
Q.forEach(q=>CC.forEach(c=>CB.push([c,q])));
let TR=[],LIST=[],seen=new Set(),qi=0,busy=0,sq=0,shown=60,cur=null;const au=new Audio();
const itu=(q,c,n)=>fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=${n}&country=${c}`).then(r=>r.json()).catch(()=>null);
const addT=r=>r&&r.results&&r.results.forEach(t=>{if(t.previewUrl&&!seen.has(t.trackId)){seen.add(t.trackId);TR.push(t)}});
async function muInit(){mrender();if(busy)return;busy=1;while(TR.length<1200&&qi<CB.length&&navigator.onLine){const cs=CB.slice(qi,qi+6);qi+=6;(await Promise.all(cs.map(([c,q])=>itu(q+' 2026',c,200)))).forEach(addT);TR.sort((a,b)=>b.releaseDate.localeCompare(a.releaseDate));if(!sq)LIST=TR;mrender()}busy=0;mrender()}
async function msearch(){const q=$('mq').value.trim();if(!q){sq=0;LIST=TR;shown=60;return mrender()}sq=1;$('ms').textContent='Mencari...';const rs=await Promise.all([itu(q,'id',100),itu(q,'us',100)]);const s=new Set();LIST=[];rs.forEach(r=>r&&r.results&&r.results.forEach(t=>{if(t.previewUrl&&!s.has(t.trackId)){s.add(t.trackId);LIST.push(t)}}));shown=60;mrender()}
function mrender(){const on=navigator.onLine;$('ms').textContent=(sq?'Hasil pencarian: ':'Tren 2026: ')+LIST.length+' lagu · '+TR.length+' dimuat · '+(on?(busy?'Memuat lagi...':'Online'):'Offline')+' · pratinjau 30 detik';
 $('ml').innerHTML=LIST.slice(0,shown).map((t,i)=>`<div class="row it" data-i="${i}"><img class="cv" loading="lazy" src="${esc(t.artworkUrl100)}"><div><b class="ell" style="${cur==t.trackId?'color:var(--b)':''}">${esc(t.trackName)}</b><div class="ver ell">${esc(t.artistName)} · ${esc(t.primaryGenreName)} · ${t.releaseDate.slice(0,4)}</div></div></div>`).join('')+(LIST.length>shown?'<button class="btn g" id="mmore">Tampilkan lagi</button>':'')+(!LIST.length&&!busy?'<p class="sub">Belum ada lagu. Cek koneksi internet.</p>':'');
 const mm=$('mmore');if(mm)mm.onclick=()=>{shown+=60;mrender()}}
$('ml').onclick=e=>{const r=e.target.closest('.it');if(r)play(LIST[+r.dataset.i])};
$('pp0').innerHTML=I('M6 6h2v12H6zM9.5 12 18 18V6z');$('pp2').innerHTML=I('M16 6h2v12h-2zM6 18l8.5-6L6 6z');
const stepT=d=>{const i=LIST.findIndex(t=>t.trackId==cur);if(i>=0&&LIST.length)play(LIST[(i+d+LIST.length)%LIST.length])};
function play(t){if(!t)return;cur=t.trackId;au.src=t.previewUrl;au.play().catch(()=>toast('Tidak bisa memutar lagu ini'));$('pl').style.display='block';$('pc').src=t.artworkUrl100;$('pt').textContent=t.trackName;$('pa').textContent=t.artistName;mrender();
 if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:t.trackName,artist:t.artistName,artwork:[{src:t.artworkUrl100.replace('100x100','512x512'),sizes:'512x512'}]});const h=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};h('play',()=>au.play());h('pause',()=>au.pause());h('nexttrack',()=>stepT(1));h('previoustrack',()=>stepT(-1))}}
$('pp0').onclick=()=>stepT(-1);$('pp2').onclick=()=>stepT(1);$('pp1').onclick=()=>au.paused?au.play():au.pause();
au.onplay=()=>$('pp1').innerHTML=I('M6 5h4v14H6zM14 5h4v14h-4z');au.onpause=()=>$('pp1').innerHTML=I('M8 5v14l11-7z');au.onpause();
au.ontimeupdate=()=>{if(au.duration)$('pr').value=au.currentTime/au.duration*100};$('pr').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};au.onended=()=>stepT(1);
addEventListener('online',mrender);addEventListener('offline',mrender);
// ===== APL ATAS LAYAR =====
const BI=[{n:'Catatan',b:'note'},{n:'Kalkulator',b:'calc'}];let zi=70,wn=0;
const appList=()=>BI.concat(J('rv8_apps',[]));
function flInit(){$('fa').innerHTML=appList().map((a,i)=>`<button class="chipb" onclick="openApp(${i})">${esc(a.n)}</button>`).join('');permUI()}
function appAdd(){const n=$('fn').value.trim();let u=$('fu').value.trim();if(!n||!u)return toast('Isi nama dan link');if(!/^https?:\/\//.test(u))u='https://'+u;try{new URL(u)}catch(e){return toast('Link tidak valid')}const a=J('rv8_apps',[]);a.push({n,u});W('rv8_apps',a);$('fn').value=$('fu').value='';flInit();toast('Aplikasi ditambahkan')}
function openApp(i){const a=appList()[i],w=document.createElement('div');w.className='fw';w.style.left=(16+wn%6*22)+'px';w.style.top=(80+wn++%6*22)+'px';w.style.zIndex=++zi;
 w.innerHTML=`<div class="fh"><b class="ell">${esc(a.n)}</b><span style="display:flex">${a.u?`<button data-x="o">↗</button>`:''}<button data-x="m">–</button><button data-x="c">×</button></span></div><div class="fb"></div>`;const b=w.querySelector('.fb');
 if(a.u){b.innerHTML=`<iframe src="${esc(a.u)}" referrerpolicy="no-referrer"></iframe>`}
 else if(a.b=='note'){const t=document.createElement('textarea');t.placeholder='Tulis catatan...';t.value=J('rv8_note','');t.oninput=()=>W('rv8_note',t.value);b.appendChild(t)}
 else{b.innerHTML='<div class="cw"><input placeholder="12*3+4 lalu Enter"><h1 style="margin-top:20px">0</h1></div>';const inp=b.querySelector('input'),h=b.querySelector('h1');inp.onkeydown=e=>{if(e.key!='Enter')return;const v=inp.value;if(!/^[\d+\-*/(). %]+$/.test(v))return toast('Hanya angka & operator');try{h.textContent=Function('"use strict";return ('+v+')')()}catch(x){h.textContent='Error'}}}
 w.onpointerdown=()=>w.style.zIndex=++zi;const h=w.querySelector('.fh');let sx,sy,ox,oy;
 h.onpointerdown=e=>{if(e.target.closest('button'))return;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;h.setPointerCapture(e.pointerId);h.onpointermove=m=>{w.style.left=Math.max(0,Math.min(innerWidth-60,ox+m.clientX-sx))+'px';w.style.top=Math.max(0,Math.min(innerHeight-40,oy+m.clientY-sy))+'px'};h.onpointerup=()=>{h.onpointermove=null}};
 w.querySelector('[data-x=c]').onclick=()=>w.remove();w.querySelector('[data-x=m]').onclick=()=>w.classList.toggle('mini');const o=w.querySelector('[data-x=o]');if(o)o.onclick=()=>window.open(a.u,'_blank');document.body.appendChild(w)}
function permUI(){const np='Notification' in window?Notification.permission:'tidak didukung',nat=!!(window.Android&&Android.requestOverlay);
 $('pm').innerHTML=kv([['Izin tampil di atas aplikasi lain',nat?'Tersedia (APK)':'Aktif setelah jadi APK'],['Notifikasi',np],['Putar musik di latar','Aktif'],['Jendela dalam aplikasi','Aktif']])+`<button class="btn" onclick="reqPerm()">Minta Izin</button>`}
async function reqPerm(){if(window.Android&&Android.requestOverlay)Android.requestOverlay();else toast('Izin atas layar sistem butuh APK (lihat android/README.md)');if('Notification' in window&&Notification.permission=='default')try{await Notification.requestPermission()}catch(e){}permUI()}
// ===== MULAI =====
applySet();const u0=J('rv8_user',null);if(u0)enter(u0);
