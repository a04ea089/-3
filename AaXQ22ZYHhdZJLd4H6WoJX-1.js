
{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),RN=n=>Math.floor(Math.random()*n);
const shuf2=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RN(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[RN(a.length)];
/* ---- ブロック（0〜5 は もとから、6〜11 は あたらしい せかい） ---- */
const M=[{k:'つち',y:2},{k:'き',y:3},{k:'いし',y:4},{k:'てつ',y:2},{k:'きん',y:1},{k:'ほうせき',y:1},
 {k:'すな',y:3},{k:'サンゴ',y:2},{k:'こおり',y:3},{k:'しんじゅ',y:1},{k:'マグマいし',y:2},{k:'ダイヤ',y:1}];
const NM=M.length;
const LV=['たしざん','たし・ひき','20まで','九九','2けた×1けた','2けた×2けた'];
const Q=[
 ()=>{const k=R(0,2);if(k==0){const a=R(1,9),b=R(1,10-a);return[`${a} + ${b} =`,a+b]}if(k==1){const a=R(1,9);return[`${a} + □ = 10　□ =`,10-a]}const a=R(2,10),b=R(1,a);return[`${a} − ${b} =`,a-b]},
 ()=>{const k=R(0,2);if(k==0){let a,b;do{a=R(2,9);b=R(2,9)}while(a+b<10);return[`${a} + ${b} =`,a+b]}if(k==1){let a,b;do{a=R(11,18);b=R(2,9)}while(a%10>=b);return[`${a} − ${b} =`,a-b]}const a=R(1,9),b=R(1,9),c=R(1,9);return a+b>c?[`${a} + ${b} − ${c} =`,a+b-c]:[`${a} + ${b} + ${c} =`,a+b+c]},
 ()=>{const k=R(0,2);if(k==0){const a=R(3,17),b=R(2,20-a);return[`${a} + ${b} =`,a+b]}if(k==1){const a=R(11,20),b=R(2,a-1);return[`${a} − ${b} =`,a-b]}const a=R(2,9)*10,b=R(1,9)*10;return a>b&&R(0,1)?[`${a} − ${b} =`,a-b]:[`${a} + ${b} =`,a+b]},
 ()=>{const k=R(0,2);const a=R(2,9),b=R(2,9);if(k==0)return[`${a} × ${b} =`,a*b];if(k==1)return[`□ × ${b} = ${a*b}　□ =`,a];return[`${a*b} ÷ ${b} =`,a]},
 ()=>{const k=R(0,3);if(k==0){const b=R(2,9),q=R(2,9);return[`${b*q} ÷ ${b} =`,q]}if(k==1){const a=R(11,49),b=R(2,9);return[`${a} × ${b} =`,a*b]}if(k==2){const a=R(100,800),b=R(20,999-a);return[`${a} + ${b} =`,a+b]}const a=R(2,9),b=R(2,9),c=R(2,9);return[`${a} × ${b} + ${c} =`,a*b+c]},
 ()=>{const k=R(0,2);if(k==0){const a=R(11,25),b=R(11,25);return[`${a} × ${b} =`,a*b]}if(k==1){const a=R(101,399),b=R(2,9);return[`${a} × ${b} =`,a*b]}const a=R(2000,9999),b=R(100,a-1000);return[`${a} − ${b} =`,a-b]}
];
/* ぶんすうの みため */
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100;
/* ---- せかい ---- */
const W={
 home:{n:'はじまりの どうくつ',sky:'#8fd0ff',earth:'#3b2a1e',top:'#4fae4a',mats:[0,1,2,3,4,5],rare:5,
  rows:[[60,40,0,0,0,0],[35,20,45,0,0,0],[10,0,70,20,0,0],[0,0,50,38,12,0],[0,0,40,30,24,6],[0,0,30,22,28,20]],lv:LV},
 desert:{n:'さばく',need:'canteen',sky:'#ffd98a',earth:'#a7743a',top:'#e8cf8a',mats:[6,2,3,4,5,1],rare:5,
  rows:[[75,0,0,0,0,25],[60,40,0,0,0,0],[45,30,25,0,0,0],[30,20,30,20,0,0],[20,0,30,30,20,0],[10,0,20,35,35,0]],
  lv:['わりざん（九九）','あまりの ある わりざん','2けた÷1けた','3けた÷1けた','2けた÷2けた','3けた÷2けた'],
  q:[()=>{const b=R(2,9),q=R(1,9);return[`${b*q} ÷ ${b} =`,q]},
   ()=>{const b=R(3,9),q=R(1,9),r=R(1,b-1);return[`${b*q+r} ÷ ${b} = ${q} あまり □　□ =`,r]},
   ()=>{const b=R(2,9),q=R(11,Math.floor(99/b));return[`${b*q} ÷ ${b} =`,q]},
   ()=>{const b=R(2,9),q=R(Math.ceil(100/b),Math.floor(999/b));return[`${b*q} ÷ ${b} =`,q]},
   ()=>{const b=R(11,32),q=R(2,Math.floor(99/b));return[`${b*q} ÷ ${b} =`,q]},
   ()=>{const b=R(12,40),q=R(Math.ceil(100/b),Math.floor(999/b));return[`${b*q} ÷ ${b} =`,q]}]},
 sea:{n:'うみの そこ',need:'helmet',sky:'#5ec8f0',earth:'#1d4e6e',top:'#e8cf8a',mats:[6,7,2,9,3,4],rare:9,
  rows:[[70,30,0,0,0,0],[40,45,15,0,0,0],[20,40,30,0,10,0],[0,40,30,10,20,0],[0,30,20,20,15,15],[0,20,10,35,15,20]],
  lv:['0.1の いくつぶん','しょうすうの たしざん','しょうすうの ひきざん','しょうすう たし・ひき','しょうすう × せいすう','しょうすう ÷ せいすう'],
  q:[()=>{const n=R(2,9);return R(0,1)?[`0.1 が ${n}こで`,n/10,1]:[`${n/10} は 0.1 が □こ　□ =`,n]},
   ()=>{const a=R(1,8),b=R(1,9-a);return[`${a/10} + ${b/10} =`,r1((a+b)/10),1]},
   ()=>{const a=R(2,9),b=R(1,a-1);return[`${a/10} − ${b/10} =`,r1((a-b)/10),1]},
   ()=>{const a=R(11,59),b=R(11,39);return R(0,1)?[`${a/10} + ${b/10} =`,r1((a+b)/10),1]:[`${(a+b)/10} − ${b/10} =`,r1(a/10),1]},
   ()=>{const a=R(11,49),b=R(2,9);return[`${a/10} × ${b} =`,r1(a*b/10),1]},
   ()=>{const b=R(2,9),q=R(11,49);return[`${r1(b*q/10)} ÷ ${b} =`,r1(q/10),1]}]},
 snow:{n:'ゆきやま',need:'coat',sky:'#dceefc',earth:'#5d6f86',top:'#ffffff',mats:[8,2,3,5,4,1],rare:5,
  rows:[[75,15,0,0,0,10],[60,30,10,0,0,0],[45,25,30,0,0,0],[35,15,30,10,10,0],[25,10,25,20,20,0],[20,0,20,30,30,0]],
  lv:['ぶんすうの いみ','ぶんすうの たしざん','ぶんすうの ひきざん','たいぶんすう','やくぶん','ぶんぼの ちがう たしざん'],
  q:[()=>{const d=R(3,9),n=R(2,d-1);return[`${fr(1,d)} が ${n}こで ${fr('□',d)}　□ =`,n]},
   ()=>{const d=R(4,12),a=R(1,d-2),b=R(1,d-1-a);return[`${fr(a,d)} + ${fr(b,d)} = ${fr('□',d)}　□ =`,a+b]},
   ()=>{const d=R(4,12),a=R(2,d-1),b=R(1,a-1);return[`${fr(a,d)} − ${fr(b,d)} = ${fr('□',d)}　□ =`,a-b]},
   ()=>{const d=R(2,9),w=R(1,4),n=R(1,d-1);return[`${w} と ${fr(n,d)} = ${fr('□',d)}　□ =`,w*d+n]},
   ()=>{const b=pk([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,6],[5,6]]),k=R(2,4);return[`${fr(b[0]*k,b[1]*k)} = ${fr(b[0],'□')}　□ =`,b[1]]},
   ()=>{const p=pk([[2,3],[2,4],[3,4],[2,5],[3,6],[4,6],[2,6],[4,5]]),l=p[0]*p[1]/(gcd(p[0],p[1])),a=R(1,p[0]-1),b=R(1,p[1]-1);return[`${fr(a,p[0])} + ${fr(b,p[1])} = ${fr('□',l)}　□ =`,a*l/p[0]+b*l/p[1]]}]},
 magma:{n:'マグマの そこ',need:'suit',sky:'#ffb38a',earth:'#3a1410',top:'#7a2b1a',mats:[10,3,4,5,11,2],rare:11,
  rows:[[60,25,0,0,0,15],[55,25,20,0,0,0],[45,20,20,15,0,0],[40,10,20,20,10,0],[30,10,20,20,20,0],[25,0,15,25,35,0]],
  lv:['けいさんの じゅんじょ','（ ）の ある しき','おおきな かず','2けた×2けた','しょうすう × しょうすう','3けた×2けた'],
  q:[()=>{const a=R(2,20),b=R(2,9),c=R(2,9);return R(0,1)?[`${a} + ${b} × ${c} =`,a+b*c]:[`${a+b*c} − ${b} × ${c} =`,a]},
   ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return R(0,1)?[`(${a} + ${b}) × ${c} =`,(a+b)*c]:[`${c} × (${a+b} − ${b}) =`,c*a]},
   ()=>{const a=R(12,99);return R(0,1)?[`1000 が ${a}こで`,a*1000]:[`${a*100} は 100 が □こ　□ =`,a]},
   ()=>{const a=R(21,79),b=R(21,79);return[`${a} × ${b} =`,a*b]},
   ()=>{const a=R(2,9),b=R(2,9);return[`${a/10} × ${b/10} =`,r2(a*b/100),1]},
   ()=>{const a=R(101,499),b=R(11,39);return[`${a} × ${b} =`,a*b]}]}
};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const WK=Object.keys(W);
const pick=w=>{let r=Math.random()*w.reduce((a,b)=>a+b),i=0;while((r-=w[i])>0)i++;return i};
const newWorld=k=>W[k].rows.flatMap(w=>Array.from({length:7},()=>W[k].mats[pick(w)]));

