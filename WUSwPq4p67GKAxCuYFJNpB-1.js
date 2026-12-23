
{
const $=(s,r=document)=>r.querySelector(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pop=n=>n.toString(2).split('1').length-1;
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
let S={};try{S=JSON.parse(localStorage.getItem('kt-stars')||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem('kt-stars',JSON.stringify(S))}catch(e){}};
let cleanup=null,curId=0;
const updStars=()=>{$('#gstars').textContent=stars(S[curId]||0)};
function award(n){if(n>(S[curId]||0)){S[curId]=n;save()}updStars()}
const result=(ok,n,s)=>`<div class="res"><div class="big">${ok} / ${n} もん せいかい</div><div class="st">${stars(s)}</div><p>${s===3?'ぜんもん せいかい！ すごい！':'ぜんもん せいかいで ★3つ！'}</p><button class="btn pri" id="ag">もういちど</button></div>`;

/* ---------- 1F つみき バランス ---------- */
function g1(el){
 el.innerHTML=`<p class="tip">うごいている つみきを <b>タッチ</b>で おとそう。<br>うえに のっている つみき ぜんぶの まんなか（<b>じゅうしん</b>）が、したの つみきから はみでると たおれるよ。<b>12だん</b>で クリア！</p>
 <div class="row"><span class="big" id="sc">0 だん</span><button class="btn" id="cb">じゅうしんを みる：OFF</button><button class="btn" id="rs">さいしょから</button></div>
 <div class="cvw"><canvas id="cv"></canvas></div><div class="msg" id="ms"></div>`;
 const cv=$('#cv',el),ctx=cv.getContext('2d'),W=400,BW=110,BH=34,BASE=170,GOAL=12,COL=['#e8742b','#2f6fd6','#2b9650','#d8452f','#f2a31f','#7c5cd6'];
 let bl,cur,dir,sp,st,fall,cam,showC=false,raf,sc=1,VH=500;
 function size(){const cw=Math.min(cv.parentElement.clientWidth,520),ch=Math.round(Math.min(cw*1.2,innerHeight*0.6)),d=devicePixelRatio||1;cv.width=cw*d;cv.height=ch*d;cv.style.width=cw+'px';cv.style.height=ch+'px';sc=cw/W*d;VH=ch*d/sc}
 function reset(){bl=[{x:200,w:BASE}];cur=BW/2;dir=1;sp=2.2;st='play';fall=null;cam=0;$('#sc',el).textContent='0 だん';$('#ms',el).innerHTML=''}
 const sy=y=>VH-30-(y-cam);
 function com(k){let s=0,n=0;for(let i=k+1;i<bl.length;i++){s+=bl[i].x;n++}return s/n}
 function drop(){if(st!=='play')return;bl.push({x:cur,w:BW});const n=bl.length-1;
  for(let k=bl.length-2;k>=0;k--){const c=com(k),b=bl[k];if(Math.abs(c-b.x)>b.w/2){const s=c>b.x?1:-1;fall={k,px:b.x+s*b.w/2,py:(k+1)*BH,s,a:0,v:0.01};st='fall';end(n-1,true);return}}
  $('#sc',el).textContent=n+' だん';if(n>=GOAL){st='win';end(n,false);return}
  sp=Math.min(sp+0.28,7);cur=BW/2+Math.random()*(W-BW)}
 function end(n,fell){const s=n>=GOAL?3:n>=8?2:n>=4?1:0;if(s)award(s);
  setTimeout(()=>{$('#ms',el).innerHTML=(fell?`<b>たおれちゃった！</b> ${n} だん。`:`<b>クリア！ ${n} だん つめたよ！</b>`)+` ${stars(s)}<br><small>${fell?'じゅうしんが したの つみきの そとに でると たおれるよ。「じゅうしんを みる」で たしかめてみよう。':'ほんものの たてものも、じゅうしんが ささえの なかに おさまるように つくるんだ。'}</small><br><button class="btn pri" id="ag">もういちど</button>`;$('#ag',el).onclick=reset},fell?900:200)}
 function rect(b,i){ctx.fillStyle=i===0?'#8a7a5c':COL[(i-1)%COL.length];const x=b.x-b.w/2,y=sy((i+1)*BH);ctx.fillRect(x,y,b.w,BH-2);ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x,y,b.w,5)}
 function draw(){ctx.setTransform(sc,0,0,sc,0,0);const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#9fd4ff');g.addColorStop(1,'#eef8ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,VH);
  ctx.fillStyle='#7cb85a';ctx.fillRect(0,sy(0),W,VH);
  const gy=sy((GOAL+1)*BH);ctx.strokeStyle='#e8742b';ctx.setLineDash([8,6]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#e8742b';ctx.font='bold 14px sans-serif';ctx.fillText('ゴール 12だん',8,gy-6);
  const lim=fall?fall.k+1:bl.length;for(let i=0;i<lim;i++)rect(bl[i],i);
  if(fall){ctx.save();ctx.translate(fall.px,sy(fall.py));ctx.rotate(fall.s*fall.a);ctx.translate(-fall.px,-sy(fall.py));for(let i=lim;i<bl.length;i++)rect(bl[i],i);ctx.restore()}
  if(showC&&!fall)for(let k=0;k<bl.length-1;k++){const c=com(k),b=bl[k],ok=Math.abs(c-b.x)<=b.w/2,y=sy((k+1)*BH);ctx.strokeStyle=ctx.fillStyle=ok?'#1d7a3e':'#d8452f';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(c,y-8);ctx.lineTo(c,y+BH);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(c,y,5,0,7);ctx.fill()}
  if(st==='play'){ctx.globalAlpha=.85;rect({x:cur,w:BW},bl.length);ctx.globalAlpha=1}}
 function frame(){if(st==='play'){cur+=sp*dir;if(cur>W-BW/2){cur=W-BW/2;dir=-1}if(cur<BW/2){cur=BW/2;dir=1}}
  if(st==='fall'&&fall.a<1.5){fall.v+=0.006;fall.a+=fall.v}
  const tgt=Math.max(0,(bl.length+2)*BH-VH*0.65);cam+=(tgt-cam)*0.1;draw();raf=requestAnimationFrame(frame)}
 const tap=e=>{e.preventDefault();drop()};
 cv.addEventListener('pointerdown',tap);
 $('#cb',el).onclick=()=>{showC=!showC;$('#cb',el).textContent='じゅうしんを みる：'+(showC?'ON':'OFF')};
 $('#rs',el).onclick=reset;addEventListener('resize',size);size();reset();frame();
 return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size)}
}

