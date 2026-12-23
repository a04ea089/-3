
{
const $=id=>document.getElementById(id);
/*CORE*/
const KINDS=['papa','ghost','bread','coin','star','tree'];
const PY_MOVE='    if key("left"):\n        papa.x -= 8\n    if key("right"):\n        papa.x += 8\n';
const JS_MOVE='  if (key("left")) {\n    papa.x -= 8;\n  }\n  if (key("right")) {\n    papa.x += 8;\n  }\n';
const PY_CHASE='def setup():\n    add("ghost", 40, 40)\n    for i in range(3):\n        add("coin", random(30, 450), random(30, 300))\n\ndef update():\n    if key("left"):\n        papa.x -= 6\n    if key("right"):\n        papa.x += 6\n    if key("up"):\n        papa.y -= 6\n    if key("down"):\n        papa.y += 6\n    for g in sprites("ghost"):\n        if g.x < papa.x:\n            g.x += 2\n        else:\n            g.x -= 2\n        if g.y < papa.y:\n            g.y += 2\n        else:\n            g.y -= 2\n        if touch(papa, g):\n            game.over("つかまった！")\n    for c in sprites("coin"):\n        if touch(papa, c):\n            game.score += 1\n            c.x = random(30, 450)\n            c.y = random(30, 300)\n    if game.score >= 10:\n        game.clear("にげきった！")\n';
const JS_CHASE='function setup() {\n  add("ghost", 40, 40);\n  for (let i = 0; i < 3; i++) {\n    add("coin", random(30, 450), random(30, 300));\n  }\n}\n\nfunction update() {\n  if (key("left")) { papa.x -= 6; }\n  if (key("right")) { papa.x += 6; }\n  if (key("up")) { papa.y -= 6; }\n  if (key("down")) { papa.y += 6; }\n  for (const g of sprites("ghost")) {\n    if (g.x < papa.x) {\n      g.x += 2;\n    } else {\n      g.x -= 2;\n    }\n    if (g.y < papa.y) {\n      g.y += 2;\n    } else {\n      g.y -= 2;\n    }\n    if (touch(papa, g)) {\n      game.over("つかまった！");\n    }\n  }\n  for (const c of sprites("coin")) {\n    if (touch(papa, c)) {\n      game.score += 1;\n      c.x = random(30, 450);\n      c.y = random(30, 300);\n    }\n  }\n  if (game.score >= 10) {\n    game.clear("にげきった！");\n  }\n}\n';
const LS=[
 {n:'パパを うごかす',s:'update と key',
  h:{py:'<code>update()</code> は 1びょうに 30回 よばれる。<code>if key("left"):</code> で ←キーを おしている あいだ、<code>papa.x -= 6</code>（x を 6 へらす＝左へ）。<b>おだい</b>：→ ↑ ↓ も 動くように しよう（y は 下が 大きい）。',js:'<code>update()</code> は 1びょうに 30回 よばれる。<code>if (key("left"))</code> で ←キーを おしている あいだ、<code>papa.x -= 6;</code>（x を 6 へらす＝左へ）。<b>おだい</b>：→ ↑ ↓ も 動くように しよう（y は 下が 大きい）。'},
  py:{start:'def update():\n    if key("left"):\n        papa.x -= 6\n',ans:'def update():\n    if key("left"):\n        papa.x -= 6\n    if key("right"):\n        papa.x += 6\n    if key("up"):\n        papa.y -= 6\n    if key("down"):\n        papa.y += 6\n'},
  js:{start:'function update() {\n  if (key("left")) {\n    papa.x -= 6;\n  }\n}\n',ans:'function update() {\n  if (key("left")) {\n    papa.x -= 6;\n  }\n  if (key("right")) {\n    papa.x += 6;\n  }\n  if (key("up")) {\n    papa.y -= 6;\n  }\n  if (key("down")) {\n    papa.y += 6;\n  }\n}\n'}},
 {n:'パンを ふらせる',s:'setup・for・リスト',
  h:{py:'<code>setup()</code> は さいしょに 1回。<code>add("bread", x, y)</code> で パンを 出す。<code>for b in sprites("bread"):</code> で パン ぜんぶに <code>b.y += 4</code>（下へ）。<b>おだい</b>：下まで おちたら（<code>b.y &gt; 380</code>）上に もどそう。',js:'<code>setup()</code> は さいしょに 1回。<code>add("bread", x, y)</code> で パンを 出す。<code>for (const b of sprites("bread"))</code> で パン ぜんぶに <code>b.y += 4;</code>（下へ）。<b>おだい</b>：下まで おちたら（<code>b.y &gt; 380</code>）上に もどそう。'},
  py:{start:'def setup():\n    for i in range(3):\n        add("bread", random(20, 460), random(-300, 0))\n\ndef update():\n'+PY_MOVE+'    for b in sprites("bread"):\n        b.y += 4\n',ans:'def setup():\n    for i in range(3):\n        add("bread", random(20, 460), random(-300, 0))\n\ndef update():\n'+PY_MOVE+'    for b in sprites("bread"):\n        b.y += 4\n        if b.y > 380:\n            b.y = -20\n            b.x = random(20, 460)\n'},
  js:{start:'function setup() {\n  for (let i = 0; i < 3; i++) {\n    add("bread", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n'+JS_MOVE+'  for (const b of sprites("bread")) {\n    b.y += 4;\n  }\n}\n',ans:'function setup() {\n  for (let i = 0; i < 3; i++) {\n    add("bread", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n'+JS_MOVE+'  for (const b of sprites("bread")) {\n    b.y += 4;\n    if (b.y > 380) {\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n  }\n}\n'}},
 {n:'キャッチで てんすう',s:'touch・変数・クリア',
  h:{py:'<code>touch(papa, b)</code> は パパと パンが さわったら True。<code>game.score += 1</code> で てんすう アップ。<b>おだい</b>：10こ とったら <code>game.clear("やったー")</code>。おばけ（<code>"ghost"</code>）も ふらせて、さわったら <code>game.over()</code> に してみよう。',js:'<code>touch(papa, b)</code> は パパと パンが さわったら true。<code>game.score += 1;</code> で てんすう アップ。<b>おだい</b>：10こ とったら <code>game.clear("やったー");</code>。おばけ（<code>"ghost"</code>）も ふらせて、さわったら <code>game.over();</code> に してみよう。'},
  py:{start:'def setup():\n    for i in range(3):\n        add("bread", random(20, 460), random(-300, 0))\n\ndef update():\n'+PY_MOVE+'    for b in sprites("bread"):\n        b.y += 4\n        if b.y > 380:\n            b.y = -20\n            b.x = random(20, 460)\n        if touch(papa, b):\n            game.score += 1\n            b.y = -20\n',ans:'def setup():\n    for i in range(3):\n        add("bread", random(20, 460), random(-300, 0))\n    add("ghost", random(20, 460), -100)\n\ndef update():\n'+PY_MOVE+'    for b in sprites("bread"):\n        b.y += 4\n        if b.y > 380:\n            b.y = -20\n            b.x = random(20, 460)\n        if touch(papa, b):\n            game.score += 1\n            papa.say("おいしい！")\n            b.y = -20\n            b.x = random(20, 460)\n    for g in sprites("ghost"):\n        g.y += 5\n        if g.y > 380:\n            g.y = -20\n            g.x = random(20, 460)\n        if touch(papa, g):\n            game.over("おばけに さわった！")\n    if game.score >= 10:\n        game.clear("10こ キャッチ！")\n'},
  js:{start:'function setup() {\n  for (let i = 0; i < 3; i++) {\n    add("bread", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n'+JS_MOVE+'  for (const b of sprites("bread")) {\n    b.y += 4;\n    if (b.y > 380) {\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n    if (touch(papa, b)) {\n      game.score += 1;\n      b.y = -20;\n    }\n  }\n}\n',ans:'function setup() {\n  for (let i = 0; i < 3; i++) {\n    add("bread", random(20, 460), random(-300, 0));\n  }\n  add("ghost", random(20, 460), -100);\n}\n\nfunction update() {\n'+JS_MOVE+'  for (const b of sprites("bread")) {\n    b.y += 4;\n    if (b.y > 380) {\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n    if (touch(papa, b)) {\n      game.score += 1;\n      papa.say("おいしい！");\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n  }\n  for (const g of sprites("ghost")) {\n    g.y += 5;\n    if (g.y > 380) {\n      g.y = -20;\n      g.x = random(20, 460);\n    }\n    if (touch(papa, g)) {\n      game.over("おばけに さわった！");\n    }\n  }\n  if (game.score >= 10) {\n    game.clear("10こ キャッチ！");\n  }\n}\n'}},
 {n:'おばけ おにごっこ',s:'くらべる・else',
  h:{py:'おばけを パパに 近づけるには、<code>g.x &lt; papa.x</code>（おばけが 左に いる）なら x を ふやす、<code>else</code> なら へらす。y も 同じ。<b>おだい</b>：おばけが おいかけて くるように して、コインを 10こ あつめたら クリア。',js:'おばけを パパに 近づけるには、<code>g.x &lt; papa.x</code>（おばけが 左に いる）なら x を ふやす、<code>else</code> なら へらす。y も 同じ。<b>おだい</b>：おばけが おいかけて くるように して、コインを 10こ あつめたら クリア。'},
  py:{start:'def setup():\n    add("ghost", 40, 40)\n    for i in range(3):\n        add("coin", random(30, 450), random(30, 300))\n\ndef update():\n    if key("left"):\n        papa.x -= 6\n    if key("right"):\n        papa.x += 6\n    if key("up"):\n        papa.y -= 6\n    if key("down"):\n        papa.y += 6\n    for g in sprites("ghost"):\n        if g.x < papa.x:\n            g.x += 2\n',ans:PY_CHASE},
  js:{start:'function setup() {\n  add("ghost", 40, 40);\n  for (let i = 0; i < 3; i++) {\n    add("coin", random(30, 450), random(30, 300));\n  }\n}\n\nfunction update() {\n  if (key("left")) { papa.x -= 6; }\n  if (key("right")) { papa.x += 6; }\n  if (key("up")) { papa.y -= 6; }\n  if (key("down")) { papa.y += 6; }\n  for (const g of sprites("ghost")) {\n    if (g.x < papa.x) {\n      g.x += 2;\n    }\n  }\n}\n',ans:JS_CHASE}},
 {n:'じゆうに つくろう',s:'じぶんの ゲーム',
  h:{py:'ここからは じぶんの ゲーム！ アイデアの れい：5こ とるごとに おばけを ふやす（<code>if game.score % 5 == 0:</code>）、ほし（<code>"star"</code>）を とったら むてき、木（<code>"tree"</code>）で めいろを つくる、<code>game.time</code> で せいげん時間…。',js:'ここからは じぶんの ゲーム！ アイデアの れい：5こ とるごとに おばけを ふやす（<code>if (game.score % 5 === 0)</code>）、ほし（<code>"star"</code>）を とったら むてき、木（<code>"tree"</code>）で めいろを つくる、<code>game.time</code> で せいげん時間…。'},
  py:{start:PY_CHASE,ans:PY_CHASE.replace('            c.y = random(30, 300)\n','            c.y = random(30, 300)\n            if game.score % 3 == 0:\n                add("ghost", random(30, 450), -20)\n                papa.say("ふえた！")\n')},
  js:{start:JS_CHASE,ans:JS_CHASE.replace('      c.y = random(30, 300);\n','      c.y = random(30, 300);\n      if (game.score % 3 === 0) {\n        add("ghost", random(30, 450), -20);\n        papa.say("ふえた！");\n      }\n')}},
 {n:"\u30bf\u30a4\u30e0 \u30a2\u30bf\u30c3\u30af",s:"game.time\u30fb\u305b\u3044\u3052\u3093\u6642\u9593",
  h:{py:"<code>game.time</code> \u306f \u306f\u3058\u307e\u3063\u3066\u304b\u3089\u306e \u3073\u3087\u3046\u3002<b>\u304a\u3060\u3044</b>\uff1a20\u3073\u3087\u3046 \u305f\u3063\u305f\u3089 <code>game.over(\"\u3058\u304b\u3093 \u304e\u308c\uff01\")</code> \u306b \u3057\u3066\u3001\u305d\u308c\u307e\u3067\u306b 15\u3053 \u3042\u3064\u3081\u308b \u30b2\u30fc\u30e0\u306b \u3057\u3088\u3046\u3002",js:"<code>game.time</code> \u306f \u306f\u3058\u307e\u3063\u3066\u304b\u3089\u306e \u3073\u3087\u3046\u3002<b>\u304a\u3060\u3044</b>\uff1a20\u3073\u3087\u3046 \u305f\u3063\u305f\u3089 <code>game.over(\"\u3058\u304b\u3093 \u304e\u308c\uff01\");</code> \u306b \u3057\u3066\u3001\u305d\u308c\u307e\u3067\u306b 15\u3053 \u3042\u3064\u3081\u308b \u30b2\u30fc\u30e0\u306b \u3057\u3088\u3046\u3002"},
  py:{start:"def setup():\n    for i in range(3):\n        add(\"coin\", random(30, 450), random(30, 300))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 6\n    if key(\"right\"):\n        papa.x += 6\n    if key(\"up\"):\n        papa.y -= 6\n    if key(\"down\"):\n        papa.y += 6\n    for c in sprites(\"coin\"):\n        if touch(papa, c):\n            game.score += 1\n            c.x = random(30, 450)\n            c.y = random(30, 300)\n    if game.score >= 15:\n        game.clear(\"15\u3053 \u3042\u3064\u3081\u305f\uff01\")\n",ans:"def setup():\n    for i in range(3):\n        add(\"coin\", random(30, 450), random(30, 300))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 6\n    if key(\"right\"):\n        papa.x += 6\n    if key(\"up\"):\n        papa.y -= 6\n    if key(\"down\"):\n        papa.y += 6\n    for c in sprites(\"coin\"):\n        if touch(papa, c):\n            game.score += 1\n            c.x = random(30, 450)\n            c.y = random(30, 300)\n    if game.score >= 15:\n        game.clear(\"15\u3053 \u3042\u3064\u3081\u305f\uff01\")\n    if game.time >= 20:\n        game.over(\"\u3058\u304b\u3093 \u304e\u308c\uff01\")\n"},
  js:{start:"function setup() {\n  for (let i = 0; i < 3; i++) {\n    add(\"coin\", random(30, 450), random(30, 300));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 6; }\n  if (key(\"right\")) { papa.x += 6; }\n  if (key(\"up\")) { papa.y -= 6; }\n  if (key(\"down\")) { papa.y += 6; }\n  for (const c of sprites(\"coin\")) {\n    if (touch(papa, c)) {\n      game.score += 1;\n      c.x = random(30, 450);\n      c.y = random(30, 300);\n    }\n  }\n  if (game.score >= 15) {\n    game.clear(\"15\u3053 \u3042\u3064\u3081\u305f\uff01\");\n  }\n}\n",ans:"function setup() {\n  for (let i = 0; i < 3; i++) {\n    add(\"coin\", random(30, 450), random(30, 300));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 6; }\n  if (key(\"right\")) { papa.x += 6; }\n  if (key(\"up\")) { papa.y -= 6; }\n  if (key(\"down\")) { papa.y += 6; }\n  for (const c of sprites(\"coin\")) {\n    if (touch(papa, c)) {\n      game.score += 1;\n      c.x = random(30, 450);\n      c.y = random(30, 300);\n    }\n  }\n  if (game.score >= 15) {\n    game.clear(\"15\u3053 \u3042\u3064\u3081\u305f\uff01\");\n  }\n  if (game.time >= 20) {\n    game.over(\"\u3058\u304b\u3093 \u304e\u308c\uff01\");\n  }\n}\n"}},
 {n:"\u307b\u3057\u3092 \u3046\u3064",s:"\u30b9\u30da\u30fc\u30b9\u30ad\u30fc\u30fbremove\u30fblen",
  h:{py:"\u30b9\u30da\u30fc\u30b9\u30ad\u30fc\u3067 \u307b\u3057\u3092 \u3046\u3064\u3088\u3002<code>len(sprites(\"star\")) &lt; 3</code> \u3067 \u753b\u9762\u306e \u307b\u3057\u306f 3\u3053\u307e\u3067\u3002<b>\u304a\u3060\u3044</b>\uff1a\u307b\u3057\u304c \u304a\u3070\u3051\u306b \u3042\u305f\u3063\u305f\u3089\uff08<code>touch(s, g)</code>\uff09\u3001\u307b\u3057\u3092 <code>remove(s)</code> \u3057\u3066 \u3066\u3093\u3059\u3046 +1\u3001\u304a\u3070\u3051\u3092 \u4e0a\u306b \u3082\u3069\u305d\u3046\u3002",js:"\u30b9\u30da\u30fc\u30b9\u30ad\u30fc\u3067 \u307b\u3057\u3092 \u3046\u3064\u3088\u3002<code>sprites(\"star\").length &lt; 3</code> \u3067 \u753b\u9762\u306e \u307b\u3057\u306f 3\u3053\u307e\u3067\u3002<b>\u304a\u3060\u3044</b>\uff1a\u307b\u3057\u304c \u304a\u3070\u3051\u306b \u3042\u305f\u3063\u305f\u3089\uff08<code>touch(s, g)</code>\uff09\u3001\u307b\u3057\u3092 <code>remove(s);</code> \u3057\u3066 \u3066\u3093\u3059\u3046 +1\u3001\u304a\u3070\u3051\u3092 \u4e0a\u306b \u3082\u3069\u305d\u3046\u3002"},
  py:{start:"def setup():\n    for i in range(4):\n        add(\"ghost\", random(20, 460), random(-300, 0))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 8\n    if key(\"right\"):\n        papa.x += 8\n    if key(\"space\") and len(sprites(\"star\")) < 3:\n        add(\"star\", papa.x, papa.y - 30)\n    for s in sprites(\"star\"):\n        s.y -= 10\n        if s.y < -20:\n            remove(s)\n    for g in sprites(\"ghost\"):\n        g.y += 2\n        if g.y > 380:\n            g.y = -20\n            g.x = random(20, 460)\n        if touch(papa, g):\n            game.over(\"\u304a\u3070\u3051\u306b \u3055\u308f\u3063\u305f\uff01\")\n    if game.score >= 10:\n        game.clear(\"\u304a\u3070\u3051 \u305f\u3044\u3058 \u305b\u3044\u3053\u3046\uff01\")\n",ans:"def setup():\n    for i in range(4):\n        add(\"ghost\", random(20, 460), random(-300, 0))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 8\n    if key(\"right\"):\n        papa.x += 8\n    if key(\"space\") and len(sprites(\"star\")) < 3:\n        add(\"star\", papa.x, papa.y - 30)\n    for s in sprites(\"star\"):\n        s.y -= 10\n        if s.y < -20:\n            remove(s)\n    for g in sprites(\"ghost\"):\n        g.y += 2\n        if g.y > 380:\n            g.y = -20\n            g.x = random(20, 460)\n        if touch(papa, g):\n            game.over(\"\u304a\u3070\u3051\u306b \u3055\u308f\u3063\u305f\uff01\")\n        for s in sprites(\"star\"):\n            if touch(s, g):\n                remove(s)\n                game.score += 1\n                g.y = -20\n                g.x = random(20, 460)\n    if game.score >= 10:\n        game.clear(\"\u304a\u3070\u3051 \u305f\u3044\u3058 \u305b\u3044\u3053\u3046\uff01\")\n"},
  js:{start:"function setup() {\n  for (let i = 0; i < 4; i++) {\n    add(\"ghost\", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 8; }\n  if (key(\"right\")) { papa.x += 8; }\n  if (key(\"space\") && sprites(\"star\").length < 3) {\n    add(\"star\", papa.x, papa.y - 30);\n  }\n  for (const s of sprites(\"star\")) {\n    s.y -= 10;\n    if (s.y < -20) {\n      remove(s);\n    }\n  }\n  for (const g of sprites(\"ghost\")) {\n    g.y += 2;\n    if (g.y > 380) {\n      g.y = -20;\n      g.x = random(20, 460);\n    }\n    if (touch(papa, g)) {\n      game.over(\"\u304a\u3070\u3051\u306b \u3055\u308f\u3063\u305f\uff01\");\n    }\n  }\n  if (game.score >= 10) {\n    game.clear(\"\u304a\u3070\u3051 \u305f\u3044\u3058 \u305b\u3044\u3053\u3046\uff01\");\n  }\n}\n",ans:"function setup() {\n  for (let i = 0; i < 4; i++) {\n    add(\"ghost\", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 8; }\n  if (key(\"right\")) { papa.x += 8; }\n  if (key(\"space\") && sprites(\"star\").length < 3) {\n    add(\"star\", papa.x, papa.y - 30);\n  }\n  for (const s of sprites(\"star\")) {\n    s.y -= 10;\n    if (s.y < -20) {\n      remove(s);\n    }\n  }\n  for (const g of sprites(\"ghost\")) {\n    g.y += 2;\n    if (g.y > 380) {\n      g.y = -20;\n      g.x = random(20, 460);\n    }\n    if (touch(papa, g)) {\n      game.over(\"\u304a\u3070\u3051\u306b \u3055\u308f\u3063\u305f\uff01\");\n    }\n    for (const s of sprites(\"star\")) {\n      if (touch(s, g)) {\n        remove(s);\n        game.score += 1;\n        g.y = -20;\n        g.x = random(20, 460);\n      }\n    }\n  }\n  if (game.score >= 10) {\n    game.clear(\"\u304a\u3070\u3051 \u305f\u3044\u3058 \u305b\u3044\u3053\u3046\uff01\");\n  }\n}\n"}},
 {n:"\u6728\u306e \u3081\u3044\u308d",s:"for \u3067 \u306a\u3089\u3079\u308b\u30fb\u3082\u3068\u306b \u3082\u3069\u3059",
  h:{py:"<code>for x in range(60, 440, 40):</code> \u3067 \u6728\u3092 40\u305a\u3064 \u306a\u3089\u3079\u3066 \u304b\u3079\u306b \u3057\u305f\u3088\u3002<b>\u304a\u3060\u3044</b>\uff1a\u3044\u307e\u306f \u6728\u3092 \u3059\u308a\u306c\u3051\u3066 \u3057\u307e\u3046\u3002\u52d5\u304f \u307e\u3048\u306e \u5834\u6240\uff08<code>ox</code>, <code>oy</code>\uff09\u3092 \u304a\u307c\u3048\u3066 \u304a\u3044\u3066\u3001\u6728\u306b \u3055\u308f\u3063\u305f\u3089 \u3082\u3069\u305d\u3046\u3002",js:"<code>for (let x = 60; x &lt; 440; x += 40)</code> \u3067 \u6728\u3092 40\u305a\u3064 \u306a\u3089\u3079\u3066 \u304b\u3079\u306b \u3057\u305f\u3088\u3002<b>\u304a\u3060\u3044</b>\uff1a\u3044\u307e\u306f \u6728\u3092 \u3059\u308a\u306c\u3051\u3066 \u3057\u307e\u3046\u3002\u52d5\u304f \u307e\u3048\u306e \u5834\u6240\uff08<code>ox</code>, <code>oy</code>\uff09\u3092 \u304a\u307c\u3048\u3066 \u304a\u3044\u3066\u3001\u6728\u306b \u3055\u308f\u3063\u305f\u3089 \u3082\u3069\u305d\u3046\u3002"},
  py:{start:"def setup():\n    for x in range(60, 440, 40):\n        add(\"tree\", x, 120)\n    for x in range(40, 420, 40):\n        add(\"tree\", x, 240)\n    add(\"coin\", 440, 60)\n    add(\"coin\", 40, 180)\n    add(\"coin\", 440, 300)\n\ndef update():\n    ox = papa.x\n    oy = papa.y\n    if key(\"left\"):\n        papa.x -= 5\n    if key(\"right\"):\n        papa.x += 5\n    if key(\"up\"):\n        papa.y -= 5\n    if key(\"down\"):\n        papa.y += 5\n    for c in sprites(\"coin\"):\n        if touch(papa, c):\n            remove(c)\n            game.score += 1\n    if game.score >= 3:\n        game.clear(\"\u3081\u3044\u308d \u30af\u30ea\u30a2\uff01\")\n",ans:"def setup():\n    for x in range(60, 440, 40):\n        add(\"tree\", x, 120)\n    for x in range(40, 420, 40):\n        add(\"tree\", x, 240)\n    add(\"coin\", 440, 60)\n    add(\"coin\", 40, 180)\n    add(\"coin\", 440, 300)\n\ndef update():\n    ox = papa.x\n    oy = papa.y\n    if key(\"left\"):\n        papa.x -= 5\n    if key(\"right\"):\n        papa.x += 5\n    if key(\"up\"):\n        papa.y -= 5\n    if key(\"down\"):\n        papa.y += 5\n    for t in sprites(\"tree\"):\n        if touch(papa, t):\n            papa.x = ox\n            papa.y = oy\n    for c in sprites(\"coin\"):\n        if touch(papa, c):\n            remove(c)\n            game.score += 1\n    if game.score >= 3:\n        game.clear(\"\u3081\u3044\u308d \u30af\u30ea\u30a2\uff01\")\n"},
  js:{start:"function setup() {\n  for (let x = 60; x < 440; x += 40) {\n    add(\"tree\", x, 120);\n  }\n  for (let x = 40; x < 420; x += 40) {\n    add(\"tree\", x, 240);\n  }\n  add(\"coin\", 440, 60);\n  add(\"coin\", 40, 180);\n  add(\"coin\", 440, 300);\n}\n\nfunction update() {\n  const ox = papa.x;\n  const oy = papa.y;\n  if (key(\"left\")) { papa.x -= 5; }\n  if (key(\"right\")) { papa.x += 5; }\n  if (key(\"up\")) { papa.y -= 5; }\n  if (key(\"down\")) { papa.y += 5; }\n  for (const c of sprites(\"coin\")) {\n    if (touch(papa, c)) {\n      remove(c);\n      game.score += 1;\n    }\n  }\n  if (game.score >= 3) {\n    game.clear(\"\u3081\u3044\u308d \u30af\u30ea\u30a2\uff01\");\n  }\n}\n",ans:"function setup() {\n  for (let x = 60; x < 440; x += 40) {\n    add(\"tree\", x, 120);\n  }\n  for (let x = 40; x < 420; x += 40) {\n    add(\"tree\", x, 240);\n  }\n  add(\"coin\", 440, 60);\n  add(\"coin\", 40, 180);\n  add(\"coin\", 440, 300);\n}\n\nfunction update() {\n  const ox = papa.x;\n  const oy = papa.y;\n  if (key(\"left\")) { papa.x -= 5; }\n  if (key(\"right\")) { papa.x += 5; }\n  if (key(\"up\")) { papa.y -= 5; }\n  if (key(\"down\")) { papa.y += 5; }\n  for (const t of sprites(\"tree\")) {\n    if (touch(papa, t)) {\n      papa.x = ox;\n      papa.y = oy;\n    }\n  }\n  for (const c of sprites(\"coin\")) {\n    if (touch(papa, c)) {\n      remove(c);\n      game.score += 1;\n    }\n  }\n  if (game.score >= 3) {\n    game.clear(\"\u3081\u3044\u308d \u30af\u30ea\u30a2\uff01\");\n  }\n}\n"}},
 {n:"\u3060\u3093\u3060\u3093 \u306f\u3084\u304f",s:"\u3051\u3044\u3055\u3093\u3067 \u3080\u305a\u304b\u3057\u304f",
  h:{py:"<code>speed = 3 + game.score // 3</code> \u3068 \u3059\u308b\u3068\u30013\u3053 \u3068\u308b\u3054\u3068\u306b \u30d1\u30f3\u304c \u306f\u3084\u304f \u306a\u308b\uff08<code>//</code> \u306f \u308f\u308a\u3056\u3093\u306e \u3053\u305f\u3048\u306e \u6574\u6570\uff09\u3002<b>\u304a\u3060\u3044</b>\uff1aspeed \u3092 \u4f7f\u3063\u3066\u3001\u30d1\u30f3\u3092 \u304a\u3068\u3057\u305f\u3089 \u30b2\u30fc\u30e0\u30aa\u30fc\u30d0\u30fc\u306b \u3057\u3088\u3046\u3002",js:"<code>const speed = 3 + Math.floor(game.score / 3);</code> \u3068 \u3059\u308b\u3068\u30013\u3053 \u3068\u308b\u3054\u3068\u306b \u30d1\u30f3\u304c \u306f\u3084\u304f \u306a\u308b\u3002<b>\u304a\u3060\u3044</b>\uff1aspeed \u3092 \u4f7f\u3063\u3066\u3001\u30d1\u30f3\u3092 \u304a\u3068\u3057\u305f\u3089 \u30b2\u30fc\u30e0\u30aa\u30fc\u30d0\u30fc\u306b \u3057\u3088\u3046\u3002"},
  py:{start:"def setup():\n    for i in range(3):\n        add(\"bread\", random(20, 460), random(-300, 0))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 8\n    if key(\"right\"):\n        papa.x += 8\n    for b in sprites(\"bread\"):\n        b.y += 3\n        if b.y > 380:\n            b.y = -20\n        if touch(papa, b):\n            game.score += 1\n            b.y = -20\n            b.x = random(20, 460)\n    if game.score >= 20:\n        game.clear(\"\u30b9\u30d4\u30fc\u30c9 \u30de\u30b9\u30bf\u30fc\uff01\")\n",ans:"def setup():\n    for i in range(3):\n        add(\"bread\", random(20, 460), random(-300, 0))\n\ndef update():\n    if key(\"left\"):\n        papa.x -= 8\n    if key(\"right\"):\n        papa.x += 8\n    speed = 3 + game.score // 3\n    for b in sprites(\"bread\"):\n        b.y += speed\n        if b.y > 380:\n            game.over(\"\u30d1\u30f3\u3092 \u304a\u3068\u3057\u305f\uff01\")\n        if touch(papa, b):\n            game.score += 1\n            b.y = -20\n            b.x = random(20, 460)\n    if game.score >= 20:\n        game.clear(\"\u30b9\u30d4\u30fc\u30c9 \u30de\u30b9\u30bf\u30fc\uff01\")\n"},
  js:{start:"function setup() {\n  for (let i = 0; i < 3; i++) {\n    add(\"bread\", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 8; }\n  if (key(\"right\")) { papa.x += 8; }\n  for (const b of sprites(\"bread\")) {\n    b.y += 3;\n    if (b.y > 380) {\n      b.y = -20;\n    }\n    if (touch(papa, b)) {\n      game.score += 1;\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n  }\n  if (game.score >= 20) {\n    game.clear(\"\u30b9\u30d4\u30fc\u30c9 \u30de\u30b9\u30bf\u30fc\uff01\");\n  }\n}\n",ans:"function setup() {\n  for (let i = 0; i < 3; i++) {\n    add(\"bread\", random(20, 460), random(-300, 0));\n  }\n}\n\nfunction update() {\n  if (key(\"left\")) { papa.x -= 8; }\n  if (key(\"right\")) { papa.x += 8; }\n  const speed = 3 + Math.floor(game.score / 3);\n  for (const b of sprites(\"bread\")) {\n    b.y += speed;\n    if (b.y > 380) {\n      game.over(\"\u30d1\u30f3\u3092 \u304a\u3068\u3057\u305f\uff01\");\n    }\n    if (touch(papa, b)) {\n      game.score += 1;\n      b.y = -20;\n      b.x = random(20, 460);\n    }\n  }\n  if (game.score >= 20) {\n    game.clear(\"\u30b9\u30d4\u30fc\u30c9 \u30de\u30b9\u30bf\u30fc\uff01\");\n  }\n}\n"}}];

const PRE=`
import sys, random as _r
class _Stop(Exception): pass
_KINDS = ${JSON.stringify(KINDS)}
class Sprite:
    def __init__(self, kind, x, y):
        self.kind = kind; self.x = x; self.y = y; self.alive = True; self._say = ''; self._sayt = 0
    def say(self, text):
        self._say = str(text); self._sayt = game.time + 1.5
    def __repr__(self): return 'Sprite(%s, x=%s, y=%s)' % (self.kind, self.x, self.y)
class _Game:
    def __init__(self):
        self.score = 0; self.time = 0.0; self._state = 'run'; self._msg = ''
    def over(self, msg='ゲーム オーバー'):
        self._state = 'over'; self._msg = str(msg)
    def clear(self, msg='クリア！'):
        if self._state == 'run': self._state = 'clear'; self._msg = str(msg)
_S = []; _K = set(); _G = {}; _cnt = [0]; _out = []
game = None; papa = None
def add(kind, x=None, y=None):
    if kind not in _KINDS: raise ValueError('kind:' + str(kind))
    s = Sprite(kind, _r.randint(20, 460) if x is None else x, _r.randint(20, 300) if y is None else y)
    if len(_S) < 300: _S.append(s)
    return s
def sprites(kind=None): return [s for s in _S if s.alive and (kind is None or s.kind == kind)]
def remove(s): s.alive = False
def touch(a, b, dist=36): return a is not b and a.alive and b.alive and (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < dist * dist
def key(name): return name in _K
def random(a, b): return _r.randint(int(a), int(b))
def _print(*a, sep=' ', end='\\n'):
    if len(_out) < 200: _out.append(sep.join(str(x) for x in a))
def _tr(frame, event, arg):
    if frame.f_code.co_filename != '<game>': return None
    if event == 'line':
        _cnt[0] += 1
        if _cnt[0] > 200000: raise _Stop('loop')
    return _tr
def _where(e):
    tb = e.__traceback__; ln = 0
    while tb:
        if tb.tb_frame.f_code.co_filename == '<game>': ln = tb.tb_lineno
        tb = tb.tb_next
    return ln
def _call(fn):
    _cnt[0] = 0
    sys.settrace(_tr)
    try:
        fn()
    except _Stop:
        return ['error', 0, 'loop']
    except RecursionError:
        return ['error', 0, 'loop']
    except Exception as e:
        return ['error', _where(e), type(e).__name__ + ': ' + str(e)]
    finally:
        sys.settrace(None)
    return None
def _load(src):
    global game, papa
    _S.clear(); _out.clear(); game = _Game(); papa = Sprite('papa', 240, 300); _S.append(papa)
    _G.clear(); _G.update(dict(Sprite=Sprite, add=add, sprites=sprites, remove=remove, touch=touch, key=key, random=random, game=game, papa=papa, print=_print, __name__='__main__'))
    try:
        code = compile(src, '<game>', 'exec')
    except SyntaxError as e:
        return ['syntax', e.lineno or 0, type(e).__name__ + ': ' + str(e.msg)]
    r = _call(lambda: exec(code, _G))
    if r: return r
    if 'update' not in _G or not callable(_G['update']): return ['noupdate', 0, '']
    if callable(_G.get('setup')):
        r = _call(_G['setup'])
        if r: return r
    return ['ok', 0, '']
def _frame(keys, dt):
    _K.clear(); _K.update(k for k in keys.split(',') if k); game.time += dt
    r = _call(_G['update'])
    if r: return r
    papa.x = max(16, min(464, papa.x)); papa.y = max(16, min(340, papa.y))
    _S[:] = [s for s in _S if s.alive]
    o = list(_out); _out.clear()
    return ['ok', game._state, game._msg, game.score, [[s.kind, float(s.x), float(s.y), s._say if game.time < s._sayt else ''] for s in _S], o]
`;
let py=null;
async function bootPy(load){py=await load();py.runPython(PRE);return py}
function pyLoad(src){const r=py.globals.get('_load')(src);const a=r.toJs();r.destroy();return a}
function pyFrame(keys,dt){const f=py.globals.get('_frame');const r=f(keys.join(','),dt);const a=r.toJs({create_proxies:false});r.destroy();f.destroy();return a}

class Stop{constructor(m){this.m=m}}
function instrument(src,parse){const ast=parse(src,{ecmaVersion:2022,locations:true});const ins=[];
 const walk=n=>{if(!n||typeof n.type!=='string')return;
  const b=n.type==='Program'||n.type==='BlockStatement'?n.body:n.type==='SwitchCase'?n.consequent:null;
  if(b)for(const s of b)ins.push([s.start,`__l(${s.loc.start.line});`]);
  if(/^(While|DoWhile|For)Statement$/.test(n.type)&&n.test){ins.push([n.test.start,`(__l(${n.test.loc.start.line}),`]);ins.push([n.test.end,')'])}
  if(/^(For|ForOf|ForIn|While|DoWhile|If)Statement$/.test(n.type))for(const k of ['body','consequent','alternate']){const c=n[k];if(c&&c.type!=='BlockStatement'){ins.push([c.start,`{__l(${c.loc.start.line});`]);ins.push([c.end,'}'])}}
  for(const k in n){if(k==='loc')continue;const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type==='string')walk(v)}};
 walk(ast);ins.sort((a,b)=>b[0]-a[0]);let out=src;for(const[p,t]of ins)out=out.slice(0,p)+t+out.slice(p);return out}
