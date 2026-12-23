
{
const $=s=>document.querySelector(s);
const R=n=>Math.floor(Math.random()*n);
const pick=a=>a[R(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuf(a).slice(0,n);
const KEY='yoshigame-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let S={stars:0,name:'',hatched:false,st:[],lv:{},seen:false,day:'',days:0,open:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* こえ・おと */
let voice=null;
const pv=()=>{try{const v=speechSynthesis.getVoices();voice=v.find(x=>/^ja/i.test(x.lang))||null}catch(e){}};
try{speechSynthesis.onvoiceschanged=pv;pv()}catch(e){}
const canSay=()=>{try{return 'speechSynthesis' in window}catch(e){return false}};
function say(t,end){if(!canSay()){end&&end();return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu,''));u.lang='ja-JP';if(voice)u.voice=voice;u.rate=.85;u.pitch=1.1;if(end){u.onend=end;u.onerror=end}speechSynthesis.speak(u)}catch(e){end&&end()}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
let AC;function tone(f,d,t=0,ty='sine'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.16,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const sGood=()=>{tone(660,.14);tone(880,.22,.12)},sBad=()=>tone(200,.3,0,'triangle'),sFan=()=>[523,659,784,1046].forEach((f,i)=>tone(f,.25,i*.12));

/* いきもの */
const TH=[0,5,20,45,80,130,200,300,450];
const stage=n=>{let s=0;TH.forEach((t,i)=>{if(n>=t)s=i});return s};
const COL=['#fff','#ffd54a','#ffb74d','#ff8a65','#f06292','#ba68c8','#64b5f6','#4db6ac','#ffc928'];
function pet(n,crack){
 const s=stage(n);
 if(s===0){const c=crack||n>=3;return `<svg viewBox="0 0 120 140"><ellipse cx="60" cy="132" rx="34" ry="6" fill="rgba(0,0,0,.18)"/><ellipse cx="60" cy="76" rx="42" ry="54" fill="#fff6dc"/><ellipse cx="48" cy="56" rx="12" ry="18" fill="#fff" opacity=".8"/><circle cx="78" cy="60" r="7" fill="#ffb347"/><circle cx="50" cy="96" r="9" fill="#7cc6f2"/><circle cx="82" cy="100" r="5" fill="#f28ab2"/>${c?'<path d="M30 78 l10 -8 l8 9 l10 -10 l9 9 l10 -9 l8 8 l8 -6" fill="none" stroke="#a07a3c" stroke-width="3" stroke-linecap="round"/>':''}</svg>`}
 const c=COL[s],r=30+s*2.4,cy=82;let g='';
 if(s>=8)g+=`<g fill="#ffd23a">${[[18,30],[100,36],[14,90],[106,96]].map(([x,y])=>`<path d="M${x} ${y-7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`).join('')}</g>`;
 if(s>=6)g+=`<path d="M${60-r+4} ${cy-6} Q60 ${cy+r+18} ${60+r-4} ${cy-6}" fill="#e04848" opacity=".85"/>`;
 g+=`<ellipse cx="60" cy="130" rx="${r}" ry="6" fill="rgba(0,0,0,.18)"/>`;
 if(s>=2)g+=`<ellipse cx="${60-r*.4}" cy="${cy+r-2}" rx="9" ry="6" fill="#ff9a3c"/><ellipse cx="${60+r*.4}" cy="${cy+r-2}" rx="9" ry="6" fill="#ff9a3c"/>`;
 if(s>=3)g+=`<ellipse cx="${60-r}" cy="${cy+4}" rx="10" ry="17" fill="${c}" stroke="rgba(0,0,0,.12)" stroke-width="2" transform="rotate(25 ${60-r} ${cy+4})"/><ellipse cx="${60+r}" cy="${cy+4}" rx="10" ry="17" fill="${c}" stroke="rgba(0,0,0,.12)" stroke-width="2" transform="rotate(-25 ${60+r} ${cy+4})"/>`;
 g+=`<circle cx="60" cy="${cy}" r="${r}" fill="${c}"/><ellipse cx="60" cy="${cy+r*.45}" rx="${r*.7}" ry="${r*.4}" fill="#fff" opacity=".35"/><ellipse cx="${60-r*.45}" cy="${cy-r*.5}" rx="${r*.25}" ry="${r*.15}" fill="#fff" opacity=".6"/>`;
 g+=`<circle cx="${60-r*.35}" cy="${cy-4}" r="5" fill="#222"/><circle cx="${60+r*.35}" cy="${cy-4}" r="5" fill="#222"/><circle cx="${60-r*.35+1.6}" cy="${cy-6}" r="1.7" fill="#fff"/><circle cx="${60+r*.35+1.6}" cy="${cy-6}" r="1.7" fill="#fff"/><ellipse cx="${60-r*.6}" cy="${cy+7}" rx="6" ry="3.5" fill="#ff6f91" opacity=".55"/><ellipse cx="${60+r*.6}" cy="${cy+7}" rx="6" ry="3.5" fill="#ff6f91" opacity=".55"/><path d="M54 ${cy+5} L60 ${cy+11} L66 ${cy+5}Z" fill="#ff8a2a"/>`;
 if(s===1)g+=`<path d="M${60-r} ${cy+10} l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 V${cy+r+6} H${60-r}Z" fill="#fff6dc" opacity=".95"/>`;
 if(s>=4)g+=`<path d="M60 ${cy-r+2} q-4 -16 6 -20 q-2 10 -6 20z" fill="#43a047"/>`;
 if(s>=5)g+=`<path d="M${60-r*.75} ${cy-r*.62} q8 -6 14 2" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
 if(s>=7)g+=`<path d="M${60-16} ${cy-r-2} l4 -16 l7 9 l5 -13 l5 13 l7 -9 l4 16z" fill="#ffd23a" stroke="#c99400" stroke-width="2"/>`;
 return `<svg viewBox="0 0 120 140">${g}</svg>`}

/* しま */
const IS=[
 {id:'kazu',n:'かずの しま',e:'🍎',c:'#f06a3c',need:0,d:'かぞえて、ふえて、へって',p:'<b>第3章 かず</b>：計数・話を聞いて計算・多少・合併・求残・求補・求差'},
 {id:'kotoba',n:'ことばの しま',e:'🐒',c:'#e0961a',need:0,d:'しりとり・おとの かず・きいて こたえる',p:'<b>第2章 ことば</b>：音の数・しりとり・頭音/尾音・話の理解（くらべる・順番・理由・〜ではない・だれが）'},
 {id:'basho',n:'どこかな じま',e:'🧭',c:'#2fa36b',need:0,d:'どこ？ なにが あった？',p:'<b>第1章 絵の記憶／第4章 位置</b>：上から〇番目・となり・移動・場所の記憶・絵の記憶（いくつ／あった・なかった）'},
 {id:'ohanashi',n:'おはなしの もり',e:'📖',c:'#7a5cd6',need:8,d:'きいて おぼえて こたえる',p:'<b>第1章 話の記憶・長文の記憶</b>：音声だけで聞いて答える。★が上がるほど お話が長くなる（★3は4場面）'},
 {id:'nohara',n:'ときと しぜんの のはら',e:'🌻',c:'#5f9e2a',need:15,d:'じゅんばん・きせつ・ふしぎな はこ',p:'<b>第5章 時のながれとしぜん</b>：時間経過（順番）・季節・ブラックボックス・動物・植物・生活常識'},
 {id:'ten',n:'てんてんの たに',e:'✏️',c:'#d6458a',need:25,d:'おなじ せんを ひこう',p:'<b>第4章 模写</b>：点図形・ななめ線・左右反転'},
 {id:'kasane',n:'かさねる みずうみ',e:'🪟',c:'#2b8fd6',need:35,d:'2まいを かさねると？',p:'<b>第4章 重ね図形</b>：透明カードを重ねる・裏返して重ねる'},
 {id:'kurutto',n:'くるっと やま',e:'🌀',c:'#8a6d3b',need:50,d:'まわしても おなじ？',p:'<b>第4章 回転図形</b>：同図形発見・回転と鏡うつしの区別'},
 {id:'pazuru',n:'パズルの いわば',e:'🧩',c:'#c0622f',need:65,d:'くみあわせると？ わけると？',p:'<b>第4章 図形の構成・図形の分割</b>'},
 {id:'shiro',n:'ちからだめしの しろ',e:'🏰',c:'#5a6b8c',need:80,d:'いろんな しまから 1もんずつ',p:'<b>第6章 実力チェック</b>：全分野から1問ずつ、まぜて出題'}];
const ST=['🦄','🐉','🦖','🦕','🐙','🦈','🐬','🦋','🌈','🚀','🛸','🪐','🌋','🏰','🎡','🎢','🚒','🚓','🚑','🚜','🚁','⛵','🚂','🏎️','🍦','🍩','🍭','🧁','🍣','🍕','🍔','🍟','🎸','🥁','🎺','🪀','🪁','🎈','🎁','👑','💎','🔮','🧸','🤖','👾','🦸','🧙','🏆'];
const STEP=8;

/* ことば */
const W=[['🍎','りんご'],['🦍','ごりら'],['🎺','らっぱ'],['🐼','ぱんだ'],['🦆','あひる'],['🐒','さる'],['🍉','すいか'],['🦑','いか'],['🦊','きつね'],['🐱','ねこ'],['🐨','こあら'],['🦁','らいおん'],['🍞','ぱん'],['🐰','うさぎ'],['🦎','とかげ'],['🦉','ふくろう'],['🐮','うし'],['🦌','しか'],['🦀','かに'],['🐶','いぬ'],['🍊','みかん'],['🍌','ばなな'],['🍓','いちご'],['🐟','さかな'],['🚗','くるま'],['🎈','ふうせん'],['🌽','とうもろこし'],['🍙','おにぎり'],['🐢','かめ'],['🍈','めろん'],['🐘','ぞう'],['🐝','はち'],['🐻','くま'],['🦋','ちょう'],['🐔','にわとり'],['🐧','ぺんぎん'],['🌙','つき'],['⭐','ほし'],['☂️','かさ'],['🍇','ぶどう'],['🐷','ぶた'],['🐍','へび'],['🦒','きりん'],['🍑','もも'],['🐿️','りす'],['🧦','くつした'],['🔔','すず'],['🍅','とまと'],['🥕','にんじん'],['🐙','たこ'],['🥁','たいこ'],['🍆','なす'],['🦓','しまうま'],['🐳','くじら'],['🦢','はくちょう'],['🧲','じしゃく'],['📕','ほん'],['👂','みみ'],['🐑','ひつじ'],['🦔','はりねずみ'],['🍡','だんご'],['🚀','ろけっと'],['🐊','わに'],['🥚','たまご'],['🐸','かえる'],['🐜','あり'],['🌻','ひまわり'],['🧤','てぶくろ'],['⛄','ゆきだるま'],['🍄','きのこ'],['👓','めがね'],['✏️','えんぴつ'],['🦐','えび'],['🌰','くり'],['🐞','てんとうむし'],['☁️','くも'],['🍋','れもん'],['🧅','たまねぎ'],['🐭','ねずみ'],['🦈','さめ'],['🚂','きしゃ'],['🐯','とら'],['🦝','たぬき'],['🐴','うま'],['🐌','かたつむり'],['🌸','さくら'],['🧹','ほうき'],['🪑','いす'],['🍠','さつまいも'],['🐓','おんどり']];
const SM='ゃゅょぁぃぅぇぉゎ';
const mora=w=>{const r=[];for(const ch of w){if(SM.includes(ch)&&r.length)r[r.length-1]+=ch;else r.push(ch)}return r};
const lastM=w=>{const m=mora(w);return m[m.length-1]};
const pic=(w,lab)=>`${w[0]}${lab?`<small>${w[1]}</small>`:''}`;

/* こたえの ボタン */
function opts(el,items,ci,done,cls){
 const box=document.createElement('div');box.className='opts';
 box.innerHTML=items.map((h,i)=>`<button class="op ${cls||''}" data-i="${i}">${h}</button>`).join('');
 el.appendChild(box);let used=false;
 box.onclick=e=>{const b=e.target.closest('.op');if(!b||used)return;used=true;const i=+b.dataset.i;box.children[ci].classList.add('ok');if(i!==ci)b.classList.add('ng');done(i===ci)};
}
function qt(el,t,sp){const d=document.createElement('div');d.className='qt';d.innerHTML=`<button class="say" aria-label="もういちど きく">🔊</button><span>${t}</span>`;d.firstChild.onclick=()=>say(sp||d.lastChild.textContent);el.appendChild(d);if(sp!==false)say(sp||d.lastChild.textContent)}
const add=(el,h)=>{el.insertAdjacentHTML('beforeend',h)};
const numOpts=(ans,lo,hi,n=4)=>{const s=new Set([ans]);let g=0;while(s.size<n&&g++<99){const v=ans+pick([-3,-2,-1,1,2,3]);if(v>=lo&&v<=hi)s.add(v)}for(let v=lo;s.size<n&&v<=hi;v++)s.add(v);return shuf([...s])};
const dotsH=n=>n<=10?`<small>${'●'.repeat(n)||'　'}</small>`:'';
function numQ(el,ans,lo,hi,done){const o=numOpts(ans,lo,hi);opts(el,o.map(v=>`${v}${dotsH(v)}`),o.indexOf(ans),done)}
function hideTxt(el,t,show){const h=document.createElement('div');if(show){h.className='txt';h.textContent=t;el.appendChild(h);return}h.innerHTML=`<button class="peek">もじでも みる</button>`;h.firstChild.onclick=()=>{h.className='txt';h.textContent=t};el.appendChild(h)}

const GEN={};let SID=0;
/* かず */
const OBJ=[['🍎','りんご'],['🍊','みかん'],['🍬','あめ'],['🍪','クッキー'],['🍓','いちご'],['🥚','たまご'],['🎈','ふうせん'],['🌰','どんぐり'],['🍙','おにぎり']];
const EOBJ=[['🍎','りんご'],['🍊','みかん'],['🍬','あめ'],['🍓','いちご'],['🎈','ふうせん'],['🍙','おにぎり'],['🚗','くるま'],['⚽','ボール'],['🌷','チューリップ'],['🐟','さかな'],['⭐','ほし'],['🍌','バナナ']];
const WHO=['ゆうくん','はなちゃん','おかあさん','おともだち','おじいちゃん','せんせい'];
GEN.kazu=lv=>Array.from({length:5},()=>{
 const t=pick(lv===1?['cnt','s1','s1','hoshu']:lv===2?['cnt2','s2','s2','diff','give','hoshu']:['s3','share','give','rem','diff','hoshu']);
 return {render(el,done){
  const o=pick(OBJ);
  if(t==='cnt'||t==='cnt2'||t==='diff'){
   const [a,b]=sample(OBJ,2),na=2+R(lv===1?7:9),nb=1+R(lv===1?5:8),cells=shuf([...Array(na).fill(a[0]),...Array(nb).fill(b[0]),...Array(Math.max(0,20-na-nb)).fill('')]).slice(0,20);
   const real=cells.filter(x=>x===a[0]).length,rb=cells.filter(x=>x===b[0]).length;
   if(t==='diff'){qt(el,`${a[0]}と ${b[0]}、かずの ちがいは いくつ？`,`${a[1]}と ${b[1]}、かずの ちがいは いくつ？`);add(el,`<div class="scat">${cells.map(x=>`<span>${x}</span>`).join('')}</div>`);numQ(el,Math.abs(real-rb),0,15,done);return}
   if(t==='cnt2'){qt(el,`${a[0]}と ${b[0]}、あわせて いくつ？`,`${a[1]}と ${b[1]}、あわせて いくつ？`);add(el,`<div class="scat">${cells.map(x=>`<span>${x}</span>`).join('')}</div>`);numQ(el,real+rb,0,20,done);return}
   qt(el,`${a[0]}は いくつ あるかな？`,`${a[1]}は いくつ あるかな？`);add(el,`<div class="scat">${cells.map(x=>`<span>${x}</span>`).join('')}</div>`);numQ(el,real,0,12,done);return}
  if(t==='hoshu'){const tg=lv===1?5+R(6):6+R(9),a=1+R(tg-1),s=`${o[1]}を ${tg}こに したいです。いま ${a}こ あります。あと なんこ あれば ${tg}こに なりますか？`;qt(el,`よく きいてね ${o[0]}`,s);if(lv===1)add(el,`<div class="scat">${[...Array(a).fill(o[0]),...Array(tg-a).fill('⚪')].map(x=>`<span>${x}</span>`).join('')}</div>`);else add(el,`<div class="big">${o[0]}</div>`);hideTxt(el,s,lv===1);numQ(el,tg-a,0,15,done);return}
  let s='',ans=0;
  if(t==='s1'||t==='s2'||t==='s3'){
   let n=2+R(lv===1?5:6);s=`${pick(WHO)}は ${o[1]}を ${n}こ もっています。`;
   const steps=t==='s1'?1:t==='s2'?2:3;
   for(let i=0;i<steps;i++){if(n>1&&(R(2)||n>=(lv===1?9:13))){const b=1+R(Math.min(n-1,4));n-=b;s+=`${b}こ ${pick(['たべました。','おとうとに あげました。','おとしてしまいました。'])}`}else{const b=1+R(Math.min(4,(lv===1?10:15)-n));n+=b;s+=`${b}こ ${pick(['もらいました。','かってきました。','みつけました。'])}`}}
   s+=`いま ${o[1]}は いくつ ありますか？`;ans=n}
  else if(t==='share'){const k=2+R(3),m=1+R(4);s=`${o[1]}が ${k*m}こ あります。${k}にんで おなじ かずずつ わけると、ひとり なんこに なりますか？`;ans=m}
  else if(t==='give'){const k=2+R(3),m=1+R(3);s=`${k}にんの こどもに、${o[1]}を ${m}こずつ くばります。${o[1]}は ぜんぶで なんこ いりますか？`;ans=k*m}
  else{const k=2+R(2),m=1+R(3),r=1+R(k-1);s=`${o[1]}が ${k*m+r}こ あります。${k}にんに ${m}こずつ くばると、なんこ あまりますか？`;ans=r}
  qt(el,`よく きいてね ${o[0]}`,s);add(el,`<div class="big">${o[0]}</div>`);hideTxt(el,s,lv===1);numQ(el,ans,0,20,done)}}});

/* ことば */
const W2=W.filter(w=>{const l=lastM(w[1]);return l.length===1&&!'んー'.includes(l)&&W.some(x=>x!==w&&x[1][0]===l)});
GEN.kotoba=lv=>Array.from({length:5},()=>{
 const t=pick(lv===1?['shiri','oto','atama','rikai']:['shiri','oto','atama2','owari','rikai','rikai']);
 return {render(el,done){
  if(t==='rikai')return rikai(el,lv,done);
  const n=lv===1?3:4,lab=lv===1;
  if(t==='shiri'){const p=pick(W2),c=lastM(p[1]),ok=pick(W.filter(x=>x!==p&&x[1][0]===c)),ng=sample(W.filter(x=>x[1][0]!==c&&x!==p),n-1),it=shuf([ok,...ng]);
   qt(el,`しりとり！ ${p[0]} の つぎに つながるのは どれ？`,`しりとり。${p[1]}の つぎに つながるのは どれ？`);add(el,`<div class="big">${p[0]}</div><div class="lbl">${p[1]}</div>`);opts(el,it.map(w=>pic(w,lab)),it.indexOf(ok),ok2=>{done(ok2,`${p[1]} → ${ok[1]}`)});return}
  if(t==='oto'){const p=pick(W.filter(w=>{const m=mora(w[1]).length;return lv===1?m<=4:m>=2})),m=mora(p[1]);
   qt(el,`「${lab?p[1]:'これ'}」は いくつの おとで できている？`,`${p[1]}。いくつの おとで できている？`);add(el,`<div class="big">${p[0]}</div>`);const o=numOpts(m.length,1,6);opts(el,o.map(v=>`${v}<small>${'●'.repeat(v)}</small>`),o.indexOf(m.length),k=>done(k,m.join('・')));return}
  if(t==='atama'){const ok=pick(W),c=mora(ok[1])[0],ng=sample(W.filter(x=>mora(x[1])[0]!==c),n-1),it=shuf([ok,...ng]);
   qt(el,`「${c}」から はじまる ものは どれ？`);opts(el,it.map(w=>pic(w,lab)),it.indexOf(ok),k=>done(k,ok[1]));return}
  if(t==='atama2'){const p=pick(W.filter(x=>W.some(y=>y!==x&&mora(y[1])[0]===mora(x[1])[0]))),c=mora(p[1])[0],ok=pick(W.filter(x=>x!==p&&mora(x[1])[0]===c)),ng=sample(W.filter(x=>mora(x[1])[0]!==c),n-1),it=shuf([ok,...ng]);
   qt(el,`${p[0]} と おなじ おとで はじまる ものは どれ？`,`${p[1]}と おなじ おとで はじまる ものは どれ？`);add(el,`<div class="big">${p[0]}</div>`);opts(el,it.map(w=>pic(w,false)),it.indexOf(ok),k=>done(k,`${p[1]} と ${ok[1]}（${c}）`));return}
  const p=pick(W.filter(x=>W.some(y=>y!==x&&lastM(y[1])===lastM(x[1])))),c=lastM(p[1]),ok=pick(W.filter(x=>x!==p&&lastM(x[1])===c)),ng=sample(W.filter(x=>lastM(x[1])!==c),n-1),it=shuf([ok,...ng]);
  qt(el,`${p[0]} と おなじ おとで おわる ものは どれ？`,`${p[1]}と おなじ おとで おわる ものは どれ？`);add(el,`<div class="big">${p[0]}</div>`);opts(el,it.map(w=>pic(w,false)),it.indexOf(ok),k=>done(k,`${p[1]} と ${ok[1]}（${c}）`))}}});

const ACT=[['🪥','はを みがいて'],['👕','ふくを きがえて'],['🍞','あさごはんを たべて'],['🎒','かばんを じゅんびして'],['👟','くつを はいて'],['🧢','ぼうしを かぶって']];
const RS=[['☂️','かさ','あめが ふってきた'],['🧣','マフラー','さむく なってきた'],['🍙','おにぎり','おなかが すいた'],['💡','でんき','へやが くらく なった'],['🥤','のみもの','のどが かわいた'],['🧼','せっけん','てが よごれた'],['🩹','ばんそうこう','ころんで ひざを すりむいた']];
function rikai(el,lv,done){
 const ty=pick(lv===1?['cmp','why','not','give']:['cmp','ord','why','not','give','ord']),[A,B,C]=sample(CH,3);let s,q,it,ans;
 if(ty==='cmp'){const ad=pick([['せが たかい','いちばん せが ひくい','いちばん せが たかい'],['あしが はやい','いちばん あしが おそい','いちばん あしが はやい'],['おおきい','いちばん ちいさい','いちばん おおきい'],['おもい','いちばん かるい','いちばん おもい']]);s=`${A[1]}は ${B[1]}より ${ad[0]}です。${B[1]}は ${C[1]}より ${ad[0]}です。`;const lo=R(2);q=`${lo?ad[1]:ad[2]}のは だれ？`;it=shuf([A,B,C]);ans=lo?C:A}
 else if(ty==='ord'){const acts=sample(ACT,lv===2?3:4);s=`${A[1]}は あさ、${acts.map(a=>a[1]).join('、')}、それから でかけました。`;const k=R(acts.length);q=k===acts.length-1?'さいごに したことは どれ？':`${k+1}ばんめに したことは どれ？`;it=shuf(acts);ans=acts[k]}
 else if(ty==='why'){const r=pick(RS);s=`${A[1]}は ${r[2]}ので、あるものを つかいました。`;q='つかったのは どれ？';it=shuf([r,...sample(RS.filter(x=>x!==r),lv===1?2:3)]);ans=r}
 else if(ty==='not'){const [f1,f2]=sample(FD,2);s=`${A[1]}は ${f1[1]}では なくて、${f2[1]}を たべました。`;q='たべたのは どれ？';it=shuf([f1,f2,...sample(FD.filter(x=>x!==f1&&x!==f2),lv===1?1:2)]);ans=f2}
 else{const f=pick(FD);s=`${A[1]}は ${B[1]}に ${f[1]}を あげました。`;const g=R(2);q=g?`${f[1]}を もらったのは だれ？`:`${f[1]}を あげたのは だれ？`;it=shuf([A,B,C]);ans=g?B:A}
 qt(el,'よく きいて こたえてね',s+q);add(el,'<div class="big">👂</div>');hideTxt(el,s+q,false);
 opts(el,it.map(x=>`${x[0]}<small>${ty==='ord'?'':x[1]}</small>`),it.indexOf(ans),done)}

/* どこかな */
const EM=W.slice(0,60);
const DIR={u:'うえから',d:'したから',l:'ひだりから',r:'みぎから'};
function gridEl(el,n,cells,fn){const g=document.createElement('div');g.className='grid';g.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;g.innerHTML=cells.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('');el.appendChild(g);let used=false;g.onclick=e=>{const b=e.target.closest('button');if(!b||used)return;if(fn(+b.dataset.i,g)!==false)used=true};return g}
GEN.basho=lv=>Array.from({length:5},()=>{
 const t=pick(lv===1?['rc','rc','nb','num','emem']:lv===2?['rc','nb','num','mem','emem','emem']:['rc','move','mem','num','move','emem','emem']);
 return {render(el,done){
  const sid=SID;
  if(t==='emem'){const kinds=sample(EOBJ,lv===1?3:4),cnt=kinds.map(()=>1+R(lv===1?3:4)),items=kinds.flatMap((k,i)=>Array(cnt[i]).fill(k[0])),cells=shuf(items.concat(Array(20-items.length).fill('')));
   qt(el,'えを よく みて おぼえてね！','えを よく みて おぼえてね');add(el,'<div class="timer"><i></i></div>');add(el,`<div class="scat">${cells.map(x=>`<span>${x}</span>`).join('')}</div>`);
   const bar=el.querySelector('.timer i'),ms=lv===1?5000:lv===2?6000:7000;requestAnimationFrame(()=>{bar.style.transitionDuration=ms+'ms';bar.style.width='0%'});
   setTimeout(()=>{if(sid!==SID)return;el.innerHTML='';const ty=R(3),absent=sample(EOBJ.filter(o=>!kinds.includes(o)),3);
    if(ty===0){const i=R(kinds.length);qt(el,`${kinds[i][0]} は いくつ あった？`,`${kinds[i][1]}は いくつ あった？`);numQ(el,cnt[i],1,6,done)}
    else if(ty===1){const ok=pick(kinds),it2=shuf([ok,...absent]);qt(el,'えの なかに あった ものは どれ？');opts(el,it2.map(x=>x[0]),it2.indexOf(ok),done)}
    else{const ab=absent[0],it2=shuf([ab,...sample(kinds,3)]);qt(el,'えの なかに なかった ものは どれ？');opts(el,it2.map(x=>x[0]),it2.indexOf(ab),done)}},ms+200);return}
  const n=t==='mem'?(lv===2?3:4):lv+2,it=sample(EM,n*n);
  const tap=(ans,why)=>gridEl(el,n,it.map(x=>x?x[0]:''),(i,g)=>{g.children[ans].classList.add('ok');if(i!==ans)g.children[i].classList.add('ng');done(i===ans,why)});
  if(t==='rc'){const r=R(n),c=R(n),v=lv===1?'u':pick(['u','d']),h=lv===1?'l':pick(['l','r']);const rr=v==='u'?r:n-1-r,cc=h==='l'?c:n-1-c;
   qt(el,`${DIR[v]} ${r+1}ばんめ、${DIR[h]} ${c+1}ばんめ に あるのは どれ？ タッチしてね`);tap(rr*n+cc,it[rr*n+cc][1]);return}
  if(t==='nb'){const ds=[['みぎどなり',0,1],['ひだりどなり',0,-1],['すぐ うえ',-1,0],['すぐ した',1,0]];let k,r,c,d;do{k=R(n*n);r=Math.floor(k/n);c=k%n;d=pick(ds)}while(r+d[1]<0||r+d[1]>=n||c+d[2]<0||c+d[2]>=n);
   qt(el,`${it[k][0]} の ${d[0]} に あるのは どれ？`,`${it[k][1]}の ${d[0]}に あるのは どれ？`);const a=(r+d[1])*n+c+d[2];tap(a,it[a][1]);return}
  if(t==='move'){let k,r,c,a,b;do{k=R(n*n);r=Math.floor(k/n);c=k%n;a=pick([-2,-1,1,2]);b=pick([-2,-1,1,2])}while(r+a<0||r+a>=n||c+b<0||c+b>=n);
   const s=`${Math.abs(b)}つ ${b>0?'みぎ':'ひだり'}へ、${Math.abs(a)}つ ${a>0?'した':'うえ'}へ`;qt(el,`${it[k][0]} から ${s} すすむと どこ？`,`${it[k][1]}から ${s} すすむと どこ？`);const z=(r+a)*n+c+b;tap(z,it[z][1]);return}
  if(t==='num'){const k=R(n*n),r=Math.floor(k/n),c=k%n,v=pick(lv===1?['u','l']:['u','d','l','r']),ans=v==='u'?r+1:v==='d'?n-r:v==='l'?c+1:n-c;
   qt(el,`${it[k][0]} は ${DIR[v]} なんばんめ？`,`${it[k][1]}は ${DIR[v]} なんばんめ？`);gridEl(el,n,it.map(x=>x[0]),()=>false);const o=Array.from({length:n},(_,i)=>i+1);opts(el,o.map(String),ans-1,k2=>done(k2));return}
  const k=lv===2?4:6,pos=sample([...Array(n*n).keys()],k),cells=Array(n*n).fill(null);pos.forEach((p,i)=>cells[p]=it[i]);const tg=pick(pos);
  qt(el,'よく みて おぼえてね！','よく みて おぼえてね');add(el,'<div class="timer"><i></i></div>');const g=gridEl(el,n,cells.map(x=>x?x[0]:''),()=>false);const bar=el.querySelector('.timer i');const ms=lv===2?5000:6000;
  requestAnimationFrame(()=>{bar.style.transitionDuration=ms+'ms';bar.style.width='0%'});
  setTimeout(()=>{if(sid!==SID)return;el.innerHTML='';qt(el,`${cells[tg][0]} が あった ばしょは どこ？`,`${cells[tg][1]}が あった ばしょは どこ？`);const g2=gridEl(el,n,cells.map(()=>''),(i,gg)=>{gg.children[tg].classList.add('ok');gg.children[tg].textContent=cells[tg][0];if(i!==tg)gg.children[i].classList.add('ng');done(i===tg)});[...g2.children].forEach(b=>b.classList.add('cov'))},ms+200)}}});

/* おはなし */
const CH=[['🐰','うさぎさん'],['🐻','くまさん'],['🦊','きつねさん'],['🐷','ぶたさん'],['🐿️','りすさん'],['🐶','いぬさん'],['🐱','ねこさん'],['🐸','かえるさん']];
const PL=[['🏞️','こうえん'],['🌊','うみ'],['⛰️','やま'],['🏪','おみせ'],['🌳','もり'],['🏫','がっこう'],['🚉','えき'],['🌾','はたけ']];
const FD=[['🍎','りんご'],['🍊','みかん'],['🍓','いちご'],['🍌','バナナ'],['🍇','ぶどう'],['🍙','おにぎり'],['🍩','ドーナツ'],['🍪','クッキー']];
const CL=[['あか','#e53935'],['あお','#1e88e5'],['きいろ','#fbc02d'],['みどり','#43a047'],['ピンク','#f06fa9'],['くろ','#333']];
const WE=[['☀️','はれ'],['☔','あめ'],['☁️','くもり'],['⛄','ゆき']];
const OB=[['🧢','ぼうし','かぶって'],['☂️','かさ','もって'],['🎒','リュック','せおって'],['🧣','マフラー','まいて'],['👟','くつ','はいて']];
GEN.ohanashi=lv=>{
 const [A,B,C]=sample(CH,3),[P1,P2]=sample(PL,2),[F1,F2]=sample(FD,2),col=pick(CL),ob=pick(OB),we=pick(WE),n1=2+R(4),n2=2+R(3);
 let s=`きょうは ${we[1]}でした。${A[1]}は ${col[0]}の ${ob[1]}を ${ob[2]}、${P1[1]}へ でかけました。${P1[1]}で ${B[1]}に あいました。${B[1]}は ${F1[1]}を ${n1}こ もっていました。`;
 const op=(arr,ok,f,k=3)=>{const it=shuf([ok,...sample(arr.filter(x=>x!==ok),k)]);return [it.map(f),it.indexOf(ok)]};
 const em=x=>x[0];
 const Q=[
  ['てんきは どうだった？',...op(WE,we,em)],
  [`${A[1]}の ${ob[1]}は なにいろ？`,...op(CL,col,c=>`<div class="sw" style="background:${c[1]}"></div>`)],
  [`${A[1]}が みに つけて いた ものは？`,...op(OB,ob,em)],
  [`${A[1]}が はじめに いった ところは？`,...op(PL,P1,em)],
  [`${P1[1]}で あったのは だれ？`,...op(CH.filter(x=>x!==A),B,em)],
  [`${B[1]}が もっていた ものは？`,...op(FD,F1,em)],
  [`${F1[1]}は いくつ あった？`,...(()=>{const o=numOpts(n1,1,8);return [o.map(v=>`${v}${dotsH(v)}`),o.indexOf(n1)]})()]];
 if(lv>=2){s+=`それから ふたりは ${P2[1]}へ いきました。${P2[1]}では ${C[1]}が まっていて、${F2[1]}を ${n2}こ くれました。`;
  Q.push([`${F2[1]}を くれたのは だれ？`,...op(CH.filter(x=>x!==A&&x!==B),C,em)],[`${C[1]}が まっていた ところは？`,...op(PL.filter(x=>x!==P1),P2,em)],[`${C[1]}が くれた ものは？`,...op(FD.filter(x=>x!==F1),F2,em)]);
  const ord=[[P1,P2],[P2,P1],[P1,pick(PL.filter(x=>x!==P1&&x!==P2))],[pick(PL.filter(x=>x!==P1&&x!==P2)),P2]],oi=shuf([0,1,2,3]);
  Q.push([`${A[1]}が いった じゅんばんは？`,oi.map(i=>`<span style="font-size:34px">${ord[i][0][0]}→${ord[i][1][0]}</span>`),oi.indexOf(0)])}
 if(lv>=3){s+=`かえりみち、${A[1]}は ${F2[1]}を ひとつ たべました。そして「また あした あそぼうね」と いって、おうちに かえりました。`;
  Q.push([`かえりみちに ${A[1]}が たべた ものは？`,...op(FD,F2,em)],[`${F2[1]}は さいごに いくつ のこった？`,...(()=>{const o=numOpts(n2-1,0,6);return [o.map(v=>`${v}${dotsH(v)}`),o.indexOf(n2-1)]})()])}
 const base=Q.slice(0,7),more=Q.slice(7),qs=lv===1?sample(base,3):lv===2?[...sample(base,2),...sample(more,2)]:[...sample(base,2),...sample(more,3)];
 const steps=[{free:1,render(el,done){
  add(el,`<div class="book">📖</div><div class="wave" id="wv"><i></i><i></i><i></i><i></i><i></i></div>`);
  qt(el,'おはなしを よく きいてね。あとで もんだいが でるよ。',false);
  const t=document.createElement('div');t.className='tools';t.innerHTML=`<button class="btn" id="lis">▶ きく</button><button class="btn sub" id="lgo" style="display:none">きいたよ！</button>`;el.appendChild(t);
  let times=0;const max=lv===1?3:2;
  t.querySelector('#lis').onclick=e=>{if(!canSay()){hideTxt(el,s,true);t.querySelector('#lgo').style.display='';return}times++;$('#wv').classList.add('on');e.target.textContent=times>=max?'…':'▶ もういちど';e.target.disabled=times>=max;say(s,()=>{const w=$('#wv');if(w)w.classList.remove('on');t.querySelector('#lgo').style.display=''})};
  t.querySelector('#lgo').onclick=()=>{hush();done(null)};
  const p=document.createElement('button');p.className='peek';p.textContent='おうちのかた：もじで みる';p.onclick=()=>{p.replaceWith(Object.assign(document.createElement('div'),{className:'txt',textContent:s}))};el.appendChild(p)}}];
 qs.forEach(q=>steps.push({render(el,done){qt(el,q[0]);opts(el,q[1],q[2],done)}}));
 return steps};

/* てんてん */
const sk=(a,b,c,d)=>(a<c||(a===c&&b<d))?`${a},${b},${c},${d}`:`${c},${d},${a},${b}`;
function genPath(N,k,diag){const D=[[1,0],[-1,0],[0,1],[0,-1]];if(diag)D.push([1,1],[-1,-1],[1,-1],[-1,1]);
 for(let t=0;t<300;t++){let x=R(N),y=R(N),segs=0;const set=new Set();for(let s=0;s<k*6&&segs<k;s++){const [dx,dy]=pick(D),L=1+R(2);let nx=x,ny=y,ok=true;const ks=[];for(let i=0;i<L;i++){const ax=nx+dx,ay=ny+dy;if(ax<0||ay<0||ax>=N||ay>=N){ok=false;break}const q=sk(nx,ny,ax,ay);if(set.has(q)){ok=false;break}ks.push(q);nx=ax;ny=ay}if(!ok)continue;ks.forEach(q=>set.add(q));x=nx;y=ny;segs++}if(segs>=k)return set}return new Set()}
function dotSvg(N,set,col,sel,hit){const m=.6,v=N-1+2*m;let h=`<svg class="dotsvg" viewBox="${-m} ${-m} ${v} ${v}">`;
 set.forEach(q=>{const [a,b,c,d]=q.split(',').map(Number);h+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width=".14" stroke-linecap="round"/>`});
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const s=sel&&sel[0]===x&&sel[1]===y;h+=`<circle cx="${x}" cy="${y}" r="${s?.2:.1}" fill="${s?'#ff8a2a':'currentColor'}"/>`;if(hit)h+=`<circle cx="${x}" cy="${y}" r=".45" fill="transparent" data-x="${x}" data-y="${y}"/>`}
 return h+'</svg>'}
