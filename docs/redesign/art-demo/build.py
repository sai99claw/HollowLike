import json, html
from prompts import CARDS, STYLE, NEG, SIZES, full, negative, mj, chat

cards = [dict(id=c["id"], zh=c["zh"], why=c["why"], ref=c["ref"], ar=c["ar"], size=SIZES[c["ar"]],
              p=full(c), n=negative(c), mj=mj(c), ch=chat(c)) for c in CARDS]
js = open("scene.js").read()

PAGE = r"""<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>枝間鴿行美術 demo</title>
<meta name="claude:search" content="A playable art direction demo for a 2D action roguelike about a bird-folk warrior climbing a giant tree: layered paper-cut scenery with Chinese ink-wash depth, ink-splatter hit effects and a feather-blade sub-weapon. Below it, a pack of copyable image-generation prompts for character sheets, enemies, environments, effects and UI. Similar to a game pitch page or art bible.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&family=Noto+Serif+TC:wght@600;900&display=swap" rel="stylesheet">
<style>
:root{color-scheme:dark;--bg:#17151a;--bg2:#211e24;--ink:#ecdfc6;--mute:#b9ab93;--az:#7cc0de;--ver:#e0533f;--line:#3a3440}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:var(--bg);color:var(--ink)}
body{font:16px/1.6 "Noto Sans TC",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Noto Serif TC",serif;line-height:1.15;margin:0}
h1{font-size:clamp(30px,5vw,50px);font-weight:900}
h2{font-size:clamp(24px,3.4vw,34px);margin-bottom:14px}
h3{font-size:20px}
.band{padding:clamp(24px,4vw,56px) max(5vw,16px)}
.in{max-width:1240px;margin:0 auto}
header.band{padding-bottom:18px}
header p{color:var(--mute);margin:10px 0 0;max-width:70ch}
#stage{max-width:1240px;margin:0 auto;border-radius:6px;overflow:hidden;background:#000;box-shadow:0 18px 50px rgba(0,0,0,.5)}
canvas{display:block;width:100%;touch-action:manipulation;cursor:pointer}
.pad{display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:1240px;margin:12px auto 0}
button{font:600 16px "Noto Sans TC",sans-serif;min-height:44px;min-width:44px;padding:0 16px;border-radius:6px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);cursor:pointer}
button:focus-visible{outline:3px solid var(--az);outline-offset:2px}
button:active{transform:translateY(1px)}
.pad .act{background:#2c3f4b;border-color:#3d82a8}
.pad .sp{flex:1}
#stat{color:var(--az);font-size:14px;max-width:1240px;margin:8px auto 0}
.keys{color:var(--mute);font-size:14px;max-width:1240px;margin:4px auto 0}
.note{border-left:4px solid var(--ver);background:var(--bg2);padding:14px 18px;margin:0;max-width:80ch}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:24px}
ul{padding-left:1.2em;margin:0}li{margin:6px 0}
.sw{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.sw div{flex:1 1 90px;border-radius:6px;padding:46px 10px 8px;font-size:13px;color:#fff;text-shadow:0 1px 2px #000}
ol.steps{padding-left:1.4em}
.scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--mute);font-weight:600}
.cards{display:grid;gap:22px}
.card{background:var(--bg2);border:1px solid var(--line);border-radius:8px;padding:20px}
.card h3{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.card h3 span{font:400 14px "Noto Sans TC",sans-serif;color:var(--mute)}
.card p{margin:8px 0;color:var(--mute)}
.card p b{color:var(--ink);font-weight:600}
pre{white-space:pre-wrap;word-break:break-word;background:#0f0d11;border-radius:6px;padding:14px;font:14px/1.55 ui-monospace,Menlo,monospace;color:#e6dccb;max-height:240px;overflow:auto;margin:12px 0}
.cp{display:flex;flex-wrap:wrap;gap:8px}
.cp button{font-size:15px}
.cp .ok{border-color:var(--az);color:var(--az)}
nav.scroll{display:flex;gap:18px;white-space:nowrap;padding-bottom:4px;margin-top:16px}
nav a{color:var(--az);text-decoration:none;font-size:15px}
nav a:hover{text-decoration:underline}
footer{color:var(--mute);font-size:14px}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;color:var(--mute)}.stack td:empty{display:none}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>
</head><body>
<header class="band"><div class="in">
<h1>枝間鴿行：暮色紙雕 × 水墨</h1>
<p>鳥人族主角在巨樹根底的一間戰鬥房。場景是分層的剪紙，遠景用水墨暈開，打中敵人時潑墨、暈染、蓋朱印。可以直接玩。</p>
<nav class="scroll"><a href="#direction">美術方向</a><a href="#hero">主角</a><a href="#flow">生圖流程</a><a href="#settings">模型設定</a><a href="#prompts">12 張圖的 prompt</a><a href="#next">圖做好之後</a></nav>
</div></header>

<section class="band" style="padding-top:0">
<div id="stage"><canvas id="scene" aria-label="可玩的紙雕水墨戰鬥場景"></canvas></div>
<div class="pad">
<button data-k="l" aria-label="往左">◀</button><button data-k="r" aria-label="往右">▶</button><button data-k="j">跳</button>
<button data-k="a" class="act">斬</button><button data-k="k" class="act">羽刃</button>
<span class="sp"></span><button id="pan" aria-pressed="false">鏡頭掃過看景深</button><button id="pause">暫停</button>
</div>
<p id="stat">自動示範中，按任何鍵或按鈕就換你操作</p>
<p class="keys">鍵盤：A、D 或方向鍵移動，空白鍵跳，J 斬（連按三段），K 射出五片羽刃，再按 K 收回，回程會再割一次。點畫面也是斬。</p>
</section>

<section class="band" style="padding-top:0"><div class="in">
<p class="note">這個畫面是我用程式畫的構圖與特效示範，用來確認分層、景深、光、色和打擊回饋的方向，不是最終美術。我這裡的雲端環境連不到任何生圖服務，所以真正的主角、敵人和場景要用下面的 prompt 交給生圖模型做。</p>
</div></section>

<section class="band" id="direction" style="background:#1d1a20"><div class="in">
<h2>美術方向：A 暮色紙雕，加上水墨</h2>
<div class="grid">
<ul>
<li><b>分工：</b>形狀和景深交給紙雕（有厚度的紙片、亮的切口、片與片之間的陰影），質感和情緒交給水墨（暈染、潑墨、飛白、層間的霧）。</li>
<li><b>遠近：</b>遠景是淡墨暈開、低對比、偏冷；中景是剪紙根拱與螢光菌；戰鬥層對比最高；前景是近乎全黑的剪影，不擋人。</li>
<li><b>光：</b>每區一個主光方向，預設左上 45 度暮光，紙片切口亮起一道暖邊。</li>
</ul>
<ul>
<li><b>顏色的意思：</b>主角和羽刃用石青，敵人的出招預警只用朱砂紅，打擊的「血」一律是墨。</li>
<li><b>打擊：</b>命中潑墨、墨點落地後暈開幾秒再淡掉；重擊和擊殺蓋一枚朱印；刀光是白芯石青邊的飛白筆觸。</li>
<li><b>讀得懂優先：</b>轉灰階後，主角永遠是畫面上最亮的角色。</li>
</ul>
</div>
<div class="sw">
<div style="background:#17151a;border:1px solid #3a3440">墨 #17151A</div>
<div style="background:#e8dcc3;color:#17151a;text-shadow:none">宣紙 #E8DCC3</div>
<div style="background:#d99a5c">暮光 #D99A5C</div>
<div style="background:#3d82a8">石青 #3D82A8</div>
<div style="background:#d4412f">朱砂 #D4412F</div>
<div style="background:#66753f">苔 #66753F</div>
<div style="background:#3b2d26">根褐 #3B2D26</div>
<div style="background:#8fe6da;color:#17151a;text-shadow:none">螢光菌 #8FE6DA</div>
</div>
</div></section>

<section class="band" id="hero"><div class="in">
<h2>主角：鳥人族「灰翎」（暫名）</h2>
<div class="grid">
<ul>
<li><b>原型：</b>原鴿。石板灰的羽毛、頸部綠紫色的金屬光澤像一條圍巾、短黑喙加白色鼻瘤、橘色圓眼。</li>
<li><b>體型：</b>約 4.5 頭身，頭稍大、胸口圓鼓，縮小到畫面上 60 像素還認得出是鴿子、面朝哪邊。</li>
<li><b>服裝：</b>未染色的麻布短衣、交叉綁的石青腰帶，腿纏布條、三趾鳥爪；收起的翅膀披在背上像短披風，上面兩道黑色翼斑；尖尾羽像衣擺。</li>
</ul>
<ul>
<li><b>武器：</b>兩把像飛羽的彎刀（現有的羽毛刀連段照搬）。</li>
<li><b>副武器羽刃：</b>五片白底石青邊的羽刃平常浮在背後排成扇形，射出去會插在敵人身上，收回時沿路再割一次。</li>
<li><b>做法：</b>剪紙關節人偶，拆成 8 到 12 片在 Godot 裡用骨架做動畫，所以需要「關節零件表」那張圖。</li>
</ul>
</div>
</div></section>

<section class="band" id="flow" style="background:#1d1a20"><div class="in">
<h2>生圖流程：先定主角，再拿主角當參考</h2>
<ol class="steps">
<li>先生「主角三視圖」，多跑幾輪，挑一張你最喜歡的當「主角定稿」。</li>
<li>拿主角定稿當角色參考圖，生「關節零件表」和「動作關鍵姿勢」，看角色在不同姿勢下是否一致。</li>
<li>生「主視覺」，選定後當風格參考圖。</li>
<li>帶著兩張參考圖生「遊戲畫面模擬」、敵人、首領、三個場景、特效表和介面。</li>
<li>把選中的圖丟回來給我，我照驗收清單比對，寫進美術聖經，之後量產時用同一組參考。</li>
</ol>
</div></section>

<section class="band" id="settings"><div class="in">
<h2>各模型的設定</h2>
<div class="scroll"><table class="stack"><thead><tr><th>模型</th><th>怎麼貼</th><th>角色和風格一致</th><th>建議參數</th></tr></thead><tbody>
<tr><td>Midjourney</td><td>用卡片上的「Midjourney 版」，參數已經加好</td><td>主角定稿當角色參考，主視覺當風格參考</td><td>--style raw、--s 150 到 250；三視圖可試 --s 100</td></tr>
<tr><td>ChatGPT 或 Gemini 的生圖</td><td>用「ChatGPT / Gemini 版」，負面內容已改寫成一句「Avoid」</td><td>上傳主角定稿，加一句：the character must match the attached reference exactly</td><td>比例直接在對話裡講，例如 16:9 橫幅</td></tr>
<tr><td>Flux</td><td>只貼「通用 prompt」，Flux 不吃負面 prompt</td><td>用 IP-Adapter 或 Redux 接參考圖；量產時訓練 LoRA</td><td>28 到 35 步，guidance 3 到 3.5，尺寸照卡片</td></tr>
<tr><td>SDXL</td><td>「通用 prompt」加「負面 prompt」</td><td>IP-Adapter 接參考圖；量產時訓練 LoRA</td><td>30 到 40 步，CFG 6 到 7，DPM++ 2M Karras，尺寸照卡片</td></tr>
<tr><td>Scenario</td><td>「通用 prompt」加「負面 prompt」</td><td>挑 20 到 40 張滿意的圖訓練專屬模型，之後全部從這個模型出</td><td>用它預設的風格模型設定即可</td></tr>
</tbody></table></div>
</div></section>

<section class="band" id="prompts" style="background:#1d1a20"><div class="in">
<h2>12 張圖的 prompt</h2>
<p style="color:var(--mute);margin:0 0 18px">Prompt 用英文，因為大部分模型對英文最穩。每張都已經接上同一段風格描述，可以直接複製使用。</p>
<div class="cards" id="cards"></div>
</div></section>

<section class="band" id="next"><div class="in">
<h2>圖做好之後</h2>
<ul>
<li>把每張圖選中的版本直接貼回這個對話，註明是哪個模型做的。</li>
<li>我會用五項驗收比對：轉灰階剪影清楚、縮到 25% 認得出、在三種背景前浮得出來、和主視覺風格一致、主角是畫面最亮的角色。</li>
<li>過關的圖寫進美術聖經當定稿參考，之後的素材都拿它們比對。</li>
</ul>
<footer style="margin-top:24px">場景、主角和敵人的造型都是用程式畫的示意，不是最終美術。</footer>
</div></section>

<script>
{
const CARDS=__CARDS__;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('cards').innerHTML=CARDS.map((c,i)=>`<article class="card" id="p-${c.id}">
<h3>${i+1}. ${esc(c.zh)} <span>比例 ${c.ar}，SD 與 Flux 尺寸 ${c.size}</span></h3>
<p>${esc(c.why)}</p><p><b>參考圖：</b>${esc(c.ref)}</p>
<pre>${esc(c.p)}</pre>
<p><b>負面 prompt：</b>${esc(c.n)}</p>
<div class="cp"><button data-c="${i}" data-f="p">複製通用 prompt</button><button data-c="${i}" data-f="n">複製負面 prompt</button><button data-c="${i}" data-f="mj">複製 Midjourney 版</button><button data-c="${i}" data-f="ch">複製 ChatGPT / Gemini 版</button></div>
</article>`).join('');
document.getElementById('cards').addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;const t=CARDS[+b.dataset.c][b.dataset.f],old=b.textContent;
 const done=ok=>{b.textContent=ok?'已複製':'請手動選取';b.classList.toggle('ok',ok);setTimeout(()=>{b.textContent=old;b.classList.remove('ok')},1600)};
 const fallback=()=>{const pre=b.closest('.card').querySelector('pre');if(b.dataset.f==='p'){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r)}done(false)};
 try{navigator.clipboard.writeText(t).then(()=>done(true),fallback)}catch(err){fallback()}});
}
</script>
<script>
__SCENE__
</script>
</body></html>
"""
out = PAGE.replace("__CARDS__", json.dumps(cards, ensure_ascii=False)).replace("__SCENE__", js)
open("index.html", "w").write(out)

md = ["# 枝間鴿行 美術 prompt 包（A 暮色紙雕 × 水墨，鳥人族主角）", "",
      "共用風格描述已接在每段 prompt 後面。生圖順序：先做主角三視圖並選出定稿，再拿定稿當角色參考做其他圖。", ""]
for i, c in enumerate(cards, 1):
    md += [f"## {i}. {c['zh']}（{c['ar']}，{c['size']}）", "", c["why"], "", f"參考圖：{c['ref']}", "",
           "Prompt:", "", "```", c["p"], "```", "", "Negative:", "", "```", c["n"], "```", "",
           "Midjourney:", "", "```", c["mj"], "```", ""]
open("art-prompts.md", "w").write("\n".join(md))
print(len(out), "bytes")