function makeJS(){
 const J={S:[],K:new Set(),cnt:0,cur:0,out:[],fns:null};
 class Sprite{constructor(kind,x,y){this.kind=kind;this.x=x;this.y=y;this.alive=true;this._say='';this._sayt=0}say(t){this._say=String(t);this._sayt=J.game.time+1.5}}
 J.game={score:0,time:0,_state:'run',_msg:'',over(m='ゲーム オーバー'){this._state='over';this._msg=String(m)},clear(m='クリア！'){if(this._state==='run'){this._state='clear';this._msg=String(m)}}};
 J.papa=new Sprite('papa',240,300);J.S.push(J.papa);
 const R=(a,b)=>Math.floor(Number(a)+Math.random()*(Number(b)-Number(a)+1));
 J.api={add:(k,x,y)=>{if(!KINDS.includes(k))throw new Error('kind:'+k);const s=new Sprite(k,x??R(20,460),y??R(20,300));if(J.S.length<300)J.S.push(s);return s},
  sprites:k=>J.S.filter(s=>s.alive&&(k===undefined||s.kind===k)),remove:s=>{s.alive=false},
  touch:(a,b,d=36)=>a!==b&&a.alive&&b.alive&&(a.x-b.x)**2+(a.y-b.y)**2<d*d,key:n=>J.K.has(n),random:R,
  console:{log:(...a)=>{if(J.out.length<200)J.out.push(a.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).join(' '))}},
  __l:n=>{J.cur=n;if(++J.cnt>200000)throw new Stop('loop')}};
 const call=fn=>{J.cnt=0;try{fn()}catch(e){if(e instanceof Stop||e instanceof RangeError)return['error',0,'loop'];return['error',J.cur,(e&&e.name||'Error')+': '+(e&&e.message||e)]}return null};
 J.load=(src,parse)=>{let code;try{code=instrument(src,parse)}catch(e){return['syntax',e.loc?e.loc.line:0,'SyntaxError: '+e.message]}
  const names=['add','sprites','remove','touch','key','random','console','__l','game','papa'];
  let f;try{f=new Function(...names,'"use strict";'+code+'\n;return {setup:typeof setup==="function"?setup:null,update:typeof update==="function"?update:null};')}catch(e){return['syntax',0,'SyntaxError: '+e.message]}
  let r=call(()=>{J.fns=f(J.api.add,J.api.sprites,J.api.remove,J.api.touch,J.api.key,J.api.random,J.api.console,J.api.__l,J.game,J.papa)});if(r)return r;
  if(!J.fns.update)return['noupdate',0,''];if(J.fns.setup){r=call(J.fns.setup);if(r)return r}return['ok',0,'']};
 J.frame=(keys,dt)=>{J.K=new Set(keys);J.game.time+=dt;const r=call(J.fns.update);if(r)return r;const p=J.papa;p.x=Math.max(16,Math.min(464,Number(p.x)||0));p.y=Math.max(16,Math.min(340,Number(p.y)||0));
  J.S=J.S.filter(s=>s.alive);const o=J.out;J.out=[];return['ok',J.game._state,J.game._msg,J.game.score,J.S.map(s=>[s.kind,Number(s.x),Number(s.y),J.game.time<s._sayt?s._say:'']),o]};
 return J}