/* ---- どうぐ ---- */
const TL=[
 {id:'pick',n:'つるはし',max:5,px:['....III','...I..I','..W...I','.W.....','W......'],eff:l=>`ほる たびに +${l-1}こ`,next:l=>`レベル${l+1}：ほる たびに +${l}こ`,
  cost:l=>[[[3,2,2],[1,3,2]],[[3,3,3],[2,4,3]],[[4,2,3],[3,4,3]],[[11,1,2],[5,2,3],[10,3,3]]][l-1]},
 {id:'canteen',n:'すいとう',max:1,px:['..KK..','.UUUU.','UUXUUU','UUUUUU','UUUUUU','.UUUU.'],eff:()=>'さばくへ いける',next:()=>'つくると「さばく」へ いける',cost:()=>[[3,2,2],[1,3,2]]},
 {id:'helmet',n:'せんすいヘルメット',max:1,px:['.IIII.','IICCII','ICCCCI','ICCCCI','IIIIII'],eff:()=>'うみの そこへ いける',next:()=>'つくると「うみの そこ」へ いける',cost:()=>[[6,4,3],[3,2,4],[4,1,2]]},
 {id:'coat',n:'あったかコート',max:1,px:['.RRRR.','RRYYRR','RRRRRR','RRYRRR','RRRRRR','RR..RR'],eff:()=>'ゆきやまへ いける',next:()=>'つくると「ゆきやま」へ いける',cost:()=>[[1,4,3],[7,2,3],[9,1,2]]},
 {id:'suit',n:'たいねつスーツ',max:1,px:['.OOOO.','OOCCOO','OOOOOO','OYOOYO','OOOOOO','OO..OO'],eff:()=>'マグマの そこへ いける',next:()=>'つくると「マグマの そこ」へ いける',cost:()=>[[8,3,4],[3,4,3],[5,1,3]]},
 {id:'lamp',n:'ラッキーランプ',max:3,px:['..K..','.KYK.','KYLYK','.KYK.','..K..'],eff:l=>l?`めずらしい ブロックが でる かくりつ ${l*10}%`:'まだ ない',next:l=>`レベル${l+1}：めずらしい ブロックが ${(l+1)*10}%で おまけ`,
  cost:l=>[[[2,3,3],[4,1,2]],[[3,3,4],[5,1,3]],[[9,1,3],[11,1,1],[4,2,3]]][l]},
 {id:'cart',n:'トロッコ',max:3,px:['I.....I','IIIIIII','IDDDDDI','IIIIIII','.K...K.'],eff:l=>l?`まちの とどけもの +${l}こ ずつ`:'まだ ない',next:l=>`レベル${l+1}：おみせの とどけもの +${l+1}こ`,
  cost:l=>[[[3,3,2],[1,4,2]],[[3,4,3],[6,3,3]],[[4,2,4],[10,2,3]]][l]}
];
const tlv=id=>S.tools[id]||0;
const tneed=c=>c.map(([m,p,n])=>[m,p*n]);

/* ---- せっけいず（lv：まちレベル、k：まちでの やくわり） ---- */
const PC={W:'#c08a4a',S:'#9aa0a6',D:'#9a6634',G:'#4fae4a',I:'#c9ced4',Y:'#f2c230',C:'#5fd6e0',R:'#d2453b',B:'#3b2a1e',L:'#ffe58a',K:'#2b2f3a',X:'#f8fafc',U:'#3b82f6',O:'#f97316',P:'#f9a8d4',V:'#7c3aed',
 N:'#e8cf8a',F:'#c9a55c',A:'#ff7f7f',E:'#cdefff',H:'#f6f1e7',M:'#b8401f',Q:'#b9f2ff'};