/* ---------- 2F まどり パズル ---------- */
function g2(el){
 const RM={L:['リビング','#f6c453',6],K:['キッチン','#f28b54',2],B:['しんしつ','#8fb3f0',4],F:['おふろ','#5cc6d0',2],T:['トイレ','#c3a8f5',1],G:['げんかん','#9fd27a',1],H:['ろうか','#d9cdb4',2]};
 const C=6,RW=5,base=['L','K','B','F','T','G'];
 const MS=[{t:'はじめての いえ',r:base,x:[]},{t:'ひあたりの いい いえ',r:base,x:['Ls','Bs','Gn']},{t:'しずかな いえ',r:[...base,'H'],x:['BG','TL','HL']}];
 let mi=0,g=Array(C*RW).fill(null),sel='L',paint=false,done=+(S['2m']||0);
 const nb=i=>{const r=i/C|0,c=i%C,o=[];if(r>0)o.push(i-C);if(r<RW-1)o.push(i+C);if(c>0)o.push(i-1);if(c<C-1)o.push(i+1);return o};
 const cells=t=>g.map((v,i)=>v===t?i:-1).filter(i=>i>=0);
 const adj=(a,b)=>cells(a).some(i=>nb(i).some(j=>g[j]===b));
 const edge=i=>{const r=i/C|0,c=i%C;return r===0||r===RW-1||c===0||c===C-1};
 function conn(t){const cs=cells(t);if(!cs.length)return true;const seen=new Set([cs[0]]),q=[cs[0]];while(q.length){const i=q.pop();for(const j of nb(i))if(g[j]===t&&!seen.has(j)){seen.add(j);q.push(j)}}return seen.size===cs.length}
 function reach(){const st=cells('G');if(!st.length)return false;const seen=new Set(st),q=[...st];while(q.length){const i=q.pop();for(const j of nb(i))if(g[j]&&!seen.has(j)){seen.add(j);q.push(j)}}return g.filter(Boolean).length===seen.size}
 function checks(){const m=MS[mi],L=[['へやを ぜんぶ おく（マスの かず）',m.r.every(k=>cells(k).length>=RM[k][2])],['どの へやも ひとつながり',m.r.every(conn)],['げんかんは いえの そとがわ（ふち）',cells('G').some(edge)],['リビングと キッチンが となり',adj('L','K')],['おふろと トイレが となり',adj('F','T')],['げんかんから ぜんぶの へやに いける',reach()]];
  const south=t=>cells(t).some(i=>(i/C|0)===RW-1);
  for(const x of m.x){
   if(x==='Ls')L.push(['リビングは みなみ（いちばん した）に めんする',south('L')]);
   if(x==='Bs')L.push(['しんしつも みなみに めんする',south('B')]);
   if(x==='Gn')L.push(['げんかんは きた（いちばん うえ）',cells('G').some(i=>i<C)]);
   if(x==='BG')L.push(['しんしつは げんかんの となりに しない（しずかに）',cells('B').length>0&&!adj('B','G')]);
   if(x==='TL')L.push(['トイレは リビングの となりに しない',cells('T').length>0&&!adj('T','L')]);
   if(x==='HL')L.push(['ろうかで げんかんと しんしつを つなぐ',adj('H','G')&&adj('H','B')])}
  return L}
 function build(){const m=MS[mi];
  el.innerHTML=`<div class="tabs">${MS.map((x,i)=>`<button class="btn tab ${i===mi?'on':''}" data-i="${i}">${done>>i&1?'⭐ ':''}${i+1}. ${x.t}</button>`).join('')}</div>
  <p class="tip">へやを えらんで、マスを なぞって ぬろう。1マス ＝ だいたい たたみ 1まい。あいた マスは にわ だよ。</p>
  <div class="madori"><div><div class="dir">きた ⬆</div><div class="grid" id="gd" style="--c:${C}">${g.map((v,i)=>`<div class="cell" data-i="${i}"></div>`).join('')}</div><div class="dir">みなみ ☀️</div></div>
  <div><div class="pal" id="pl"></div><ul class="chk" id="ck"></ul><div class="msg" id="ms"></div><button class="btn" id="clr">ぜんぶ けす</button></div></div>`;
  el.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{mi=+b.dataset.i;g.fill(null);sel='L';build()});
  $('#clr',el).onclick=()=>{g.fill(null);refresh()};
  const gd=$('#gd',el);
  const at=e=>{const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest('.cell');if(c&&gd.contains(c)){const i=+c.dataset.i,v=sel==='E'?null:sel;if(g[i]!==v){g[i]=v;refresh()}}};
  gd.onpointerdown=e=>{e.preventDefault();paint=true;at(e)};gd.onpointermove=e=>{if(paint)at(e)};
  refresh()}
 function refresh(){const m=MS[mi];
  el.querySelectorAll('.cell').forEach(c=>{const i=+c.dataset.i,v=g[i];c.style.background=v?RM[v][1]:'';c.textContent=v&&cells(v)[0]===i?RM[v][0]:''});
  $('#pl',el).innerHTML=[...m.r,'E'].map(k=>k==='E'?`<button class="btn pb ${sel==='E'?'on':''}" data-k="E">🧽 けす</button>`:`<button class="btn pb ${sel===k?'on':''}" data-k="${k}" style="--rc:${RM[k][1]}"><i></i>${RM[k][0]} <small>${cells(k).length}/${RM[k][2]}</small></button>`).join('');
  el.querySelectorAll('.pb').forEach(b=>b.onclick=()=>{sel=b.dataset.k;refresh()});
  const L=checks();$('#ck',el).innerHTML=L.map(([t,o])=>`<li class="${o?'ok':''}">${o?'✅':'⬜'} ${t}</li>`).join('');
  const ms=$('#ms',el);
  if(L.every(x=>x[1])){if(!(done>>mi&1)){done|=1<<mi;S['2m']=done;save();award(pop(done))}
   ms.innerHTML=`<b>すてきな いえが できた！ 🎉</b><br><small>けんちくしは、くらす ひとの ねがいを ぜんぶ かなえる まどりを かんがえるんだ。</small>${mi<MS.length-1?'<br><button class="btn pri" id="nx">つぎの もんだいへ</button>':''}`;
   const nx=$('#nx',el);if(nx)nx.onclick=()=>{mi++;g.fill(null);sel='L';build()}}
  else ms.innerHTML=''}
 const up=()=>{paint=false};addEventListener('pointerup',up);build();
 return()=>removeEventListener('pointerup',up)
}