GEN.ten=lv=>Array.from({length:4},()=>({render(el,done){
 const N=lv===1?4:5,k=lv===1?3:lv===2?5:7,M=genPath(N,k,lv>=2),mir=lv===3&&R(2);
 const goal=new Set([...M].map(q=>{if(!mir)return q;const [a,b,c,d]=q.split(',').map(Number);return sk(N-1-a,b,N-1-c,d)}));
 qt(el,mir?'かがみに うつしたように（みぎと ひだりを はんたいに）かこう':'おなじように せんを ひこう。てんを 2つ じゅんに タッチ！');
 const row=document.createElement('div');row.className='tenrow';el.appendChild(row);
 let U=new Set(),sel=null;const hist=[];
 const draw=(miss)=>{row.innerHTML=`<div><div class="lbl">おてほん</div>${dotSvg(N,M,'#4a90d9')}</div><div><div class="lbl">ここに かく</div>${dotSvg(N,U,'#ff8a2a',sel,1)}</div>`;if(miss){const sv=row.querySelectorAll('svg')[1];miss.forEach(q=>{const [a,b,c,d]=q.split(',').map(Number);sv.insertAdjacentHTML('afterbegin',`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#2fa36b" stroke-width=".1" stroke-dasharray=".15 .12"/>`)})}};
 draw();let fin=false;
 row.onclick=e=>{if(fin)return;const c=e.target.closest('[data-x]');if(!c)return;const x=+c.dataset.x,y=+c.dataset.y;
  if(!sel){sel=[x,y];draw();return}const [sx,sy]=sel;const dx=x-sx,dy=y-sy;
  if(!dx&&!dy){sel=null;draw();return}
  if(dx&&dy&&Math.abs(dx)!==Math.abs(dy)){sel=[x,y];draw();return}
  const L=Math.max(Math.abs(dx),Math.abs(dy)),ux=Math.sign(dx),uy=Math.sign(dy),ks=[];for(let i=0;i<L;i++)ks.push(sk(sx+ux*i,sy+uy*i,sx+ux*(i+1),sy+uy*(i+1)));
  const before=new Set(U);if(ks.every(q=>U.has(q)))ks.forEach(q=>U.delete(q));else ks.forEach(q=>U.add(q));hist.push(before);sel=[x,y];draw();tone(520,.05)};
 const t=document.createElement('div');t.className='tools';t.innerHTML='<button class="btn sub" data-a="u">↩ もどす</button><button class="btn sub" data-a="c">ぜんぶ けす</button><button class="btn" data-a="ok">できた！</button>';el.appendChild(t);
 t.onclick=e=>{const a=e.target.dataset.a;if(!a||fin)return;if(a==='u'&&hist.length){U=hist.pop();sel=null;draw()}if(a==='c'){hist.push(new Set(U));U=new Set();sel=null;draw()}
  if(a==='ok'){fin=true;sel=null;const ok=U.size===goal.size&&[...goal].every(q=>U.has(q));draw(ok?null:[...goal].filter(q=>!U.has(q)));done(ok,ok?'':'みどりの てんせんが たりない ところ')}}}}));