const BP=[
 {n:'はたけ',p:[[0,4,4,1]],px:['G.G.G.G.','GGGGGGGG','DDDDDDDD','DDDDDDDD'],k:{give:[0,3]}},
 {n:'いぬごや',p:[[1,3,2,2]],px:['...RR...','..RRRR..','.RRRRRR.','.WWWWWW.','.WWBBWW.','.WWBBWW.'],k:{joy:2}},
 {n:'いしの いえ',p:[[2,4,3,4],[1,5,2,1]],px:['....WW....','...WWWW...','..WWWWWW..','.WWWWWWWW.','.SSSSSSSS.','.SLSSSSLS.','.SSSBBSSS.','.SSSBBSSS.'],k:{pop:4}},
 {n:'みはりの とう',p:[[2,3,3,6],[3,2,2,1]],px:['I.II.I','IIIIII','.SSSS.','.SLLS.','.SSSS.','.SSSS.','.SLLS.','.SSSS.','.SBBS.'],k:{joy:3}},
 {n:'きんの ぞう',p:[[4,2,3,1],[2,3,3,1]],px:['..YY..','..YY..','.YYYY.','Y.YY.Y','..YY..','.Y..Y.','SSSSSS','SSSSSS'],k:{joy:5}},
 {n:'ほうせきの しろ',p:[[2,6,5,4],[3,4,3,1],[5,2,2,1]],px:['C..........C','S.S..CC..S.S','SSS.SSSS.SSS','SSS.SLLS.SSS','SLS.SSSS.SLS','SSSSSSSSSSSS','SSSSIIIISSSS','SLSSIBBISSLS','SSSSIBBISSSS'],k:{pop:10}},
 {n:'ふうしゃ',p:[[1,3,4,2,'はね'],[2,3,3,1,'ねもと']],px:['W.......W','.W.....W.','..W...W..','...W.W...','....R....','...W.W...','..WSSSW..','..SSSSS..','..SLSSS..','..SSSBS..','..SSSBS..'],k:{give:[1,3]}},
 {n:'とうだい',p:[[2,4,5,2,'かべ'],[3,3,3,1,'やね'],[4,2,1,1,'あかり']],px:['...Y...','..YLY..','..KKK..','..RRR..','..XXX..','..RRR..','..XXX..','..RRR..','..XXX..','.SSSSS.','SSSSSSS'],k:{joy:4}},
 {n:'ピラミッド',p:[[2,7,7,1,'いちばん した の だん'],[2,5,5,1,'2だんめ'],[2,3,3,1,'3だんめ'],[4,1,1,1,'てっぺん']],px:['......Y......','.....SSS.....','....SSSSS....','...SSSSSSS...','..SSSSSSSSS..','.SSSSSSSSSSS.','SSSSSSSSSSSSS'],k:{joy:8}},
 {n:'にほんの おしろ',p:[[2,10,3,2,'いしがき'],[1,6,4,3,'かべ'],[4,2,1,2,'しゃちほこ']],px:['..Y........Y..','..KKKKKKKKKK..','...XXXXXXXX...','...XBXXXXBX...','.KKKKKKKKKKKK.','..XXXXXXXXXX..','..XBXXBBXXBX..','KKKKKKKKKKKKKK','.XXXXXXXXXXXX.','.XBXXXBBXXXBX.','SSSSSSSSSSSSSS','SSSSSSSSSSSSSS'],k:{pop:12}},
 {n:'ロケット',p:[[3,3,6,2,'どう'],[4,2,3,1,'エンジン'],[5,2,2,1,'まど']],px:['....R....','...RRR...','...XXX...','..XXUXX..','..XUUUX..','..XXUXX..','..XXXXX..','..XXXXX..','..XRRRX..','.RXXXXXR.','RRXXXXXRR','R.XXXXX.R','...OOO...','....O....'],k:{joy:10}},
 {n:'き の いえ',p:[[1,4,3,1,'かべ'],[0,5,1,1,'じめん']],px:['..GGG..','.GGGGG.','GGGGGGG','..WWW..','.WWWWW.','.WBWLW.','.WBWWW.','DDDDDDD'],k:{pop:3}},
 {n:'てつの はし',p:[[3,6,1,2,'はしげた'],[2,2,3,2,'はしら']],px:['I..........I','II........II','IIIIIIIIIIII','S..........S','S..........S','S..........S'],k:{joy:3}},
 {n:'ほかけぶね',p:[[1,5,2,1,'ふね'],[1,1,4,1,'マスト'],[3,2,3,1,'ほ']],px:['....W....','....WXX..','....WXXX.','....WXXX.','....WXX..','....W....','WWWWWWWWW','.WWWWWWW.','UUUUUUUUU'],k:{give:[6,3]}},
 {n:'でんしゃ',p:[[3,6,3,1,'しゃたい'],[4,2,2,1,'ライト'],[2,4,1,1,'せんろ']],px:['RRRRRRRRRR','RLLRLLRLLR','RLLRLLRLLR','RRRRRRRRRR','YYYYYYYYYY','.K..K..K..','SSSSSSSSSS'],k:{give:[2,3]}},
 {n:'がっこう',p:[[2,8,4,1,'こうしゃ'],[1,4,2,1,'こうもん'],[4,1,1,1,'とけい']],px:['.....YY.....','....YXXY....','.RRRRRRRRRR.','.XLXLXXLXLX.','.XXXXXXXXXX.','.XLXLBBLXLX.','.XXXXBBXXXX.','GGGGGGGGGGGG'],k:{pop:6}},
 {n:'かんらんしゃ',p:[[3,4,4,1,'わ'],[5,2,2,2,'ゴンドラ'],[2,2,3,1,'あし']],px:['...PIIIP...','..I.....I..','.U...I...U.','I....I....I','I.IIIOIII.I','I....I....I','.O...I...O.','..I.SIS.I..','...PSISP...','...S...S...','..SS...SS..'],k:{joy:7}},
 {n:'ドラゴンの ぞう',p:[[5,3,3,2,'からだ'],[4,4,2,1,'つの'],[2,4,2,1,'だいざ']],px:['Y......Y','YY....YY','.VVVVVV.','VVCVVCVV','VVVVVVVV','.VVRRVV.','..VVVV..','.VV..VV.','SSSSSSSS','SSSSSSSS'],k:{joy:9}},
 {n:'ほしの とう',p:[[5,3,6,1,'とう'],[4,3,3,1,'ほし'],[3,4,4,2,'どだい'],[2,5,2,1,'かいだん']],px:['....Y....','...YYY...','YYYYYYYYY','..YYYYY..','.YY...YY.','...CCC...','...CVC...','...CCC...','...CVC...','...CCC...','..IIIII..','.IIIIIII.','SSSSSSSSS'],k:{joy:8}},
 {n:'うちゅう ステーション',p:[[3,8,3,1,'ほんたい'],[4,4,4,2,'パネル'],[5,2,3,1,'コア']],px:['UUUU........UUUU','UUUU...CC...UUUU','UUUU..CCCC..UUUU','UUUUIIIIIIIIUUUU','UUUU..IIII..UUUU','UUUU..IXXI..UUUU','UUUU..IIII..UUUU','UUUU...YY...UUUU','.......Y........'],k:{joy:12}},
 {n:'すなの おしろ',lv:1,p:[[6,4,3,2,'かべ'],[2,3,1,2,'はたざお']],px:['R......R','N.N..N.N','NNN..NNN','NNNNNNNN','NFNNNNFN','NNNBBNNN','NNNBBNNN','FFFFFFFF'],k:{joy:4}},
 {n:'オアシス',lv:1,p:[[6,5,1,2,'すなはま'],[1,3,2,1,'やしのき']],px:['..GGG...','.GG.GG..','G..W..G.','...W....','...W....','UUUWUUU.','NNNNNNNN'],k:{give:[1,2]}},
 {n:'サンゴの いえ',lv:2,p:[[7,3,3,2,'かべ'],[6,4,1,1,'にわ']],px:['..AAAA..','.AAAAAA.','AAAAAAAA','.AHAAHA.','.AAABAA.','.AAABAA.','NNNNNNNN'],k:{pop:5}},
 {n:'かまくら',lv:2,p:[[8,4,3,1,'ゆきの かべ']],px:['...EEEE...','.EEEEEEEE.','EEEEEEEEEE','EEEEBBEEEE','EEEBBBBEEE','XXXXXXXXXX'],k:{pop:3}},
 {n:'いちば',lv:2,p:[[1,4,3,1,'やたい'],[2,4,2,1,'ゆか']],px:['RXRXRXRX','RXRXRXRX','........','W.YYOO.W','W.GGRR.W','WWWWWWWW','DDDDDDDD'],k:{give:[3,2]}},
 {n:'しんじゅの とう',lv:3,p:[[9,1,3,2,'かざり'],[2,3,4,1,'とう']],px:['...H...','..HHH..','...H...','..SSS..','..SLS..','..SSS..','..SLS..','.SSSSS.','SSSSSSS'],k:{joy:6}},
 {n:'おんせん',lv:3,p:[[10,3,2,1,'あつい いし'],[2,4,2,1,'ふろ']],px:['..X..X..X.','.X..X..X..','..X..X..X.','SSSSSSSSSS','SUUUUUUUUS','SUUUUUUUUS','SSSSSSSSSS'],k:{joy:6}},
 {n:'こおりの しろ',lv:4,p:[[8,5,4,2,'かべ'],[5,2,1,1,'かざり']],px:['E...EE...E','EE.EEEE.EE','EEEEEEEEEE','EEXEEEEXEE','EEEECCEEEE','EEEEBBEEEE','EEEEBBEEEE','XXXXXXXXXX'],k:{pop:9}},
 {n:'かざん かんそくじょ',lv:5,p:[[10,3,4,1,'かざん'],[3,3,2,2,'たてもの']],px:['....O.....','...OMO....','..MMMMM...','.MMMMMMM..','MMMMMMMMMI','MMMMMMMIII','MMMMMMMIBI'],k:{give:[11,1]}},
 {n:'ダイヤの かんむり',lv:6,p:[[11,2,2,1,'ダイヤ'],[4,3,2,1,'わ']],px:['Q..Q..Q','QQ.Q.QQ','QQQQQQQ','YQYQYQY','YYYYYYY','.SSSSS.','SSSSSSS'],k:{joy:15}}
];
const need=pt=>pt[1]*pt[2]*pt[3];
const totals=b=>{const t={};b.p.forEach(pt=>t[pt[0]]=(t[pt[0]]||0)+need(pt));return t};
const canBuild=b=>Object.entries(totals(b)).every(([m,n])=>S.inv[m]>=n);
const pix=(rows,sz,fit)=>{const w=rows[0].length,h=rows.length;let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!='.')r+=`<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${PC[c]}"/>`}));return `<svg viewBox="0 0 ${w} ${h}" ${sz?`width="${w*sz}"`:''} ${fit?'preserveAspectRatio="xMidYMax meet" width="100%" height="100%"':''} shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};

/* ---- セーブ（むかしの きろくも そのまま よめる） ---- */
const KEY='block-tanken-v1';
let S={inv:[],world:null,calc:[],built:[],mute:false,dug:0,got:[],boss:0,kdug:0,qc:[]};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.inv)S=Object.assign(S,s)}catch(e){}
const pad=a=>{a=Array.isArray(a)?a:[];while(a.length<NM)a.push(0);return a};
S.inv=pad(S.inv);S.got=pad(S.got);S.dug=S.dug||0;S.boss=S.boss||0;S.kdug=S.kdug||0;S.qc=S.qc||[];S.calc=S.calc||[];S.built=S.built||[];
S.worlds=S.worlds||{};if(!S.worlds.home)S.worlds.home=Array.isArray(S.world)&&S.world.length===42?S.world:newWorld('home');
S.wld=W[S.wld]?S.wld:'home';S.tools=S.tools||{};if(!S.tools.pick)S.tools.pick=1;S.tcalc=S.tcalc||{};S.wdug=S.wdug||{};S.sd=S.sd||{};S.claims=S.claims||0;
if(!S.mode)S.mode='math';
const save=()=>{S.world=S.worlds.home;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

let ac=null;
const tone=(fs,len=.11,type='square')=>{if(S.mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')ac.resume();let t=ac.currentTime;fs.forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+len*1.8);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len*2);t+=len})}catch(e){}};
const setMute=()=>{$('#mute').textContent=S.mute?'おと なし':'おと あり'};

/* ---- まち ---- */
const COLS=6,TLV=[0,4,10,18,28,40,55,72,92,115,140];
const kindOf=i=>BP[i].k||{};
const townScore=()=>S.place.reduce((a,i)=>i<0?a:a+(kindOf(i).pop||0)+(kindOf(i).joy||0)+(kindOf(i).give?2:0),0);
const townLv=()=>TLV.filter(t=>townScore()>=t).length;
const pop=()=>S.place.reduce((a,i)=>i<0?a:a+(kindOf(i).pop||0),0);
const cap=()=>COLS*Math.min(8,2+townLv());
const fitPlace=()=>{while(S.place.length<cap())S.place.push(-1)};
const stock=()=>{const c={};S.built.forEach(i=>c[i]=(c[i]||0)+1);S.place.forEach(i=>{if(i>=0)c[i]--});return c};
if(!Array.isArray(S.place)){S.place=[];for(let g=0;g<20;g++){fitPlace();const st=stock();const nx=Object.keys(st).find(k=>st[k]>0);const e=S.place.indexOf(-1);if(nx==null||e<0)break;S.place[e]=+nx}}
fitPlace();
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const dayN=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(new Date(y,m-1,d).getTime()/864e5)};
if(!S.lastDay)S.lastDay=today();
let SEL=null;

/* ---- がめん ---- */
const seen=i=>i<6||S.got[i]>0||S.inv[i]>0;
const drawInv=(up=-1)=>{$('#inv').innerHTML=M.map((m,i)=>seen(i)?`<span class="chip${i==up?' up':''}"><span class="sw m${i}"></span><span>${m.k}<br>${S.inv[i]}<small> こ</small></span></span>`:'').join('')};
const grid=()=>S.worlds[S.wld]||(S.worlds[S.wld]=newWorld(S.wld));
const drawWorlds=()=>{$('#worlds').innerHTML=WK.map(k=>{const w=W[k],open=!w.need||tlv(w.need)>0;return `<button class="wb" data-w="${k}" aria-pressed="${k==S.wld}" ${open?'':'disabled'} style="--sky:${w.sky};--earth:${w.earth}"><span class="wsw"></span>${w.n}${open?'':`<small>🔒 ${TL.find(t=>t.id==w.need).n}が いる</small>`}</button>`}).join('')};
const drawMine=()=>{const w=W[S.wld],g=$('.ground');g.style.setProperty('--sky',w.sky);g.style.setProperty('--earthc',w.earth);g.style.setProperty('--top',w.top);
  $('#grid').innerHTML=grid().map((m,i)=>m<0?`<button class="blk gone" disabled aria-label="ほった あと"></button>`:`<button class="blk m${m}" data-i="${i}" aria-label="${M[m].k}"></button>`).join('')};
const drawBuild=()=>{const tl=townLv();
  $('#bps').innerHTML=BP.map((b,i)=>{
    const lock=(b.lv||0)>tl,c=S.calc[i],built=S.built.filter(x=>x==i).length,ok=c&&canBuild(b),kk=b.k||{};
    const role=kk.pop?`すむ ひと ${kk.pop}にん`:kk.joy?`たのしさ +${kk.joy}`:kk.give?`まいにち ${M[kk.give[0]].k}を ${kk.give[1]}こ`:'';
    const li=c?Object.entries(totals(b)).map(([m,nd])=>{const hv=S.inv[m];return `<li><span class="sw m${m}"></span>${M[m].k}：${nd}こ <small>（もっている ${hv}）</small>${hv<nd?` <span class="short">あと ${nd-hv}</span>`:''}</li>`}).join('')
      :b.p.map(pt=>`<li><span class="sw m${pt[0]}"></span>${M[pt[0]].k}<small>${pt[4]?`（${pt[4]}）`:''}：よこ${pt[1]}×たて${pt[2]}${pt[3]>1?`が ${pt[3]}こ`:''}</small> → ？こ</li>`).join('');
    return `<div class="bp${built?'':' no'}"><div class="pv">${pix(b.px)}</div><h3>${b.n}</h3><p class="role">${role}</p>${lock?`<p class="lockt">🔒 まち レベル${b.lv}で ひらくよ（いま レベル${tl}）</p>`:`<ul class="need">${li}</ul>${built?`<span class="done">たてた かず：${built}</span>`:''}${c?`<button class="go" data-b="${i}" ${ok?'':'disabled'}>${ok?'たてる！':'ブロックを あつめよう'}</button>`:`<button class="go q" data-c="${i}">なんこ いるか けいさんする</button>`}`}</div>`}).join('')};
const gifts=()=>{const per={};S.place.forEach(i=>{const g=i>=0&&kindOf(i).give;if(g){(per[g[0]]=per[g[0]]||[]).push(g[1]+tlv('cart'))}});return per};
const pendingDays=()=>Math.min(7,Math.max(0,dayN(today())-dayN(S.lastDay)));
const drawTown=()=>{fitPlace();const lv=townLv(),sc=townScore(),nx=TLV[lv],st=stock(),days=pendingDays(),per=gifts();
  if(days>0&&!Object.keys(per).length){S.lastDay=today();save()}
  $('#tstat').innerHTML=`<div><b>まち レベル ${lv}</b><small>${nx!=null?`つぎの レベルまで あと ${nx-sc}`:'さいこう レベル！'}</small><div class="qbar"><i style="width:${nx!=null?Math.min(100,(sc-(TLV[lv-1]||0))/(nx-(TLV[lv-1]||0))*100):100}%"></i></div></div><div><b>${pop()}にん</b><small>すんでいる ひと</small></div><div><b>${sc}</b><small>まちポイント</small></div>`;
  $('#gift').innerHTML=days>0&&Object.keys(per).length?`<div class="giftb"><span>🎁 まちから ${days}にちぶんの とどけものが あるよ！</span><button id="giftGo">けいさんして うけとる</button></div>`:'';
  const ks=Object.keys(st).filter(k=>st[k]>0);
  if(SEL!=null&&!(st[SEL]>0))SEL=null;
  $('#stock').innerHTML=ks.length?ks.map(k=>`<button class="sk" data-s="${k}" aria-pressed="${SEL==k}"><span class="skp">${pix(BP[k].px,0,1)}</span>${BP[k].n}<small>×${st[k]}</small></button>`).join(''):'<p class="soft0">まだ おいていない たてものは ないよ。「つくる」で たてよう。</p>';
  $('#townLead').textContent=SEL!=null?`「${BP[SEL].n}」を おく ばしょを タップしてね`:'たてものを えらんで、あいている ばしょに おこう。おいた たてものを タップすると しまえるよ。';
  $('#tgrid').innerHTML=S.place.map((i,c)=>`<button class="tc${i<0?' e':''}" data-p="${c}" aria-label="${i<0?'あきち':BP[i].n}">${i<0?'':pix(BP[i].px,0,1)}</button>`).join('')};
let tab='mine';
const TABS=['mine','build','tool','trade','town','quest'];
const setTab=t=>{tab=t;for(const b of $$('.tabs button'))b.setAttribute('aria-pressed',b.dataset.t==t);for(const s of TABS)$('#'+s).hidden=s!=t;if(t=='quest')drawQuest();if(t=='trade')drawTrade();if(t=='build')drawBuild();if(t=='town')drawTown();if(t=='tool')drawTools()};

/* ---- けいさんパネル ---- */
let K=null;
const quiz=o=>{K=Object.assign({i:0,tries:0,inp:'',lock:false,miss:false},o);$('#qt').textContent=o.title;$('#qsw').className='sw m'+o.mat;$('#qm').textContent='';$('#qm').className='msg';$('#ov').hidden=false;qdraw();requestAnimationFrame(()=>{fitMemo();wipe()})};
const qdraw=()=>{const dec=!!(K.steps[K.i]&&K.steps[K.i][3]);$('#pad').classList.toggle('dec',dec);
  $('#qs').innerHTML=K.steps.slice(0,K.i+1).map(([t,v,sm],k)=>`<li class="${k==K.i?'now':''}">${sm?`<small>${sm}</small>`:''}<span>${t}</span><span class="bx${k<K.i||K.show?' ok':''}" id="${k==K.i?'cur':''}">${k<K.i?v:(K.inp||' ')}</span></li>`).join('')};
const close=()=>{$('#ov').hidden=true;$('.sheet').classList.remove('km');K=null;KQ=null};

/* ---- メモ ---- */
const cv=$('#cv'),cx=cv.getContext('2d');let pen='k',drawing=false,last=null;
const wipe=()=>{cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore()};
const fitMemo=()=>{const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;if(!r.width||!r.height)return;const w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width==w&&cv.height==h)return;let keep=null;try{if(cv.width&&cv.height){keep=document.createElement('canvas');keep.width=cv.width;keep.height=cv.height;keep.getContext('2d').drawImage(cv,0,0)}}catch(e){}cv.width=w;cv.height=h;if(keep)cx.drawImage(keep,0,0);cx.setTransform(d,0,0,d,0,0);cx.lineCap=cx.lineJoin='round'};
const memoRO=new ResizeObserver(fitMemo);memoRO.observe(cv);
const pt=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const stroke=(a,b,pr)=>{cx.globalCompositeOperation=pen=='e'?'destination-out':'source-over';cx.strokeStyle=pen=='r'?'#d2453b':'#1f2a1c';cx.lineWidth=pen=='e'?26:(pr>0&&pr<1?2+pr*3:3.5);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()};
cv.addEventListener('pointerdown',e=>{e.preventDefault();fitMemo();drawing=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}last=pt(e);stroke(last,{x:last.x+.1,y:last.y+.1},e.pressure)});
cv.addEventListener('pointermove',e=>{if(!drawing)return;e.preventDefault();const p=pt(e);stroke(last,p,e.pressure);last=p});
for(const ev of ['pointerup','pointercancel','pointerleave'])cv.addEventListener(ev,()=>{drawing=false});
document.querySelector('.mtools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p=='c'){wipe();return}pen=b.dataset.p;for(const x of $$('.mtools [data-p]:not([data-p=c])'))x.setAttribute('aria-pressed',x==b)});
const press=k=>{
  if(!K||K.lock)return;
  if(k=='del'){K.inp=K.inp.slice(0,-1);qdraw();return}
  if(k=='go'){if(K.inp!==''&&K.inp!=='.')qcheck();return}
  if(k=='.'){if(!(K.steps[K.i]&&K.steps[K.i][3])||K.inp.includes('.'))return;K.inp=(K.inp||'0')+'.';qdraw();return}
  if(K.inp.length<7){K.inp=(K.inp=='0'?'':K.inp)+k;qdraw();tone([700],.03,'sine')}
};
const same=(a,v)=>Math.abs(parseFloat(a)-v)<1e-9;
const qcheck=()=>{
  const [,v]=K.steps[K.i],m=$('#qm');
  if(same(K.inp,v)){
    K.i++;K.inp='';K.tries=0;
    if(K.i<K.steps.length){tone([784],.08);m.textContent='せいかい！ つぎ';m.className='msg ok';qdraw();return}
    K.i--;K.inp=String(v);K.show=true;qdraw();K.lock=true;
    tone([523,784,1047],.08);m.textContent=K.okMsg;m.className='msg ok';
    const f=K.done;setTimeout(()=>{close();f(!K?.miss)},900);
  }else{
    K.tries++;K.miss=true;const s=$('.sheet');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');tone([180],.15,'sine');
    if(K.tries<2){m.textContent='おしい！ もう いちど';m.className='msg ng';K.inp='';setTimeout(qdraw,300);return}
    m.textContent=`こたえは ${v}`;m.className='msg ng';
    if(K.fail){K.inp=String(v);qdraw();K.lock=true;const f=K.fail;setTimeout(()=>{close();f()},1800);return}
    K.i++;K.tries=0;K.inp='';if(K.i<K.steps.length){qdraw();return}
    K.i--;K.inp=String(v);qdraw();K.lock=true;const f=K.done;setTimeout(()=>{close();f()},1600);
  }
};

/* ---- えらぶ もんだい（かんじ・えいご・ことば・とけい・おかね） ---- */
let KQ=null;
const KJ=window.KANJI;
const kq=g=>{const L=KJ[g],e=L[RN(L.length)],[k,w,r,p]=e,i=w.indexOf(k),a=w.slice(0,i),b=w.slice(i+1);
  if(Math.random()<.5){const ch=[r,...shuf2([...new Set(L.filter(x=>x[2]!=r).map(x=>x[2]))]).slice(0,3)];return{html:`<div class="qhint">よみかたは どれ？（${g}ねんの かんじ）</div><div class="kw">${a}<span class="t">${k}</span>${b}</div>`,ch:shuf2(ch),ans:r,isK:false,note:`「${w}」（${r}）`}}
  const ch=[k,...shuf2([...new Set(L.filter(x=>x[0]!=k&&!w.includes(x[0])).map(x=>x[0]))]).slice(0,3)];
  return{html:`<div class="qhint">□に はいる かんじは？（${g}ねんの かんじ）</div><div class="ky">${r}</div><div class="kw">${a}<ruby><span class="kbox"></span><rt>${p}</rt></ruby>${b}</div>`,ch:shuf2(ch),ans:k,isK:true,note:`「${w}」（${r}）`}};
const choose=(ans,pool,n=4)=>shuf2([ans,...shuf2([...new Set(pool.map(String))].filter(x=>x!==String(ans))).slice(0,n-1)]);
const big=(h,t)=>`<div class="qhint">${h}</div><div class="qbig">${t}</div>`;
const EN=[
 [['dog','いぬ'],['cat','ねこ'],['bird','とり'],['fish','さかな'],['pig','ぶた'],['cow','うし'],['red','あか'],['blue','あお'],['yellow','きいろ'],['green','みどり'],['black','くろ'],['white','しろ']],
 [['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7'],['eight','8'],['nine','9'],['ten','10'],['eleven','11'],['twelve','12']],
 [['apple','りんご'],['banana','バナナ'],['milk','ぎゅうにゅう'],['egg','たまご'],['rice','ごはん'],['bread','パン'],['water','みず'],['cake','ケーキ'],['juice','ジュース'],['orange','オレンジ']],
 [['head','あたま'],['hand','て'],['eye','め'],['nose','はな'],['mouth','くち'],['book','ほん'],['pencil','えんぴつ'],['bag','かばん'],['desk','つくえ'],['chair','いす']],
 [['run','はしる'],['jump','とぶ'],['eat','たべる'],['swim','およぐ'],['sing','うたう'],['read','よむ'],['sleep','ねる'],['walk','あるく'],['play','あそぶ'],['write','かく']],
 [['Monday','げつようび'],['Tuesday','かようび'],['Wednesday','すいようび'],['Thursday','もくようび'],['Friday','きんようび'],['Saturday','どようび'],['Sunday','にちようび'],['January','1がつ'],['April','4がつ'],['December','12がつ']]];
const qEigo=row=>{const L=EN[row],[e,j]=pk(L);
  return Math.random()<.5?{html:big('にほんごで いうと？',`<span class="en">${e}</span>`),ch:choose(j,L.map(x=>x[1])),ans:j,note:`${e} ＝ ${j}`}
    :{html:big('えいごで いうと？',j),ch:choose(e,L.map(x=>x[0])),ans:e,note:`${j} ＝ ${e}`,en:1}};
const HG='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const kata=s=>s.replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const OPP=[['おおきい','ちいさい'],['たかい','ひくい'],['ながい','みじかい'],['はやい','おそい'],['おもい','かるい'],['あかるい','くらい'],['ひろい','せまい'],['つよい','よわい'],['あつい','さむい'],['あける','しめる'],['いく','くる'],['かう','うる']];
const NAK={'くだもの':['りんご','みかん','ぶどう','もも','いちご'],'どうぶつ':['いぬ','ねこ','うま','さる','くま'],'のりもの':['でんしゃ','バス','ふね','ひこうき','くるま'],'がっき':['ピアノ','たいこ','ふえ','ギター','すず']};
const KOT=[['さるも きから ＿＿','おちる'],['いそがば ＿＿','まわれ'],['ちりも つもれば ＿＿と なる','やま'],['いしの うえにも ＿＿ねん','さん'],['ねこに ＿＿','こばん'],['はなより ＿＿','だんご'],['あめふって ＿＿ かたまる','じ'],['ななころび ＿＿おき','や']];
const GIO=[['ワンワン','いぬ'],['ニャー','ねこ'],['モー','うし'],['ブーブー','ぶた'],['ケロケロ','かえる'],['コケコッコー','にわとり'],['メェー','ひつじ'],['ヒヒーン','うま']];
const qKotoba=row=>{
  if(row==0){const i=RN(HG.length-1);return{html:big('つぎの もじは？',`${HG[i]} → ？`),ch:choose(HG[i+1],[...HG]),ans:HG[i+1],note:`${HG[i]} の つぎは ${HG[i+1]}`}}
  if(row==1){const c=pk([...HG.slice(0,45)]);return{html:big('カタカナで かくと？',c),ch:choose(kata(c),[...kata(HG)]),ans:kata(c),note:`${c} ＝ ${kata(c)}`}}
  if(row==2){const [a,b]=pk(OPP),f=Math.random()<.5;return{html:big('はんたいの ことばは？',`「${f?a:b}」`),ch:choose(f?b:a,OPP.map(x=>x[f?1:0])),ans:f?b:a,note:`${f?a:b} ⇔ ${f?b:a}`}}
  if(row==3){const ks=Object.keys(NAK),c=pk(ks),o=pk(ks.filter(x=>x!=c)),three=shuf2(NAK[c]).slice(0,3),odd=pk(NAK[o]);return{html:big('なかまはずれは どれ？','ひとつだけ ちがう なかま'),ch:shuf2([...three,odd]),ans:odd,note:`${odd} だけ「${c}」じゃないね`}}
  if(row==4){const [t,a]=pk(KOT);return{html:big('＿＿に はいる ことばは？',t),ch:choose(a,KOT.map(x=>x[1])),ans:a,note:t.replace('＿＿',a)}}
  const [s,a]=pk(GIO);return{html:big('この なきごえは だれ？',`「${s}」`),ch:choose(a,GIO.map(x=>x[1])),ans:a,note:`${a}は「${s}」`}};
const fun=m=>[1,3,4,6,8,0].includes(m%10)?'ぷん':'ふん';
const tstr=(h,m)=>`${h}じ${m?` ${m}${fun(m)}`:''}`;
const clock=(h,m)=>{const ha=((h%12)+m/60)*30,ma=m*6;let n='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;n+=`<text x="${50+38*Math.sin(a)}" y="${50-38*Math.cos(a)+4}" text-anchor="middle" font-size="10" font-weight="800" fill="#1f2a1c">${i}</text>`}
  let t='';for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r0=i%5?44:42;t+=`<line x1="${50+r0*Math.sin(a)}" y1="${50-r0*Math.cos(a)}" x2="${50+46*Math.sin(a)}" y2="${50-46*Math.cos(a)}" stroke="#1f2a1c" stroke-width="${i%5?.6:1.4}"/>`}
  return `<svg class="clk" viewBox="0 0 100 100" aria-label="とけい"><circle cx="50" cy="50" r="48" fill="#fffef8" stroke="#1f2a1c" stroke-width="2.5"/>${t}${n}<line x1="50" y1="50" x2="${50+24*Math.sin(ha*Math.PI/180)}" y2="${50-24*Math.cos(ha*Math.PI/180)}" stroke="#d2453b" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+36*Math.sin(ma*Math.PI/180)}" y2="${50-36*Math.cos(ma*Math.PI/180)}" stroke="#1f2a1c" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#1f2a1c"/></svg>`};
