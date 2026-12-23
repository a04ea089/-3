
{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const nz=(a,b)=>{let v;do v=R(a,b);while(!v);return v};
const pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?`$${n}$`:`$${n<0?'-':''}\\frac{${Math.abs(n)}}{${d}}$`};
const term=(k,v,f)=>{const a=Math.abs(k);return (k<0?'-':f?'':'+')+(v&&a===1?'':a)+v};
const poly=(...ts)=>{let o='',f=true;for(const[k,v]of ts){if(!k)continue;o+=term(k,v,f);f=false}return o||'0'};
const cx=(re,im)=>poly([re,''],[im,'i']);
const fac=p=>`(x${p<0?'-':'+'}${Math.abs(p)})`;
const lf=(a,b)=>`(${a===1?'':a}x${b<0?'-':'+'}${Math.abs(b)})`;
const f2=v=>String(Math.round(v*100)/100);
const fact=n=>n<2?1:n*fact(n-1);
const C=(n,r)=>fact(n)/fact(r)/fact(n-r);
const M=s=>`$${s}$`;
const mk=(q,a,o,e)=>({q,a:String(a),o:o.map(String),e});
const pl=(L,ai,qf,ef)=>()=>{const it=pick(L),a=it[ai],o=[...new Set(shuf(L.filter(x=>x[ai]!==a)).map(x=>x[ai]))].slice(0,3);return mk(qf(it),a,o,ef?ef(it):'')};

const SYS=[
 {k:'W',n:'単語',d:'いろ・どうぶつ → 動詞 → 入試の 語い',c:'#2b9650'},
 {k:'G',n:'文法',d:'I am → 過去・比較 → 仮定法・構文',c:'#3b82f6'},
 {k:'C',n:'表現・会話',d:'あいさつ → 場面の 表現 → 英作文',c:'#f2641f'},
 {k:'R',n:'読解',d:'みじかい 文 → 物語 → 論説文',c:'#7c5cd6'}];