/* かさねる */
const MK=[['●','#e53935'],['▲','#1e88e5'],['■','#2fa36b'],['★','#f2a31f']];
const miniH=(G,arr,fn)=>`<div class="mini" style="grid-template-columns:repeat(${G},1fr);grid-template-rows:repeat(${G},1fr)">${arr.map(v=>fn?fn(v):`<span${v?` style="color:${MK[v-1][1]}"`:''}>${v?MK[v-1][0]:''}</span>`).join('')}</div>`;
const flipH=(G,a)=>a.map((_,i)=>a[Math.floor(i/G)*G+(G-1-i%G)]);
GEN.kasane=lv=>Array.from({length:5},()=>({render(el,done){
 const G=lv===3?4:3,k=lv===1?2:3+R(lv===3?2:1),pos=shuf([...Array(G*G).keys()]);
 const A=Array(G*G).fill(0),B=Array(G*G).fill(0);pos.slice(0,k).forEach(p=>A[p]=1+R(4));
 const flip=lv===3&&R(2);const free=pos.slice(k);
 const bPos=flip?free.filter(p=>A[flipH(G,[...Array(G*G).keys()])[p]]===0):free;
 shuf(bPos).slice(0,k).forEach(p=>B[p]=1+R(4));
 const Bu=flip?flipH(G,B):B,ans=A.map((v,i)=>v||Bu[i]);
 const key=a=>a.join(''),seen=new Set([key(ans)]),ds=[];
 const tryAdd=a=>{if(a&&!seen.has(key(a))){seen.add(key(a));ds.push(a)}};
 if(flip)tryAdd(A.map((v,i)=>v||B[i]));
 for(let g=0;ds.length<3&&g<60;g++){const c=ans.slice(),f=[...c.keys()].filter(i=>c[i]),e=[...c.keys()].filter(i=>!c[i]),t=R(3);
  if(t===0&&f.length){c[pick(f)]=0}else if(t===1&&f.length&&e.length){const a=pick(f),b=pick(e);c[b]=c[a];c[a]=0}else if(f.length){const a=pick(f);c[a]=c[a]%4+1}tryAdd(c)}
 qt(el,flip?'みぎの カードを よこに ひっくりかえして、ひだりの カードに かさねると どうなる？':'2まいの とうめいな カードを ぴったり かさねると どうなる？');
 add(el,`<div class="cards">${miniH(G,A)}＋${miniH(G,B)}${flip?'<span style="font-size:22px">↔️</span>':''}</div>`);
 const it=shuf([ans,...ds.slice(0,3)]);opts(el,it.map(a=>miniH(G,a)),it.indexOf(ans),done)}}));