const qTokei=row=>{let h=R(1,12),m=0,dm=0,dh=0,q='なんじ なんぷん？';
  if(row==1)m=pk([0,30]);if(row==2)m=R(0,11)*5;if(row==3)m=R(0,59);
  if(row==4){m=pk([0,30]);dh=R(1,3);q=`この ${dh}じかん あとは？`}
  if(row==5){m=R(2,11)*5;dm=pk([10,15,20,25,30,40]);q=`この ${dm}${fun(dm)} あとは？`}
  const tm=(h*60+m+dh*60+dm),H=((Math.floor(tm/60)-1)%12)+1,Mi=tm%60,ans=tstr(H,Mi);
  const pool=[tstr(((H)%12)+1,Mi),tstr(H,(Mi+5)%60),tstr(((H+10)%12)+1,Mi),tstr(H,(Mi+30)%60),tstr((Math.floor(Mi/5)%12)||12,H*5%60)];
  return{html:`<div class="qhint">${q}</div>${clock(h,m)}`,ch:choose(ans,pool),ans,note:`こたえは ${ans}`}};
const COIN={1:'#c9ced4',5:'#d9b44a',10:'#b87333',50:'#dfe3e8',100:'#d4d8de',500:'#e0c068'};
const coins=list=>list.map(v=>v>=1000?`<span class="bill">${v}<small>えん</small></span>`:`<span class="coin" style="--c:${COIN[v]}">${v}</span>`).join('');
const qOkane=row=>{let html,ans;
  if(row<3){const sets=[[1,10],[10,50,100],[100,500,1000]][row],cnt=[[1,6],[1,4],[1,3]][row];let list=[];sets.forEach(v=>{const n=R(cnt[0]-1+(v==sets[0]?1:0),cnt[1]);for(let i=0;i<n;i++)list.push(v)});
    ans=list.reduce((a,b)=>a+b,0);html=`<div class="qhint">ぜんぶで いくら？</div><div class="money">${coins(list)}</div>`}
  else if(row==3){const p=R(11,95);ans=100-p;html=big('おつりは いくら？',`100えん だして ${p}えんの ものを かう`)}
  else if(row==4){const p=R(12,98)*10;ans=1000-p;html=big('おつりは いくら？',`1000えん だして ${p}えんの ものを かう`)}
  else{const p=pk([80,90,120,150,180,250]),n=R(2,6);ans=p*n;html=big('ぜんぶで いくら？',`1こ ${p}えんの パンを ${n}こ`)}
  const ch=choose(`${ans}えん`,[ans+10,ans-10,ans+1,ans+100,ans-1,ans+5].filter(x=>x>0).map(x=>`${x}えん`));
  return{html,ch,ans:`${ans}えん`,note:`こたえは ${ans}えん`}};