/* ---------- 3F ひろさ はかせ ---------- */
function g3(el){
 let i,ok,qs,inp,answered;
 function gen(t){
  if(t==='ra'){const w=R(2,6),h=R(2,4);return{t,w,h,a:w*h,q:'この へやの ひろさは なん㎡？',ex:`たて ${h}m × よこ ${w}m ＝ ${w*h}㎡。マスを かぞえても わかるね。`}}
  if(t==='la'){const W=R(4,7),H=R(3,5),cw=R(1,W-2),ch=R(1,H-2);return{t,W,H,cw,ch,a:W*H-cw*ch,q:'Lじの へやの ひろさは なん㎡？',ex:`おおきい ながしかく ${H}×${W}＝${W*H} から、かけた ところ ${ch}×${cw}＝${cw*ch} を ひいて ${W*H-cw*ch}㎡。`}}
  if(t==='rl'){const w=R(5,12),h=R(4,9);return{t,w,h,a:w*h,q:'この へやの ひろさは なん㎡？',ex:`たて × よこ ＝ ${h} × ${w} ＝ ${w*h}㎡。`}}
  const W=R(5,10),H=R(4,8),cw=R(2,W-2),ch=R(2,H-2);return{t,W,H,cw,ch,a:2*(W+H),q:'この へやの まわりの ながさは なんm？',ex:`へこんだ かどを そとに おしだすと、${H}m × ${W}m の ながしかくと おなじ まわり。(${H}＋${W})×2 ＝ ${2*(W+H)}m。`}}
 function svg(q){const rc=q.t==='ra'||q.t==='rl',W=rc?q.w:q.W,H=rc?q.h:q.H,u=Math.min(40,300/Math.max(W,H)),p=36,vw=W*u+p*2,vh=H*u+p*2;
  const pts=rc?[[0,0],[W,0],[W,H],[0,H]]:[[0,0],[W-q.cw,0],[W-q.cw,q.ch],[W,q.ch],[W,H],[0,H]];
  const P=pts.map(([x,y])=>`${p+x*u},${p+y*u}`).join(' '),grid=q.t==='ra'||q.t==='la',id='c'+Math.random().toString(36).slice(2,8);
  let gl='',lab='';
  if(grid){for(let x=1;x<W;x++)gl+=`<line x1="${p+x*u}" y1="${p}" x2="${p+x*u}" y2="${p+H*u}"/>`;for(let y=1;y<H;y++)gl+=`<line x1="${p}" y1="${p+y*u}" x2="${p+W*u}" y2="${p+y*u}"/>`}
  else pts.forEach((a,k)=>{const b=pts[(k+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.abs(dx)+Math.abs(dy),nx=Math.sign(dy),ny=-Math.sign(dx);lab+=`<text x="${p+(a[0]+b[0])/2*u+nx*18}" y="${p+(a[1]+b[1])/2*u+ny*16+5}" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${len}m</text>`});
  return`<svg class="room" viewBox="0 0 ${vw} ${vh}"><defs><clipPath id="${id}"><polygon points="${P}"/></clipPath></defs><polygon points="${P}" fill="#fde9c8"/><g clip-path="url(#${id})" stroke="#c9a46a" stroke-width="1.5">${gl}</g><polygon points="${P}" fill="none" stroke="#7a5a2a" stroke-width="5" stroke-linejoin="round"/>${lab}</svg>`}
 function start(){qs=[...Array(10)].map((_,k)=>gen(k<3?'ra':k<6?'la':k<8?'rl':'lp'));i=0;ok=0;show()}
 function show(){const q=qs[i];inp='';answered=false;
  el.innerHTML=`<div class="qhead">${i+1} / 10　せいかい ${ok}</div><div class="qq">${q.q}${q.t==='ra'||q.t==='la'?'<small>1マス ＝ 1m × 1m ＝ 1㎡</small>':''}</div>${svg(q)}
  <div class="ansbox"><span id="iv">？</span> ${q.t==='lp'?'m':'㎡'}</div><div class="kp">${[7,8,9,4,5,6,1,2,3,'けす',0,'OK'].map(k=>`<button class="btn key ${k==='OK'?'pri':''}" data-k="${k}">${k}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  el.querySelectorAll('.key').forEach(b=>b.onclick=()=>key(b.dataset.k))}
 function key(k){if(answered)return;if(k==='けす')inp=inp.slice(0,-1);else if(k==='OK'){if(inp)judge();return}else if(inp.length<4)inp+=k;$('#iv',el).textContent=inp||'？'}
 function judge(){answered=true;const q=qs[i],r=+inp===q.a;if(r)ok++;
  $('#fb',el).innerHTML=`<b>${r?'⭕ せいかい！':`❌ こたえは ${q.a}${q.t==='lp'?'m':'㎡'}`}</b><br><small>${q.ex}</small><br><button class="btn pri" id="nx">${i<9?'つぎへ':'けっかを みる'}</button>`;
  $('#nx',el).onclick=()=>{i++;if(i<10)show();else{const s=ok===10?3:ok>=7?2:ok>=4?1:0;if(s)award(s);el.innerHTML=result(ok,10,s);$('#ag',el).onclick=start}}}
 start()
}

/* ---------- 4F じしんに まけない いえ ---------- */
function g4(el){
 const LV=[{nb:4,need:[3,2],win:[[],[]]},{nb:4,need:[3,2],win:[[1],[2]]},{nb:5,need:[3,3],win:[[0,2],[4]]}];
 let li=0,br,amp,shaking=false,raf,done=+(S['4m']||0);
 function evalF(f){const L=LV[li],b=br[f],mid=(L.nb-1)/2;let n=0,l=0,r=0;b.forEach((v,i)=>{if(v){n++;if(i<mid)l++;else if(i>mid)r++}});return{n,need:L.need[f],cnt:n>=L.need[f],bal:l>=1&&r>=1&&Math.abs(l-r)<=1,l,r}}
 function init(){const L=LV[li];br=L.need.map(()=>Array(L.nb).fill(false));amp=L.need.map(()=>0);build()}
 function build(){
  el.innerHTML=`<div class="tabs">${LV.map((x,i)=>`<button class="btn tab ${i===li?'on':''}" data-i="${i}">${done>>i&1?'⭐ ':''}レベル ${i+1}</button>`).join('')}</div>
  <p class="tip">かべを タッチすると <b>すじかい（✕の ななめの ほね）</b>が はいるよ。さんかくの かたちは よこから おされても つぶれにくい！<br>・<b>したの かいほど</b> うえの おもさを ささえるので、たくさん ひつよう<br>・<b>ひだりと みぎに バランスよく</b> いれないと、ねじれて しまう<br>・まど（あおい かべ）には すじかいを いれられない</p>
  <div class="need" id="nd"></div><div class="cvw"><svg id="fr" viewBox="0 0 400 300"></svg></div>
  <div class="row"><button class="btn pri" id="go">🫨 じしん スタート！</button><button class="btn" id="rs">やりなおす</button></div><div class="msg" id="ms"></div>`;
  el.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{if(shaking)return;li=+b.dataset.i;init()});
  $('#go',el).onclick=shake;$('#rs',el).onclick=()=>{if(!shaking)init()};
  $('#fr',el).onclick=e=>{const p=e.target.closest('.bay');if(!p||shaking)return;const f=+p.dataset.f,b=+p.dataset.b;
   if(LV[li].win[f].includes(b)){$('#ms',el).innerHTML='ここは まどが ほしい ばしょ。ほかの かべに いれよう！';return}
   br[f][b]=!br[f][b];amp=amp.map(()=>0);$('#ms',el).innerHTML='';draw();need()};
  draw();need()}
 function need(){$('#nd',el).innerHTML=LV[li].need.map((_,f)=>{const e=evalF(f);return`<span>${e.cnt&&e.bal?'✅':'⬜'} ${f+1}かい：すじかい ${e.n} / ${e.need}ほん いじょう（ひだり ${e.l}・みぎ ${e.r}）</span>`}).reverse().join('')}
 function draw(off){const L=LV[li],nf=L.need.length,gy=270,fh=105,x0=34,bw=336/L.nb;off=off||amp.map(()=>0);
  const cum=[0];for(let f=0;f<nf;f++)cum.push(cum[f]+off[f]);
  let s=`<rect x="0" y="${gy}" width="400" height="30" fill="#7cb85a"/>`;
  for(let f=0;f<nf;f++){const yb=gy-f*fh,yt=yb-fh,ob=cum[f],ot=cum[f+1],bad=amp[f]>10;
   for(let b=0;b<L.nb;b++){const xl=x0+b*bw,P=(u,v)=>{const bx=xl+ob+bw*u,tx=xl+ot+bw*u;return[(bx+(tx-bx)*v).toFixed(1),(yb+(yt-yb)*v).toFixed(1)]};
    const pts=[P(0,0),P(1,0),P(1,1),P(0,1)].map(p=>p.join(',')).join(' '),win=L.win[f].includes(b);
    s+=`<polygon class="bay" data-f="${f}" data-b="${b}" points="${pts}" fill="${win?'#d7ecfb':bad?'#f6cfc4':'#f7ecd6'}" stroke="#7a5a2a" stroke-width="4" stroke-linejoin="round" style="cursor:pointer"/>`;
    if(win)s+=`<polygon points="${[P(.2,.3),P(.8,.3),P(.8,.75),P(.2,.75)].map(p=>p.join(',')).join(' ')}" fill="#9fd3f5" stroke="#4a8ac0" stroke-width="3" pointer-events="none"/>`;
    if(br[f][b]){const a=P(0,0),c=P(1,1),d=P(1,0),e=P(0,1);s+=`<g stroke="#a0522d" stroke-width="7" stroke-linecap="round" pointer-events="none"><line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}"/><line x1="${d[0]}" y1="${d[1]}" x2="${e[0]}" y2="${e[1]}"/></g>`}}
   s+=`<text x="4" y="${yb-fh/2+5}" font-size="15" font-weight="800" fill="currentColor">${f+1}F</text>`}
  const yt=gy-nf*fh,o=cum[nf];s+=`<polygon points="${x0-12+o},${yt} ${x0+348+o},${yt} ${200+o},${yt-44}" fill="#c0503a"/>`;
  $('#fr',el).setAttribute('viewBox',`0 ${yt-50} 400 ${300-yt+50}`);$('#fr',el).innerHTML=s}
 function shake(){if(shaking)return;shaking=true;$('#ms',el).innerHTML='';const ev=LV[li].need.map((_,f)=>evalF(f));
  amp=ev.map(e=>(e.cnt?0:10+8*(e.need-e.n))+(e.bal?0:12)+3);let t=0;
  const step=()=>{t++;draw(amp.map((a,f)=>a*Math.sin(t*0.45+f*0.4)));if(t<90)raf=requestAnimationFrame(step);else{shaking=false;draw();judge(ev)}};step()}
 function judge(ev){const ok=ev.every(e=>e.cnt&&e.bal);
  if(ok&&!(done>>li&1)){done|=1<<li;S['4m']=done;save()}if(ok)award(pop(done));
  $('#ms',el).innerHTML=`<b>${ok?'じしんに まけなかった！ 🎉':'ぐらぐら…'}</b><br>${ev.map((e,f)=>`${f+1}かい：${e.cnt&&e.bal?'✅ だいじょうぶ':!e.cnt?'❌ すじかいが たりない':'❌ ひだりと みぎの バランスが わるい（ねじれる）'}`).reverse().join('<br>')}${ok&&li<LV.length-1?'<br><button class="btn pri" id="nx">つぎの レベルへ</button>':''}`;
  const nx=$('#nx',el);if(nx)nx.onclick=()=>{li++;init()}}
 init();return()=>cancelAnimationFrame(raf)
}

/* ---------- 5F ひかげ チェック ---------- */
function g5(el){
 const D=[10,16,24,34,42],RT={w:1/Math.tan(31*Math.PI/180),s:1/Math.tan(78*Math.PI/180)};
 let li=0,fl=1,se='w',okc=0,judged=false;
 function build(){judged=false;
  el.innerHTML=`<p class="tip">たかい ビルを たてると、きたがわに かげが できるよ。おとなりの にわが <b>ふゆの おひる</b>に ひかげに ならない、<b>いちばん たかい</b> ビルに しよう（1かい ＝ 3m）。</p>
  <div class="row"><span class="big">もんだい ${li+1} / ${D.length}</span><span>おとなりの にわまで <b>${D[li]}m</b></span></div>
  <div class="cvw"><svg id="sv" viewBox="0 0 400 262" style="width:100%;max-width:560px;height:auto;border-radius:16px"></svg></div>
  <div class="row" style="margin-top:10px"><button class="btn key" id="mn">−</button><input type="range" id="rg" min="1" max="10" value="${fl}" aria-label="かいすう"><button class="btn key" id="pl">＋</button><span class="big" id="fv"></span></div>
  <div class="row sea"><span>きせつ：</span><button class="btn ${se==='w'?'on':''}" data-s="w">⛄ ふゆ</button><button class="btn ${se==='s'?'on':''}" data-s="s">🌻 なつ</button><button class="btn pri" id="ok">これで けってい！</button></div>
  <div class="msg" id="ms"></div>`;
  const set=v=>{if(judged)return;fl=Math.max(1,Math.min(10,v));$('#rg',el).value=fl;draw()};
  $('#rg',el).oninput=e=>set(+e.target.value);$('#mn',el).onclick=()=>set(fl-1);$('#pl',el).onclick=()=>set(fl+1);
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{se=b.dataset.s;el.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===b));draw()});
  $('#ok',el).onclick=judge;draw()}
 function draw(){const d=D[li],k=6.3,gy=226,bx=14,bw=30,h=fl*3,L=h*RT[se],nx=bx+bw,top=gy-h*k,tip=nx+L*k,gx=nx+d*k,sunny=L<=d;
  const dx=nx-tip,dy=top-gy,m=Math.hypot(dx,dy),sx=nx+dx/m*Math.min(70,top-10),sy=top+dy/m*Math.min(70,top-10);
  let s=`<rect width="400" height="${gy}" fill="${se==='w'?'#d6e8f7':'#c4ecff'}"/><rect y="${gy}" width="400" height="40" fill="#8bc46b"/>`;
  s+=`<polygon points="${nx},${top} ${tip},${gy} ${nx},${gy}" fill="rgba(30,40,80,.16)"/><rect x="${nx}" y="${gy}" width="${L*k}" height="9" fill="rgba(20,30,60,.45)"/>`;
  s+=`<rect x="${gx}" y="${gy-6}" width="44" height="6" fill="${sunny?'#ffe27a':'#5b7a4a'}"/><text x="${gx+22}" y="${gy-12}" text-anchor="middle" font-size="12" font-weight="800" fill="#2a2416">にわ</text>`;
  s+=`<rect x="${gx+46}" y="${gy-26}" width="30" height="26" fill="#f2e3c4" stroke="#7a5a2a" stroke-width="2"/><polygon points="${gx+42},${gy-26} ${gx+80},${gy-26} ${gx+61},${gy-42}" fill="#c0503a"/>`;
  s+=`<line x1="${sx}" y1="${sy}" x2="${tip}" y2="${gy}" stroke="#f2a31f" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${sx}" cy="${sy}" r="13" fill="#ffcc33"/>`;
  s+=`<rect x="${bx}" y="${top}" width="${bw}" height="${h*k}" fill="#8e9db2" stroke="#4d5a6d" stroke-width="2"/>`;
  for(let f=1;f<fl;f++)s+=`<line x1="${bx}" y1="${gy-f*3*k}" x2="${bx+bw}" y2="${gy-f*3*k}" stroke="#4d5a6d"/>`;
  s+=`<text x="8" y="18" font-size="13" font-weight="800" fill="#2a2416">← みなみ</text><text x="392" y="18" text-anchor="end" font-size="13" font-weight="800" fill="#2a2416">きた →</text>`;
  s+=`<line x1="${nx}" y1="${gy+24}" x2="${gx}" y2="${gy+24}" stroke="#2a2416" stroke-width="1.5"/><text x="${(nx+gx)/2}" y="${gy+20}" text-anchor="middle" font-size="12" font-weight="800" fill="#2a2416">${d}m</text>`;
  s+=`<text x="${Math.min(tip,330)}" y="${gy+36}" text-anchor="middle" font-size="12" fill="#2a2416">かげ ${L.toFixed(1)}m</text>`;
  $('#sv',el).innerHTML=s;$('#fv',el).textContent=`${fl}かい（${h}m）`}
 function judge(){if(judged)return;judged=true;const d=D[li],Lw=fl*3*RT.w,mx=Math.floor(d/(3*RT.w)),r=fl===mx;if(r)okc++;
  if(se!=='w'){se='w';el.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x.dataset.s==='w'));draw()}
  const head=r?'⭕ ぴったり！ いちばん たかい ビルだ！':Lw>d?`❌ おとなりの にわが ひかげに なっちゃう。こたえは ${mx}かい。`:`△ ひかげには ならないけど、${mx}かい まで たかく できたよ。`;
  $('#ms',el).innerHTML=`<b>${head}</b><br><small>ふゆの おひる、たいようの たかさは やく31°で、かげは たかさの やく1.7ばい。${fl}かい（${fl*3}m）の かげは ${Lw.toFixed(1)}m。なつは たいようが たかい（やく78°）ので かげは みじかいよ。</small><br><button class="btn pri" id="nx">${li<D.length-1?'つぎの もんだい':'けっかを みる'}</button>`;
  $('#nx',el).onclick=()=>{li++;fl=1;if(li<D.length)build();else{const s=okc===5?3:okc>=3?2:okc>=1?1:0;if(s)award(s);el.innerHTML=result(okc,5,s);$('#ag',el).onclick=()=>{li=0;okc=0;fl=1;build()}}}}
 build()
}