const LV=['小1','小2','小3','小4','小5','小6','中1','中2','中3','高1','高2','高3','東大'];
const ej=(L,jq,eq)=>()=>(R(0,1)?pl(L,1,i=>`「<b>${i[0]}</b>」の いみは？`,i=>`${i[0]} ＝ ${i[1]}`):pl(L,0,i=>`「${i[1]}」を 英語で いうと？`,i=>`${i[1]} ＝ ${i[0]}`))();
const NUM=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
const IRR=[["go","went","gone"],["eat","ate","eaten"],["see","saw","seen"],["take","took","taken"],["write","wrote","written"],["speak","spoke","spoken"],["give","gave","given"],["know","knew","known"],["break","broke","broken"],["begin","began","begun"],["swim","swam","swum"],["buy","bought","bought"],["teach","taught","taught"],["think","thought","thought"]];
const CMP=[["good","better","best","gooder"],["bad","worse","worst","bader"],["many","more","most","manyer"],["big","bigger","biggest","biger"],["happy","happier","happiest","happyer"],["beautiful","more beautiful","most beautiful","beautifuler"],["hot","hotter","hottest","hoter"],["little","less","least","littler"]];
const SUBJ=[["I",0],["You",0],["We",0],["They",0],["He",1],["She",1],["Tom",1],["My mother",1]];
const VB=[["play","plays","playing","tennis"],["like","likes","liking","music"],["study","studies","studying","English"],["watch","watches","watching","TV"],["have","has","having","a dog"]];
const P1="Ken has a dog. The dog is white. Its name is Shiro. Ken and Shiro run in the park every morning.";
const P2="Hi, I'm Emma. I'm from Canada. I live in Osaka now. I like Japanese food, especially sushi. On weekends, I go to a cooking class.";
const P3="Last summer, Taro visited his grandmother in Nagano. He helped her on the farm every morning. At first it was hard, but he learned a lot about vegetables. Now he says he wants to be a farmer in the future.";
const P4="Many people use plastic bags every day. They are cheap and useful. However, they cause serious problems for the ocean. Some sea animals eat them by mistake. To reduce the use of plastic bags, many shops now charge for them.";
const P5="We often think that memory works like a video camera, recording events exactly as they happened. Research, however, suggests otherwise. Each time we recall an event, we rebuild it, and small details may change. This is why two people can remember the same event differently.";
const P6="NOTICE: Summer Festival. Date: Saturday, August 3. Time: 5 p.m. to 9 p.m. Place: Midori Park. There will be food stands and a dance show at 7 p.m. Fireworks start at 8:30 p.m. If it rains, the festival will be held on Sunday.";
const P7="Hi Mika, Thank you for your e-mail. I'm glad you liked my photos of London. Next month I'm going to visit Japan with my family! We will stay in Kyoto for three days. Can you show us some temples? I'd also like to try matcha. See you soon! Lucy";
const P8="Sleep is not just a time of rest for the body. While we sleep, the brain sorts the information it received during the day and stores important memories. Studies show that students who sleep well before a test often do better than those who stay up late studying. Getting enough sleep, therefore, is an important part of learning.";
const box=p=>`<div style="font-size:.8em;line-height:1.6;background:light-dark(#f4efe2,#3a3322);border-radius:12px;padding:10px 14px;margin-bottom:10px">${p}</div>`;
const U=[
/* ---------- 単語 ---------- */
{id:'w1',s:'W',lv:'小1',t:'いろの えいご',p:'いろの なまえは えいごでも よく つかうよ。こえに だして いって みよう。',g:ej([["red","あか"],["blue","あお"],["yellow","きいろ"],["green","みどり"],["white","しろ"],["black","くろ"],["pink","ピンク"],["orange","オレンジ"]])},
{id:'w2',s:'W',lv:'小2',t:'どうぶつの えいご',x:['w1'],p:'どうぶつの なまえ。dog、cat は いちばん さいしょに おぼえる ことばだよ。',g:ej([["dog","いぬ"],["cat","ねこ"],["bird","とり"],["fish","さかな"],["rabbit","うさぎ"],["bear","くま"],["lion","ライオン"],["elephant","ぞう"],["monkey","さる"],["horse","うま"]])},
{id:'w3',s:'W',lv:'小3',t:'かずの えいご',x:['w2'],p:'1〜12。eleven と twelve は とくべつな いいかたなので ちゅうい。',g(){const n=R(1,12);return R(0,1)?mk(`「<b>${NUM[n]}</b>」は いくつ？`,n,[n+1,n-1||n+2,n+3],`${NUM[n]} ＝ ${n}`):mk(`「${n}」を 英語で いうと？`,NUM[n],[NUM[(n%12)+1],NUM[n-1]||NUM[n+2],NUM[((n+2)%12)+1]],`${n} ＝ ${NUM[n]}`)}},
{id:'w4',s:'W',lv:'小4',t:'曜日と 月',x:['w3'],p:'曜日も 月も 英語では さいしょの 文字を 大文字で 書く。',g:ej([["Monday","月曜日"],["Tuesday","火曜日"],["Wednesday","水曜日"],["Thursday","木曜日"],["Friday","金曜日"],["Saturday","土曜日"],["Sunday","日曜日"],["January","1月"],["April","4月"],["August","8月"],["December","12月"]])},
{id:'w5',s:'W',lv:'小6',t:'学校と 町の ことば',x:['w4'],p:'自分の 生活の ことを 英語で 言えるように。',g:ej([["teacher","先生"],["doctor","医者"],["student","生徒"],["science","理科"],["music","音楽"],["library","図書館"],["station","駅"],["hospital","病院"],["breakfast","朝ごはん"],["homework","宿題"]])},
{id:'w6',s:'W',lv:'中1',t:'基本の 動詞',x:['w5'],p:'動詞は 文の 心臓。「〜する」を 表す ことば。',g:ej([["run","走る"],["eat","食べる"],["read","読む"],["write","書く"],["swim","泳ぐ"],["speak","話す"],["listen","聞く"],["buy","買う"],["make","作る"],["open","開ける"]])},
{id:'w7',s:'W',lv:'中2',t:'不規則動詞の 過去形',x:['w6'],p:'-ed を つけない 動詞は 形ごと 覚える。go-went-gone の ように 3つ セットで。',g(){const[b,p,pp]=pick(IRR),o=pick(IRR.filter(x=>x[0]!==b))[1];return mk(`「${b}」の 過去形は？`,p,[b+"ed",pp,o],`${b} – ${p} – ${pp}`)}},
{id:'w8',s:'W',lv:'中3',t:'比較級・最上級',x:['w7'],p:'ふつうは -er / -est。長い 語は more / most。good・bad・many・little は 不規則。',g(){const[b,c,s,w]=pick(CMP);return R(0,1)?mk(`「${b}」の 比較級は？`,c,[s,w,b],`${b} – ${c} – ${s}`):mk(`「${b}」の 最上級は？`,s,[c,w,"most "+b===s?"more "+b:"most "+b],`${b} – ${c} – ${s}`)}},
{id:'w9',s:'W',lv:'高1',t:'高校の 基本語',x:['w8'],p:'社会・環境の 話題で よく 出る 語。名詞・動詞・形容詞を 区別して 覚える。',g:ej([["environment","環境"],["experience","経験"],["opportunity","機会"],["society","社会"],["government","政府"],["increase","増える"],["decide","決める"],["improve","改善する"],["necessary","必要な"],["available","利用できる"],["consider","よく考える"],["influence","影響"]])},
{id:'w10',s:'W',lv:'高2',t:'熟語',x:['w9'],p:'動詞＋前置詞・副詞で 新しい 意味に なる。1つの かたまりとして 覚える。',g:ej([["look forward to","〜を 楽しみに 待つ"],["take care of","〜の 世話を する"],["give up","あきらめる"],["put off","延期する"],["come up with","思いつく"],["get along with","〜と 仲良く やる"],["look up to","尊敬する"],["run out of","〜を 使い果たす"],["make up for","埋め合わせる"],["carry out","実行する"]])},
{id:'w11',s:'W',lv:'東大',t:'入試の 語い',x:['w10'],p:'論説文の 鍵に なる 抽象語。接頭辞（in-＝否定、con-＝共に）も 手がかり。',g:ej([["ambiguous","あいまいな"],["inevitable","避けられない"],["phenomenon","現象"],["hypothesis","仮説"],["sustainable","持続可能な"],["contemporary","現代の"],["empirical","経験に 基づく"],["paradox","逆説"],["perceive","知覚する"],["profound","深い・重大な"],["subtle","微妙な"],["conventional","従来の"]])},
/* ---------- 文法 ---------- */
{id:'g1',s:'G',lv:'小5',t:'I am / You are',x:['w2'],p:'I の あとは am、You の あとは are。「〜が すき」は I like 〜s（数えられる ものは 複数形）。',qs:[
 mk("I （　） a student.","am",["is","are","be"],"I には am。"),
 mk("You （　） my friend.","are",["am","is","be"],"You には are。"),
 mk("I like （　）.","dogs",["dog","a dogs","dog's"],"「犬（全般）が すき」は 複数形。"),
 mk("（　） are you? — I'm fine.","How",["What","Who","Where"],"How are you? ＝ げんき？"),
 mk("This （　） my bag.","is",["am","are","be"],"This / He / She には is。")]},
{id:'g2',s:'G',lv:'中1',t:'三人称単数の s',x:['g1'],p:'主語が I・you・複数 以外（he, she, Tom…）で 現在の 文なら、動詞に -s / -es。have は has。',g(){const[s,th]=pick(SUBJ),[b,t,ing,obj]=pick(VB),a=th?t:b;return mk(`${s} （　） ${obj} every day.`,a,[th?b:t,ing,"is "+b],th?`主語 ${s} は 三人称単数 → ${t}`:`主語 ${s} なので 原形 ${b}`)}},
{id:'g3',s:'G',lv:'中1',t:'疑問詞',x:['g2'],p:'何＝What、どこ＝Where、だれ＝Who、いつ＝When、どうやって＝How、いくつ＝How many。答えの 文から 逆に 考える。',g:pl([["（　） do you live? — In Tokyo.","Where"],["（　） is this? — It's a pen.","What"],["（　） is that girl? — She is Mika.","Who"],["（　） do you go to school? — By bus.","How"],["（　） is your birthday? — It's May 5.","When"],["（　） pens do you have? — Three.","How many"]],1,i=>i[0],i=>`答えから 考えて ${i[1]}。`)},
{id:'g4',s:'G',lv:'中2',t:'過去と 未来',x:['g3','w7'],p:'過去：動詞の 過去形、疑問文は Did 〜?。未来：will＋原形 / be going to＋原形。',qs:[
 mk("I （　） to Kyoto last year.","went",["go","goes","will go"],"last year ＝ 過去。"),
 mk("I （　） study English tomorrow.","will",["did","was","am"],"tomorrow ＝ 未来。will＋原形。"),
 mk("（　） you play soccer yesterday?","Did",["Do","Are","Were"],"過去の 一般動詞の 疑問文は Did。"),
 mk("He （　） going to visit Osaka next week.","is",["are","does","will"],"be going to の be は 主語に 合わせる。"),
 mk("She （　） at home last night.","was",["is","were","did"],"She の 過去の be動詞は was。")]},
{id:'g5',s:'G',lv:'中2',t:'不定詞と 動名詞',x:['g4'],p:'want / hope / decide の あとは to＋原形。enjoy / finish / stop の あとは -ing。',qs:[
 mk("I want （　） a doctor.","to be",["being","be","been"],"want to 〜 ＝ 〜したい。"),
 mk("I enjoyed （　） with you.","talking",["to talk","talk","talked"],"enjoy の あとは 動名詞。"),
 mk("I finished （　） the book.","reading",["to read","read","reads"],"finish の あとは 動名詞。"),
 mk("I decided （　） abroad.","to study",["studying","study","studied"],"decide の あとは 不定詞。"),
 mk("I hope （　） you again.","to see",["seeing","see","saw"],"hope の あとは 不定詞。")]},
{id:'g6',s:'G',lv:'中2',t:'比較',x:['g5','w8'],p:'A is 比較級 than B。the 最上級 of / in 〜。as 原級 as 〜 ＝ 同じくらい。',qs:[
 mk("Tom is （　） than Ken.","taller",["tall","tallest","more tall"],"than が あるので 比較級。"),
 mk("This is the （　） book of the three.","most interesting",["more interesting","interestinger","very interesting"],"the＋最上級＋of。"),
 mk("I am as tall （　） my father.","as",["than","so","like"],"as 〜 as。"),
 mk("Which do you like （　）, tea or coffee?","better",["more","best","good"],"2つを 比べて「〜の ほうが すき」は better。"),
 mk("Mt. Fuji is the highest mountain （　） Japan.","in",["of","at","on"],"場所・範囲には in、複数の 仲間には of。")]},
{id:'g7',s:'G',lv:'中3',t:'受け身と 現在完了',x:['g6'],p:'受け身：be＋過去分詞。現在完了：have / has＋過去分詞（継続・経験・完了）。since＝〜以来、for＝〜の 間。',qs:[
 mk("English （　） spoken in many countries.","is",["does","has","are"],"受け身 be＋過去分詞。English は 単数。"),
 mk("I have （　） this movie three times.","seen",["saw","see","seeing"],"have＋過去分詞（経験）。"),
 mk("I have lived here （　） 2010.","since",["for","from","at"],"起点には since。"),
 mk("I have lived here （　） five years.","for",["since","from","during"],"期間には for。"),
 mk("Have you ever （　） to Hokkaido?","been",["gone","went","go"],"「行った ことが ある」は have been to。")]},
{id:'g8',s:'G',lv:'中3',t:'関係代名詞',x:['g7'],p:'先行詞が 人＝who、物＝which、「〜の」＝whose。what ＝ the thing(s) which（先行詞を ふくむ）。',qs:[
 mk("I have a friend （　） lives in Canada.","who",["which","whose","what"],"先行詞が 人で 主格。"),
 mk("This is the bag （　） I bought yesterday.","which",["who","whose","what"],"先行詞が 物で 目的格。"),
 mk("The girl （　） hair is long is Aya.","whose",["who","which","what"],"「その 少女の 髪」→ 所有格。"),
 mk("This is the house （　） was built in 1900.","which",["who","whose","where"],"後ろに 主語が ない → 主格の which。"),
 mk("（　） he said was true.","What",["That","Which","Who"],"「彼が 言った こと」＝ What he said。")]},
{id:'g9',s:'G',lv:'高1',t:'仮定法',x:['g8'],p:'今の 事実と 反対：If＋過去形, would＋原形。過去の 事実と 反対：If＋had＋過去分詞, would have＋過去分詞。',qs:[
 mk("If I （　） rich, I would buy a big house.","were",["am","be","will be"],"仮定法過去。be動詞は were。"),
 mk("If I had known, I （　） have helped you.","would",["will","can","did"],"仮定法過去完了。"),
 mk("I wish I （　） fly.","could",["can","will","may"],"I wish＋仮定法。"),
 mk("If it （　） tomorrow, we will stay home.","rains",["will rain","rained","rain"],"ただの 条件（直説法）。時・条件の 副詞節は 現在形。"),
 mk("（　） I a bird, I could fly to you.","Were",["If","Was","Had"],"If の 省略で 倒置：Were I 〜。")]},
{id:'g10',s:'G',lv:'高2',t:'分詞構文・関係副詞',x:['g9'],p:'分詞構文：〜ing（〜して／〜すると）、過去分詞（〜されて）。関係副詞：場所 where、時 when、理由 why。',qs:[
 mk("（　） the window, he saw a cat.","Opening",["Opened","Open","Opens"],"「窓を 開けると」能動 → 現在分詞。"),
 mk("（　） in simple English, the book is easy to read.","Written",["Writing","Write","Writes"],"本は「書かれて」いる → 過去分詞。"),
 mk("This is the town （　） I was born.","where",["which","when","what"],"場所の 関係副詞。"),
 mk("I remember the day （　） we first met.","when",["where","which","why"],"時の 関係副詞。"),
 mk("That is （　） he was late.","why",["what","which","where"],"That is why 〜 ＝ そういう わけで 〜。")]},
{id:'g11',s:'G',lv:'東大',t:'入試の 構文',x:['g10'],p:'強調構文・倒置・部分否定・比例の the＋比較級 は 和訳問題の 常連。形を 見抜いて 訳す。',qs:[
 mk("It was not until he got home that he noticed it.","家に 帰って はじめて 彼は それに 気づいた",["家に 帰るまで 彼は それに 気づいて いた","家に 帰ったので 彼は 気づかなかった","彼が 気づいたのは 家ではない"],"It is not until A that B ＝ A して はじめて B。"),
 mk("No sooner had I arrived than it began to rain.","着くと すぐに 雨が 降り出した",["着く 前に 雨が 降り出した","着いても 雨は 降らなかった","雨が やむと すぐに 着いた"],"No sooner A than B ＝ A すると すぐ B。"),
 mk("The more you practice, the better you become.","練習すれば するほど 上達する",["練習しすぎると 下手に なる","よく 練習する 人は 少ない","上手な 人ほど 練習しない"],"the＋比較級, the＋比較級。"),
 mk("He is the last person to tell a lie.","彼は 決して うそを つかない 人だ",["彼は 最後に うそを ついた 人だ","彼は うそを つく 最後の 人だ（いつか つく）","彼は 最近 うそを ついた"],"the last 〜 to … ＝ 最も …しそうに ない。"),
 mk("Not all the students agreed.","全員が 賛成した わけでは ない",["全員が 反対した","だれも 賛成しなかった","全員が 賛成した"],"not all ＝ 部分否定。")]},
/* ---------- 表現・会話 ---------- */
{id:'c1',s:'C',lv:'小3',t:'あいさつ',x:['w1'],p:'あいさつは えがおで こえに だして。じかんで いいかたが かわるよ。',g:pl([["Good morning.","おはよう"],["Thank you.","ありがとう"],["See you.","またね"],["How are you?","げんき？"],["Nice to meet you.","はじめまして"],["Good night.","おやすみ"]],1,i=>`「${i[0]}」の いみは？`,i=>`${i[0]} ＝ ${i[1]}`)},
{id:'c2',s:'C',lv:'小5',t:'たずねる 表現',x:['c1'],p:'What・Where・How much など、たずねる ことばで 文が はじまるよ。',g:pl([["What time is it?","いま 何時？"],["Where is the station?","駅は どこ？"],["How much is this?","これは いくら？"],["Can you swim?","泳げる？"],["What's your favorite food?","すきな 食べ物は 何？"],["When is your birthday?","たんじょう日は いつ？"]],1,i=>`「${i[0]}」の 意味は？`,i=>`${i[0]} ＝ ${i[1]}`)},
{id:'c3',s:'C',lv:'中1',t:'会話の 受け答え',x:['c2','g3'],p:'お礼には You\'re welcome.、おわびには That\'s OK.、お願いには Sure. など、決まった 返し方が ある。',qs:[
 mk("May I use your pen? — （　）","Sure.",["Yes, I may.","No, thank you.","You're welcome."],"許可を 求められて「どうぞ」。"),
 mk("Thank you very much. — （　）","You're welcome.",["Thank you.","Sure.","That's right."],"「どういたしまして」。"),
 mk("I'm sorry I'm late. — （　）","That's OK.",["You're welcome.","Me too.","Yes, please."],"「だいじょうぶだよ」。"),
 mk("How about going to the park? — （　）","That sounds good.",["Yes, I do.","No, I'm not.","It's sunny."],"さそいに「いいね」。"),
 mk("Would you like some tea? — （　）","Yes, please.",["Yes, I would like.","No, I'm not.","Sure, I do."],"すすめられて「お願いします」。")]},
{id:'c4',s:'C',lv:'中3',t:'場面の 表現',x:['c3'],p:'電話・道案内・買い物は 決まった 言い方が 多い。場面と セットで 覚える。',g:pl([["Hold on, please.","（電話で）少々 お待ちください"],["Speaking.","（電話で）わたしです"],["Take the second right.","2つめの 角を 右に 曲がって"],["I'll take it.","（買い物で）それを 買います"],["What's wrong?","どうしたの？"],["Could you say that again?","もう 一度 言って もらえますか"]],1,i=>`「${i[0]}」の 意味は？`,i=>`${i[0]} ＝ ${i[1]}`)},
{id:'c5',s:'C',lv:'高1',t:'意見を 述べる 表現',x:['c4'],p:'ディスカッションや 英作文で 使う つなぎの 表現。論理の 流れを 示す。',g:pl([["I agree with you.","あなたに 賛成です"],["In my opinion,","わたしの 意見では"],["On the other hand,","一方で"],["For example,","たとえば"],["As a result,","その 結果"],["In conclusion,","結論として"]],1,i=>`「${i[0]}」の 意味は？`,i=>`${i[0]} ＝ ${i[1]}`)},
{id:'c6',s:'C',lv:'高2',t:'和文英訳',x:['c5','g7'],p:'日本語を そのまま 置きかえず、時制・主語・決まった 構文を 先に 決める。',qs:[
 mk("「わたしは 毎朝 7時に 起きる。」","I get up at seven every morning.",["I am getting up at seven every morning.","I got up at seven every morning.","I get up in seven every morning."],"習慣は 現在形。時刻は at。"),
 mk("「彼女は 3年間 英語を 勉強して いる。」","She has been studying English for three years.",["She is studying English since three years.","She studies English three years ago.","She studied English for three years ago."],"継続は 現在完了（進行形）＋for。"),
 mk("「この 本は 読む 価値が ある。」","This book is worth reading.",["This book is worth to read.","This book has worth reading.","This book is worthy reading."],"be worth 〜ing。"),
 mk("「雨が やむまで 待とう。」","Let's wait until it stops raining.",["Let's wait until it will stop raining.","Let's wait by it stops raining.","Let's wait until it stops to rain."],"時の 副詞節は 現在形。stop 〜ing ＝ 〜を やめる。"),
 mk("「もっと 早く 来れば よかった。」","I should have come earlier.",["I should come earlier.","I must have come earlier.","I could come earlier."],"should have＋過去分詞 ＝ 〜すべきだった（のに）。")]},
{id:'c7',s:'C',lv:'東大',t:'要約・自由英作文',x:['c6','r4'],p:'要約は 主題文を 探して 言いかえる。自由英作文は 主張 → 理由 → 具体例 → 結論 の 型で。',qs:[
 mk('英文要約で まず 探すのは？','主題文（topic sentence）',['一番 長い 文','具体例','知らない 単語'],'段落の 主張を まとめた 文。'),
 mk('自由英作文の 基本の 型は？','主張 → 理由 → 具体例 → 結論',['具体例 → 感想 → 主張','結論だけを くり返す','理由 → 理由 → 理由'],'最初に 立場を はっきり 示す。'),
 mk('英文で However が 出て きたら？','後ろに 筆者の 主張が 来やすい',['前の 文と 同じ 内容が 続く','具体例が 始まる','話が 終わる'],'逆接の あとが 大切。'),
 mk('和文英訳で 日本語が 難しい ときは？','意味を かみくだいて 簡単な 英語に 言いかえる',['辞書の 1番めの 訳語を 当てはめる','その 部分を 書かない','ローマ字で 書く'],'「和文和訳」してから 英訳する。'),
 mk('自由英作文で 減点されやすいのは？','自信の ない 難しい 語を 無理に 使う',['短い 文を 使う','基本的な 語を 使う','理由を 2つ 書く'],'正確さが 第一。')]},
/* ---------- 読解 ---------- */
{id:'r1',s:'R',lv:'小5',t:'みじかい 文を 読む',x:['w2','g1'],p:'だれが・何を・どうした を さがしながら 読もう。Its は「それの」。',qs:[
 mk(box(P1)+"What color is Ken's dog?","white",["black","brown","red"],"The dog is white."),
 mk(box(P1)+"What is the dog's name?","Shiro",["Ken","Kuro","Pochi"],"Its name is Shiro."),
 mk(box(P1)+"When do Ken and Shiro run?","every morning",["every night","on Sundays","after school"],"run in the park every morning。"),
 mk(box(P1)+"Where do they run?","in the park",["at school","in the house","by the sea"],"run in the park。")]},
{id:'r2',s:'R',lv:'中1',t:'自己紹介を 読む',x:['r1','g2'],p:'質問の 疑問詞（Where, What, When）を 見て、答えが 書いて ある 文を 探す。',qs:[
 mk(box(P2)+"Where does Emma live now?","In Osaka.",["In Canada.","In Tokyo.","In Kyoto."],"I live in Osaka now."),
 mk(box(P2)+"Where is Emma from?","Canada.",["Japan.","Osaka.","America."],"I'm from Canada."),
 mk(box(P2)+"What Japanese food does Emma like especially?","Sushi.",["Tempura.","Ramen.","Curry."],"especially sushi."),
 mk(box(P2)+"What does Emma do on weekends?","She goes to a cooking class.",["She eats sushi.","She goes to Canada.","She studies Japanese."],"On weekends, I go to a cooking class.")]},
{id:'r3',s:'R',lv:'中3',t:'物語を 読む',x:['r2','g4'],p:'時を 表す 語（Last summer, At first, Now）で 話の 流れを つかむ。代名詞が 指す ものを たしかめる。',qs:[
 mk(box(P3)+"Where does Taro's grandmother live?","In Nagano.",["In Tokyo.","On the sea.","With Taro."],"visited his grandmother in Nagano。"),
 mk(box(P3)+"What did Taro do every morning?","He helped his grandmother on the farm.",["He swam in the river.","He studied at school.","He cooked breakfast."],"He helped her on the farm every morning."),
 mk(box(P3)+"What does Taro want to be?","A farmer.",["A teacher.","A cook.","A doctor."],"he wants to be a farmer。"),
 mk(box(P3)+"本文の「At first it was hard」の it が 指すのは？","農場の 手伝い",["長野への 旅","おばあさん","野菜"],"毎朝 農場を 手伝う ことが 最初は 大変だった。")]},
{id:'r4',s:'R',lv:'高1',t:'説明文を 読む',x:['r3','g8'],p:'However などの つなぎ言葉で 展開を 読む。「問題 → 原因 → 対策」の 流れが 多い。',qs:[
 mk(box(P4)+"この 文章の 要旨は？","レジ袋は 便利だが 海に 害が あり、店も 対策を して いる",["レジ袋は 安くて 便利なので 使うべきだ","海の 動物は レジ袋が 好きだ","店は レジ袋で もうけて いる"],"However 以降が 中心。"),
 mk(box(P4)+"However が 示す 関係は？","前の 内容との 逆接",["前の 内容の 具体例","前の 内容の 理由","時間の 順序"],"便利 ⇔ 問題。"),
 mk(box(P4)+"店が レジ袋を 有料に した 目的は？","レジ袋の 使用を 減らす ため",["お金を もうける ため","海の 動物を 育てる ため","袋を じょうぶに する ため"],"To reduce the use of plastic bags。"),
 mk(box(P4)+"by mistake の 意味は？","まちがえて",["わざと","いつも","すぐに"],"エサと まちがえて 食べる。")]},
{id:'r5',s:'R',lv:'東大',t:'論説文を 読む',x:['r4','g11'],p:'「一般の 考え → しかし 研究では → 理由 → 結論」の 型。otherwise・This is why など 論理の 標識を 見のがさない。',qs:[
 mk(box(P5)+"筆者の 主張に 最も 近いのは？","記憶は 思い出す たびに 組み立て直される",["記憶は ビデオの ように 正確だ","二人の 記憶は いつも 同じだ","記憶は 研究できない"],"Each time we recall an event, we rebuild it."),
 mk(box(P5)+"suggests otherwise が 意味するのは？","記憶は 正確な 記録では ないと 示して いる",["記憶は 正確な 記録だと 示して いる","カメラは 正確では ない","研究は 何も 示して いない"],"otherwise ＝ そうでは ない（前の 考えの 否定）。"),
 mk(box(P5)+"二人が 同じ 出来事を ちがって 覚えて いる 理由は？","それぞれが 記憶を 組み立て直す から",["片方が うそを つく から","カメラが こわれた から","出来事が 2回 起きた から"],"This is why 〜 の 前が 理由。"),
 mk(box(P5)+"題名として 最も 適切なのは？","Memory as Reconstruction",["How to Use a Video Camera","Two People, One Event","Why We Forget Names"],"主題（記憶の 再構成）を 表す もの。")]}
];