const MODES={math:{l:'🔢 さんすう',x:1},kanji:{l:'📜 かんじ',x:2},eigo:{l:'🔤 えいご',x:2},kotoba:{l:'あ ことば',x:2},tokei:{l:'🕐 とけい',x:2},okane:{l:'💰 おかね',x:2}};
const MLV={kanji:r=>`${r+1}ねんの かんじ`,eigo:r=>['どうぶつ・いろ','かず','たべもの','からだ・もの','うごき','ようび・つき'][r],kotoba:r=>['ひらがな','カタカナ','はんたいことば','なかまはずれ','ことわざ','なきごえ'][r],tokei:r=>['ちょうど','はん','5ふん','1ぷん','なんじかん あと','なんぷん あと'][r],okane:r=>['1えん・10えん','10・50・100えん','100・500・1000えん','100えんの おつり','1000えんの おつり','かいもの'][r]};
const qFor=(mode,row)=>mode=='kanji'?kq(row+1):mode=='eigo'?qEigo(row):mode=='kotoba'?qKotoba(row):mode=='tokei'?qTokei(row):qOkane(row);
const kquiz=o=>{K=null;KQ=Object.assign({tries:0,lock:false},o);$('.sheet').classList.add('km');$('#qt').textContent=o.title;$('#qsw').className='sw m'+o.mat;$('#qm').textContent='';$('#qm').className='msg';
  $('#qs').innerHTML=`<li class="kq">${o.q.html}<div class="kc4">${o.q.ch.map(c=>`<button class="${o.q.isK?'k':''}${o.q.en?' en':''}" data-c="${c}">${c}</button>`).join('')}</div></li>`;$('#ov').hidden=false};