/* ---------- クイズ エンジン（6F・7F） ---------- */
function quiz(el,make){let qs,i,ok,done;
 function start(){qs=make();i=0;ok=0;show()}
 function show(){const q=qs[i];done=false;
  el.innerHTML=`<div class="qhead">${i+1} / ${qs.length}　せいかい ${ok}</div><div class="qq">${q.q}</div>${q.fig||''}<div class="chs">${shuffle(q.c).map(c=>`<button class="btn ch">${c}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  el.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(done)return;done=true;const r=b.textContent===q.c[0];if(r)ok++;
   el.querySelectorAll('.ch').forEach(x=>{if(x.textContent===q.c[0])x.classList.add('right');else if(x===b)x.classList.add('wrong')});
   $('#fb',el).innerHTML=`<b>${r?'⭕ せいかい！':'❌ ざんねん'}</b><br><small>${q.ex||''}</small><br><button class="btn pri" id="nx">${i<qs.length-1?'つぎへ':'けっかを みる'}</button>`;
   $('#nx',el).onclick=()=>{i++;if(i<qs.length)show();else{const s=ok===qs.length?3:ok>=7?2:ok>=4?1:0;if(s)award(s);el.innerHTML=result(ok,qs.length,s);$('#ag',el).onclick=start}}})}
 start()}