/* くるっと */
const rot=(G,a)=>a.map((_,i)=>{const r=Math.floor(i/G),c=i%G;return a[(G-1-c)*G+r]});
const mirr=(G,a)=>flipH(G,a);
const rotN=(G,a,n)=>{for(let i=0;i<n;i++)a=rot(G,a);return a};
const pat=v=>`<span class="f${v}"></span>`;
GEN.kurutto=lv=>Array.from({length:5},()=>({render(el,done){
 const G=lv===3?4:3;let a,ks;
 for(let g=0;g<200;g++){a=Array(G*G).fill(0);const k=(lv===1?3:4)+R(2),p=sample([...Array(G*G).keys()],k);p.forEach(i=>a[i]=1);a[p[0]]=2;ks=new Set([0,1,2,3].flatMap(n=>[rotN(G,a,n).join(''),mirr(G,rotN(G,a,n)).join('')]));if(ks.size===8)break}
 const K=x=>x.join('');let ans,ds=[],q;
 if(lv===1){q='みほんと ぴったり おなじ ものは どれ？';ans=a;ds=[mirr(G,a),rotN(G,mirr(G,a),2)];const c=a.slice(),f=[...c.keys()].filter(i=>c[i]===1),e=[...c.keys()].filter(i=>!c[i]);c[pick(f)]=0;c[pick(e)]=1;ds.push(c)}
 else if(lv===2){q='まわすと みほんと おなじに なるのは どれ？（うらがえしは だめ）';ans=rotN(G,a,1+R(3));ds=sample([0,1,2,3],3).map(n=>rotN(G,mirr(G,a),n))}
 else{const n=pick([1,1,2]);q=n===1?'みほんを みぎに くるっと 1かい（よこに たおす）まわすと どれ？':'みほんを 2かい まわして さかさまに すると どれ？';ans=rotN(G,a,n);ds=[rotN(G,a,n===1?3:1),mirr(G,ans),rotN(G,mirr(G,a),pick([1,3]))]}
 const it=[ans];ds.forEach(d=>{if(!it.some(x=>K(x)===K(d)))it.push(d)});
 while(it.length<4){const d=rotN(G,R(2)?mirr(G,a):a,R(4));if(!it.some(x=>K(x)===K(d)))it.push(d)}
 const o=shuf(it.slice(0,4));qt(el,q);add(el,`<div class="lbl">みほん</div><div style="display:flex;justify-content:center">${miniH(G,a,pat)}</div>`);opts(el,o.map(x=>miniH(G,x,pat)),o.indexOf(ans),done)}}));