$('#qs').addEventListener('click',e=>{const b=e.target.closest('.kc4 button');if(!b||!KQ||KQ.lock||b.classList.contains('ng'))return;const q=KQ.q,m=$('#qm');
  if(b.dataset.c==q.ans){KQ.lock=true;b.classList.add('ok');m.textContent=`せいかい！ ${q.note} ${KQ.okMsg}`;m.className='msg ok';tone([523,784,1047],.08);const f=KQ.done;setTimeout(()=>{close();f()},1200)}
  else{KQ.tries++;b.classList.add('ng');tone([180],.15,'sine');
    if(KQ.tries<2){m.textContent='おしい！ もう いちど';m.className='msg ng'}
    else{KQ.lock=true;[...$$('.kc4 button')].find(x=>x.dataset.c==q.ans)?.classList.add('ok');m.textContent=`こたえは「${q.ans}」。${q.note}`;m.className='msg ng';setTimeout(close,2400)}}});
const drawMode=()=>{const w=W[S.wld];
  $('#modeT').innerHTML='<span>もんだい：</span>'+Object.entries(MODES).map(([k,v])=>`<button data-mode="${k}" aria-pressed="${k==S.mode}">${v.l}${v.x>1?'<small>×2</small>':''}</button>`).join('');
  const mats=[...new Set(w.mats)];
  $('#legend').innerHTML=`<div class="lgm">${mats.map(i=>`<span><span class="sw m${i}"></span>${M[i].k} +${M[i].y*MODES[S.mode].x+tlv('pick')-1}</span>`).join('')}</div><div class="lgr">${[0,1,2,3,4,5].map(r=>`<span><b>${r+1}だんめ</b> ${S.mode=='math'?(S.wld=='home'?'':w.lv[r]):MLV[S.mode](r)}</span>`).join('')}</div>${S.mode=='math'&&S.wld=='home'?`<p class="soft0">はじまりの どうくつは ブロックごとに もんだいが かわるよ（${M.slice(0,6).map((m,i)=>`${m.k}：${LV[i]}`).join('、')}）</p>`:''}`};
$('#modeT').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(!b)return;S.mode=b.dataset.mode;save();drawMode();tone([600])});
$('#worlds').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b||b.disabled)return;S.wld=b.dataset.w;save();drawWorlds();drawMine();drawMode();tone([523,659],.07)});

/* ---- ほる ---- */
const gain=(m,i,y,mode)=>{const w=W[S.wld];let extra='';S.inv[m]+=y;S.got[m]+=y;grid()[i]=-1;S.dug++;S.wdug[S.wld]=(S.wdug[S.wld]||0)+1;if(mode!='math'){S.sd[mode]=(S.sd[mode]||0)+1;if(mode=='kanji')S.kdug++}
  if(tlv('lamp')&&Math.random()<tlv('lamp')*.1){S.inv[w.rare]++;S.got[w.rare]++;extra=w.rare}
  save();const el=$(`.blk[data-i="${i}"]`);if(el)el.classList.add('hit');drawInv(extra!==''?extra:m);setTimeout(drawMine,450);
  if(extra!==''){$('#bossInfo').textContent=`✨ ラッキー！ ${M[extra].k}が 1こ おまけで でた！`}};
