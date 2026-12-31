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
/* ---- さいせい ----
   ほんたいは 1つの <audio>（iPadの しょうおんでも なる）。だめな ときだけ Web Audio。
   iPadは さいしょの タッチで いちど ならした <audio> だけを、あとから じどうで ならせる。 */
var ctx=null,cur=null,clips={},urls={},el=null,ready=false,why='';
function wav(f,rate){var n=f.length,b=new ArrayBuffer(44+n*2),d=new DataView(b),i;function w(o,t){for(var k=0;k<t.length;k++)d.setUint8(o+k,t.charCodeAt(k))}
 w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,rate,true);d.setUint32(28,rate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);
 for(i=0;i<n;i++)d.setInt16(44+i*2,Math.max(-1,Math.min(1,f[i]))*32767,true);return b}
var SILENT=URL.createObjectURL(new Blob([wav(new Float32Array(2205),22050)],{type:'audio/wav'}));
function audio(){if(!el){el=document.createElement('audio');el.setAttribute('playsinline','');el.preload='auto'}return el}
function blobOf(v){return v.buf?new Blob([v.buf],{type:v.type||'audio/wav'}):v.blob}
function setClip(k,v){if(urls[k])URL.revokeObjectURL(urls[k]);delete urls[k];if(!v){delete clips[k];return}clips[k]=v;try{urls[k]=URL.createObjectURL(blobOf(v))}catch(e){}}
function ac(){if(!ctx||ctx.state==='closed'){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state!=='running'){try{var p=ctx.resume();if(p&&p.catch)p.catch(function(){})}catch(e){}}return ctx}
function unlock(){if(ready||!Object.keys(clips).length)return;var a=audio();a.src=SILENT;var p=a.play();if(p&&p.then)p.then(function(){ready=true},function(){});else ready=true}
function decode(blob){return blob.arrayBuffer().then(function(a){var O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new O(1,1,44100);return new Promise(function(res,rej){var p=c.decodeAudioData(a,res,rej);if(p&&p.then)p.then(res,rej)})})}
function viaCtx(k){var c=ac();if(!c)return Promise.resolve(false);return decode(blobOf(clips[k])).then(function(b){if(c.state!=='running')return false;try{if(cur)cur.stop()}catch(e){}cur=c.createBufferSource();cur.buffer=b;cur.connect(c.destination);cur.start(0);return true}).catch(function(e){why+=' / '+(e&&e.name||e);return false})}
/* タッチの なかで すぐ play() を よぶ（まつ しょりを まえに いれない） */
function playKey(k){if(!clips[k])return Promise.resolve(false);why='';if(!urls[k])return viaCtx(k);var a=audio(),p;a.src=urls[k];a.volume=1;try{p=a.play()}catch(e){why=e.name;return viaCtx(k)}
 if(!p||!p.then){ready=true;return Promise.resolve(true)}
 return p.then(function(){ready=true;return true},function(e){if(e&&e.name==='AbortError')return true;why=e&&e.name||'';return viaCtx(k)})}
function playKind(kind){var ks=Object.keys(clips).filter(function(k){return k.indexOf(kind)===0});if(!ks.length)return;playKey(ks[Math.floor(Math.random()*ks.length)])}
['touchend','click','keydown'].forEach(function(e){document.addEventListener(e,unlock,{capture:true,passive:true})});
/* ろくおんを WAVに そろえ、ちいさい こえは おおきくする。peak=0に ちかければ マイクに はいって いない */
function tidy(blob){return decode(blob).then(function(b){var x=b.getChannelData(0),m=0,i;for(i=0;i<x.length;i++)m=Math.max(m,Math.abs(x[i]));var g=m>.003?Math.min(12,.95/m):1,f=new Float32Array(x.length);for(i=0;i<x.length;i++)f[i]=x[i]*g;return{v:{buf:wav(f,b.sampleRate),type:'audio/wav',t:Date.now()},peak:m}},
 function(){return blob.arrayBuffer().then(function(a){return{v:{buf:a,type:blob.type||'audio/mp4',t:Date.now()},peak:1}})})}
function session(t){try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}}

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
   try{audio().pause()}catch(_){}session('play-and-record');
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(sm){var types=['audio/mp4','audio/webm;codecs=opus','audio/webm'],ty='';for(var i=0;i<types.length;i++)if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(types[i])){ty=types[i];break}
    var mr=ty?new MediaRecorder(sm,{mimeType:ty}):new MediaRecorder(sm),ch=[];rec={k:k,mr:mr};mr.ondataavailable=function(ev){if(ev.data&&ev.data.size)ch.push(ev.data)};
    mr.onstop=function(){sm.getTracks().forEach(function(t){t.stop()});session('auto');clearTimeout(rec&&rec.tm);rec=null;if(!ch.length){stE.textContent='ろくおん できなかったよ';draw();return}
     stE.textContent='ほぞん ちゅう…';tidy(new Blob(ch,{type:mr.mimeType||ty||'audio/mp4'})).then(function(o){if(o.peak<.003){stE.textContent='こえが はいって いないよ。マイクの せっていを みて、もういちど ろくおん してね';draw();return}
      return put(k,o.v).then(function(){setClip(k,o.v);stE.textContent='ろくおん できたよ！ ▶ で きいてみてね';draw()})}).catch(function(e){stE.textContent='ほぞん できなかったよ（'+(e&&e.name||e)+'）';draw()})};
    mr.start();rec.tm=setTimeout(stopRec,MAXSEC*1000);stE.textContent='ろくおん ちゅう…（'+MAXSEC+'びょうで とまります）';draw()}).catch(function(){session('auto');stE.textContent='マイクが つかえないよ。せっていで マイクを「きょか」してね';rec=null;draw()});return}
  if(k=b.getAttribute('data-p')){if(rec){stE.textContent='さきに ろくおんを とめてね';return}playKey(k).then(function(ok){stE.textContent=ok?'さいせい ちゅう。きこえない ときは iPadの おんりょうを あげてね':'さいせい できなかったよ（'+why+'）。もういちど ろくおん してみてね'});return}
  if(k=b.getAttribute('data-d')){del(k).then(function(){setClip(k,null);stE.textContent='けしたよ';draw()});return}});
 draw()}

function hello(){if(!clips.hello||!isOn())return;var d=new Date().toDateString(),k='papavoice-hello';try{if(localStorage.getItem(k)===d)return}catch(e){}
 var go=function(){document.removeEventListener('click',go,true);try{localStorage.setItem(k,d)}catch(e){}playKey('hello')};document.addEventListener('click',go,true)}

function start(){getAll().then(function(o){Object.keys(o).forEach(function(k){setClip(k,o[k])});var box=document.getElementById('pvRec');if(box){recUI(box);hello()}else if(Object.keys(o).length)watch()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.PapaVoice={play:playKind,kindOf:kindOf};
})();
