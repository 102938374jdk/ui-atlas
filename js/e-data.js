// 資料呈現（示範資料皆為虛構）
const PIC=(a,b,c)=>`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="${a}"/><circle cx="246" cy="56" r="26" fill="#fff" opacity=".85"/><path d="M0 150Q60 80 120 128T240 104 320 132V200H0z" fill="${b}"/><path d="M0 176Q80 128 160 164T320 158V200H0z" fill="${c}"/></svg>`;
U({id:'dt-card',c:'data',n:'內容卡片',e:'Card',d:'圖、標題、補充、動作，順序固定，一眼掃完。',y:['文章、商品、活動列表'],x:['要逐項比較數字，用表格'],t:['整張卡可以點，但連結只放在標題','陰影和框線擇一','標題最多兩行，每張高度才會一致'],
h:`<div class="cg">${[['晨霧步道','2 小時，適合帶小孩','#bcd9ea','#4d8a76','#2c5f52'],['夕陽稜線','5 小時，要帶頭燈','#f6c79a','#b3603c','#743a2b']].map(x=>`<article class="cd">${PIC(x[2],x[3],x[4])}<div><h3><a href="#">${x[0]}</a></h3><p class="m">${x[1]}</p></div></article>`).join('')}</div>`,
s:`.cg{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}
.cd{position:relative;background:var(--s);border:1px solid var(--l);border-radius:var(--r);overflow:hidden;transition:transform .16s ease-out}
.cd:hover{transform:translateY(-3px)}
.cd>svg{display:block;width:100%;aspect-ratio:16/10}
.cd>div{padding:12px 14px}
.cd h3{font-size:18px}
.cd a{color:var(--f);text-decoration:none}
.cd a::after{content:"";position:absolute;inset:0}
.cd:focus-within{outline:3px solid var(--a);outline-offset:2px}`});
U({id:'dt-table',c:'data',n:'可排序表格',e:'Sortable table',d:'點欄名排序，箭頭告訴你現在怎麼排。',y:['要比較、要找特定一筆'],x:['每筆內容很長，用清單'],t:['數字靠右並用等寬數字','欄名是按鈕，加 aria-sort','窄畫面讓表格自己橫捲，不要撐破頁面'],
h:`<div class="tw" tabindex="0" role="region" aria-label="門市業績"><table><caption class="sr">門市業績</caption><thead><tr>${['門市','業績','成長'].map((x,i)=>`<th scope="col" class="${i?'n':''}"><button data-k="${i}">${x}<i aria-hidden="true"></i></button></th>`).join('')}</tr></thead><tbody></tbody></table></div>`,
s:`.tw{position:relative;overflow-x:auto;border:1px solid var(--l);border-radius:var(--r);background:var(--s)}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th{background:var(--b);text-align:left}
th button{width:100%;min-height:44px;padding:0 14px;border:0;background:none;font-weight:700;text-align:inherit;white-space:nowrap}
th i{display:inline-block;width:18px;font-style:normal;text-align:center}
th i::before{content:"↕";opacity:.5}
[aria-sort=ascending] i::before{content:"↑";opacity:1}
[aria-sort=descending] i::before{content:"↓";opacity:1}
td{padding:11px 14px;border-top:1px solid var(--l);white-space:nowrap}
.n{text-align:right}
td.n{padding-right:32px}`,
j:($,$$,root)=>{
const D=[['台北',482000,12],['台中',356000,-3],['台南',291000,8],['高雄',338000,5]];let k=1,d=-1;
const draw=()=>{D.sort((a,b)=>(a[k]>b[k]?1:-1)*d);$$('th').forEach((t,i)=>i===k?t.setAttribute('aria-sort',d>0?'ascending':'descending'):t.removeAttribute('aria-sort'));
  $('tbody').innerHTML=D.map(r=>`<tr><td>${r[0]}</td><td class="n">${r[1].toLocaleString()}</td><td class="n">${r[2]>0?'+':''}${r[2]}%</td></tr>`).join('')};
$$('th button').forEach((b,i)=>b.onclick=()=>{d=k===i?-d:i?-1:1;k=i;draw()});draw();
}});
U({id:'dt-bulk',c:'data',n:'批次操作',e:'Bulk actions',d:'勾了才出現動作列，寫清楚選了幾筆。',y:['信箱、訂單、檔案管理'],x:['一次通常只處理一筆'],t:['動作列的位置先留好，畫面才不會跳','可以一鍵取消選取','全選只選目前這頁，要講明'],
h:`<div class="bar"><label><input type="checkbox" class="al"> <span class="ct">全選</span></label><span class="ac" hidden><button class="btn">封存</button><button class="btn t cl">取消選取</button></span></div><ul class="ls">${['王小姐的訂單','林先生的訂單','陳小姐的訂單'].map((x,i)=>`<li><label><input type="checkbox"> ${x}</label><span class="m">#10${i+21}</span></li>`).join('')}</ul>`,
s:`.bar{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:0 12px;background:var(--b);border-radius:var(--r)}
label{display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer}
input{width:20px;height:20px;accent-color:var(--a);margin:0}
.ls li{display:flex;justify-content:space-between;align-items:center;padding:2px 12px;border-bottom:1px solid var(--l)}
.ls li:has(:checked){background:var(--b)}`,
j:($,$$,root)=>{
const a=$('.al'),c=$$('.ls input');const d=()=>{const n=c.filter(x=>x.checked).length;a.checked=n===c.length;a.indeterminate=n>0&&n<c.length;$('.ct').textContent=n?`已選 ${n} 筆`:'全選';$('.ac').hidden=!n};
a.onchange=()=>{c.forEach(x=>x.checked=a.checked);d()};c.forEach(x=>x.onchange=d);$('.cl').onclick=()=>{c.forEach(x=>x.checked=false);d();a.focus()};$('.ac .btn').onclick=()=>{c.forEach(x=>{if(x.checked){x.checked=false;x.closest('li').hidden=true}});d();a.focus()};
}});
U({id:'dt-filter',c:'data',n:'篩選標籤',e:'Filter chips',d:'點了就篩，結果數量馬上更新。',y:['商品、文章、地點列表'],x:['條件超過十來個，放進篩選面板'],t:['已套用的條件要看得到、可以清除','每個標籤旁邊可放筆數','沒有結果時建議放寬條件'],
h:`<div class="ch" role="group" aria-label="篩選"></div><p class="m ct" role="status"></p><ul class="ls"></ul>`,
s:`.ch{display:flex;flex-wrap:wrap;gap:8px}
.ch button{min-height:40px;padding:0 16px;border:1px solid var(--lc);border-radius:20px;background:var(--s)}
.ch [aria-pressed=true]{background:var(--a);border-color:var(--a);color:var(--on)}
.ct{margin:10px 0 4px!important}
.ls{min-height:120px;display:flex;flex-wrap:wrap;gap:8px;align-content:start}
.ls li{padding:8px 14px;border-radius:var(--r);background:var(--b)}`,
j:($,$$,root)=>{
const D=[['巷口咖啡','有插座 可久坐'],['山邊茶屋','有戶外座'],['小島甜點','有插座'],['書店二樓','有插座 可久坐 有戶外座'],['車站旁早餐','']],T=['有插座','可久坐','有戶外座'],S=new Set();
$('.ch').innerHTML=T.map(t=>`<button aria-pressed="false">${t}</button>`).join('');
const d=()=>{const r=D.filter(x=>[...S].every(t=>x[1].includes(t)));$('.ct').textContent=`${r.length} 間店`;$('.ls').innerHTML=r.map(x=>`<li>${x[0]}</li>`).join('')};
$$('.ch button').forEach(b=>b.onclick=()=>{const t=b.textContent,o=!S.has(t);o?S.add(t):S.delete(t);b.setAttribute('aria-pressed',o);d()});d();
}});
U({id:'dt-list',c:'data',n:'清單列',e:'List rows',d:'左邊辨識、中間說明、右邊時間或動作。',y:['信箱、聯絡人、設定'],x:['欄位多又要比較'],t:['每列高度一致，太長就截斷','未讀除了粗體，還要有圓點或文字','超過約 100 筆考慮只畫看得到的'],
h:`<ul class="ls">${[['林','林小雨','週五的場地訂好了，記得帶投影機','10:24',1],['陳','陳大文','報價單已更新','昨天',1],['社','社區管委會','本月停水通知','週二']].map(x=>`<li><a href="#"><i>${x[0]}</i><span><b>${x[1]}${x[4]?'<em><span class="sr">未讀</span></em>':''}</b><span class="tx m">${x[2]}</span></span><time class="m">${x[3]}</time></a></li>`).join('')}</ul>`,
s:`.ls{border:1px solid var(--l);border-radius:var(--r);background:var(--s);overflow:hidden}
.ls li+li{border-top:1px solid var(--l)}
.ls a{display:flex;align-items:center;gap:12px;padding:12px 14px;color:var(--f);text-decoration:none}
.ls a:hover{background:var(--b)}
.ls a:focus-visible{outline-offset:-3px}
.ls a>span{flex:1;min-width:0;display:grid}
.ls b{overflow-wrap:anywhere}
.ls time{flex:0 1 auto;max-width:6em;text-align:right}
.tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ls i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--a);color:var(--on);font-style:normal;font-weight:700}
.ls em{display:inline-block;width:9px;height:9px;margin-left:8px;border-radius:50%;background:var(--a)}`});
U({id:'dt-timeline',c:'data',n:'時間軸',e:'Timeline',d:'事情依時間排成一條線，最新的先看到。',y:['包裹進度、活動紀錄、歷程'],x:['時間不重要的內容'],t:['用有序清單和 time 標籤','進度類：目前狀態放大','不要左右交錯，掃讀會跳來跳去'],
h:`<ol class="tl">${[['今天 09:20','配送中','司機已出發，預計中午前送達'],['昨天 21:05','抵達轉運站','桃園物流中心'],['昨天 14:30','已出貨','包裹交給物流公司']].map((x,i)=>`<li><time class="m">${x[0]}</time><b>${x[1]}</b><p>${x[2]}</p></li>`).join('')}</ol>`,
s:`.tl li{position:relative;display:grid;padding:0 0 20px 30px}
.tl li::before{content:"";position:absolute;left:4px;top:7px;width:12px;height:12px;border-radius:50%;background:var(--s);border:3px solid var(--lc)}
.tl li:first-child::before{background:var(--a);border-color:var(--a);box-shadow:0 0 0 5px var(--b)}
.tl li:not(:last-child)::after{content:"";position:absolute;left:12px;top:26px;bottom:-4px;width:2px;background:var(--l)}
.tl li:first-child b{font-size:20px;color:var(--a)}`});
U({id:'dt-stat',c:'data',n:'數字卡',e:'Stat card',d:'一個大數字，加上和誰比、變好還是變差。',y:['儀表板最上排'],x:['一排放七八個，等於沒有重點'],t:['變化同時用箭頭、文字和顏色','寫明比較的期間','單位要小一點，數字才跳出來'],
h:`<div class="g">${[['本週訂單','1,284','件','up','比上週多 12%'],['平均等待','3.2','分鐘','down','比上週快 0.6 分鐘']].map(x=>`<div class="card"><p class="m">${x[0]}</p><p class="nu">${x[1]}<small>${x[2]}</small></p><p class="ok">${I(x[3],18)}${x[4]}</p></div>`).join('')}</div>`,
s:`.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.nu{font-size:38px;font-weight:800;line-height:1.2;font-variant-numeric:tabular-nums}
.nu small{font-size:16px;font-weight:400;margin-left:6px}
.ok{display:flex;align-items:center;gap:4px;color:var(--ok)}`});
U({id:'dt-badge',c:'data',n:'狀態徽章',e:'Status badge',d:'一到兩個詞，說明這筆目前的狀態。',y:['訂單、文章、帳號狀態'],x:['每樣東西都貼，最後沒人看'],t:['顏色意思固定，不要一頁一套','圓點加文字，色弱也分得出','文字對比至少 4.5:1'],
h:`<div class="row"><span class="bg ok">已付款</span><span class="bg wa">待出貨</span><span class="bg no">付款失敗</span><span class="bg">草稿</span></div>`,
s:`.bg{display:inline-flex;align-items:center;gap:7px;padding:3px 12px;border-radius:20px;border:1px solid currentColor;background:var(--s);font-size:15px;font-weight:600}
.bg::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.bg.ok{color:var(--ok)}
.bg.no{color:var(--no)}
.bg.wa{color:var(--a)}`});
U({id:'dt-avatar',c:'data',n:'頭像與堆疊',e:'Avatar group',d:'沒有照片就用名字第一個字，太多人就收成 +N。',y:['成員、留言、共編'],x:['名字比長相重要時，直接寫名字'],t:['照片載不到要有備案','疊在一起時加底色外框','整組給一個說明，不要逐個唸'],
h:`<div class="av" role="img" aria-label="小雨、大文、阿佳和其他 5 人">${['雨','文','佳'].map((x,i)=>`<i style="--h:${[215,20,150][i]}">${x}</i>`).join('')}<i class="mo">+5</i></div>`,
s:`.av{display:inline-flex}
.av i{display:grid;place-items:center;width:48px;height:48px;margin-left:-10px;border:3px solid var(--s);border-radius:50%;background:hsl(var(--h) 55% 34%);color:#fff;font-style:normal;font-weight:700}
.av i:first-child{margin:0}
.av .mo{background:var(--f);color:var(--s)}`});
U({id:'dt-accordion',c:'data',n:'手風琴',e:'Accordion',d:'標題先看完，有興趣的再打開。',y:['常見問題、篩選分組'],x:['大家都需要看的內容，直接攤開'],t:['用 details 就能做，不用寫程式','可以同時打開好幾個','標題寫成問題，比名詞好找'],k:'Enter 或空白鍵開關',
h:`${[['可以退貨嗎','收到後 7 天內都可以申請，商品要保持完整。'],['多久會到','下單後 1–3 個工作天送達。'],['可以開公司發票嗎','結帳時填統一編號就可以。']].map((x,i)=>`<details${i?'':' open'}><summary>${x[0]}${I('down')}</summary><p>${x[1]}</p></details>`).join('')}`,
s:`details{border-bottom:1px solid var(--l)}
summary{display:flex;align-items:center;justify-content:space-between;min-height:52px;font-weight:600;list-style:none}
summary::-webkit-details-marker{display:none}
summary svg{transition:transform .18s ease-out}
[open] summary svg{transform:rotate(180deg)}
details p{padding-bottom:16px!important;color:var(--m)}`});
U({id:'dt-compare',c:'data',n:'功能比較表',e:'Comparison table',d:'方案當欄、功能當列，打勾加上文字。',y:['方案、機型比較'],x:['超過四個對象，讓人先挑再比'],t:['第一欄固定不動','打勾要有文字給螢幕報讀','先列有差別的，相同的放後面'],
h:`<div class="tw" tabindex="0" role="region" aria-label="方案比較"><table><thead><tr><td></td><th scope="col">個人</th><th scope="col">團隊</th></tr></thead><tbody>${[['儲存空間','5 GB','200 GB'],['共同編輯',0,1],['版本紀錄','7 天','1 年'],['離線使用',1,1]].map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v=>`<td>${v===1?'<b class="ok">✓</b><span class="sr">有</span>':v===0?'<span class="m" aria-hidden="true">—</span><span class="sr">沒有</span>':v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
s:`.tw{position:relative;overflow-x:auto}
table{width:100%;border-collapse:collapse;text-align:center}
th,td{padding:12px;border-bottom:1px solid var(--l);white-space:nowrap}
tbody th{position:sticky;left:0;background:var(--s);text-align:left;font-weight:500}
thead th{font-size:19px;border-bottom:2px solid var(--f)}
.ok{color:var(--ok);font-size:20px}`});
U({id:'dt-kanban',c:'data',n:'看板',e:'Kanban board',d:'每一欄是一個階段，卡片往右移。',y:['專案、招募、客服案件'],x:['階段不明確的雜事'],t:['拖曳之外要有按鈕也能移','欄名旁顯示張數','手機一次看一欄，左右滑'],k:'用卡片上的箭頭鈕移動',
h:`<div class="kb"></div><p class="sr" role="status"></p>`,
s:`.kb{display:grid;grid-template-columns:repeat(3,minmax(150px,1fr));gap:10px;overflow-x:auto}
.kb section{background:var(--b);border-radius:var(--r);padding:10px;min-height:210px}
.kb section.ov{box-shadow:inset 0 0 0 2px var(--a)}
.kb h4{display:flex;justify-content:space-between;margin-bottom:8px}
.kb article{background:var(--s);border:1px solid var(--l);border-radius:8px;padding:10px 10px 4px;margin-bottom:8px;cursor:grab}
.kb article div{display:flex;justify-content:flex-end}
.kb article button{width:36px;height:36px;border:0;background:none;font-size:20px;border-radius:8px}
.kb article button:hover{background:var(--b)}`,
j:($,$$,root)=>{
const C=['待辦','進行中','完成'],D=[['寫活動文案',0],['訂場地',0],['畫海報',1],['邀請講者',2]];let g;
const mv=(i,k,f)=>{D[i][1]=k;draw();$('[role=status]').textContent=`${D[i][0]} 移到${C[k]}`;if(f)$(`[data-i="${i}"] button`).focus()};
const draw=()=>{$('.kb').innerHTML=C.map((c,k)=>{const L=D.map((x,i)=>[...x,i]).filter(x=>x[1]===k);return `<section data-c="${k}"><h4>${c}<span class="m">${L.length}</span></h4>${L.map(x=>`<article draggable="true" data-i="${x[2]}">${x[0]}<div>${k?`<button data-m="-1" aria-label="${x[0]}移到${C[k-1]}">‹</button>`:''}${k<2?`<button data-m="1" aria-label="${x[0]}移到${C[k+1]}">›</button>`:''}</div></article>`).join('')}</section>`}).join('');
  $$('article').forEach(a=>a.ondragstart=()=>g=+a.dataset.i);
  $$('section').forEach(s=>{s.ondragover=e=>{e.preventDefault();s.classList.add('ov')};s.ondragleave=()=>s.classList.remove('ov');s.ondrop=e=>{e.preventDefault();mv(g,+s.dataset.c)}})};
$('.kb').onclick=e=>{const b=e.target.closest('[data-m]');if(b){const i=+b.closest('article').dataset.i;mv(i,D[i][1]+ +b.dataset.m,true)}};draw();
}});
U({id:'dt-comments',c:'data',n:'留言串',e:'Comment thread',d:'回覆縮排一層就好，再深會看不懂。',y:['文章、文件、作業討論'],x:['即時聊天'],t:['最多縮排一到兩層','時間寫「3 小時前」，滑過看完整時間','送出後新留言直接出現'],
h:`<ul class="cm"><li><i>雨</i><div><b>小雨</b> <time class="m">3 小時前</time><p>第二段的數字是不是要更新？</p><button class="btn t">回覆</button></div></li><li class="re"><i>文</i><div><b>大文</b> <time class="m">1 小時前</time><p>對，我改好了。</p></div></li></ul><form class="fm"><input class="in" aria-label="留言" placeholder="寫下留言"><button class="btn p">送出</button></form>`,
s:`.cm li{display:flex;gap:12px;padding:10px 0}
.cm li>div{flex:1;min-width:0;overflow-wrap:anywhere}
.cm .re{margin-left:44px}
.cm i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--a);color:var(--on);font-style:normal}
.cm .btn{padding:0;min-height:36px}
.fm{display:flex;gap:8px;margin-top:8px}`,
j:($,$$,root)=>{
$('.cm .btn').onclick=()=>$('.in').focus();
$('form').onsubmit=e=>{e.preventDefault();const v=$('.in').value.trim();if(!v)return;const l=$('.re').cloneNode(true);l.querySelector('i').textContent='我';l.querySelector('b').textContent='我';l.querySelector('time').textContent='剛剛';l.querySelector('p').textContent=v;$('.cm').append(l);$('.in').value=''};
}});
U({id:'dt-dl',c:'data',n:'欄位資料',e:'Description list',d:'名稱對內容，一行一項，適合單筆詳情。',y:['訂單明細、個人資料、規格'],x:['很多筆同樣欄位，用表格'],t:['用 dl、dt、dd 標籤','沒有資料寫「未填寫」，不要留空','編號旁附複製鈕'],
h:`<dl class="dl">${[['訂單編號','A-20418'],['收件人','林小雨'],['付款方式','信用卡，末四碼 1234'],['備註','未填寫']].map(x=>`<div><dt class="m">${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`,
s:`.dl div{display:grid;grid-template-columns:minmax(84px,30%) 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--l)}
dd{font-weight:600}`});
U({id:'dt-bars',c:'data',n:'長條圖',e:'Bar chart',d:'比大小最好懂的圖，數字直接寫在旁邊。',y:['5–10 個項目比大小'],x:['看時間變化，用折線'],t:['從零開始畫，不要截斷','由大到小排','只凸顯要講的那一條'],
h:`<figure><figcaption class="lb">最常借的書：小說超過三分之一</figcaption>${[['小說',36],['生活',24],['科普',18],['漫畫',14],['其他',8]].map((x,i)=>`<div class="br"><span>${x[0]}</span><div><i class="${i?'':'hi'}" style="width:${x[1]/36*100}%"></i></div><b>${x[1]}%</b></div>`).join('')}</figure>`,
s:`.br{display:grid;grid-template-columns:minmax(52px,auto) minmax(45%,1fr) 48px;align-items:center;gap:10px;min-height:38px;padding:4px 0}
.br span{overflow-wrap:anywhere}
.br i{display:block;height:22px;border-radius:0 5px 5px 0;background:var(--lc)}
.br .hi{background:var(--a)}
.br b{font-variant-numeric:tabular-nums}`});
U({id:'dt-donut',c:'data',n:'環形進度',e:'Ring progress',d:'一個比例，中間放大數字。',y:['完成率、使用量'],x:['比較好幾個項目，長條圖更準'],t:['一個環只講一件事','中間的字就是答案','加 role="img" 和文字說明'],
h:`<div class="rg" role="img" aria-label="已用 18 GB，共 25 GB，72%"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="72 100"/></svg><div><b>72%</b><span class="m">18／25 GB</span></div></div>`,
s:`.rg{position:relative;width:180px;margin:auto}
.rg svg{display:block;transform:rotate(-90deg)}
.rg circle{fill:none;stroke:var(--l);stroke-width:12}
.rg circle+circle{stroke:var(--a);stroke-linecap:round}
.rg div{position:absolute;inset:0;display:grid;place-content:center;text-align:center;line-height:1.3}
.rg b{font-size:34px}`});
U({id:'dt-spark',c:'data',n:'迷你折線',e:'Sparkline',d:'跟在數字旁邊，只看走勢，不看刻度。',y:['表格每列、數字卡'],x:['需要讀出每一點的值'],t:['最後一點畫圓點，對應旁邊的數字','同一欄的比例尺要說明是否相同','不加格線和座標'],
h:`<ul class="sp"></ul>`,
s:`.sp li{display:grid;grid-template-columns:70px 1fr 64px;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--l)}
.sp svg{width:100%;height:38px;overflow:visible}
.sp path{fill:none;stroke:var(--a);stroke-width:2.500;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.sp b{text-align:right;font-variant-numeric:tabular-nums}`,
j:($,$$,root)=>{
$('.sp').innerHTML=[['首頁',[20,24,22,30,34,33,41]],['課程',[30,28,29,25,22,24,19]],['部落格',[10,12,18,15,20,19,23]]].map(([n,d])=>{const a=Math.min(...d),z=Math.max(...d),p=d.map((v,i)=>[i*16.600,34-(v-a)/(z-a)*30]);return `<li><span>${n}</span><svg viewBox="0 0 100 38" preserveAspectRatio="none" role="img" aria-label="${n}近 7 天從 ${d[0]} 到 ${d[6]}"><path d="M${p.map(x=>x.join(' ')).join('L')}"/></svg><b>${d[6]} 人</b></li>`}).join('');
}});
U({id:'dt-heat',c:'data',n:'熱力格',e:'Heatmap',d:'顏色越深次數越多，看出哪天哪時最忙。',y:['時段分布、每日習慣'],x:['需要精準比較兩格'],t:['單一顏色由淺到深','附上「少到多」的說明','滑過或點擊看數字'],
h:`<div class="hm"></div><div class="lg m">少<i></i><i></i><i></i><i></i>多</div><p class="st" role="status">週六晚上最忙</p>`,
s:`.hm{display:grid;grid-template-columns:44px repeat(7,1fr);gap:4px;text-align:center}
.hm button{height:38px;border:0;border-radius:6px;background:color-mix(in srgb,var(--a) var(--p),var(--l))}
.hm span{align-self:center}
.lg{display:flex;gap:4px;align-items:center;margin:10px 0}
.lg i{width:22px;height:14px;border-radius:3px;background:var(--l)}
.lg i:nth-child(2){background:color-mix(in srgb,var(--a) 35%,var(--l))}
.lg i:nth-child(3){background:color-mix(in srgb,var(--a) 65%,var(--l))}
.lg i:nth-child(4){background:var(--a)}`,
j:($,$$,root)=>{
const W='一二三四五六日',R=[['早上',[8,6,7,9,10,14,16]],['下午',[12,10,11,13,18,26,24]],['晚上',[15,14,16,18,28,34,20]]];
$('.hm').innerHTML='<span></span>'+[...W].map(w=>`<span>${w}</span>`).join('')+R.map(r=>`<span>${r[0]}</span>`+r[1].map((v,i)=>`<button style="--p:${v/34*100}%" aria-label="週${W[i]}${r[0]} ${v} 位客人"></button>`).join('')).join('');
$$('.hm button').forEach(b=>b.onclick=b.onpointerenter=b.onfocus=()=>$('.st').textContent=b.getAttribute('aria-label'));
}});
U({id:'dt-gantt',c:'data',n:'時程表',e:'Gantt chart',d:'橫條的長度就是花的時間，看得出誰等誰。',y:['專案排程、課表'],x:['只有兩三件事，寫清單就好'],t:['畫出「今天」的線','條上或旁邊寫名稱','另外提供文字清單'],
h:`<div class="gt"><div class="wk m"><span>第 1 週</span><span>第 2 週</span><span>第 3 週</span><span>第 4 週</span></div>${[['訪談',0,20],['設計',15,35],['開發',40,45],['測試',75,25]].map(x=>`<div class="r"><b>${x[0]}</b><div><i style="left:${x[1]}%;width:${x[2]}%"></i></div></div>`).join('')}<div class="td"><span>今天</span></div></div>`,
s:`.gt{position:relative;padding-bottom:22px}
.wk{display:grid;grid-template-columns:repeat(4,1fr);margin-left:56px;font-size:14px}
.r{display:grid;grid-template-columns:56px 1fr;align-items:center;height:44px;border-top:1px solid var(--l)}
.r>div{position:relative;height:24px}
.r i{position:absolute;height:100%;border-radius:6px;background:var(--a);opacity:.85}
.td{position:absolute;top:24px;bottom:0;display:flex;align-items:end;left:calc(56px + (100% - 56px)*.55);border-left:2px solid var(--no);color:var(--no);font-size:14px;line-height:1.3;padding-left:4px;pointer-events:none}`});