$('#grid').addEventListener('click',e=>{
  const b=e.target.closest('.blk:not(.gone)');if(!b)return;
  const i=+b.dataset.i,m=grid()[i],row=Math.floor(i/7),mode=S.mode,x=MODES[mode].x,y=M[m].y*x+tlv('pick')-1,hm=S.wld=='home';
  if(mode!='math'){kquiz({title:`${M[m].k}を ほる（+${y}こ）`,mat:m,q:qFor(mode,hm&&mode=='kanji'?Math.min(5,W.home.mats.indexOf(m)):row),okMsg:`${M[m].k} を ${y}こ ゲット！`,done:()=>gain(m,i,y,mode)});return}
  const [t,v,dec]=hm?Q[m]():W[S.wld].q[row]();
  quiz({title:`${M[m].k}を ほる（+${y}こ）`,mat:m,steps:[[t,v,'',dec]],okMsg:`${M[m].k} を ${y}こ ゲット！`,done:()=>gain(m,i,y,'math'),fail:()=>{}});
});
$('#newWorld').onclick=()=>{S.worlds[S.wld]=newWorld(S.wld);save();drawMine();tone([392,523],.08)};

/* ---- つくる ---- */
const shortSteps=T=>{const st=[];Object.entries(T).forEach(([m,nd])=>{const hv=S.inv[m];if(hv<nd)st.push([`${nd} − ${hv} =`,nd-hv,`${M[m].k}は いま ${hv}こ。あと なんこ いる？`])});return st};
$('#bps').addEventListener('click',e=>{
  const c=e.target.closest('[data-c]'),g=e.target.closest('[data-b]');
  if(c){const bi=+c.dataset.c,b=BP[bi],steps=[];
    b.p.forEach(([m,w,h,n,lb])=>{const nm=lb||'かべ';if(w*h>1)steps.push([`${w} × ${h} =`,w*h,`${M[m].k}（${nm}）：よこ ${w}こ、たて ${h}こ ${n>1?'の 1こぶん':''}`]);if(n>1)steps.push([`${w*h} × ${n} =`,w*h*n,`${M[m].k}（${nm}）：それが ${n}こ`])});
    const T=totals(b);Object.entries(T).forEach(([m,nd])=>{const ps=b.p.filter(pt=>pt[0]==m);if(ps.length>1)steps.push([ps.map(need).join(' + ')+' =',nd,`${M[m].k}は ぜんぶで なんこ？`])});
    steps.push(...shortSteps(T));
    if(!steps.length)steps.push([`${need(b.p[0])} × 1 =`,need(b.p[0]),'いる かず']);
    quiz({title:`${b.n} の せっけいず`,mat:b.p[0][0],steps,okMsg:'けいさん かんりょう！',done:()=>{S.calc[bi]=true;save();drawBuild()}});
  }
  if(g){const bi=+g.dataset.b,b=BP[bi];if(!canBuild(b))return;
    Object.entries(totals(b)).forEach(([m,n])=>S.inv[m]-=n);S.built.push(bi);SEL=bi;save();drawInv();tone([523,659,784,1047,1319],.1);setTab('town')}
});

/* ---- どうぐ ---- */
const drawTools=()=>{$('#tools').innerHTML=TL.map(t=>{const l=tlv(t.id),mx=l>=t.max,c=mx?null:t.cost(l),key=t.id+l,calc=S.tcalc[key];
  const T={};if(c)tneed(c).forEach(([m,n])=>T[m]=(T[m]||0)+n);const ok=c&&Object.entries(T).every(([m,n])=>S.inv[m]>=n);
  const li=!c?'':calc?Object.entries(T).map(([m,nd])=>`<li><span class="sw m${m}"></span>${M[m].k}：${nd}こ <small>（もっている ${S.inv[m]}）</small>${S.inv[m]<nd?` <span class="short">あと ${nd-S.inv[m]}</span>`:''}</li>`).join('')
    :c.map(([m,p,n])=>`<li><span class="sw m${m}"></span>${M[m].k}<small>：${p}こ × ${n}</small> → ？こ</li>`).join('');
  return `<div class="bp tl${l?'':' no'}"><div class="pv tpv">${pix(t.px)}</div><h3>${t.n}${t.max>1?` <small>レベル ${l}</small>`:l?' <small>もっている</small>':''}</h3><p class="role">${l?t.eff(l):''}${mx?'（さいこう！）':`<br>${t.next(l)}`}</p>${c?`<ul class="need">${li}</ul>${calc?`<button class="go" data-tm="${t.id}" ${ok?'':'disabled'}>${ok?'つくる！':'ブロックを あつめよう'}</button>`:`<button class="go q" data-tc="${t.id}">なんこ いるか けいさんする</button>`}`:''}</div>`}).join('')};
$('#tools').addEventListener('click',e=>{const c=e.target.closest('[data-tc]'),g=e.target.closest('[data-tm]');
  if(c){const t=TL.find(x=>x.id==c.dataset.tc),l=tlv(t.id),cs=t.cost(l),steps=cs.map(([m,p,n])=>[`${p} × ${n} =`,p*n,`${M[m].k}：${p}こ ずつ、${n}ぶひん`]);const T={};tneed(cs).forEach(([m,n])=>T[m]=(T[m]||0)+n);steps.push(...shortSteps(T));
    quiz({title:`${t.n} の つくりかた`,mat:cs[0][0],steps,okMsg:'けいさん かんりょう！',done:()=>{S.tcalc[t.id+l]=true;save();drawTools()}})}
  if(g){const t=TL.find(x=>x.id==g.dataset.tm),l=tlv(t.id);if(l>=t.max)return;const T={};tneed(t.cost(l)).forEach(([m,n])=>T[m]=(T[m]||0)+n);if(!Object.entries(T).every(([m,n])=>S.inv[m]>=n))return;
    Object.entries(T).forEach(([m,n])=>S.inv[m]-=n);S.tools[t.id]=l+1;save();drawInv();drawTools();drawWorlds();drawMode();tone([523,659,784,1047,1319],.1);
    const w=WK.find(k=>W[k].need==t.id);$('#toolMsg').textContent=w?`${t.n}が できた！「${W[w].n}」へ いけるよ`:`${t.n}が レベル${l+1}に なった！`}});

/* ---- まち ---- */
$('#stock').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;SEL=SEL==b.dataset.s?null:b.dataset.s;drawTown();tone([600])});
$('#tgrid').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const c=+b.dataset.p,cur=S.place[c];
  if(cur<0&&SEL!=null){S.place[c]=+SEL;SEL=null;tone([523,784],.08)}else if(cur>=0){S.place[c]=-1;tone([400],.06)}else return;
  const before=cap();fitPlace();save();drawTown();if(cap()>before)$('#townLead').textContent='まちが ひろく なった！ あたらしい あきちが できたよ'});
$('#gift').addEventListener('click',e=>{if(!e.target.closest('#giftGo'))return;const days=pendingDays(),per=gifts();if(!days)return;const steps=[],tot={};
  Object.entries(per).forEach(([m,list])=>{const sum=list.reduce((a,b)=>a+b,0);
    if(list.length>1)steps.push(list.every(x=>x==list[0])?[`${list[0]} × ${list.length} =`,sum,`${M[m].k}を くれる おみせが ${list.length}けん（1にちぶん）`]:[`${list.join(' + ')} =`,sum,`${M[m].k}（1にちぶん）`]);
    steps.push(days>1?[`${sum} × ${days} =`,sum*days,`${M[m].k}：${days}にちぶん`]:[`${sum} × 1 =`,sum,`${M[m].k}：1にちぶん`]);tot[m]=sum*days});
  quiz({title:'まちからの とどけもの',mat:+Object.keys(per)[0],steps,okMsg:'うけとった！',done:()=>{Object.entries(tot).forEach(([m,n])=>{S.inv[m]+=n;S.got[m]+=n});S.lastDay=today();S.claims++;save();drawInv();drawTown();drawQBadge()}})});