/* のはら（とき・しぜん） */
const SEQ=[['あさがおが そだつ じゅんばん',['🌱','🌿','🌺']],['にわとりが そだつ じゅんばん',['🥚','🐣','🐥','🐔']],['つきが まるく なっていく じゅんばん',['🌒','🌓','🌔','🌕']],['いちにちの じゅんばん（あさ から よる）',['🌅','☀️','🌇','🌙']],['きせつの じゅんばん（はる から）',['🌸','🍉','🍁','⛄']],['ごはんを つくって たべる じゅんばん',['🛒','🔪','🍳','🍽️']],['あめが ふって やむ じゅんばん',['☁️','🌧️','🌦️','🌈']],['ひとが おおきく なる じゅんばん',['👶','🧒','🧑','🧓']]];
const SEA={'はる':['🌸','🎎','🌷','🎏','🐝'],'なつ':['🍉','🎐','🌻','🎆','🎋'],'あき':['🍁','🌰','🎑','🍠','🍇'],'ふゆ':['⛄','🎍','🎄','🧤','🍊']},SN=Object.keys(SEA);
const GRP=[['たまごから うまれる どうぶつ',['🐔','🐢','🐸','🐍','🐟','🦆','🐊'],['🐶','🐱','🐘','🐮','🐷','🐴','🦁','🐰']],
 ['うみに すむ いきもの',['🐙','🐬','🐳','🦀','🦈','🦑'],['🐶','🐘','🦒','🐻','🐒','🐿️','🐮']],
 ['そらを とべる いきもの',['🐦','🦆','🦉','🦋','🐝'],['🐢','🐘','🐮','🐷','🐶','🐌']],
 ['あしが 6ぽんの むし',['🐜','🐝','🐞','🦋','🦗'],['🕷️','🐌','🦀','🐙']],
 ['くさや はっぱを たべる どうぶつ',['🐮','🐴','🐑','🦒','🐰','🐘'],['🦁','🐯','🦈','🐊']],
 ['つちの なかに できる やさい',['🥕','🥔','🍠','🧅'],['🍅','🍆','🌽','🍓','🥒']],
 ['きに なる くだもの',['🍎','🍊','🍑','🍐','🍋','🌰'],['🍓','🍉','🍈']],
 ['はなの なかま',['🌸','🌷','🌻','🌹','🌼'],['🍄','🌵','🥕','🍀']]];