/* ---------- 6F ずめん よみ ---------- */
const WALL='<line x1="0" y1="70" x2="50" y2="70" stroke="currentColor" stroke-width="8"/><line x1="110" y1="70" x2="160" y2="70" stroke="currentColor" stroke-width="8"/>';
const SYM=[
 ['かたびらき とびら（片開き戸）',`${WALL}<line x1="50" y1="70" x2="50" y2="10" stroke="currentColor" stroke-width="4"/><path d="M50 10 A60 60 0 0 1 110 70" fill="none" stroke="currentColor" stroke-width="1.5"/>`,'ちょうつがいを じくに、とびらが うごく はんいを えんの せんで かきます。'],
 ['りょうびらき とびら（両開き戸）',`${WALL}<line x1="50" y1="70" x2="50" y2="40" stroke="currentColor" stroke-width="4"/><path d="M50 40 A30 30 0 0 1 80 70" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="110" y1="70" x2="110" y2="40" stroke="currentColor" stroke-width="4"/><path d="M110 40 A30 30 0 0 0 80 70" fill="none" stroke="currentColor" stroke-width="1.5"/>`,'2まいの とびらが まんなかから ひらきます。'],
 ['ひきちがい ど（引違い戸）',`${WALL}<line x1="50" y1="65" x2="88" y2="65" stroke="currentColor" stroke-width="4"/><line x1="72" y1="75" x2="110" y2="75" stroke="currentColor" stroke-width="4"/>`,'2まいの とが よこに すべって、ずれて あきます。'],
 ['かいだん（階段）',`<rect x="20" y="12" width="120" height="70" fill="none" stroke="currentColor" stroke-width="3"/>${[35,50,65,80,95,110,125].map(x=>`<line x1="${x}" y1="12" x2="${x}" y2="82" stroke="currentColor" stroke-width="1.5"/>`).join('')}<line x1="26" y1="47" x2="128" y2="47" stroke="#d8452f" stroke-width="3"/><polygon points="136,47 124,40 124,54" fill="#d8452f"/><circle cx="26" cy="47" r="4" fill="#d8452f"/>`,'やじるしは のぼる むき。たての せんは 1だんずつの ふみづらです。'],
 ['ほうい（方位）の きごう',`<circle cx="80" cy="52" r="30" fill="none" stroke="currentColor" stroke-width="3"/><polygon points="80,24 92,68 80,58 68,68" fill="currentColor"/><text x="80" y="17" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">N</text>`,'やじるしの さきが きた（N）。ずめんには かならず かきます。']];
const KIND=[['へいめんず（平面図）','ゆかから すこし うえの たかさで よこに きって、うえから みた ず。へやの ならびが わかる。'],['りつめんず（立面図）','たてものを そとから まよこに みた ず。まどや やねの かたちが わかる。'],['だんめんず（断面図）','たてものを たてに きって、なかを よこから みた ず。てんじょうの たかさが わかる。'],['はいちず（配置図）','しきちの なかで、たてものが どこに あるかを しめす ず。']];
const fm=x=>(Math.round(x*100)/100)+'m';
function g6(el){quiz(el,()=>{const q=[];
 shuffle(SYM).slice(0,4).forEach(([n,svg,ex])=>q.push({q:'この ずめん きごうは なに？',fig:`<svg class="sym" viewBox="0 0 160 90">${svg}</svg>`,c:[n,...shuffle(SYM.map(s=>s[0]).filter(x=>x!==n)).slice(0,3)],ex}));
 for(let k=0;k<3;k++){const s=[50,100,200][R(0,2)],cm=R(2,9),m=cm*s/100;q.push({q:`しゅくしゃく 1/${s} の ずめんで ${cm}cm の かべは、じっさいは なんm？`,c:[fm(m),fm(m*10),fm(m/10),fm(m*2)],ex:`1/${s} は「じっさいの ${s}ぶんの 1」。${cm}cm × ${s} ＝ ${cm*s}cm ＝ ${fm(m)}。`})}
 shuffle(KIND).slice(0,3).forEach(([n,d])=>q.push({q:`「${d}」は どの ずめん？`,c:[n,...KIND.map(x=>x[0]).filter(x=>x!==n)],ex:`${n}：${d}`}));
 return q})}