function kid(lang,msg){
 const m=msg||'';
 if(m==='loop')return 'くりかえしが おわらないみたい。update の 中で while を ずっと まわして いないかな？';
 let k=m.match(/kind:(.*)/);if(k)return `「${k[1]}」という キャラは ないよ。"bread" "ghost" "coin" "star" "tree" から えらぼう`;
 k=m.match(/has no attribute '(.+?)'/);if(k)return `「.${k[1]}」は ないよ。.x と .y と .say() が 使えるよ`;
 if(lang==='js'){
  k=m.match(/ReferenceError: (\S+) is not defined/);if(k)return `「${k[1]}」という なまえは まだ ないよ。つづりや 大文字・小文字を たしかめよう。はじめて 使う 変数なら <code>let</code> を つけてね`;
  k=m.match(/TypeError: (\S+) is not a function/);if(k)return `「${k[1]}」は 命令では ないよ。つづりを たしかめよう`;
  if(/Assignment to constant/.test(m))return '<code>const</code> で つくった はこは 中身を かえられないよ。<code>let</code> を 使おう';
  if(/Unterminated string/.test(m))return '" が 1つ たりないよ';
  if(/SyntaxError/.test(m))return '書きかたが まちがって いるみたい。( ) { } ; の ペアを たしかめよう';
  return 'ゲームの とちゅうで エラーが 出たよ'}
 if(/IndentationError|TabError/.test(m)){if(/expected an indented block/.test(m))return ': の つぎの 行は、空白 4つ 下げて 書いてね';return 'インデント（行の はじめの 空白）が ずれて いるよ。上の 行と そろえてね'}
 if(/expected ':'/.test(m))return ': （コロン）が ぬけて いるかも';
 if(/was never closed|unexpected EOF/.test(m))return '( や [ や " が とじて いないよ';
 if(/unterminated string/.test(m))return '" が 1つ たりないよ';
 if(/SyntaxError/.test(m))return '書きかたが まちがって いるみたい。スペルや 記号を たしかめよう';
 k=m.match(/NameError: name '(.+?)' is not defined/);if(k)return `「${k[1]}」という なまえは まだ ないよ。つづりや 大文字・小文字を たしかめよう`;
 if(/UnboundLocalError/.test(m))return '関数の 中で 変数を かえるときは <code>global</code> が いるよ。てんすうは <code>game.score</code> を 使おう';
 if(/TypeError/.test(m))return '数と 文字を まぜて いないかな？ ( ) の 中身も たしかめよう';
 if(/ZeroDivisionError/.test(m))return '0で わり算は できないよ';
 return 'ゲームの とちゅうで エラーが 出たよ'}