const SK=[['はを みがく とき','🪥'],['かみを きる とき','✂️'],['ごはんを たべる とき','🥢'],['あめの ひに そとへ いく とき','☂️'],['からだを あらう とき','🧼'],['じを かく とき','✏️'],['ねる とき','🛏️'],['ごみを すてる とき','🗑️'],['くぎを うつ とき','🔨'],['ねつを はかる とき','🌡️'],['でんわを かける とき','📞'],['あさ おきる じかんを しりたい とき','⏰'],['ボタンを ぬいつける とき','🪡']];
const PR=[['🥢','🍚','おはし'],['✏️','📓','えんぴつ'],['🔑','🚪','かぎ'],['⚽','🥅','ボール'],['🧦','👟','くつした'],['🪥','🦷','はぶらし'],['🎣','🐟','つりざお']];
const BX=[['⭐','ほしの はこ','#f2a31f'],['🌙','つきの はこ','#7a5cd6'],['❤️','ハートの はこ','#e04848'],['🍀','クローバーの はこ','#2fa36b']];
const RU=[x=>x+1,x=>x+2,x=>x*2,x=>x-1];
const bbRow=(a,b,o,bx)=>`<div class="bb"><span>${o.repeat(a)}</span><em>→</em>${bx.map(x=>`<b style="background:${x[2]}">${x[0]}</b>`).join('<em>→</em>')}<em>→</em><span>${b===null?'❓':(o.repeat(b)||'なし')}</span></div>`;
GEN.nohara=lv=>Array.from({length:5},()=>({render(el,done){
 const t=pick(lv===1?['seq','kisetsu','bbox','dou','sho','seik']:['seq','kisetsu','bbox','bbox','dou','sho','seik','pair']);
 if(t==='seq'){const [q,s0]=pick(SEQ),sq=lv===1?s0.slice(0,3):s0,c=[sq,sq.slice().reverse()];let g=0;while(c.length<4&&g++<50){const x=shuf(sq);if(!c.some(y=>y.join('')===x.join('')))c.push(x)}const it=shuf(c);qt(el,`${q}は どれ？`);opts(el,it.map(x=>`<span class="seq">${x.join('→')}</span>`),it.indexOf(sq),done);return}
 if(t==='kisetsu'){const sty=lv===1?0:R(lv===2?2:3);
  if(sty===0){const s=pick(SN),ok=pick(SEA[s]),it=shuf([ok,...sample(SN.filter(x=>x!==s),lv===1?2:3).map(x=>pick(SEA[x]))]);qt(el,`${s}の ものは どれ？`);opts(el,it,it.indexOf(ok),done)}
  else if(sty===1){const i=R(4),n2=SN[(i+1)%4],ok=pick(SEA[n2]),it=shuf([ok,...SN.filter(x=>x!==n2).map(x=>pick(SEA[x]))]);qt(el,`${SN[i]}の つぎの きせつの ものは どれ？`);opts(el,it,it.indexOf(ok),done)}
  else{const s=pick(SN),ok=pick(SEA[pick(SN.filter(x=>x!==s))]),it=shuf([ok,...sample(SEA[s],3)]);qt(el,'ひとつだけ きせつが ちがう ものが あるよ。どれ？');opts(el,it,it.indexOf(ok),done)}return}
 if(t==='dou'||t==='sho'){const g=pick(t==='dou'?GRP.slice(0,5):GRP.slice(5)),neg=lv>1&&R(2);
  if(neg){const ok=pick(g[2]),it=shuf([ok,...sample(g[1],3)]);qt(el,`${g[0]}では ない ものは どれ？`);opts(el,it,it.indexOf(ok),done)}
  else{const ok=pick(g[1]),it=shuf([ok,...sample(g[2],lv===1?2:3)]);qt(el,`${g[0]}は どれ？`);opts(el,it,it.indexOf(ok),done)}return}
 if(t==='seik'){const k=pick(SK),it=shuf([k,...sample(SK.filter(x=>x!==k),lv===1?2:3)]);qt(el,`${k[0]}に つかう ものは どれ？`);opts(el,it.map(x=>x[1]),it.indexOf(k),done);return}
 if(t==='pair'){const k=pick(PR),it=shuf([k,...sample(PR.filter(x=>x!==k),3)]);qt(el,`${k[0]} と いっしょに つかう ものは どれ？`,`${k[2]}と いっしょに つかう ものは どれ？`);add(el,`<div class="big">${k[0]}</div>`);opts(el,it.map(x=>x[1]),it.indexOf(k),done);return}
 // ブラックボックス
 const o=pick(OBJ);let bx,ru,ex,x,y,g=0;const ok=v=>v>=1&&v<=10;
 do{bx=sample(BX,lv===1?1:2);ru=bx.map(()=>R(4));ex=bx.map((_,i)=>{const a=3+R(2);return [a,RU[ru[i]](a)]});x=1+R(lv===1?4:3);y=ru.reduce((v,r)=>RU[r](v),x)}while(g++<200&&!(ex.every(e=>ok(e[1]))&&ok(y)&&ru.reduce((v,r)=>{const z=RU[r](v);return v&&z>=1?z:0},x)));
 const rev=lv===3&&bx.length===2&&R(2);
 let sp=bx.map((b,i)=>`${b[1]}に ${o[1]}を ${ex[i][0]}こ いれると、${ex[i][1]}こに なって でてきました。`).join('');
 const q=rev?`${bx.map(b=>b[1]).join('と ')}を じゅんばんに とおったら、${o[1]}が ${y}こ でてきました。はじめに いれたのは なんこ？`:`${o[1]}を ${x}こ、${bx.map(b=>b[1]).join('と ')}に じゅんばんに いれると、なんこ でてくる？`;
 qt(el,'ふしぎな はこ。はこに いれると かずが かわるよ',sp+q);
 ex.forEach((e,i)=>add(el,bbRow(e[0],e[1],o[0],[bx[i]])));
 add(el,`<div class="lbl">では、これは？</div>`+(rev?`<div class="bb"><span>❓</span><em>→</em>${bx.map(b=>`<b style="background:${b[2]}">${b[0]}</b>`).join('<em>→</em>')}<em>→</em><span>${o[0].repeat(y)}</span></div>`:bbRow(x,null,o[0],bx)));
 numQ(el,rev?x:y,0,12,done)}}));