/* ---------- 7F 一級建築士 もぎしけん ---------- */
const BANK=[
 ['一級建築士試験の流れとして正しいのは？',['学科の試験に合格すると、設計製図の試験に進める','設計製図の試験だけで合格が決まる','面接だけで合格が決まる'],'学科（計画・環境設備・法規・構造・施工）に合格した人が、設計製図の試験を受けられます。'],
 ['建ぺい率の求め方は？',['建築面積 ÷ 敷地面積','延べ面積 ÷ 敷地面積','敷地面積 ÷ 建築面積'],'建ぺい率は「敷地のどれだけを建物でおおうか」。延べ面積÷敷地面積は容積率です。'],
 ['容積率の求め方は？',['延べ面積 ÷ 敷地面積','建築面積 ÷ 敷地面積','建物の高さ ÷ 道路の幅'],'延べ面積は各階の床面積の合計です。'],
 ['鉄筋コンクリートで、主に「引っぱる力」を受け持つのは？',['鉄筋','コンクリート','型枠'],'コンクリートは押す力（圧縮）に強く、引っぱる力に弱いので、鉄筋で補います。'],
 ['コンクリートの中の鉄筋がさびにくいのはなぜ？',['コンクリートがアルカリ性だから','コンクリートが酸性だから','鉄筋に油をぬっているから'],'アルカリ性が鉄を守ります。年月とともに中性化が進むと、さびやすくなります。'],
 ['鉄筋とコンクリートを一緒に使えるのは、何がほぼ同じだから？',['温度による伸び縮みの割合（熱膨張係数）','色','重さ'],'温度が変わっても一緒に伸び縮みするので、はがれにくいのです。'],
 ['木造の壁に入れる「筋かい」の主な役割は？',['地震や風の横からの力に抵抗する','雨水を流す','部屋を明るくする'],'三角形をつくって、壁が平行四辺形にゆがむのを防ぎます。'],
 ['住宅の居室で、採光に有効な窓の面積は原則として床面積の何分の1以上？',['7分の1','20分の1','2分の1'],'建築基準法28条。照明などの条件を満たすと10分の1まで緩和できる場合もあります。'],
 ['居室の換気に有効な開口部は、床面積の何分の1以上？',['20分の1','7分の1','100分の1'],'窓などの開口部で換気をとるときの基準です。'],
 ['居室の天井の高さは何m以上？',['2.1m','1.8m','3.0m'],'建築基準法施行令21条。'],
 ['建物の敷地は、原則として幅何m以上の道路に2m以上接する必要がある？',['4m','2m','10m'],'接道義務。火事のときに消防車が入れるようにするためです。'],
 ['都市計画の「用途地域」はいくつある？',['13種類','5種類','30種類'],'2018年に「田園住居地域」が加わって13種類になりました。'],
 ['住宅の階段の「けあげ（1段の高さ）」の上限は？',['23cm','30cm','15cm'],'住宅の階段は、けあげ23cm以下・踏面15cm以上です。'],
 ['木材がいちばん強いのは、どの向きの力？',['繊維に平行な向き','繊維に直角な向き','どの向きも同じ'],'木は繊維（木目）の方向に強い材料です。'],
 ['冬至の日、建物の影はどうなる？',['一年でいちばん長くなる','一年でいちばん短くなる','影はできない'],'太陽がいちばん低いので、影は長くなります。日影の規制も冬至の日で考えます。']];
function g7(el){quiz(el,()=>{const q=[],S1=[100,120,150,200,250][R(0,4)],r=[40,50,60,80][R(0,3)],a=S1*r/100,t=S1/10;
 q.push({q:`敷地面積 ${S1}㎡、建ぺい率 ${r}% のとき、建築面積の上限は？`,c:[a+'㎡',(a+t)+'㎡',(a-t)+'㎡'],ex:`${S1} × ${r}% ＝ ${a}㎡。`});
 const S2=[100,150,200,300][R(0,3)],v=[100,150,200,300][R(0,3)],b=S2*v/100;
 q.push({q:`敷地面積 ${S2}㎡、容積率 ${v}% のとき、延べ面積の上限は？`,c:[b+'㎡',(b+S2/2)+'㎡',(b-S2/2)+'㎡'],ex:`${S2} × ${v}% ＝ ${b}㎡。`});
 const S3=200,r3=[40,50,60,70][R(0,3)],a3=S3*r3/100;
 q.push({q:`敷地面積 ${S3}㎡に、建築面積 ${a3}㎡ の家を建てた。建ぺい率は？`,c:[r3+'%',(r3+10)+'%',(r3-10)+'%'],ex:`${a3} ÷ ${S3} ＝ ${r3/100} → ${r3}%。`});
 const A=[40,50,60][R(0,2)],vr=A*3/200*100;
 q.push({q:`敷地面積 200㎡に、1フロア ${A}㎡ の3階建て（各階同じ広さ）を建てた。容積率は？`,c:[vr+'%',(A/2)+'%',(vr+50)+'%'],ex:`延べ面積は ${A}×3 ＝ ${A*3}㎡。${A*3} ÷ 200 ＝ ${vr}%。（建ぺい率なら ${A/2}%）`});
 shuffle(BANK).slice(0,6).forEach(([qq,c,ex])=>q.push({q:qq,c,ex}));
 return shuffle(q)})}