/*ENDCORE*/

const REF={py:[['def setup():','さいしょに 1回 よばれる'],['def update():','1びょうに 30回 よばれる'],['papa.x / papa.y','パパの 位置（よこ 0〜480・たて 0〜360）'],['key("left")','←キーを おしていると True（"right" "up" "down" "space"）'],['add("bread", x, y)','キャラを 出す（"ghost" "coin" "star" "tree" も）'],['sprites("bread")','その キャラ ぜんぶの リスト'],['touch(a, b)','a と b が さわって いれば True'],['remove(b)','キャラを けす'],['b.say("やあ")','ふきだしを 出す'],['random(1, 10)','1〜10の どれか'],['game.score','てんすう'],['game.time','はじまってからの びょう'],['game.clear("…") / game.over("…")','クリア / ゲームオーバー'],['print(x)','下の 出力に 表示']],
 js:[['function setup() { }','さいしょに 1回 よばれる'],['function update() { }','1びょうに 30回 よばれる'],['papa.x / papa.y','パパの 位置（よこ 0〜480・たて 0〜360）'],['key("left")','←キーを おしていると true（"right" "up" "down" "space"）'],['add("bread", x, y)','キャラを 出す（"ghost" "coin" "star" "tree" も）'],['sprites("bread")','その キャラ ぜんぶの 配列'],['touch(a, b)','a と b が さわって いれば true'],['remove(b)','キャラを けす'],['b.say("やあ")','ふきだしを 出す'],['random(1, 10)','1〜10の どれか'],['game.score','てんすう'],['game.time','はじまってからの びょう'],['game.clear("…") / game.over("…")','クリア / ゲームオーバー'],['console.log(x)','下の 出力に 表示']]};