const NEWU=[
/* 単語 */
{id:'w1b',s:'W',lv:'小1',t:'からだの えいご',x:['w1'],p:'からだの なまえ。Head, shoulders, knees and toes の うたでも おぼえられるよ。',g:ej([["head","あたま"],["eye","め"],["ear","みみ"],["nose","はな"],["mouth","くち"],["hand","て"],["foot","あし（足首から先）"],["shoulder","かた"],["knee","ひざ"],["hair","かみの け"]])},
{id:'w2b',s:'W',lv:'小2',t:'たべものの えいご',x:['w2'],p:'すきな たべものを えいごで いえると、I like 〜. が すぐ つかえるよ。',g:ej([["apple","りんご"],["banana","バナナ"],["bread","パン"],["rice","ごはん"],["milk","ぎゅうにゅう"],["egg","たまご"],["cake","ケーキ"],["water","みず"],["strawberry","いちご"],["grapes","ぶどう"]])},
{id:'w3b',s:'W',lv:'小4',t:'かぞくの ことば',x:['w3'],p:'father・mother は 少し かたい 言い方。ふだんは dad・mom と よぶ ことも 多い。',g:ej([["father","おとうさん"],["mother","おかあさん"],["brother","兄・弟"],["sister","姉・妹"],["grandfather","おじいさん"],["grandmother","おばあさん"],["uncle","おじ"],["aunt","おば"],["cousin","いとこ"],["family","かぞく"]])},
{id:'w4b',s:'W',lv:'小4',t:'天気と 季節',x:['w4'],p:'天気は It\'s sunny. のように It\'s を つけて 言うよ。',g:ej([["sunny","晴れ"],["cloudy","くもり"],["rainy","雨"],["snowy","雪"],["windy","風が 強い"],["spring","春"],["summer","夏"],["fall","秋"],["winter","冬"],["hot","あつい"],["cold","さむい"]])},
{id:'w5b',s:'W',lv:'小5',t:'教科と 職業',x:['w4b'],p:'What subject do you like? / What do you want to be? で よく 使う ことば。',g:ej([["math","算数・数学"],["science","理科"],["music","音楽"],["P.E.","体育"],["social studies","社会"],["teacher","先生"],["doctor","医者"],["nurse","看護師"],["cook","料理人"],["pilot","パイロット"],["farmer","農家の 人"],["police officer","警察官"]])},
{id:'w6b',s:'W',lv:'中1',t:'反対の 意味の 形容詞',x:['w6'],p:'形容詞は ペアで 覚えると 2倍 覚えられる。',g:pl([["big","small"],["long","short"],["old","new"],["hot","cold"],["fast","slow"],["easy","difficult"],["rich","poor"],["early","late"],["heavy","light"],["open","closed"],["happy","sad"],["strong","weak"]],1,i=>`「<b>${i[0]}</b>」の 反対の 意味の 語は？`,i=>`${i[0]} ⇔ ${i[1]}`)},
{id:'w8b',s:'W',lv:'中3',t:'過去分詞',x:['w7','w8'],p:'受け身と 現在完了で 使う 形。go-went-gone のように 3つ セットで 声に 出そう。',g(){const it=pick(IRR),o=[...new Set([it[1],it[0]+'ed',...shuf(IRR.filter(x=>x!==it)).map(x=>x[2])])].filter(v=>v!==it[2]).slice(0,3);return mk(`「<b>${it[0]}</b>」の 過去分詞は？`,it[2],o,`${it[0]} - ${it[1]} - ${it[2]}`)}},
{id:'w10b',s:'W',lv:'高3',t:'句動詞',x:['w10'],p:'動詞＋前置詞・副詞で 新しい 意味に なる。1つの 動詞の 意味として 覚えよう。',g:ej([["look after","世話を する"],["put off","延期する"],["give up","あきらめる"],["carry out","実行する"],["come across","偶然 出会う"],["turn down","断る"],["figure out","理解する・解決する"],["run out of","使い果たす"],["look forward to","楽しみに 待つ"],["get over","乗りこえる・回復する"]])},
/* 文法 */
{id:'g1b',s:'G',lv:'小6',t:'can / can\'t',x:['g1'],p:'can＋動詞の もとの 形で「〜できる」。can\'t（cannot）で「〜できない」。',qs:[
 mk('「わたしは 泳げます」は？','I can swim.',["I can swims.","I can swimming.","I am can swim."],'can の あとは 動詞の もとの 形。'),
 mk('「彼は ピアノが ひけます」は？','He can play the piano.',["He can plays the piano.","He cans play the piano.","He can playing the piano."],'主語が He でも can は can のまま、動詞も もとの 形。'),
 mk('「あなたは スキーが できますか」は？','Can you ski?',["Do you can ski?","You can ski?","Are you can ski?"],'疑問文は Can を 文の はじめに。'),
 mk('Can you swim? ―「いいえ、できません」','No, I can\'t.',["No, I don\'t.","No, I am not.","No, I can."],'Can で 聞かれたら can で 答える。'),
 mk('「わたしは 速く 走れません」は？','I can\'t run fast.',["I don\'t can run fast.","I can\'t runs fast.","I not can run fast."],'can\'t ＋ 動詞の もとの 形。')]},
{id:'g2b',s:'G',lv:'中1',t:'現在進行形',x:['g2'],p:'「今 〜して いる」は be動詞＋動詞の ing形。run→running、make→making に 注意。',g(){const L=[["run","running"],["swim","swimming"],["make","making"],["write","writing"],["play","playing"],["study","studying"],["sit","sitting"],["use","using"],["read","reading"],["dance","dancing"]];const it=pick(L),b=it[0],o=[...new Set([b+'ing',b.replace(/e$/,'')+'ing',b+b.slice(-1)+'ing',b+'eing'])].filter(v=>v!==it[1]).slice(0,3);return mk(`「<b>${b}</b>」の ing形は？`,it[1],o,`${b} → ${it[1]}`)}},
{id:'g3b',s:'G',lv:'中1',t:'代名詞の 変化',x:['g2b'],p:'I-my-me-mine のように「〜は・〜の・〜を・〜のもの」で 形が かわる。',g(){const L=[["I","my","me","mine"],["you","your","you","yours"],["he","his","him","his"],["she","her","her","hers"],["we","our","us","ours"],["they","their","them","theirs"]];const N=['〜は','〜の','〜を','〜のもの'],it=pick(L),k=R(1,3),a=it[k],o=[...new Set([...it.filter(v=>v!==a),...L.map(x=>x[k])])].filter(v=>v!==a&&v!==it[0]||(k&&false)).filter(v=>v!==a);return mk(`${it[0]}（${N[0]}）の「${N[k]}」の 形は？`,a,shuf(o).slice(0,3),`${it.join(' - ')}`)}},
{id:'g4b',s:'G',lv:'中2',t:'前置詞 in / on / at',x:['g3b'],p:'at＝時刻・せまい 地点、on＝曜日・日付・面の 上、in＝月・年・季節・広い 場所の 中。',qs:[
 mk('I get up (　) seven.','at',['on','in','to'],'時刻は at。'),
 mk('I play soccer (　) Sunday.','on',['at','in','to'],'曜日は on。'),
 mk('My birthday is (　) May.','in',['on','at','to'],'月は in。'),
 mk('There is a cat (　) the table.','on',['in','at','of'],'表面に のって いるのは on。'),
 mk('I live (　) Kyoto.','in',['on','at','to'],'町・国など 広い 場所は in。'),
 mk('She was born (　) July 7.','on',['in','at','to'],'日付は on。'),
 mk('It snows a lot (　) winter.','in',['on','at','to'],'季節は in。')]},
{id:'g5b',s:'G',lv:'中2',t:'接続詞',x:['g4b','g4'],p:'when＝〜とき、if＝もし〜なら、because＝〜なので、but＝しかし、so＝だから。',qs:[
 mk('I was sleeping (　) you called me.','when',['because','if','but'],'「電話した とき」。'),
 mk('(　) it rains tomorrow, I will stay home.','If',['When','Because','But'],'条件「もし〜なら」は If。'),
 mk('I didn\'t go out (　) I had a cold.','because',['but','if','so'],'理由「〜なので」。'),
 mk('I was tired, (　) I went to bed early.','so',['but','because','if'],'結果「だから」。'),
 mk('I like dogs, (　) my sister likes cats.','but',['so','because','if'],'対比「しかし」。'),
 mk('I think (　) he is right.','that',['when','if','so'],'think that 〜「〜と 思う」。')]},
{id:'g7b',s:'G',lv:'中3',t:'間接疑問文',x:['g7','g3'],p:'疑問文が 文の 一部に なると「疑問詞＋主語＋動詞」の 語順に もどる。Where is he? → I know where he is.',qs:[
 mk('「彼が どこに いるか 知って いますか」','Do you know where he is?',["Do you know where is he?","Do you know where does he is?","Do you know he is where?"],'疑問詞の あとは 主語＋動詞。'),
 mk('「それが 何か わかりません」','I don\'t know what it is.',["I don\'t know what is it.","I don\'t know it is what.","I don\'t know what does it."],'what＋it＋is。'),
 mk('「彼女が いつ 来るか 教えて」','Tell me when she will come.',["Tell me when will she come.","Tell me when does she come.","Tell me she will come when."],'when＋she＋will come。'),
 mk('「彼が 何を 買ったか 知って いる」','I know what he bought.',["I know what did he buy.","I know what he did buy.","I know he bought what."],'did は 消えて 動詞が 過去形に。'),
 mk('「駅が どこか 教えて くれますか」','Could you tell me where the station is?',["Could you tell me where is the station?","Could you tell me where the station does?","Could you tell me the station where is?"],'道を たずねる ときの 定番。')]},
{id:'g9b',s:'G',lv:'高1',t:'助動詞',x:['g8','g1b'],p:'must＝〜しなければ ならない／〜に ちがいない、should＝〜すべきだ、may＝〜して よい／〜かもしれない、had better＝〜した ほうが よい。',qs:[
 mk('「あなたは 宿題を しなければ ならない」','You must do your homework.',["You may do your homework.","You can do your homework.","You would do your homework."],'義務の must。'),
 mk('He must be tired. の 意味は？','彼は つかれて いるに ちがいない',['彼は つかれなければ ならない','彼は つかれて いるかもしれない','彼は つかれては いけない'],'be動詞と いっしょの must は「ちがいない」。'),
 mk('You don\'t have to go. の 意味は？','行く 必要は ない',['行っては いけない','行くべきだ','行かなければ ならない'],'don\'t have to＝〜する 必要は ない。must not＝〜しては いけない。'),
 mk('You must not run here. の 意味は？','ここで 走っては いけない',['ここで 走る 必要は ない','ここで 走るべきだ','ここで 走るかもしれない'],'must not＝禁止。'),
 mk('「あなたは 医者に みて もらう ほうが よい」に 合う 語は？','had better',['must not','may','used to'],'You had better see a doctor.'),
 mk('It may rain tonight. の 意味は？','今夜 雨が ふるかもしれない',['今夜 雨が ふるに ちがいない','今夜 雨が ふっては いけない','今夜 雨が ふるべきだ'],'推量の may。')]},
/* 表現・会話 */
{id:'c1b',s:'C',lv:'小4',t:'きもちを つたえる',x:['c1'],p:'How are you? ／ How do you feel? に こたえる ことば。I\'m 〜. で いえるよ。',g:ej([["happy","うれしい"],["sad","かなしい"],["hungry","おなかが すいた"],["sleepy","ねむい"],["tired","つかれた"],["angry","おこって いる"],["fine","げんき"],["excited","わくわく して いる"],["thirsty","のどが かわいた"]])},
{id:'c2b',s:'C',lv:'小6',t:'道案内',x:['c2'],p:'Go straight.（まっすぐ）Turn right / left.（右・左に まがる）It\'s on your right.（右手に あります）',g:ej([["Go straight.","まっすぐ 行って。"],["Turn right.","右に まがって。"],["Turn left.","左に まがって。"],["It's on your left.","左がわに あります。"],["Where is the station?","駅は どこですか。"],["next to the bank","銀行の となり"],["at the second corner","2つ目の 角で"],["across from the park","公園の 向かいに"]])},
{id:'c3b',s:'C',lv:'中2',t:'買い物・レストラン',x:['c3'],p:'お店では May I help you? と 声を かけられる。たのむ ときは I\'d like 〜.',qs:[
 mk('店員：May I help you? ― 見て いる だけの とき','I\'m just looking, thank you.',["Yes, I\'m fine.","No, you can\'t.","I\'m sorry."],'just looking＝見て いる だけ。'),
 mk('「これを 試着しても いいですか」','Can I try this on?',["Can I wear this?","Can I put this?","Can I take this off?"],'try on＝試着する。'),
 mk('「いくらですか」','How much is it?',["How many is it?","What price?","How is it?"],'値段は How much。'),
 mk('「ハンバーガーを 1つ ください」','I\'d like a hamburger, please.',["I like a hamburger, please.","I\'m a hamburger.","Give me hamburger is."],'I\'d like 〜＝〜が ほしいのですが。'),
 mk('店員：For here or to go? の 意味は？','店内で 食べますか、持ち帰りですか',['ここに いますか、行きますか','どこへ 行きますか','注文は 以上ですか'],'to go＝持ち帰り。'),
 mk('「それに します」と 決める ときは？','I\'ll take it.',["I\'ll make it.","I take it.","I\'ll go it."],'買うと 決めたら I\'ll take it.')]},
{id:'c4b',s:'C',lv:'中3',t:'ていねいな 依頼',x:['c4','c3b'],p:'Can you 〜? より Could you 〜? / Would you mind 〜ing? の ほうが ていねい。',qs:[
 mk('いちばん ていねいな たのみ方は？','Could you open the window?',["Open the window.","Can you open the window?","You open the window."],'Could you 〜? は ていねい。'),
 mk('Would you mind closing the door? に「いいですよ」と 答えるには？','No, not at all.',["Yes, I do.","Yes, I mind.","No, I can\'t."],'mind＝いやがる。「いやでは ない」＝No で 答える。'),
 mk('「手伝いましょうか」','Shall I help you?',["Shall you help me?","Will I help you?","Do I help you?"],'Shall I 〜? ＝（わたしが）〜しましょうか。'),
 mk('「いっしょに 行きましょうか」','Shall we go together?',["Shall I go together?","Will we go together?","Do we go together?"],'Shall we 〜? ＝ Let\'s 〜.'),
 mk('「窓を 開けても いいですか」','May I open the window?',["Must I open the window?","Shall you open the window?","Would I open the window?"],'May I 〜? ＝許可を 求める。')]},
{id:'c6b',s:'C',lv:'高3',t:'つなぎの 表現',x:['c5','c6'],p:'英作文の 型：However（しかし）、Therefore（したがって）、Moreover（さらに）、For example（たとえば）、In contrast（対照的に）。',qs:[
 mk('Smartphones are useful. (　), they can be addictive.','However',['Therefore','For example','Moreover'],'逆接。'),
 mk('He studied hard. (　), he passed the exam.','Therefore',['However','In contrast','For example'],'結果。'),
 mk('The plan is cheap. (　), it is easy to carry out.','Moreover',['However','Therefore','In contrast'],'追加。'),
 mk('Many animals sleep in winter. (　), bears sleep for months.','For example',['However','Moreover','In contrast'],'具体例。'),
 mk('Cities are crowded. (　), villages are quiet.','In contrast',['Therefore','For example','Moreover'],'対比。'),
 mk('(　), I think we should start earlier.','In conclusion',['For example','However','In contrast'],'まとめ・結論。')]},
/* 読解 */
{id:'r2b',s:'R',lv:'中2',t:'お知らせと メールを 読む',x:['r2','c3b'],p:'お知らせは 日時・場所・条件を、メールは 用件（何を たのんで いるか）を さがす。',qs:[
 mk(box(P6)+"What time does the dance show start?","7 p.m.",["5 p.m.","8:30 p.m.","9 p.m."],"a dance show at 7 p.m."),
 mk(box(P6)+"Where is the festival?","Midori Park",["the school","the station","Midori Hall"],"Place: Midori Park."),
 mk(box(P6)+"What happens if it rains?","It will be held on Sunday.",["It will stop.","It will start at 8:30.","It will be held in a hall."],"If it rains, ... on Sunday."),
 mk(box(P7)+"Where will Lucy stay in Japan?","Kyoto",["London","Tokyo","Osaka"],"We will stay in Kyoto for three days."),
 mk(box(P7)+"What does Lucy ask Mika to do?","show her some temples",["send her photos","come to London","make matcha"],"Can you show us some temples?"),
 mk(box(P7)+"How long will Lucy stay in Kyoto?","three days",["a week","one month","two days"],"for three days.")]},
{id:'r4b',s:'R',lv:'高2',t:'説明文の 要旨',x:['r4','c6b'],p:'Therefore・However などの つなぎ言葉の あとに 筆者の 言いたい ことが 来る。',qs:[
 mk(box(P8)+"What does the brain do while we sleep?","It sorts information and stores important memories.",["It stops working.","It forgets everything.","It makes the body move."],"the brain sorts the information ... and stores important memories."),
 mk(box(P8)+"According to studies, which students often do better on tests?","students who sleep well",["students who stay up late","students who study at night","students who skip breakfast"],"students who sleep well ... often do better."),
 mk(box(P8)+"What is the main idea?","Enough sleep is an important part of learning.",["Studying late is the best way.","Sleep is only for the body.","Tests are not important."],"Therefore の あとが まとめ。"),
 mk(box(P8)+"The word \"therefore\" shows (　).","a conclusion",["an example","a contrast","a question"],"therefore＝したがって。")]}
];
U.push(...NEWU);
{const so=SYS.map(x=>x.k);U.sort((a,b)=>so.indexOf(a.s)-so.indexOf(b.s)||LV.indexOf(a.lv)-LV.indexOf(b.lv))}
const BY={};U.forEach(u=>BY[u.id]=u);
BY.mix={id:'mix',s:'W',lv:'ミックス',t:'ちからだめし 10もん',p:'ぜんぶの だんから ランダムに 10もん。どこまで のぼれて いるか ためそう！'};
const RANKS=[[0,'Beginner'],[15,'えいごの たまご'],[40,'English Explorer'],[80,'英語名人'],[130,'English Master'],[170,'英語の 神']];
const sayEN=t=>{try{const x=(t.replace(/<[^>]+>/g,' ').match(/[A-Za-z][A-Za-z0-9 ',.?!:\-()]*[A-Za-z0-9.?!]/g)||[]).filter(v=>v.length>1).join('. ');if(!x)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
const SC=Object.fromEntries(SYS.map(s=>[s.k,s.c]));
const KEY='eigo-tower-v1';
let ST={};try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const math=el=>{try{window.renderMathInElement&&renderMathInElement(el,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}};
const stars=n=>[1,2,3].map(i=>`<span class="${i<=n?'on':''}">★</span>`).join('');
const sysList=k=>U.filter(u=>u.s===k);
const below=u=>{const l=sysList(u.s),i=l.indexOf(u);return [...(i>0?[l[i-1].id]:[]),...(u.x||[])].filter((v,j,a)=>a.indexOf(v)===j).map(id=>BY[id])};
const above=u=>{const l=sysList(u.s);return l[l.indexOf(u)+1]};

function drawTower(){
 const t=document.getElementById('tower');t.style.setProperty('--n',SYS.length);
 let h='<div></div>'+SYS.map(s=>`<div class="hd" style="--c:${s.c}">${s.n}<small>${s.d}</small></div>`).join('');
 for(const lv of LV.slice().reverse()){
  h+=`<div class="lv${lv==='東大'?' top':''}">${lv}</div>`;
  h+=SYS.map(s=>`<div class="cell">${U.filter(u=>u.s===s.k&&u.lv===lv).map(u=>`<button class="u${ST[u.id]?' done':''}" style="--c:${s.c}" data-id="${u.id}">${u.t}<i>${stars(ST[u.id]||0)}</i></button>`).join('')}</div>`).join('');
 }
 h+='<div class="ground">1かい（小1）は ここ。したから のぼろう！</div>';
 t.innerHTML=h;
 const got=U.reduce((a,u)=>a+(ST[u.id]||0),0),cl=U.filter(u=>ST[u.id]).length,rk=RANKS.filter(r=>got>=r[0]).pop(),nx=RANKS.find(r=>r[0]>got);
 document.getElementById('mixBest').textContent='さいこう '+'★'.repeat(ST.mix||0)+'☆'.repeat(3-(ST.mix||0));
 document.getElementById('sum').innerHTML=`ぜんぶで <b>${U.length}</b> の たんげん。クリア <b>${cl}</b>、あつめた ★ <b>${got}</b> / ${U.length*3}<br>しょうごう：<b>${rk[1]}</b>${nx?`（あと ★${nx[0]-got}で「${nx[1]}」）`:'（さいこう！）'}`;
}

const play=document.getElementById('play'),pw=document.getElementById('pw');
let S=null;
function start(id){
 const u=BY[id];let qs;
 if(u.id==='mix'){qs=[];const seen=new Set();for(let k=0;qs.length<10&&k<200;k++){const x=pick(U),q=x.qs?pick(x.qs):x.g();if(!seen.has(q.q)){seen.add(q.q);qs.push({...q,q:`<small style="opacity:.7">${x.lv}・${x.t}</small><br>`+q.q})}}}
 else if(u.qs)qs=shuf(u.qs).slice(0,5);
 else{qs=[];const seen=new Set();for(let k=0;qs.length<5&&k<60;k++){const q=u.g();if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}}
 qs=qs.map(q=>{const o=[q.a];for(const v of q.o)if(o.length<4&&!o.includes(v))o.push(v);const nm=q.a.match(/^(-?\d+(?:\.\d+)?)(\D*)$/);if(nm){const a=+nm[1],un=nm[2];for(const k of [1,2,-1,3,-2,4,5]){const v=f2(a+k)+un;if(o.length<4&&!o.includes(v)&&(a<0||a+k>=0))o.push(v)}}return{...q,c:shuf(o)}});
 S={u,qs,i:0,ok:0,res:[]};
 play.classList.add('on');play.style.setProperty('--c',SC[u.s]);document.body.style.overflow='hidden';
 showQ();
}
function head(){const u=S.u;return `<div class="bar"><button class="x" data-act="close">← タワー</button><span class="chip">${u.lv}</span><h2>${u.t}</h2></div>`}
function showQ(){
 const q=S.qs[S.i],u=S.u;
 pw.innerHTML=head()+`<div class="dots">${S.qs.map((_,j)=>`<span class="${j<S.i?(S.res[j]?'ok':'ng'):j===S.i?'now':''}"></span>`).join('')}</div>
 <details class="pt"${S.i===0?' open':''}><summary>ポイント</summary>${u.p}</details>
 <div class="q">${q.q}</div>${/[A-Za-z]{2}/.test(q.q.replace(/<[^>]+>/g,'')+q.c.join(' '))?'<button data-act="say" style="min-height:44px;border-radius:99px;border:2px solid var(--c);background:transparent;color:inherit;font:inherit;font-weight:800;padding:0 16px;margin:6px 0;cursor:pointer">🔊 えいごを きく</button>':''}
 <div class="ch">${q.c.map((c,j)=>`<button data-c="${j}">${c}</button>`).join('')}</div>
 <div class="fb" id="fb"></div><div class="acts" id="acts"></div>`;
 math(pw);pw.scrollTop=0;play.scrollTop=0;
}
function answer(j){
 const q=S.qs[S.i],ok=q.c[j]===q.a;
 if(S.res.length>S.i)return;
 S.res.push(ok);if(ok)S.ok++;
 pw.querySelectorAll('.ch button').forEach((b,k)=>{b.disabled=true;if(q.c[k]===q.a)b.classList.add('right');else if(k===j)b.classList.add('wrong')});
 const fb=document.getElementById('fb');fb.className='fb on '+(ok?'g':'b');
 fb.innerHTML=(ok?'<b>せいかい！</b><br>':`<b>ざんねん。こたえは ${q.a}</b><br>`)+q.e;
 const last=S.i===S.qs.length-1;
 document.getElementById('acts').innerHTML=`<button class="main" data-act="next">${last?'けっかを みる':'つぎの もんだい →'}</button>`;
 math(fb);math(document.getElementById('acts'));
 document.querySelector('[data-act=next]').focus({preventScroll:true});
}
function result(){
 const u=S.u,n=S.qs.length,c=S.ok,st=c===n?3:c>=n-1?2:c>=Math.ceil(n/2)?1:0;
 if(st>(ST[u.id]||0)){ST[u.id]=st;save()}
 const up=u.id==='mix'?null:above(u),dn=u.id==='mix'?[]:below(u);
 pw.innerHTML=head()+`<div class="res"><div class="big">${stars(st).replace(/<span class="">★<\/span>/g,'☆').replace(/<[^>]+>/g,'')}</div>
 <p>${n}もん ちゅう <b>${c}もん</b> せいかい！</p>
 <p>${st===3?'かんぺき！ うえの かいへ すすもう。':st>=1?'いいね！ もう いちど やると ★が ふえるかも。':'だいじょうぶ。したの かいで 土台を かためよう。'}</p></div>
 <div class="acts"><button class="main" data-act="again">もういちど</button>${up?`<button data-go="${up.id}">↑ うえの かい：${up.t}</button>`:''}<button data-act="close">タワーへ もどる</button></div>
 ${dn.length?`<div class="down">↓ 土台の だんへ（この 単元の もとに なる ところ）<br>${dn.map(d=>`<button data-go="${d.id}">${d.lv}・${d.t}</button>`).join('')}</div>`:''}`;
 play.scrollTop=0;
}
function close(){play.classList.remove('on');document.body.style.overflow='';S=null;drawTower()}

document.getElementById('mixBtn').addEventListener('click',()=>start('mix'));
document.getElementById('tower').addEventListener('click',e=>{const b=e.target.closest('.u');if(b)start(b.dataset.id)});
pw.addEventListener('click',e=>{
 const c=e.target.closest('[data-c]');if(c){answer(+c.dataset.c);return}
 const g=e.target.closest('[data-go]');if(g){start(g.dataset.go);return}
 const a=e.target.closest('[data-act]');if(!a)return;
 const act=a.dataset.act;
 if(act==='say'){const q=S.qs[S.i],t=q.q.replace(/<small[\s\S]*?<\/small>/,'');sayEN(/[A-Za-z]{2}/.test(t.replace(/<[^>]+>/g,''))?t:q.c.join(' . '));return}
 if(act==='close')close();
 else if(act==='next'){S.i++;S.i<S.qs.length?showQ():result()}
 else if(act==='again')start(S.u.id);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S)close()});
let armed=false;
document.getElementById('reset').addEventListener('click',e=>{if(!armed){armed=true;e.target.textContent='もう いちど おすと けします';setTimeout(()=>{armed=false;e.target.textContent='星を ぜんぶ けす'},4000);return}ST={};save();armed=false;e.target.textContent='星を ぜんぶ けす';drawTower()});
drawTower();
}