const QB={
zai:[['みずに うかぶ ことが おおい ざいりょうは どれ？',['き','てつ','コンクリート'],'きは なかに くうきの すきまが あって かるいので、おおくは みずに うくよ。'],
 ['もえないので、ひに つよい ざいりょうは？',['コンクリート','き','かみ'],'コンクリートは もえないので、ひに つよい たてものに つかわれるよ。'],
 ['まどに つかわれる、ひかりを とおす ざいりょうは？',['ガラス','てつ','れんが'],'ガラスは すきとおっていて、ひかりを へやに いれられるよ。'],
 ['さびる ことが ある ざいりょうは？',['てつ','ガラス','コンクリート'],'てつは みずと くうき（さんそ）で さびるので、ペンキを ぬって まもるよ。'],
 ['にほんの むかしの いえで、いちばん おおく つかわれた ざいりょうは？',['き','てつ','プラスチック'],'にほんは もりが おおく、むかしから きで いえを たててきたよ。'],
 ['かわら（やねの ざいりょう）は なにから つくる？',['ねんど（つち）を やいた もの','てつを とかした もの','きを けずった もの'],'かわらは ねんどを かたちに して、かまで やいて つくるよ。'],
 ['たたみの おもて（ひょうめん）の ざいりょうは？',['いぐさ','ゴム','てつ'],'たたみの おもては、いぐさと いう くさを おって つくるよ。'],
 ['てつと くらべた アルミニウムの とくちょうは？',['かるくて さびにくい','おもくて さびやすい','じしゃくに よく つく'],'アルミは かるくて さびにくいので、まどの わく（サッシ）などに つかわれるよ。'],
 ['コンクリートは なにを まぜて つくる？',['セメント・すな・じゃり・みず','き・かみ・のり','てつ・ガラス・ゴム'],'セメントが みずと はんのうして かたまり、すなや じゃりを くっつけるよ。']],
kata:[['ぼうを つないで つくった かたち。おしても かたちが かわりにくいのは？',['さんかく','しかく','ごかっけい'],'さんかくは へんの ながさが きまると かたちが 1つに きまるので、ゆがみにくいよ。てっきょうや タワーにも つかわれているよ。'],
 ['しかくの わくに ななめの ぼう（すじかい）を いれると？',['ゆがみにくく なる','もっと ゆがむ','かわらない'],'ななめの ぼうで さんかくが できるので、つよく なるよ。'],
 ['いしを まるく つんだ「アーチ」が くずれにくいのは？',['うえからの おもさを となりの いしに つたえて ちらすから','のりで くっついているから','とても かるいから'],'アーチは おもさを よこへ よこへと つたえて、ちからを ちらすよ。'],
 ['おなじ いたを「たてて」つかうのと「ねかせて」つかうのでは、まがりにくいのは？',['たてて つかう','ねかせて つかう','おなじ'],'いたは たかさが おおきい むきに おくと まがりにくいよ。はりも この むきで つかうよ。'],
 ['たまごを たてて うえから おすと、わりと つよいのは なぜ？',['まるい ドームの かたちが ちからを ちらすから','からが ゴムで できているから','なかが かたいから'],'まるい ドームの かたちは、うえからの ちからを ぜんたいに ちらすよ。ドームやねも おなじ しくみ。'],
 ['かみを じゃばら（ギザギザ）に おると？',['うえに ものを のせても まがりにくく なる','やわらかく なる','もえにくく なる'],'おりめを つけると つよく なるよ。だんボールの なかの なみなみも おなじ しくみ。'],
 ['たかい ビルで、じしんの ゆれを ちいさく する くふうは？',['ゆれを すう そうち（めんしん・せいしん）','まどを ふやす','かべの いろを かえる'],'たてものの したや なかに ゆれを すう しくみを いれて、ゆれを ちいさく するよ。'],
 ['つりばしの はしの おもさを ささえて いるのは？',['ケーブルが ひっぱる ちから','はしの したの はしら だけ','かぜ'],'つりばしは、たかい とうから はった ケーブルで はしを つりさげて いるよ。']],
machi:[['ちずきごう「文」が あらわす たてものは？',['しょうがっこう・ちゅうがっこう','びょういん','やくしょ'],'「文」は まなぶ ばしょの しるしだよ。'],
 ['ちずきごう「卍」が あらわす ものは？',['おてら','じんじゃ','こうばん'],'じんじゃは とりいの かたちの きごうで あらわすよ。'],
 ['ちずきごうで、とりいの かたちが あらわす ものは？',['じんじゃ','おてら','がっこう'],'とりいは じんじゃの いりぐちに ある もんだよ。'],
 ['としょかんや こうみんかんの ように、だれでも つかえる たてものを なんという？',['こうきょう しせつ','こじんの いえ','おみせ'],'みんなが おさめる ぜいきんで つくられ、だれでも つかえるよ。'],
 ['くるまいすの ひとも つかいやすい ように、だんさを なくす くふうを なんという？',['バリアフリー','リフォーム','リサイクル'],'スロープや エレベーター、てすりなども バリアフリーの くふうだよ。'],
 ['かじの ときに みずを まいて ひを けす、てんじょうの せつびは？',['スプリンクラー','エアコン','エレベーター'],'スプリンクラーは ねつを かんじると みずを まくよ。'],
 ['さいがいの ときに ひなんじょに なる ことが おおい たてものは？',['がっこうの たいいくかん','コンビニ','えきの かいさつ'],'がっこうの たいいくかんは ひろく じょうぶなので、ひなんじょに なる ことが おおいよ。'],
 ['むかしの まちなみを まもる ために、たてものの たかさや いろに ルールが ある まちが ある。なんの ため？',['けしきを まもる ため','たてものを やすく する ため','くるまを ふやす ため'],'きょうとの ように、けしきを まもる ルールが ある まちも あるよ。']],
kan:[['かべの なかに だんねつざいを いれる おもな りゆうは？',['なかと そとの ねつを つたわりにくく する','かべを かるく する','おとを おおきく する'],'だんねつで、なつは すずしく ふゆは あたたかく、エネルギーも せつやく できるよ。'],
 ['なつの つよい ひざしを、へやに いれにくく する くふうは？',['ひさしや すだれで ひかげを つくる','まどを おおきく する','くろい やねに する'],'なつの たかい たいようは ひさしで さえぎれるよ。ふゆの ひくい たいようは へやの おくまで はいるよ。'],
 ['まどの ガラスを 2まいに した「ふくそうガラス」の よい ところは？',['ねつが にげにくく、けつろも へる','かるく なる','われやすく なる'],'2まいの あいだの くうきの そうが、ねつを つたえにくく するよ。'],
 ['へやの くうきを よく いれかえる まどの あけかたは？',['むかいあう 2かしょの まどを あける','1つの まどを すこし だけ','ぜんぶ しめる'],'かぜの とおりみちを つくると、くうきが よく いれかわるよ。'],
 ['やねに のせて、たいようの ひかりで でんきを つくる ものは？',['たいようこうパネル','アンテナ','かわら'],'たいようこうパネルは ひかりを でんきに かえるよ。'],
 ['ふゆ、まどの うちがわに みずてきが つく げんしょうは？',['けつろ','じょうはつ','ふっとう'],'へやの すいじょうきが つめたい まどで ひやされて みずに なるよ。かびの げんいんにも なるので、かんきが たいせつ。'],
 ['にしむきの へやが なつの ゆうがた あつく なりやすい りゆうは？',['ひくい たいようが よこから さしこむから','かぜが つよいから','つきの ひかりが あたるから'],'にしからの ひくい ひざしは ひさしで さえぎりにくいので、すだれや きで ひかげを つくるよ。'],
 ['あたたかい くうきは、へやの どこに たまりやすい？',['てんじょうの ちかく','ゆかの ちかく','へやの まんなか だけ'],'あたたかい くうきは かるいので うえに あがるよ。ふゆは くうきを まぜると へやが むらなく あたたまるよ。']],
reki:[['げんそんする せかいで もっとも ふるい もくぞう けんちくが ある おてらは？',['ほうりゅうじ（ならけん）','きんかくじ（きょうと）','ぎんかくじ（きょうと）'],'ほうりゅうじの こんどうや ごじゅうのとうは、1300ねん いじょう まえの たてものと されているよ。'],
 ['「しらさぎじょう」とも よばれる、しろい おしろは？',['ひめじじょう','おおさかじょう','くまもとじょう'],'ひめじじょう（ひょうごけん）は せかいいさんに なっているよ。'],
 ['ゆきが すべりおちやすい、きゅうな かやぶき やねの いえを なんという？',['がっしょうづくり','しょいんづくり','すきやづくり'],'ぎふけんの しらかわごうなどに ある、てを あわせた（がっしょう）かたちの やねだよ。'],
 ['ごじゅうのとうが じしんで たおれにくい りゆうと いわれる ものは？',['まんなかの はしら（しんばしら）や かさねた そうが ゆれを ちらすから','かみで できていて かるいから','じめんに うまっているから'],'それぞれの そうが べつべつに ゆれて、ゆれを ちらすと かんがえられているよ。'],
 ['エジプトの ピラミッドは なんで できている？',['いし','き','てつ'],'おおきな いしの ブロックを たくさん つみあげて つくられたよ。'],
 ['ギリシャの パルテノンしんでんの とくちょうは？',['たくさんの いしの はしらが ならぶ','かわらの やね','ガラスの かべ'],'おおきな いしの はしらが ならぶ、こだいギリシャの しんでんだよ。'],
 ['たかさ 634m、にほんで いちばん たかい でんぱとうは？',['とうきょう スカイツリー','とうきょうタワー','つうてんかく'],'とうきょう スカイツリーは 2012ねんに できた でんぱとうだよ。'],
 ['にほんの いえで、へやを くぎる かるい たてぐは？',['ふすま・しょうじ','れんがの かべ','てつの とびら'],'ふすまや しょうじを あけしめして、へやの ひろさを かえられるよ。']],
koji:[['いえを たてる じゅんばんとして ただしいのは？',['じばん ちょうさ → きそ → ほねぐみ → やね → ないそう','やね → きそ → ほねぐみ → ないそう','ないそう → ほねぐみ → きそ → やね'],'まず じめんの つよさを しらべ、きそを つくってから ほねぐみ・やね・なかの しあげへ すすむよ。'],
 ['もくぞうの いえで、はしらや はりを くみ、いちばん うえの ぶざい（むなぎ）を のせる ことを なんという？',['じょうとう（むねあげ）','じちんさい','ひきわたし'],'じょうとうの ときに おいわいを する ことも あるよ。じちんさいは こうじを はじめる まえの おまつりだよ。'],
 ['コンクリートを ながしこむ ための わくを なんという？',['かたわく','あしば','てっきん'],'かたわくに コンクリートを ながして かためるよ。'],
 ['たかい ところで あんぜんに さぎょう する ために くむ ものは？',['あしば','かたわく','きそ'],'あしばの うえで しょくにんさんが さぎょうするよ。'],
 ['たてものの せっけいを する しごとは？',['けんちくし','だいく','さかん'],'けんちくしが せっけいずを かいて、だいくさんや いろいろな しょくにんさんが つくるよ。'],
 ['かべに つちや しっくいを ぬって しあげる しょくにんは？',['さかん','とび','でんきこうじ'],'さかんは こてを つかって かべを なめらかに ぬるよ。'],
 ['たかい ところでの くみたてや、あしばを くむ しょくにんは？',['とび','たたみや','ていえんし'],'とびは たかい ところの さぎょうの プロだよ。'],
 ['けんせつ げんばで ヘルメットを かぶる いちばんの りゆうは？',['うえから おちてくる ものから あたまを まもる','あたたかく する','めじるしに する'],'げんばでは あんぜんが いちばん。ヘルメットは かならず かぶるよ。']]};