const KEYS={py:[['papa.x','papa.x'],['papa.y','papa.y'],['key("left")','key("|")'],['add("bread")','add("bread", random(20, 460), 0)'],['for b in sprites','for b in sprites("bread"):\n    |'],['touch','touch(papa, |)'],['game.score','game.score'],['if','if |:\n    '],['else','else:\n    |'],['⇥','    '],['⇤','UNINDENT'],['(','('],[')',')'],[':',':'],['"','"'],['=',' = '],['+=',' += '],['<',' < '],['>',' > ']],
 js:[['papa.x','papa.x'],['papa.y','papa.y'],['key("left")','key("|")'],['add("bread")','add("bread", random(20, 460), 0);'],['for … of sprites','for (const b of sprites("bread")) {\n  |\n}'],['touch','touch(papa, |)'],['game.score','game.score'],['if','if (|) {\n  \n}'],['else','else {\n  |\n}'],['⇥','  '],['⇤','UNINDENT'],['{','{'],['}','}'],['(','('],[')',')'],[';',';'],['"','"'],['=',' = '],['+=',' += '],['<',' < '],['>',' > ']]};
const KEY='papa-codegame-v1';let SV={code:{},lang:'py'};try{SV=Object.assign(SV,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
let L=0,lang=SV.lang==='js'?'js':'py',pyState='none',G=null,held=new Set();
const src=$('src'),gut=$('gut');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ready=()=>lang==='js'?!!window.acorn:pyState==='ready';
const ck=()=>lang+L;
function bub(h){$('bub').innerHTML=h}
function lesson(){bub(`<b class="t"><span class="tag">レッスン ${L+1}</span>${LS[L].n}</b>${LS[L].h[lang]}${lang==='py'&&pyState!=='ready'?`<small>${pyState==='fail'?'Python が よみこめなかったよ。ネットを たしかめて ページを よみこみなおしてね（JavaScript は すぐ 使えるよ）。':'Python を よみこみ中…（はじめは 数秒〜十数秒）'}</small>`:''}`)}
function gutter(bad){const n=src.value.split('\n').length;let h='';for(let i=1;i<=n;i++)h+=`<div class="${i===bad?'bad':''}">${i}</div>`;gut.innerHTML=h;gut.scrollTop=src.scrollTop}
let outLines=[];function out(lines,err){if(lines)outLines=outLines.concat(lines).slice(-60);$('out').innerHTML='<span class="lab">出力（'+(lang==='py'?'print':'console.log')+'）</span>'+outLines.map(esc).join('\n')+(err?`<span class="e">${outLines.length?'\n':''}${esc(err)}</span>`:'');$('out').scrollTop=1e6}
function chrome(){$('fname').textContent=lang==='py'?'game.py':'game.js';document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
 $('keys').innerHTML=KEYS[lang].map(([l],i)=>`<button class="${/^[a-z]/.test(l)?'k':''}" data-kk="${i}">${esc(l)}</button>`).join('');
 $('ref').innerHTML=REF[lang].map(([a,b])=>`<tr><td>${esc(a)}</td><td>${b}</td></tr>`).join('');$('go').disabled=!ready()}
function renderLvs(){$('lvs').innerHTML=LS.map((l,i)=>`<button class="${i===L?'on':''}" data-lv="${i}">${i+1}. ${l.n}<small>${l.s}</small></button>`).join('')}
function load(i){stop();L=i;src.value=SV.code[ck()]??LS[i][lang].start;gutter();outLines=[];out();chrome();lesson();renderLvs();draw([]);$('hud').textContent='';$('ov').classList.remove('on')}
function setLang(l){if(l===lang)return;lang=l;SV.lang=l;save();if(l==='py')startPy();load(L)}
function startPy(){if(pyState!=='none')return;pyState='loading';const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
 sc.onload=async()=>{try{await bootPy(()=>loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'}));pyState='ready'}catch(e){pyState='fail'}if(lang==='py'){chrome();if(!G)lesson()}};
 sc.onerror=()=>{pyState='fail';if(lang==='py')lesson()};document.body.appendChild(sc)}
function draw(list){let h='';for(const[k,x,y,s]of list){h+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><use href="#s-${k}" x="-24" y="-28" width="48" height="48"/>${s?`<g transform="translate(0,-40)"><rect x="-50" y="-14" width="100" height="24" rx="12" fill="#fff"/><text class="sbub" text-anchor="middle" y="3" fill="#1f2333">${esc(s.slice(0,12))}</text></g>`:''}</g>`}$('lay').innerHTML=h}
function showErr(kind,ln,msg){gutter(ln);out(null,msg==='loop'?'おわらない くりかえし':msg);bub(`<b class="t">${ln?ln+'行目で ':''}${kind==='syntax'?'つまずいたよ':'エラーが 出たよ'}</b><span class="err">${kid(lang,msg)}</span>${msg!=='loop'?`<small>${esc(msg)}</small>`:''}`)}
function run(){if(G){stop();return}if(!ready())return;SV.code[ck()]=src.value;save();gutter();outLines=[];out();$('ov').classList.remove('on');
 let J=null,r;if(lang==='js'){J=makeJS();r=J.load(src.value,window.acorn.parse)}else r=pyLoad(src.value);
 if(r[0]==='noupdate'){bub(`<b class="t">update が 見つからないよ</b>${lang==='py'?'<code>def update():</code>':'<code>function update() { }</code>'} を 書いてね。`);return}
 if(r[0]!=='ok'){showErr(r[0],r[1],r[2]);return}
 lesson();G={J,acc:0,last:performance.now(),raf:0};$('go').textContent='■ とめる';$('go').classList.add('stop');G.raf=requestAnimationFrame(tick)}
function tick(now){if(!G)return;G.acc+=Math.min(.1,(now-G.last)/1000);G.last=now;let res=null;
 while(G.acc>=1/30){G.acc-=1/30;res=G.J?G.J.frame([...held],1/30):pyFrame([...held],1/30);if(res[0]!=='ok'||res[1]!=='run')break}
 if(res){if(res[0]==='error'){stop();showErr('error',res[1],res[2]);return}
  const[,state,msg,score,list,o]=res;draw(list);if(o.length)out(o);$('hud').textContent=`てんすう ${score}`;
  if(state!=='run'){stop();$('ov').innerHTML=`<div>${state==='clear'?'クリア！':'ゲーム オーバー'}<br><span style="font-size:.6em">${esc(msg)}・てんすう ${score}</span></div>`;$('ov').classList.add('on');return}}
 G.raf=requestAnimationFrame(tick)}
function stop(){if(G){cancelAnimationFrame(G.raf);G=null}$('go').textContent='▶ じっこう';$('go').classList.remove('stop')}

function lineStart(v,p){return v.lastIndexOf('\n',p-1)+1}
function insert(t){const v=src.value,a=src.selectionStart,b=src.selectionEnd,ls=lineStart(v,a),ind=(v.slice(ls).match(/^ */)||[''])[0],w=lang==='py'?4:2;
 if(t==='UNINDENT'){const n=Math.min(w,ind.length);src.value=v.slice(0,ls)+v.slice(ls+n);src.selectionStart=src.selectionEnd=Math.max(ls,a-n)}
 else{let s=t.replace(/\n/g,'\n'+ind);let c=s.indexOf('|');if(c>=0)s=s.replace('|','');else c=s.length;src.value=v.slice(0,a)+s+v.slice(b);src.selectionStart=src.selectionEnd=a+c}
 src.focus();gutter();SV.code[ck()]=src.value;save()}
$('keys').addEventListener('click',e=>{const b=e.target.closest('[data-kk]');if(b)insert(KEYS[lang][+b.dataset.kk][1])});
src.addEventListener('keydown',e=>{const w=lang==='py'?'    ':'  ';if(e.key==='Tab'){e.preventDefault();insert(e.shiftKey?'UNINDENT':w)}
 else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();const v=src.value,a=src.selectionStart,ls=lineStart(v,a),line=v.slice(ls,a),ind=(line.match(/^ */)||[''])[0]+((lang==='py'?/:\s*$/:/\{\s*$/).test(line)?w:'');const s='\n'+ind;src.value=v.slice(0,a)+s+v.slice(src.selectionEnd);src.selectionStart=src.selectionEnd=a+s.length;gutter();SV.code[ck()]=src.value;save()}});
src.addEventListener('input',()=>{gutter();SV.code[ck()]=src.value;save()});
src.addEventListener('scroll',()=>{gut.scrollTop=src.scrollTop});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.lang)setLang(d.lang);else if(d.lv!==undefined)load(+d.lv);
 else if(b.id==='go')run();
 else if(b.id==='ans')bub(`<b class="t">こたえの れい（レッスン ${L+1}・${lang==='py'?'Python':'JavaScript'}）</b><pre>${esc(LS[L][lang].ans)}</pre><button id="useAns">エディタに 入れる</button> <button id="back">もどる</button>`);
 else if(b.id==='useAns'){stop();src.value=LS[L][lang].ans;SV.code[ck()]=src.value;save();gutter();lesson()}
 else if(b.id==='back')lesson();
 else if(b.id==='rst'){if(b.dataset.arm){stop();src.value=LS[L][lang].start;SV.code[ck()]=src.value;save();gutter();delete b.dataset.arm;b.textContent='さいしょに もどす'}else{b.dataset.arm=1;b.textContent='ほんとうに？';setTimeout(()=>{delete b.dataset.arm;b.textContent='さいしょに もどす'},3000)}}});
const K2={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space'};
document.addEventListener('keydown',e=>{if(G&&K2[e.key]&&document.activeElement!==src){held.add(K2[e.key]);e.preventDefault()}});
document.addEventListener('keyup',e=>{if(K2[e.key])held.delete(K2[e.key])});
$('pad').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b)return;e.preventDefault();held.add(b.dataset.k);b.classList.add('hold');b.setPointerCapture(e.pointerId)});
const up=e=>{const b=e.target.closest('[data-k]');if(!b)return;held.delete(b.dataset.k);b.classList.remove('hold')};
$('pad').addEventListener('pointerup',up);$('pad').addEventListener('pointercancel',up);
load(0);if(lang==='py')startPy();
}