/* ---- こうかん ---- */
const VAL=[1,2,2,10,30,60,1,6,2,30,10,120];
const rate=(f,t)=>VAL[f]>VAL[t]&&VAL[f]%VAL[t]==0?VAL[f]/VAL[t]:0;
const BYV=[...M.keys()].sort((a,b)=>VAL[b]-VAL[a]);
let TF=3,TT=2,TN=1;
const drawTrade=()=>{
  if(S.inv[TF]<1){const f=BYV.find(i=>S.inv[i]>0&&M.some((_,t)=>rate(i,t)));if(f!=null)TF=f}
  if(!rate(TF,TT)){const t=[2,1,0,6,8,3,4].find(t=>rate(TF,t));TT=t!=null?t:0}
  TN=Math.max(1,Math.min(TN,S.inv[TF]||1));
  $('#tFrom').innerHTML=M.map((m,i)=>seen(i)&&M.some((_,t)=>rate(i,t))?`<button class="mt" data-f="${i}" aria-pressed="${i==TF}" ${S.inv[i]?'':'disabled'}><span class="sw m${i}"></span>${m.k}<small>${S.inv[i]}こ</small></button>`:'').join('');
  $('#tTo').innerHTML=M.map((m,i)=>rate(TF,i)?`<button class="mt" data-t="${i}" aria-pressed="${i==TT}"><span class="sw m${i}"></span>${m.k}<small>×${rate(TF,i)}</small></button>`:'').join('');
  const r=rate(TF,TT),ok=S.inv[TF]>=TN&&r;
  $('#tRate').textContent=r?`${M[TF].k} 1こ ＝ ${M[TT].k} ${r}こ`:'';
  $('#tN').textContent=TN;
  $('#tDeal').innerHTML=r?`<span><span class="sw m${TF}"></span> ${M[TF].k} ${TN}こ</span><span>→</span><span><span class="sw m${TT}"></span> ${M[TT].k} ？こ</span>`:'';
  $('#tGo').disabled=!ok;$('#tGo').textContent=S.inv[TF]?'けいさんして こうかん！':`${M[TF].k}が ないよ`;
  $('#tTab').innerHTML=M.flatMap((m,f)=>M.map((n,t)=>rate(f,t)&&seen(f)?`<tr><td><span class="sw m${f}"></span>${m.k} 1こ</td><td>→</td><td><span class="sw m${t}"></span>${n.k}</td><td>${rate(f,t)}こ</td></tr>`:'')).join('');
};
$('#tFrom').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b||b.disabled)return;TF=+b.dataset.f;TN=1;drawTrade()});
$('#tTo').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;TT=+b.dataset.t;drawTrade()});
$('#tMinus').onclick=()=>{TN=Math.max(1,TN-1);drawTrade()};
$('#tPlus').onclick=()=>{TN=Math.min(Math.max(1,S.inv[TF]),TN+1);drawTrade()};
$('#tGo').onclick=()=>{const f=TF,t=TT,n=TN,r=rate(f,t);if(!r||S.inv[f]<n)return;
  const steps=n==1?[[`1 × ${r} =`,r,`${M[f].k} 1こ ＝ ${M[t].k} ${r}こ`]]:[[`${n} × ${r} =`,n*r,`${M[f].k} ${n}こ ぶん（1こ ＝ ${r}こ）`]];
  quiz({title:`${M[f].k} → ${M[t].k} の こうかん`,mat:f,steps,okMsg:`${M[t].k} ${n*r}こ ゲット！`,
    done:()=>{if(S.inv[f]<n)return;S.inv[f]-=n;S.inv[t]+=n*r;save();drawInv(t);tone([523,784,1047],.08);TN=1;drawTrade()}})};

/* ---- クエスト（まえからの ものは じゅんばんを かえない） ---- */
const uniq=()=>new Set(S.built).size,wd=k=>S.wdug[k]||0,sd=k=>S.sd[k]||0;
const QS=[
 ['ブロックを 10こ ほる',()=>[S.dug,10],[1,6]],['ブロックを 30こ ほる',()=>[S.dug,30],[2,8]],['ブロックを 60こ ほる',()=>[S.dug,60],[3,6]],['ブロックを 100こ ほる',()=>[S.dug,100],[4,4]],['ブロックを 200こ ほる',()=>[S.dug,200],[5,4]],
 ['きんを はじめて ほる',()=>[S.got[4]?1:0,1],[5,1]],['ほうせきを はじめて ほる',()=>[S.got[5]?1:0,1],[4,3]],['てつを 20こ あつめる',()=>[S.got[3],20],[4,2]],
 ['たてものを 1こ たてる',()=>[S.built.length,1],[0,10]],['たてものを 3こ たてる',()=>[S.built.length,3],[3,5]],['ちがう たてものを 5しゅるい',()=>[uniq(),5],[4,5]],['たてものを 10こ たてる',()=>[S.built.length,10],[5,3]],['ちがう たてものを 12しゅるい',()=>[uniq(),12],[5,5]],
 ['ボス ブロックを たおす',()=>[S.boss,1],[5,2]],['ボス ブロックを 5かい たおす',()=>[S.boss,5],[4,8]],['かんじで 20こ ほる',()=>[S.kdug,20],[2,10]],
 ['ぜんぶの たてものを たてる',()=>[uniq(),BP.length],[5,10]],
 ['すいとうを つくる',()=>[tlv('canteen'),1],[6,10]],['さばくで 15こ ほる',()=>[wd('desert'),15],[3,6]],['うみの そこで 15こ ほる',()=>[wd('sea'),15],[9,2]],['ゆきやまで 15こ ほる',()=>[wd('snow'),15],[8,10]],['マグマの そこで 15こ ほる',()=>[wd('magma'),15],[10,8]],
 ['ダイヤを はじめて ほる',()=>[S.got[11]?1:0,1],[11,1]],['つるはし レベル3',()=>[tlv('pick'),3],[3,10]],['つるはし レベル5',()=>[tlv('pick'),5],[11,2]],['ラッキーランプを つくる',()=>[tlv('lamp'),1],[5,3]],
 ['まち レベル3',()=>[townLv(),3],[4,5]],['まち レベル6',()=>[townLv(),6],[5,6]],['ひとが 20にん すむ まち',()=>[pop(),20],[2,15]],['とどけものを 3かい うけとる',()=>[S.claims,3],[4,4]],
 ['えいごで 20こ ほる',()=>[sd('eigo'),20],[1,10]],['ことばで 20こ ほる',()=>[sd('kotoba'),20],[0,15]],['とけいで 20こ ほる',()=>[sd('tokei'),20],[3,6]],['おかねで 20こ ほる',()=>[sd('okane'),20],[4,4]]];
const qReady=i=>{const [h,n]=QS[i][1]();return h>=n&&!S.qc.includes(i)};
const drawQBadge=()=>{const n=QS.filter((_,i)=>qReady(i)).length;$('#qbadge').textContent=n||''};
const drawQuest=()=>{$('#qlist').innerHTML=QS.map(([t,f,[m,n]],i)=>{const [h,nd]=f(),dn=S.qc.includes(i);return `<div class="qc${dn?' done':''}"><b>${t}</b><div class="qbar"><i style="width:${Math.min(100,h/nd*100)}%"></i></div><small>${Math.min(h,nd)} / ${nd}　ほうび：<span class="sw m${m}"></span>${M[m].k} ${n}こ</small><button data-q="${i}" ${qReady(i)?'':'disabled'}>${dn?'もらった！':qReady(i)?'ほうびを もらう':'まだ'}</button></div>`}).join('');drawQBadge()};
$('#qlist').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=+b.dataset.q;if(!qReady(i))return;const [m,n]=QS[i][2];S.inv[m]+=n;S.got[m]+=n;S.qc.push(i);save();drawInv(m);tone([523,659,784,1047],.08);drawQuest()});
/* ---- ボス（いまの せかいの むずかしい もんだい） ---- */
const bossInfo=()=>{$('#bossInfo').textContent=`ボス ブロック：むずかしい もんだい 5もんに つづけて こたえると、この せかいの ブロックが ぜんぶ もらえるよ（たおした かず：${S.boss}）`};
$('#boss').onclick=()=>{const hm=S.wld=='home',lv=Math.min(5,3+Math.floor(S.boss/2)),steps=Array.from({length:5},(_,k)=>{const [t,v,dec]=hm?Q[Math.max(2,lv-(k<2?1:0))]():W[S.wld].q[Math.min(5,2+k)]();return[t,v,`ボスの ${k+1}もんめ`,dec]});
  quiz({title:'👑 ボス ブロック',mat:W[S.wld].rare,steps,okMsg:'ボスを たおした！',fail:()=>{$('#bossInfo').textContent='ボスに にげられた… もういちど いどもう！';tone([300,200],.15,'sawtooth')},
    done:ok=>{S.boss++;const r=ok?[6,4,4,3,2,2]:[4,3,3,2,1,1],ms=W[S.wld].mats,gotT=[];ms.forEach((m,k)=>{S.inv[m]+=r[k];S.got[m]+=r[k];gotT.push(M[m].k+r[k])});save();drawInv(W[S.wld].rare);bossInfo();drawQBadge();tone([523,659,784,1047,1319],.09);$('#bossInfo').textContent=`ボスを たおした！ ${gotT.join('・')} ゲット${ok?'（ノーミス ボーナス）':''}`}})};

/* ---- ボタン ---- */
$('#pad').innerHTML=['7','8','9','4','5','6','1','2','3'].map(k=>`<button data-k="${k}">${k}</button>`).join('')+'<button class="del" data-k="del">けす</button><button data-k="0">0</button><button class="go" data-k="go">こたえる</button><button class="dot" data-k=".">．（てん）</button>';
$('#pad').addEventListener('click',e=>{const b=e.target.closest('button');if(b)press(b.dataset.k)});
document.addEventListener('keydown',e=>{if(!K)return;if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key=='.')press('.');else if(e.key=='Backspace')press('del');else if(e.key=='Enter'){e.preventDefault();press('go')}else if(e.key=='Escape')close()});
$('#qx').onclick=close;
for(const b of $$('.tabs button'))b.onclick=()=>setTab(b.dataset.t);
$('#mute').onclick=()=>{S.mute=!S.mute;save();setMute()};
setMute();drawInv();drawWorlds();drawMine();drawMode();bossInfo();drawQBadge();save();
setInterval(()=>{if(!K&&!KQ)drawQBadge()},2000);
}