const mkQ=k=>()=>shuffle(QB[k]).slice(0,8).map(([q,c,ex])=>({q,c,ex}));

/* ---------- タワー ---------- */
const F=[
 {id:1,em:'🧱',n:'つみき バランス',gr:'小1〜',sub:'じゅうしん（こうぞうの はじめ）',c:'#e8742b',run:g1},
 {id:2,em:'🏠',n:'まどり パズル',gr:'小2〜',sub:'へやの ならべかた（けいかく）',c:'#d8452f',run:g2},
 {id:3,em:'📐',n:'ひろさ はかせ',gr:'小4〜',sub:'めんせき・まわりの ながさ',c:'#f2a31f',run:g3},
 {id:4,em:'🏗️',n:'じしんに まけない いえ',gr:'小5〜',sub:'すじかいと かべの バランス（こうぞう）',c:'#2b9650',run:g4},
 {id:5,em:'☀️',n:'ひかげ チェック',gr:'中学〜',sub:'たいようの たかさと かげ（かんきょう）',c:'#0f8b7d',run:g5},
 {id:6,em:'📏',n:'ずめん よみ',gr:'高校〜',sub:'きごう・しゅくしゃく・ずめんの しゅるい（せいず）',c:'#2f6fd6',run:g6},
 {id:7,em:'🎓',n:'一級建築士 もぎしけん',gr:'大学〜',sub:'建ぺい率・容積率・法規・構造',c:'#7c5cd6',run:g7},
 {id:8,em:'🪵',n:'ざいりょう はかせ',gr:'小3〜',sub:'き・てつ・コンクリート・ガラス',c:'#a16207',run:el=>quiz(el,mkQ('zai'))},
 {id:9,em:'🏘️',n:'まちと たてもの',gr:'小3〜',sub:'ちずきごう・こうきょう しせつ・バリアフリー',c:'#c2410c',run:el=>quiz(el,mkQ('machi'))},
 {id:10,em:'🔺',n:'かたちの つよさ',gr:'小4〜',sub:'さんかく・アーチ・ドーム（こうぞう）',c:'#15803d',run:el=>quiz(el,mkQ('kata'))},
 {id:11,em:'🌿',n:'いえと かんきょう',gr:'中学〜',sub:'だんねつ・かんき・ひざし（かんきょう）',c:'#0e7490',run:el=>quiz(el,mkQ('kan'))},
 {id:12,em:'🏯',n:'にほんと せかいの けんちく',gr:'中学〜',sub:'ほうりゅうじ・ひめじじょう・ピラミッド（れきし）',c:'#9f1239',run:el=>quiz(el,mkQ('reki'))},
 {id:13,em:'👷',n:'けんせつの しごと',gr:'高校〜',sub:'こうじの じゅんばん・しょくにん（せこう）',c:'#4338ca',run:el=>quiz(el,mkQ('koji'))}];
const ORD={1:1,2:2,8:2.3,9:2.6,3:3,10:3.5,4:4,5:5,11:5.3,12:5.6,6:6,13:6.5,7:7};F.sort((a,b)=>ORD[a.id]-ORD[b.id]);
const fno=id=>F.findIndex(f=>f.id===id)+1;
const KR=[[0,'けんちく みならい'],[6,'だいくさん'],[15,'せっけい たんとう'],[25,'にきゅう けんちくし'],[36,'いっきゅう けんちくし']];
function tower(){const tot=F.reduce((a,f)=>a+(S[f.id]||0),0);
 $('#tw').innerHTML=`<div class="roof"><span>🎓 おくじょう</span><b>一級建築士</b><small>あつめた ほし ${tot} / ${F.length*3}・いまの ランク：${(()=>{let r=KR[0][1];KR.forEach(([n,t])=>{if(tot>=n)r=t});return r})()}</small></div>`+F.slice().reverse().map(f=>`<button class="fl" data-id="${f.id}" style="--c:${f.c}"><span class="no">${fno(f.id)}F</span><span class="em">${f.em}</span><span><b>${f.n}</b><small>${f.gr}・${f.sub}</small></span><span class="st">${stars(S[f.id]||0)}</span></button>`).join('')+'<div class="gnd">🚪 いりぐち（ここから のぼろう）</div>';
 $('#tw').querySelectorAll('.fl').forEach(b=>b.onclick=()=>open(+b.dataset.id))}
function open(id){const f=F.find(x=>x.id===id);curId=id;$('#home').hidden=true;$('#game').hidden=false;$('#gtitle').textContent=`${fno(id)}F ${f.em} ${f.n}`;updStars();const b=$('#gbody');b.innerHTML='';cleanup=f.run(b)||null;scrollTo(0,0)}
function home(){if(cleanup){cleanup();cleanup=null}$('#game').hidden=true;$('#home').hidden=false;tower();scrollTo(0,0)}
$('#bk').onclick=home;tower();
}
