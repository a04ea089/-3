/* パパの こえ — 録音（入口ページ）と、ゲームでの再生 */
(function(){
'use strict';
var SLOTS=[
 ['hello','ひらいた とき','「よし、きょうも がんばろう！」など'],
 ['ok1','せいかい ①','「せいかい！」'],
 ['ok2','せいかい ②','「すごい！」'],
 ['ok3','せいかい ③','「さすが！」'],
 ['ng1','まちがい ①','「おしい！」'],
 ['ng2','まちがい ②','「もう いっかい！」'],
 ['clear1','クリア ①','「やったー！ クリア！」'],
 ['clear2','クリア ②','「パパ びっくり！」']
];
var MAXSEC=5;
function isOn(){try{return localStorage.getItem('papavoice-on')!=='0'}catch(e){return true}}
function setOn(v){try{localStorage.setItem('papavoice-on',v?'1':'0')}catch(e){}}
/* ---- ほぞん（IndexedDB） ---- */
var dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise(function(res,rej){if(!window.indexedDB){rej('no idb');return}var r=indexedDB.open('papavoice',1);r.onupgradeneeded=function(){r.result.createObjectStore('clips')};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}});return dbp}
function tx(mode,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction('clips',mode),s=t.objectStore('clips'),out;var q=fn(s);if(q)q.onsuccess=function(){out=q.result};t.oncomplete=function(){res(out)};t.onerror=function(){rej(t.error)}})})}
function getAll(){return db().then(function(d){return new Promise(function(res){var o={},t=d.transaction('clips','readonly'),c=t.objectStore('clips').openCursor();c.onsuccess=function(){var k=c.result;if(k){o[k.key]=k.value;k.continue()}};t.oncomplete=function(){res(o)};t.onerror=function(){res({})}})}).catch(function(){return{}})}
function put(k,v){return tx('readwrite',function(s){return s.put(v,k)})}
function del(k){return tx('readwrite',function(s){return s.delete(k)})}
/* ---- さいせい（Web Audio。さいしょの タッチで ならせる ように なる） ---- */
var ctx=null,bufs={},cur=null,clips={};
function ac(){if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state==='suspended')ctx.resume();return ctx}
function unlock(){var c=ac();if(!c)return;try{var b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}}
function decode(k){if(bufs[k])return Promise.resolve(bufs[k]);var v=clips[k],c=ac();if(!v||!c)return Promise.resolve(null);
 return v.blob.arrayBuffer().then(function(a){return new Promise(function(res){try{var p=c.decodeAudioData(a,res,function(){res(null)});if(p&&p.then)p.then(res,function(){res(null)})}catch(e){res(null)}})}).then(function(b){if(b)bufs[k]=b;return b})}
function playKey(k){return decode(k).then(function(b){if(!b)return false;var c=ac();if(!c)return false;try{if(cur)cur.stop()}catch(e){}var s=c.createBufferSource(),g=c.createGain();g.gain.value=1.6;s.buffer=b;s.connect(g);g.connect(c.destination);s.start(0);cur=s;return true})}
function playKind(kind){var ks=Object.keys(clips).filter(function(k){return k.indexOf(kind)===0});if(!ks.length)return;playKey(ks[Math.floor(Math.random()*ks.length)])}
['pointerdown','touchend','keydown','mousedown'].forEach(function(e){document.addEventListener(e,unlock,{capture:true,passive:true})});

/* ---- ゲームの がめんに でた ことばで こえを だす ---- */
var RX={clear:/クリア|はなまる|かんせい|ゴール|ぜんぶ つながった|ステージ.?クリア/,ng:/ちがうよ|ざんねん|おしい|はずれ|まちがい/,ok:/せいかい|すごい|やったね|あたり|できた|さすが/};
var t0=Date.now(),last=0,lastKind='';
function kindOf(txt){txt=txt.replace(/まちがいさがし|まちがい さがし/g,'');if(RX.clear.test(txt))return'clear';if(RX.ng.test(txt))return'ng';if(RX.ok.test(txt))return'ok';return''}
function skip(n){for(var e=n.nodeType===1?n:n.parentNode;e&&e!==document.body;e=e.parentNode){var t=e.tagName;if(t==='BUTTON'||t==='SELECT'||t==='OPTION'||t==='INPUT'||t==='TEXTAREA'||t==='SCRIPT'||t==='STYLE'||t==='TITLE'||t==='LABEL')return true;if(e.id==='pvRec'||e.getAttribute&&e.getAttribute('aria-hidden')==='true')return true}return false}
function watch(){if(!document.body)return;new MutationObserver(function(ms){if(!isOn()||Date.now()-t0<1500)return;var best='';
 ms.forEach(function(m){var list=[];if(m.type==='characterData')list.push(m.target);else for(var i=0;i<m.addedNodes.length;i++)list.push(m.addedNodes[i]);
  list.forEach(function(n){if(n.nodeType!==1&&n.nodeType!==3)return;if(skip(n))return;var s=(n.textContent||'');if(!s||s.length>300)return;var k=kindOf(s);if(k==='clear'||(k==='ng'&&best!=='clear')||(k==='ok'&&!best))best=k})});
 if(!best)return;var now=Date.now();if(now-last<900&&!(best==='clear'&&lastKind!=='clear'))return;last=now;lastKind=best;playKind(best)}).observe(document.body,{childList:true,subtree:true,characterData:true})}

