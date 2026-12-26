// 產品展示台用的木凳插圖
const STOOL='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#e9bd86"/><stop offset="1" stop-color="#c68a4e"/></linearGradient><linearGradient id="b"><stop stop-color="#8f5a2c"/><stop offset=".45" stop-color="#d19a5f"/><stop offset="1" stop-color="#7d4c23"/></linearGradient><radialGradient id="c"><stop stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="236" rx="150" ry="17" fill="url(#c)"/><path d="M150 78h16l-12 140h-13zM234 78h16l9 140h-13z" fill="#7d4c23"/><path d="M118 168h164v12H118z" fill="#a56c38"/><path d="M106 84h24l-16 150H96zM270 84h24l10 150h-18z" fill="url(#b)"/><path d="M76 62v12a124 28 0 0 0 248 0V62z" fill="#9a622f"/><ellipse cx="200" cy="62" rx="124" ry="28" fill="url(#a)"/><g fill="none" stroke="#a9713a" stroke-width="1.6" opacity=".6"><ellipse cx="190" cy="61" rx="96" ry="20"/><ellipse cx="182" cy="60" rx="66" ry="13"/><ellipse cx="176" cy="59" rx="36" ry="7"/></g><path d="M92 54q40-18 108-18" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/></svg>').replace(/'/g,'%27')+'")';
// 視覺風格：同一組元件換上不同風格。欄位：id 名 英文 一句話 適合 小心 CSS 變數 額外 CSS
const STYLES=[
{id:'show',n:'產品展示台',e:'Apple-style showcase',d:'大標題、大圖、大留白，全頁只用一種藍。',y:'單一產品、作品、活動主頁',x:'沒有夠好的圖，或要一次比很多東西',v:'--a:#0066cc;--on:#fff;--f:#1d1d1f;--m:#515154;--l:#e0e0e0;--lc:#7a7a80;--s:#fff;--b:#f5f5f7;--r:24px',c:'.st-s{border:0;border-radius:18px;padding:34px 24px;justify-items:center;text-align:center;gap:10px}.st-s::before{content:"";order:3;width:min(100%,280px);aspect-ratio:400/260;background:'+STOOL+' center/contain no-repeat}h3{font-size:clamp(32px,11cqw,44px);font-weight:600;line-height:1.1;letter-spacing:-.01em}.tg{order:2;border:0;padding:0;font-size:17px;color:var(--m)}p{order:1;font-size:19px;color:var(--f)}.in{order:4;text-align:center}.row{order:5;justify-content:center}.btn{border-radius:99px;font-weight:400;font-size:17px;padding-inline:22px}.btn:not(.p){border-color:var(--a);color:var(--a)}'},
{id:'swiss',n:'瑞士排版',e:'Swiss',d:'格線、大字、很多空白，字就是主角。',y:'機構、展覽、設計公司',x:'內容少又沒排好，會變得空洞',v:'--a:#d8230f;--on:#fff;--f:#111;--m:#555;--l:#111;--lc:#111;--s:#fff;--b:#fff;--r:0px',c:'.st-s{border-top:8px solid #111}h3{font:800 38px/1.05 Helvetica,Arial,"Noto Sans TC",sans-serif}.tg{border:0;padding:0;color:var(--a);font-weight:700}'},
{id:'flat',n:'扁平',e:'Flat',d:'純色塊、沒有陰影，乾淨俐落。',y:'工具、表單多的服務',x:'按鈕看起來像色塊，要留意能不能認得出可以點',v:'--a:#1769aa;--on:#fff;--f:#1c2733;--m:#51606e;--l:#d5dde4;--lc:#75838f;--s:#fff;--b:#e8eff5;--r:6px',c:'.st-s{border:0}.btn{border:0}.btn:not(.p){background:#d5e3ee}'},
{id:'soft',n:'柔和圓潤',e:'Soft UI',d:'大圓角、淡陰影，親切好接近。',y:'健康、教育、親子',x:'圓角太大又全頁都圓，會顯得幼稚',v:'--a:#a8431f;--on:#fff;--f:#3a2620;--m:#705a52;--l:#f0dfd6;--lc:#947a70;--s:#fff;--b:#fdf0e9;--r:20px',c:'.st-s{border:0;box-shadow:0 14px 34px #a8431f22;border-radius:28px}'},
{id:'brutal',n:'新粗獷',e:'Neo-brutalism',d:'粗黑框、硬陰影、大膽撞色。',y:'個人站、活動、年輕品牌',x:'銀行、醫療這種要讓人安心的場合',v:'--a:#ffd400;--on:#111;--f:#111;--m:#333;--l:#111;--lc:#111;--s:#fff;--b:#ff9ec7;--r:0px',c:'.st-s,.btn,.in{border:3px solid #111!important}.st-s{box-shadow:8px 8px 0 #111}.btn{box-shadow:4px 4px 0 #111}.btn:active{transform:translate(4px,4px)!important;box-shadow:0 0 0 #111}h3{font-weight:900}:focus-visible{outline-color:#111!important}.tg{background:#7ee0ff;border:2px solid #111;color:#111}'},
{id:'glass',n:'毛玻璃',e:'Glassmorphism',d:'半透明的板子浮在彩色背景上。',y:'播放器、天氣、小工具',x:'背景太花字會看不清，要墊夠厚',v:'--a:#0d3b66;--on:#fff;--f:#0c2238;--m:#2b4560;--l:#ffffff99;--lc:#4b6782;--s:#ffffffb8;--b:transparent;--r:16px',c:'.bgx{background:linear-gradient(135deg,#7cc6e8,#f7b9a1 55%,#f6dc8c)}.st-s{backdrop-filter:blur(14px);border:1px solid #fffc}'},
{id:'paper',n:'紙本雜誌',e:'Editorial',d:'襯線大標、細線分欄，像在翻雜誌。',y:'文章、訪談、選物店',x:'操作多的介面',v:'--a:#1f3a2e;--on:#fff;--f:#1d1a17;--m:#5c554d;--l:#cfc8bd;--lc:#7d756a;--s:#fbfaf6;--b:#fbfaf6;--r:0px',c:'.st-s{border:0;border-block:1px solid #1d1a17}h3{font:700 32px/1.25 "Noto Serif TC",Georgia,"PMingLiU",serif}.tg{border:0;padding:0;font-style:italic}'},
{id:'term',n:'終端機',e:'Terminal',d:'等寬字、單色、像在打指令。',y:'開發者工具、駭客松',x:'一般大眾，字密不好讀',v:'--a:#7dffb0;--on:#04150b;--f:#c9f7da;--m:#8cc7a2;--l:#24553a;--lc:#5b9c76;--s:#07130c;--b:#040b07;--r:0px',c:'*{font-family:"Cascadia Mono",Consolas,"Courier New","Noto Sans TC",monospace!important}h3::before{content:"> "}'},
{id:'lux',n:'精品',e:'Luxury',d:'留白多、字距寬、顏色少。',y:'珠寶、飯店、香氛',x:'要快速找東西的網站',v:'--a:#2b2320;--on:#fff;--f:#2b2320;--m:#665b55;--l:#ddd5cf;--lc:#8c8079;--s:#fff;--b:#f3efec;--r:0px',c:'.st-s{border:0;padding:44px 32px}h3{font:400 32px/1.3 "Noto Serif TC",Georgia,serif;letter-spacing:.06em}.btn{letter-spacing:.12em;font-weight:400}'},
{id:'retro',n:'老視窗',e:'Retro OS',d:'灰底、凸起的按鈕、標題列。',y:'懷舊活動、趣味小站',x:'要看起來新穎可靠的產品',v:'--a:#000080;--on:#fff;--f:#000;--m:#333;--l:#808080;--lc:#606060;--s:#c6c6c6;--b:#008080;--r:0px',c:'.st-s{border:2px solid;border-color:#fff #555 #555 #fff;padding:0 0 18px}.st-s>*{margin-inline:16px}h3{background:#000080;color:#fff;margin-inline:3px!important;padding:4px 10px;font-size:18px}.btn{border:2px solid;border-color:#fff #444 #444 #fff!important;background:#c6c6c6!important;color:#000!important}.btn:active{border-color:#444 #fff #fff #444!important;transform:none}.in{border:2px solid;border-color:#555 #fff #fff #555;background:#fff;width:calc(100% - 32px)}'},
{id:'kids',n:'童趣貼紙',e:'Playful',d:'白邊貼紙感、鮮豔色、歪一點點。',y:'兒童、節慶、社團',x:'嚴肅的內容',v:'--a:#d6336c;--on:#fff;--f:#2c1e4a;--m:#5d4d7c;--l:#e6daf5;--lc:#83709f;--s:#fff;--b:#ffe27a;--r:18px',c:'.st-s{border:6px solid #fff;box-shadow:0 6px 0 #e0b93a;transform:rotate(-1.200deg)}h3{font-weight:900;color:#5b2bbd}.btn{box-shadow:0 4px 0 #0003;font-weight:800}.tg{background:#bdf0d2;border:0;transform:rotate(3deg);color:#14452a}'},
{id:'data',n:'密集資訊',e:'Dense pro',d:'小間距、細線、一眼看很多。',y:'交易、監控、後台熟手',x:'第一次來的人',v:'--a:#0b57d0;--on:#fff;--f:#1a1c20;--m:#50565f;--l:#d4d8de;--lc:#79808a;--s:#fff;--b:#eef0f3;--r:3px',c:'.st-s{padding:12px}h3{font-size:18px}p{font-size:15px;line-height:1.45}.btn,.in{min-height:36px;padding:4px 12px;font-size:16px}'},
{id:'night',n:'夜間沉浸',e:'Dark immersive',d:'深底、內容發亮，視線集中。',y:'影音、遊戲、天文',x:'長文閱讀和白天戶外',v:'--a:#ffb870;--on:#2a1500;--f:#f1ecff;--m:#b9b0d4;--l:#3d3560;--lc:#8579b0;--s:#1d1735;--b:#120d24;--r:14px',c:'.st-s{border:1px solid #3d3560}.btn.p{box-shadow:0 0 26px #ffb87055}'},
{id:'wa',n:'和風留白',e:'Japanese minimal',d:'自然色、不對稱、安靜。',y:'茶、旅宿、工藝',x:'促銷很多的網站',v:'--a:#5a6b3b;--on:#fff;--f:#33302a;--m:#676156;--l:#dcd6c8;--lc:#878070;--s:#f8f6f0;--b:#e9e5da;--r:2px',c:'.st-s{border:0;padding:36px 28px 28px 64px;position:relative}.st-s::before{content:"";position:absolute;left:28px;top:36px;bottom:28px;width:10px;background:#a63f2b}h3{font:600 28px/1.5 "Noto Serif TC",serif}'},
{id:'clay',n:'黏土感',e:'Claymorphism',d:'鼓鼓的、有內陰影，像捏出來的。',y:'App 介紹、小遊戲',x:'資料多的畫面',v:'--a:#5146c9;--on:#fff;--f:#29245c;--m:#575189;--l:#d9d5f5;--lc:#7d77b0;--s:#f3f1ff;--b:#cfc9f7;--r:22px',c:'.st-s,.btn{border:0;box-shadow:0 12px 24px #5146c930,inset 0 -6px 10px #5146c926,inset 0 5px 8px #fff}.btn.p{box-shadow:0 8px 16px #5146c955,inset 0 -5px 8px #0003,inset 0 4px 6px #fff5}'}];
const styleItem=t=>({id:'st-'+t.id,n:t.n,e:t.e,s:`.u{${t.v}}
.bgx{padding:28px;background:var(--b)}
.st-s{display:grid;gap:12px;justify-items:start;padding:24px;background:var(--s);border:1px solid var(--l);border-radius:var(--r);max-width:460px;margin:auto}
.st-s h3{font-size:26px;line-height:1.3}
.st-s p{color:var(--m)}
.tg{border:1px solid var(--lc);border-radius:var(--r);padding:1px 10px;font-size:15px}
${t.c.replace(/(^|[}\s])h3/g,'$1.st-s h3').replace(/}/g,'}\n')}`,h:`<div class="bgx"><div class="st-s"><h3>週末木工課</h3><span class="tg">還有 4 個位子</span><p>半天做一張小板凳，材料都準備好了。</p><label class="sr" for="z">電子郵件</label><input class="in" id="z" placeholder="你的電子郵件"><div class="row"><button class="btn p">報名</button><button class="btn">看內容</button></div></div></div>`});

// 設計規則：[標題, 數字, 說明, 來源名, 來源網址]；都已對照原文
const W='https://www.w3.org/WAI/WCAG22/Understanding/',G='https://www.w3.org/WAI/ARIA/apg/patterns/';
const RULES=[
['看得清楚',[
['4.5:1','一般文字和背景的對比，至少要這麼多','WCAG 2.2 對比（最低）',W+'contrast-minimum.html'],
['3:1','大字、按鈕邊框、重要圖形的最低對比','WCAG 2.2 非文字對比',W+'non-text-contrast.html'],
['320 px','畫面縮到這麼窄，內容也不能要左右捲（表格、地圖等例外）','WCAG 2.2 重排',W+'reflow.html']]],
['按得到',[
['24 px','滑鼠或手指目標的最低尺寸，長寬都要（有間距等例外）','WCAG 2.2 目標尺寸',W+'target-size-minimum.html'],
['44 px','手機上建議的可點尺寸','Vercel 介面準則','https://github.com/vercel-labs/web-interface-guidelines'],
['16 px','手機輸入框字級至少這麼大，iOS Safari 才不會自動放大','Vercel 介面準則','https://github.com/vercel-labs/web-interface-guidelines'],
['不只拖曳','能拖的東西，也要有點一下就完成的做法','WCAG 2.2 拖曳動作',W+'dragging-movements.html']]],
['等得住',[
['0.1 秒','在這之內，感覺是立刻反應','Nielsen Norman Group','https://www.nngroup.com/articles/response-times-3-important-limits/'],
['1 秒','在這之內，思緒不會斷','Nielsen Norman Group','https://www.nngroup.com/articles/response-times-3-important-limits/'],
['10 秒','超過就會分心，要告訴人什麼時候好','Nielsen Norman Group','https://www.nngroup.com/articles/response-times-3-important-limits/']]],
['動得剛好',[
['5 秒','自動播放超過這麼久，要能暫停、停止或隱藏','WCAG 2.2 暫停停止隱藏',W+'pause-stop-hide.html'],
['100–160 毫秒','按鈕按下去的回饋','emilkowalski/skills','https://github.com/emilkowalski/skills'],
['150–250 毫秒','下拉選單打開','emilkowalski/skills','https://github.com/emilkowalski/skills'],
['200–500 毫秒','對話框、抽屜打開','emilkowalski/skills','https://github.com/emilkowalski/skills']]],
['鍵盤走得通',[
['左右鍵','頁籤用方向鍵切換，Tab 鍵只停在目前那個','W3C 頁籤模式',G+'tabs/'],
['Esc','對話框、選單、提示泡泡都要能用它關掉','W3C 對話框模式',G+'dialog-modal/'],
['空白鍵','切換開關和核取方塊','W3C 開關模式',G+'switch/']]]];