/* パズル（こうせい・ぶんかつ） */
const nb4=([r,c])=>[[r-1,c],[r+1,c],[r,c-1],[r,c+1]];
const ck=c=>c.join(',');
function growShape(G,n){const s=new Set([`${R(G)},${R(G)}`]);let g=0;while(s.size<n&&g++<600){const c=pick([...s]).split(',').map(Number),[a,b]=pick(nb4(c));if(a>=0&&b>=0&&a<G&&b<G)s.add(`${a},${b}`)}return [...s].map(x=>x.split(',').map(Number))}
function splitP(cells,k){const T=new Set(cells.map(ck));for(let t=0;t<120;t++){const own=new Map();sample(cells,k).forEach((s,i)=>own.set(ck(s),i));let g=0;while(own.size<cells.length&&g++<600){const i=R(k),fr=[];cells.filter(c=>own.get(ck(c))===i).forEach(c=>nb4(c).forEach(n=>{const q=ck(n);if(T.has(q)&&!own.has(q))fr.push(q)}));if(fr.length)own.set(pick(fr),i)}
 if(own.size<cells.length)continue;const ps=Array.from({length:k},(_,i)=>cells.filter(c=>own.get(ck(c))===i));if(ps.every(p=>p.length>=2))return ps}return null}
const normP=p=>{const r0=Math.min(...p.map(c=>c[0])),c0=Math.min(...p.map(c=>c[1]));return p.map(([r,c])=>[r-r0,c-c0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const pkey=p=>normP(p).map(ck).join(';');
function canTile(tg,ps){const T=new Set(tg.map(ck));if(ps.reduce((a,p)=>a+p.length,0)!==T.size)return false;const rec=(i,used)=>{if(i===ps.length)return true;const p=normP(ps[i]);for(const t of T){if(used.has(t))continue;const [tr,tc]=t.split(',').map(Number),dr=tr-p[0][0],dc=tc-p[0][1],ks=p.map(([r,c])=>`${r+dr},${c+dc}`);if(ks.every(q=>T.has(q)&&!used.has(q))){const u=new Set(used);ks.forEach(q=>u.add(q));if(rec(i+1,u))return true}}return false};return rec(0,new Set())}
function connP(p){const S=new Set(p.map(ck)),st=[p[0]],seen=new Set([ck(p[0])]);while(st.length){nb4(st.pop()).forEach(n=>{const q=ck(n);if(S.has(q)&&!seen.has(q)){seen.add(q);st.push(n)}})}return seen.size===p.length}
function mutP(p){for(let t=0;t<60;t++){const q=p.slice();q.splice(R(q.length),1);const fr=[];q.forEach(c=>nb4(c).forEach(n=>{if(!q.some(x=>x[0]===n[0]&&x[1]===n[1]))fr.push(n)}));if(!fr.length)continue;q.push(pick(fr));if(connP(q)&&pkey(q)!==pkey(p))return normP(q)}return null}
const PC=['#f2a31f','#2fa36b','#d6458a'];
function polyH(p,col,px,hi){const r0=Math.min(...p.map(c=>c[0])),c0=Math.min(...p.map(c=>c[1])),H=Math.max(...p.map(c=>c[0]))-r0+1,Wd=Math.max(...p.map(c=>c[1]))-c0+1,S=new Set(p.map(ck)),HI=new Set((hi||[]).map(ck));let h=`<span class="poly" style="grid-template-columns:repeat(${Wd},${px}px);grid-template-rows:repeat(${H},${px}px)">`;for(let r=0;r<H;r++)for(let c=0;c<Wd;c++){const q=(r+r0)+','+(c+c0);h+=S.has(q)?`<i style="background:${HI.has(q)?'#4a90d9':col}"></i>`:'<i style="visibility:hidden"></i>'}return h+'</span>'}
GEN.pazuru=lv=>Array.from({length:5},()=>({render(el,done){
 const G=lv===3?5:4,n=lv===1?4+R(2):lv===2?5+R(2):6+R(3),k=lv===3?3:2;let tg,ps=null;
 for(let t=0;t<80&&!ps;t++){tg=growShape(G,n);if(tg.length===n)ps=splitP(tg,k)}
 const bun=R(2),fixed=bun?[ps[0]]:[],vary=bun?ps.slice(1):ps,ds=[];let g=0;
 while(ds.length<3&&g++<150){const j=R(vary.length),m=mutP(vary[j]);if(!m)continue;const set=vary.map((p,i)=>i===j?m:normP(p));if(canTile(tg,[...fixed,...set]))continue;const kk=set.map(pkey).sort().join('|');if(ds.some(d=>d.k===kk))continue;ds.push({k:kk,set})}
 g=0;while(ds.length<3&&g++<200){const j=R(vary.length),m=normP(growShape(3,Math.max(2,vary[j].length+pick([-1,0,0,1]))));const set=vary.map((p,i)=>i===j?m:normP(p));if(canTile(tg,[...fixed,...set]))continue;const kk=set.map(pkey).sort().join('|');if(kk===vary.map(pkey).sort().join('|')||ds.some(d=>d.k===kk))continue;ds.push({k:kk,set})}
 const it=shuf([{set:vary.map(normP),ok:1},...ds]),show=set=>`<span class="pset">${set.map((p,i)=>polyH(p,PC[i+(bun?1:0)],lv===3?16:20)).join('')}</span>`;
 if(bun){qt(el,'あおい ところを とると、のこりの はいいろの ところは どれと おなじ かたち？（まわさないで そのまま）');add(el,`<div style="text-align:center">${polyH(tg,'#b9c3cc',lv===3?32:38,ps[0])}</div>`)}
 else{qt(el,'みほんの かたちを ぴったり つくれる ピースの くみあわせは どれ？（まわさないで そのまま）');add(el,`<div style="text-align:center">${polyH(tg,'#8a97a6',lv===3?32:38)}</div>`)}
 opts(el,it.map(x=>show(x.set)),it.findIndex(x=>x.ok),done)}}));

/* ちからだめし */
GEN.shiro=()=>{const g=['kazu','kotoba','basho','nohara','ten','kasane','kurutto','pazuru'].map(id=>[GEN[id](S.lv[id]||1)[0]]);const oh=GEN.ohanashi(1);g.push([oh[0],oh[1]]);return shuf(g).flat()};

/* すすめかた */
const SCR=['intro','map','play','result','album'];
const show=id=>{SCR.forEach(s=>$('#'+s).classList.toggle('on',s===id));scrollTo(0,0)};
let cur=null;
function startRound(id,intro){hush();const is=IS.find(x=>x.id===id),lv=intro?1:(S.lv[id]||1);let steps=GEN[id](lv);if(intro)steps=steps.slice(0,3);
 cur={is,lv,steps,i:0,ok:0,n:steps.filter(s=>!s.free).length,got:0,combo:0,res:[],intro,st0:S.stars};
 $('#pTitle').textContent=is.n+'  '+'★'.repeat(lv);show('play');nextStep()}
function dots(){$('#dots').innerHTML=Array.from({length:cur.n},(_,i)=>`<i class="${cur.res[i]===true?'ok':cur.res[i]===false?'ng':i===cur.res.length?'now':''}"></i>`).join('');$('#pStar').textContent=S.stars}
function nextStep(){const fb=$('#fb');fb.className='fb';if(cur.i>=cur.steps.length)return endRound();SID++;const st=cur.steps[cur.i],box=$('#q');box.innerHTML='';dots();
 st.render(box,(ok,why)=>{cur.i++;if(st.free)return nextStep();
  cur.res.push(ok);if(ok){cur.ok++;cur.combo++;S.stars++;cur.got++;sGood()}else{cur.combo=0;sBad()}
  let bonus='';if(ok&&cur.combo===3){S.stars++;cur.got++;bonus='<span class="t">れんぞく ボーナス ⭐+1</span>';cur.combo=0}
  save();dots();
  setTimeout(()=>{fb.innerHTML=ok?`<b>⭕</b><span class="t">${pick(['すごい！','やったね！','せいかい！','いいね！','ばっちり！'])} ⭐</span>${bonus}`:`<b style="color:var(--ng)">✖</b><span class="t">おしい！${why?' '+why:''}</span><button class="btn" id="nx">つぎへ ▶</button>`;fb.classList.add('on');
   if(ok){setTimeout(nextStep,1100)}else{$('#nx').onclick=()=>{hush();nextStep()}}},ok?250:700)})}
function grantStickers(){const got=[];if(!S.hatched)return got;const want=Math.min(ST.length,Math.floor(Math.max(0,S.stars-5)/STEP));while(S.st.length<want){const miss=ST.map((_,i)=>i).filter(i=>!S.st.includes(i));if(!miss.length)break;const i=pick(miss);S.st.push(i);got.push(ST[i])}return got}
function endRound(){hush();const id=cur.is.id;
 if(!cur.intro&&cur.n){const r=cur.ok/cur.n,lv=S.lv[id]||1;if(r>=.8&&lv<3)S.lv[id]=lv+1,cur.up=1;else if(r<.4&&lv>1)S.lv[id]=lv-1}
 let day='';if(S.day!==today()){S.days=(S.days||0)+1;S.day=today();if(!cur.intro){S.stars+=3;cur.got+=3;day=`<p>きょうも きてくれた！ ⭐+3（${S.days}にちめ）</p>`}}
 const sb=stage(cur.st0),sa=stage(S.stars);
 if(!S.hatched&&S.stars>=5){save();return hatch()}
 const stk=grantStickers();save();
 const box=$('#resBox');
 box.innerHTML=`<div class="pet">${pet(S.stars)}</div><h2>${cur.ok} / ${cur.n} もん せいかい！</h2><p>⭐ +${cur.got}</p>${day}${sa>sb?'<p>✨ へんしんした！ ✨</p>':''}${cur.up?`<p>${cur.is.n}が ★${S.lv[id]} に なったよ</p>`:''}${stk.length?`<div class="got">${stk.join(' ')}</div><p>シールを もらった！</p>`:''}${S.hatched?'':`<p>たまごが かえるまで あと ⭐${5-S.stars}</p>`}<div class="tools"><button class="btn" id="again">もう 1かい</button><button class="btn sub" id="tomap">しまへ もどる</button></div>`;
 if(sa>sb||stk.length)sFan();
 $('#again').onclick=()=>startRound(cur.intro?'basho':id);$('#tomap').onclick=()=>{S.seen=true;save();drawMap();show('map')};
 if(cur.intro){$('#again').textContent='ほかの しまも いってみる';S.seen=true;save()}
 show('result')}
function hatch(){S.seen=true;show('result');const box=$('#resBox');
 box.innerHTML=`<div class="pet" id="hp">${pet(4,true)}</div><h2 id="ht">……！？</h2>`;$('#hp').style.animation='wob .25s 8';
 setTimeout(()=>{S.hatched=true;save();sFan();$('#hp').style.animation='';$('#hp').innerHTML=pet(S.stars);$('#ht').textContent='うまれた！';
  box.insertAdjacentHTML('beforeend',`<p>この こに なまえを つけてあげよう</p><div class="names">${['もち','ぴよ','まる','ころ','ぽて','きら'].map(n=>`<button>${n}</button>`).join('')}</div><div class="names"><input id="nm" maxlength="8" placeholder="じぶんで かく"><button id="nmok">けってい</button></div>`);
  const set=n=>{n=(n||'').trim();if(!n)return;S.name=n;save();drawMap();show('map');setTimeout(()=>say(`${n}、よろしくね`),300)};
  box.querySelectorAll('.names button:not(#nmok)').forEach(b=>b.onclick=()=>set(b.textContent));$('#nmok').onclick=()=>set($('#nm').value)},1900)}
function drawMap(){
 const s=stage(S.stars),nx=TH[s+1];
 $('#pet').innerHTML=pet(S.stars);$('#petName').textContent=S.hatched?(S.name||'なまえ なし'):'ふしぎな たまご';
 $('#petMsg').textContent=!S.hatched?`ほしを あつめると うまれるよ。あと ⭐${5-S.stars}`:nx?`つぎの へんしんまで あと ⭐${nx-S.stars}`:'さいごの すがたに なった！ シールを ぜんぶ あつめよう';
 $('#petBar').style.width=(nx?Math.round((S.stars-TH[s])/(nx-TH[s])*100):100)+'%';
 $('#starN').textContent=S.stars;
 $('#stickN').textContent=S.hatched?`シール ${S.st.length}/${ST.length}・つぎまで ⭐${STEP-(Math.max(0,S.stars-5)%STEP)}`:'シール 🔒';
 const op=S.open||[];
 $('#isl').innerHTML=IS.map(is=>{const lock=S.stars<is.need,nw=!lock&&is.need>0&&!op.includes(is.id);return `<button class="is${lock?' lock':''}" style="--c:${is.c}" data-id="${is.id}"${lock?' aria-disabled="true"':''}>${nw?'<span class="new">NEW</span>':''}<span class="em">${lock?'🔒':is.e}</span><b>${lock?'？？？':is.n}</b><small>${lock?`⭐${is.need}で みつかる`:is.d}</small><span class="lv">${lock?'':'★'.repeat(S.lv[is.id]||1)+'☆'.repeat(3-(S.lv[is.id]||1))}</span></button>`}).join('');
 $('#plist').innerHTML=IS.map(is=>`<li>${is.n}：${is.p}</li>`).join('')}
$('#isl').onclick=e=>{const b=e.target.closest('.is');if(!b)return;const is=IS.find(x=>x.id===b.dataset.id);if(S.stars<is.need){tone(180,.15);return}S.open=[...new Set([...(S.open||[]),is.id])];save();startRound(is.id)};
$('#backBtn').onclick=()=>{SID++;hush();drawMap();show('map')};
$('#albumBtn').onclick=()=>{$('#albT').textContent=S.hatched?`${S.st.length} / ${ST.length} まい。⭐を ${STEP}こ あつめる ごとに 1まい もらえるよ`:'たまごが かえると シールが もらえるように なるよ';$('#alb').innerHTML=ST.map((x,i)=>S.st.includes(i)?`<div class="has">${x}</div>`:`<div>？</div>`).join('');show('album')};
$('#albBack').onclick=()=>show('map');
$('#resetBtn').onclick=()=>{$('#resetAsk').innerHTML='ほんとうに けしますか？ <button class="btn" id="rsy" style="font-size:14px;min-height:40px;padding:4px 14px;background:var(--ng)">けす</button>';$('#rsy').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};

/* はじまり */
$('#eggSvg').innerHTML=`<svg class="egg" viewBox="0 0 120 140">${pet(0).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
const IT=['あっ、うごいた！','このたまご、⭐を あつめると うまれるみたい。','ちかくの しまで ⭐を さがしてみよう！'];let ii=0;
setTimeout(()=>{if($('#introT').textContent==='……')$('#introT').textContent='（たまごを タッチ）'},2500);
$('#eggBtn').onclick=()=>{const e=$('#eggSvg svg');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');tone(440+ii*120,.12);if(ii<IT.length){$('#introT').textContent=IT[ii];say(IT[ii]);ii++}if(ii>=IT.length)$('#introGo').style.display='inline-block'};
$('#introGo').onclick=()=>startRound('kazu',true);
if(S.seen){drawMap();show('map')}else show('intro');
}