/* ---- 入口ページの ろくおん がめん ---- */
function recUI(box){
 var css='#pvRec{background:var(--card,#fff);border:3px solid var(--line,#eee);border-radius:20px;padding:16px 18px;margin:0 0 22px;display:grid;gap:10px}#pvRec h2{font-size:22px;margin:0}#pvRec p{margin:0;font-size:15px;color:var(--soft,#666);line-height:1.6}#pvRec .sl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--line,#eee)}#pvRec .sl b{font-size:17px}#pvRec .sl small{display:block;color:var(--soft,#666);font-size:13px}#pvRec .bt{display:flex;gap:6px}#pvRec button{min-height:48px;min-width:48px;border-radius:14px;border:0;padding:0 12px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;background:light-dark(#f4efe2,#3a3322);color:var(--ink,#222)}#pvRec button.rec{background:#e0413a;color:#fff}#pvRec button.on{background:#f2641f;color:#fff}#pvRec button:disabled{opacity:.35}#pvRec .st{font-weight:800;min-height:1.5em;color:var(--ink,#222)}#pvRec .dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#3f9b45;margin-right:6px;vertical-align:middle}#pvRec .dot.no{background:#ccc}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
 box.innerHTML='<h2>パパの こえ</h2><p>ろくおん すると、どの ゲームでも「せいかい」「まちがい」「クリア」の ときに パパの こえが ながれます。1つ '+MAXSEC+'びょう まで。おなじ しゅるいを いくつか いれると、かわりばんこに ながれます。</p><div class="bt"><button id="pvOn"></button></div><div id="pvList"></div><p class="st" id="pvSt" aria-live="polite"></p>'+(canRec?'':'<p class="st">この ブラウザでは ろくおん できません。iPad の Safari で ひらいてください。</p>');
 var onB=box.querySelector('#pvOn'),stE=box.querySelector('#pvSt');
 function drawOn(){var v=isOn();onB.textContent=v?'パパの こえ：オン':'パパの こえ：オフ';onB.className=v?'on':''}
 onB.onclick=function(){setOn(!isOn());drawOn()};drawOn();
 var rec=null;
 function draw(){box.querySelector('#pvList').innerHTML=SLOTS.map(function(s){var has=!!clips[s[0]];return'<div class="sl"><div><b><span class="dot'+(has?'':' no')+'"></span>'+s[1]+'</b><small>れい：'+s[2]+'</small></div><div class="bt"><button class="rec" data-r="'+s[0]+'"'+(canRec?'':' disabled')+'>'+(rec&&rec.k===s[0]?'■ とめる':'● ろくおん')+'</button><button data-p="'+s[0]+'"'+(has?'':' disabled')+' aria-label="きく">▶</button><button data-d="'+s[0]+'"'+(has?'':' disabled')+' aria-label="けす">🗑</button></div></div>'}).join('')}
 function stopRec(){if(rec&&rec.mr.state!=='inactive')rec.mr.stop()}
 box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k;
  if(k=b.getAttribute('data-r')){if(rec){var same=rec.k===k;stopRec();if(same)return}
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(sm){var types=['audio/mp4','audio/webm;codecs=opus','audio/webm'],ty='';for(var i=0;i<types.length;i++)if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(types[i])){ty=types[i];break}
    var mr=ty?new MediaRecorder(sm,{mimeType:ty}):new MediaRecorder(sm),ch=[];rec={k:k,mr:mr};mr.ondataavailable=function(ev){if(ev.data&&ev.data.size)ch.push(ev.data)};
    mr.onstop=function(){sm.getTracks().forEach(function(t){t.stop()});clearTimeout(rec&&rec.tm);rec=null;if(!ch.length){stE.textContent='ろくおん できなかったよ';draw();return}var blob=new Blob(ch,{type:mr.mimeType||ty||'audio/mp4'});var v={blob:blob,t:Date.now()};put(k,v).then(function(){clips[k]=v;delete bufs[k];stE.textContent='ろくおん できたよ！ ▶ で きいてみてね';draw()}).catch(function(){stE.textContent='ほぞん できなかったよ';draw()})};
    mr.start();rec.tm=setTimeout(stopRec,MAXSEC*1000);stE.textContent='ろくおん ちゅう…（'+MAXSEC+'びょうで とまります）';draw()}).catch(function(){stE.textContent='マイクが つかえないよ。せっていで マイクを「きょか」してね';rec=null;draw()});return}
  if(k=b.getAttribute('data-p')){unlock();playKey(k).then(function(ok){if(!ok)stE.textContent='さいせい できなかったよ'});return}
  if(k=b.getAttribute('data-d')){del(k).then(function(){delete clips[k];delete bufs[k];stE.textContent='けしたよ';draw()});return}});
 draw()}

function hello(){if(!clips.hello||!isOn())return;var d=new Date().toDateString(),k='papavoice-hello';try{if(localStorage.getItem(k)===d)return}catch(e){}
 var go=function(){document.removeEventListener('pointerdown',go,true);try{localStorage.setItem(k,d)}catch(e){}unlock();playKey('hello')};document.addEventListener('pointerdown',go,true)}

function start(){getAll().then(function(o){clips=o;var box=document.getElementById('pvRec');if(box){recUI(box);hello()}else if(Object.keys(o).length)watch()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.PapaVoice={play:playKind,kindOf:kindOf};
})();
