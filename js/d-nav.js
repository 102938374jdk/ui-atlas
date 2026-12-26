// 導覽與找路
U({id:'nv-top',c:'nav',n:'頂部導覽列',e:'Header navigation',d:'左邊品牌、中間選單、右邊主要動作；窄了收進漢堡。',y:['大部分網站'],x:['功能很多的後台，用側邊欄'],t:['主選單控制在 5–7 項','目前頁面加 aria-current="page"','高度約 56–72px，別吃掉內容'],k:'Esc 關閉手機選單',
h:`<header class="hd"><a class="lo" href="#">山海行</a><button class="ib" aria-expanded="false" aria-controls="nv" aria-label="選單">${I('menu',24)}</button><nav id="nv" aria-label="主選單"><a href="#" aria-current="page">行程</a><a href="#">步道地圖</a><a href="#">裝備</a><a href="#">關於我們</a></nav><a class="btn p" href="#">預約</a></header><div class="bd"></div>`,
s:`.u{container-type:inline-size}
.hd{position:relative;display:flex;align-items:center;gap:8px;min-height:64px;padding:0 16px;background:var(--s);border:1px solid var(--l)}
.lo{font-size:20px;font-weight:800;color:var(--f);text-decoration:none;margin-right:auto}
.hd nav{display:flex}
.hd nav a{padding:10px 12px;color:var(--f);text-decoration:none;white-space:nowrap}
.hd nav a[aria-current]{color:var(--a);font-weight:700;box-shadow:inset 0 -3px var(--a)}
.hd .ib{display:none}
.bd{height:150px;background:var(--b)}
@container (max-width:620px){.hd .ib{display:grid;order:3}.hd nav{display:none;position:absolute;top:100%;left:0;right:0;z-index:2;background:var(--s);border-bottom:1px solid var(--l);flex-direction:column}.hd nav.o{display:flex}}`,
j:($,$$,root)=>{
const b=$('.ib'),n=$('nav');const set=o=>{n.classList.toggle('o',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('o'));$('.hd').onkeydown=e=>{if(e.key==='Escape'){set(false);b.focus()}};
}});
U({id:'nv-side',c:'nav',n:'側邊欄',e:'Sidebar',d:'入口固定在左邊，可以收成只剩圖示。',y:['後台、工具、內容很多的網站'],x:['只有三四頁的小網站'],t:['入口少一點，分組清楚','收起後用提示補上名字','記住使用者上次收或開'],
h:`<div class="ly"><nav class="sd" aria-label="側邊選單"><button class="ib tg" aria-expanded="true" aria-label="收合選單">${I('menu')}</button>${[['home','總覽',1],['list','訂單'],['user','顧客'],['gear','設定']].map(x=>`<a href="#" title="${x[1]}"${x[2]?' aria-current="page"':''}>${I(x[0])}<span>${x[1]}</span></a>`).join('')}</nav><main><b>總覽</b><p class="m">內容區會跟著變寬</p></main></div>`,
s:`.ly{display:flex;height:270px;border:1px solid var(--l);border-radius:var(--r);overflow:hidden;background:var(--b)}
.sd{flex:none;width:180px;background:var(--s);border-right:1px solid var(--l);padding:8px;display:grid;align-content:start;gap:2px;transition:width .2s ease-out;overflow:hidden}
.sd a{display:flex;align-items:center;gap:12px;height:44px;padding:0 12px;border-radius:var(--r);color:var(--f);text-decoration:none;white-space:nowrap}
.sd a:hover{background:var(--b)}
.sd a[aria-current]{background:var(--a);color:var(--on);font-weight:700}
.c .sd{width:61px}
.sd span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.c .sd span{opacity:0}
main{padding:20px}`,
j:($,$$,root)=>{
const b=$('.tg');b.onclick=()=>{const c=$('.ly').classList.toggle('c');b.setAttribute('aria-expanded',!c);b.setAttribute('aria-label',c?'展開選單':'收合選單')};
}});
U({id:'nv-tabs',c:'nav',n:'頁籤',e:'Tabs',d:'同一個東西的不同面向，切換時不離開頁面。',y:['商品介紹／規格／評價'],x:['要互相對照的內容，不要藏在頁籤裡'],t:['標籤一到兩個詞，內容彼此平行','太多時可以橫向捲動，不要換成兩排','Tab 鍵只停在目前那一個'],k:'左右鍵切換，Home／End 到頭尾',
h:`<div class="tl" role="tablist" aria-label="商品資訊">${['介紹','規格','評價'].map((x,i)=>`<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}" tabindex="${i?-1:0}">${x}</button>`).join('')}</div>${['手沖壺，細口好控制水流。','容量 600 毫升，重 380 克，不鏽鋼。','平均 4.6 分，共 212 則評價。'].map((x,i)=>`<div role="tabpanel" id="p${i}" aria-labelledby="t${i}" tabindex="0"${i?' hidden':''}>${x}</div>`).join('')}`,
s:`.tl{display:flex;overflow-x:auto;border-bottom:1px solid var(--l)}
.tl button{flex:none;min-height:46px;padding:0 20px;border:0;border-bottom:3px solid transparent;background:none;color:var(--m)}
.tl [aria-selected=true]{color:var(--a);border-color:var(--a);font-weight:700}
.tl :focus-visible{outline-offset:-4px}
[role=tabpanel]{padding:16px 4px;min-height:80px}`,
j:($,$$,root)=>{
const T=$$('[role=tab]');const go=i=>T.forEach((t,n)=>{const o=n===i;t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1;$('#p'+n).hidden=!o;if(o)t.focus()});
T.forEach((t,i)=>{t.onclick=()=>go(i);t.onkeydown=e=>{const n={ArrowRight:(i+1)%T.length,ArrowLeft:(i+T.length-1)%T.length,Home:0,End:T.length-1}[e.key];if(n!==undefined){e.preventDefault();go(n)}}});
}});
U({id:'nv-crumb',c:'nav',n:'麵包屑',e:'Breadcrumb',d:'告訴人現在在哪一層，也能一步跳回去。',y:['三層以上的網站'],x:['只有一兩層'],t:['用 nav 加有序清單','最後一項是目前頁面，不做成連結','手機上中間可以收成「…」'],
h:`<nav aria-label="麵包屑"><ol class="bc"><li><a href="#">首頁</a></li><li class="md"><button aria-label="顯示中間層">…</button></li><li hidden><a href="#">居家</a></li><li hidden><a href="#">廚房</a></li><li><a href="#">咖啡器具</a></li><li aria-current="page">手沖壺</li></ol></nav>`,
s:`.bc{display:flex;flex-wrap:wrap;align-items:center}
.bc li{display:flex;align-items:center}
.bc li:not(:last-child)::after{content:"›";padding:0 8px;color:var(--m)}
.bc a{padding:8px 0}
.bc button{min-width:36px;height:32px;border:1px solid var(--lc);border-radius:6px;background:var(--s)}
.bc [aria-current]{font-weight:700}`,j:($,$$,root)=>{
$('.md button').onclick=()=>{$('.md').hidden=true;const h=$$('li[hidden]:not(.md)');h.forEach(l=>l.hidden=false);h[0].querySelector('a').focus()};
}});
U({id:'nv-page',c:'nav',n:'分頁',e:'Pagination',d:'清楚知道有幾頁、自己在第幾頁。',y:['搜尋結果、資料表、想回到某一頁'],x:['隨意逛的動態牆'],t:['顯示頭、尾和目前附近的頁碼','上一頁、下一頁要一直在同樣位置','頁碼放進網址，重新整理才回得來'],
h:`<nav aria-label="分頁" class="pg"></nav><p class="m st" role="status"></p>`,
s:`.pg{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.pg button{min-width:44px;height:44px;border:1px solid transparent;border-radius:var(--r);background:none;font-variant-numeric:tabular-nums}
.pg button:hover:enabled{background:var(--b)}
.pg [aria-current]{background:var(--a)!important;color:var(--on);font-weight:700}
.pg button:disabled{opacity:.35;cursor:not-allowed}
.st{margin-top:8px}`,
j:($,$$,root)=>{
let k=4;const N=12;
const draw=()=>{const a=[...new Set([1,k-1,k,k+1,N])].filter(x=>x>0&&x<=N);let h=`<button data-k="${k-1}" ${k===1?'disabled':''} aria-label="上一頁">‹</button>`,p=0;
  a.forEach(x=>{if(x-p>1)h+='<span aria-hidden="true">…</span>';h+=`<button data-k="${x}" aria-label="第 ${x} 頁" ${x===k?'aria-current="page"':''}>${x}</button>`;p=x});
  $('.pg').innerHTML=h+`<button data-k="${k+1}" ${k===N?'disabled':''} aria-label="下一頁">›</button>`;$('.st').textContent=`第 ${k} 頁，共 ${N} 頁`};
$('.pg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.getAttribute('aria-label');k=+b.dataset.k;draw();($(`[aria-label="${l}"]:enabled`)||$('[aria-current]')).focus()};draw();
}});
U({id:'nv-more',c:'nav',n:'載入更多',e:'Load more',d:'要不要繼續由使用者決定，頁尾也不會跑掉。',y:['商品、文章、相片列表'],x:['要跳到特定一頁的資料'],t:['寫出看了幾筆、共幾筆','載入後焦點移到新的第一筆','全部看完要明說'],
h:`<ul class="gd"></ul><p class="m" role="status"></p><button class="btn">載入更多</button>`,
s:`.gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:8px;margin-bottom:10px!important}
.gd li{display:grid;place-items:center;height:62px;background:var(--b);border:1px solid var(--l);border-radius:var(--r)}`,
j:($,$$,root)=>{
let n=0;const add=(k,f)=>{const s=n;n=Math.min(14,n+k);for(let i=s;i<n;i++){const l=document.createElement('li');l.tabIndex=-1;l.textContent='作品 '+(i+1);$('.gd').append(l)}
  $('[role=status]').textContent=n===14?'全部 14 件都看完了':`看了 ${n} 件，共 14 件`;$('.btn').hidden=n===14;if(f)$('.gd').children[s].focus()};
$('.btn').onclick=()=>add(6,true);add(6);
}});
U({id:'nv-steps',c:'nav',n:'步驟指示',e:'Stepper',d:'做完的打勾、現在的凸顯、還沒的淡一點。',y:['結帳、申請、開通'],x:['步驟數不固定'],t:['每一步都有名字，不只數字','用 aria-current="step" 標目前','手機改成直的，或只寫「第 2 步，共 4 步」'],
h:`<ol class="sp">${['購物車','運送','付款','完成'].map((x,i)=>`<li class="${i<1?'dn':''}"${i==1?' aria-current="step"':''}><i>${i<1?I('check',18):i+1}</i><span>${x}${i<1?'<span class="sr">（已完成）</span>':''}</span></li>`).join('')}</ol>`,
s:`.sp{display:flex}
.sp li{flex:1;position:relative;display:grid;justify-items:center;gap:6px;text-align:center;color:var(--m)}
.sp li+li::before{content:"";position:absolute;top:17px;right:calc(50% + 20px);width:calc(100% - 40px);height:2px;background:var(--l)}
.sp .dn+li::before{background:var(--a)}
.sp i{display:grid;place-items:center;width:36px;height:36px;border:2px solid var(--lc);border-radius:50%;font-style:normal;font-weight:700}
.sp .dn i{background:var(--a);border-color:var(--a);color:var(--on)}
.sp [aria-current]{color:var(--f);font-weight:700}
.sp [aria-current] i{border-color:var(--a);color:var(--a);box-shadow:0 0 0 4px var(--b)}`});
U({id:'nv-menu',c:'nav',n:'下拉功能表',e:'Dropdown menu',d:'點一下跑出一串動作，危險的放最後面。',y:['「更多」按鈕、帳號選單、表格列操作'],x:['選表單答案，請用下拉選單'],t:['相關的分一組，用線隔開','刪除類用紅字並放在最後','從按鈕的角落長出來，約 150–250 毫秒'],k:'上下鍵移動、Enter 執行、Esc 關閉',
h:`<div class="w"><button class="btn" aria-haspopup="menu" aria-expanded="false">檔案操作 ${I('down')}</button><div class="mn" role="menu" hidden>${[['edit','重新命名…'],['copy','建立副本'],['dl','下載'],['trash','刪除','d']].map(x=>`${x[2]?'<hr>':''}<button role="menuitem" tabindex="-1" class="${x[2]||''}">${I(x[0])}${x[1]}</button>`).join('')}</div></div>`,
s:`.w{position:relative;min-height:260px}
.mn{position:absolute;top:50px;left:0;width:210px;padding:6px;background:var(--s);border:1px solid var(--l);border-radius:var(--r);box-shadow:0 10px 30px #0003;transform-origin:top left;animation:op .16s cubic-bezier(.23,1,.32,1)}
@keyframes op{from{opacity:0;transform:scale(.96)}}
.mn button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;border:0;border-radius:6px;background:none;text-align:left}
.mn button:is(:hover,:focus){background:var(--b)}
.mn hr{border:0;border-top:1px solid var(--l);margin:6px 0}
.mn .d{color:var(--no)}`,
j:($,$$,root)=>{
const w=$('.w'),t=$('.btn'),m=$('.mn'),it=$$('.mn button');
const set=(o,f=true)=>{m.hidden=!o;t.setAttribute('aria-expanded',o);if(o)it[0].focus();else if(f)t.focus()};
t.onclick=()=>set(m.hidden);t.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true)}};
m.onkeydown=e=>{const i=it.indexOf(root.activeElement),n=it.length,to={ArrowDown:(i+1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[e.key];if(e.key==='Escape')set(false);if(to!==undefined){e.preventDefault();it[to].focus()}};
m.onclick=e=>{if(e.target.closest('button'))set(false)};
w.addEventListener('focusout',e=>{if(!m.hidden&&!w.contains(e.relatedTarget))set(false,false)});
}});
U({id:'nv-mega',c:'nav',n:'大型選單',e:'Mega menu',d:'分類很多時，一次攤開好幾欄。',y:['購物網站、大型機構網站'],x:['總共不到 10 個連結'],t:['點擊開啟，不只靠滑過','每欄有標題','寬度跟著導覽列，不要蓋掉整頁'],k:'Esc 關閉並回到按鈕',
h:`<div class="w"><div class="br"><b>好好買</b><button aria-expanded="false">全部分類 ${I('down')}</button></div><div class="mg" hidden>${[['居家','床包','收納','燈具'],['廚房','鍋具','餐盤','咖啡'],['戶外','帳篷','背包','水壺']].map(c=>`<div><h4>${c[0]}</h4>${c.slice(1).map(x=>`<a href="#">${x}</a>`).join('')}</div>`).join('')}</div></div>`,
s:`.w{position:relative;min-height:260px}
.br{display:flex;align-items:center;gap:20px;border:1px solid var(--l);background:var(--s);padding:0 16px}
.br button{display:flex;align-items:center;gap:6px;height:56px;border:0;background:none;font-weight:600}
.br [aria-expanded=true]{color:var(--a)}
.br [aria-expanded=true] svg{transform:rotate(180deg)}
.mg{position:absolute;top:57px;left:0;right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px;background:var(--s);border:1px solid var(--l);box-shadow:0 12px 24px #0002}
.mg a{display:block;padding:8px 0;color:var(--f);text-decoration:none}
.mg a:hover{color:var(--a);text-decoration:underline}
.mg h4{color:var(--m);font-size:15px}`,
j:($,$$,root)=>{
const w=$('.w'),b=$('button'),m=$('.mg');const set=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o)};b.onclick=()=>set(m.hidden);
w.onkeydown=e=>{if(e.key==='Escape'){set(false);b.focus()}};w.addEventListener('focusout',e=>{if(!w.contains(e.relatedTarget))set(false)});
}});
U({id:'nv-cmd',c:'nav',n:'指令面板',e:'Command palette',d:'一個搜尋框，打字就能跳頁或執行動作。',y:['功能多、有熟手的工具'],x:['給第一次來的人當唯一入口'],t:['打開時不要動畫，熟手一天會按很多次','旁邊顯示快捷鍵','還是要有一般選單可以走'],k:'上下鍵選、Enter 執行、Esc 關閉',
h:`<button class="btn op">${I('search')}搜尋或執行指令</button><p class="m st" role="status"></p><dialog aria-label="指令面板"><input class="in" role="combobox" aria-expanded="true" aria-controls="cl" aria-label="指令" placeholder="輸入指令"><ul id="cl" role="listbox" aria-label="指令"></ul></dialog>`,
s:`dialog{width:min(440px,92vw);margin-top:12vh;padding:8px;border:1px solid var(--l);border-radius:14px;background:var(--s);color:var(--f)}
dialog::backdrop{background:#0007}
dialog li{display:flex;justify-content:space-between;padding:10px 12px;border-radius:8px;cursor:pointer}
dialog li[aria-selected=true]{background:var(--a);color:var(--on)}
dialog ul{margin-top:8px!important;min-height:190px}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const D=[['新增文件','N'],['前往設定','S'],['切換深色模式','D'],['邀請成員','I'],['匯出報表','E']],d=$('dialog'),i=$('.in'),u=$('ul');let r=D,k=0;
const draw=()=>{r=D.filter(x=>x[0].includes(i.value.trim()));k=Math.min(k,Math.max(0,r.length-1));u.innerHTML=r.map((x,n)=>`<li role="option" id="c${n}" aria-selected="${n===k}">${x[0]}<kbd>${x[1]}</kbd></li>`).join('')||'<li>沒有這個指令</li>';i.setAttribute('aria-activedescendant','c'+k)};
const run=n=>{if(r[n]){$('.st').textContent='已執行：'+r[n][0];d.close()}};
$('.op').onclick=()=>{i.value='';k=0;draw();d.showModal();i.focus()};
i.oninput=()=>{k=0;draw()};i.onkeydown=e=>{const n=r.length;if(e.key==='Enter')run(k);if(n&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();k=(k+(e.key==='ArrowDown'?1:n-1))%n;draw()}};
u.onclick=e=>run([...u.children].indexOf(e.target.closest('li')));d.onclick=e=>{if(e.target===d)d.close()};
}});
U({id:'nv-bottom',c:'nav',n:'手機底部列',e:'Bottom tab bar',d:'三到五個最常去的地方，放在拇指碰得到的位置。',y:['手機網站、常回來用的服務'],x:['桌面版'],t:['圖示加文字，兩個都要','目前位置圖示變實心','底部加 env(safe-area-inset-bottom)'],
h:`<div class="ph"><div class="sc" aria-live="polite">首頁</div><nav aria-label="底部選單">${[['home','首頁'],['search','搜尋'],['cart','購物車'],['user','我的']].map((x,i)=>`<a href="#"${i?'':' aria-current="page"'}>${I(x[0],24)}<span>${x[1]}</span>${i==2?'<em>3<span class="sr"> 件商品</span></em>':''}</a>`).join('')}</nav></div>`,
s:`.ph{max-width:340px;height:250px;margin:auto;display:flex;flex-direction:column;border:1px solid var(--l);border-radius:22px;overflow:hidden;background:var(--b)}
.sc{flex:1;display:grid;place-items:center;font-size:22px;font-weight:700}
.ph nav{display:grid;grid-template-columns:repeat(4,1fr);background:var(--s);border-top:1px solid var(--l);padding-bottom:env(safe-area-inset-bottom)}
.ph a{position:relative;display:grid;justify-items:center;padding:8px 0;color:var(--m);text-decoration:none;font-size:14px}
.ph a[aria-current]{color:var(--a);font-weight:700}
.ph a[aria-current] path{fill:currentColor;fill-opacity:.25}
.ph em{position:absolute;top:3px;left:calc(50% + 6px);min-width:20px;border-radius:10px;background:var(--no);color:var(--s);text-align:center;font:700 13px/20px system-ui}`,
j:($,$$,root)=>{
$$('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();$$('nav a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');$('.sc').textContent=a.children[1].textContent});
}});
U({id:'nv-toc',c:'nav',n:'文章目錄',e:'Table of contents',d:'捲到哪，目錄就亮到哪。',y:['長文章、說明文件'],x:['一個畫面看得完'],t:['標題要有自己的網址','標題加 scroll-margin-top，才不會被上方列蓋住','窄畫面把目錄收到文章最上面'],
h:`<div class="tc"><nav aria-label="本文目錄">${['準備材料','開始沖煮','清潔保養'].map((x,i)=>`<a href="#s${i}">${x}</a>`).join('')}</nav><div class="ar" tabindex="0" aria-label="文章">${['準備材料','開始沖煮','清潔保養'].map((x,i)=>`<h4 id="s${i}" tabindex="-1">${x}</h4><p>${['咖啡豆 15 克、熱水 225 毫升、濾紙一張。先把濾紙折好放進濾杯，淋一點熱水。','磨好的粉倒進濾杯，輕輕搖平。先倒少量熱水等 30 秒，再分次慢慢注水。','用完馬上沖水，倒掉濾紙。壺嘴每週用軟刷刷一次，晾乾再收。'][i]}</p>`).join('')}</div></div>`,
s:`.tc{display:grid;grid-template-columns:110px 1fr;gap:16px}
.tc nav{display:grid;align-content:start;border-left:2px solid var(--l)}
.tc a{padding:8px 10px;color:var(--m);text-decoration:none;margin-left:-2px;border-left:2px solid transparent}
.tc .on{color:var(--a);border-color:var(--a);font-weight:700}
.ar{position:relative;height:210px;overflow:auto;scroll-behavior:smooth}
.ar p{padding:6px 0 70px!important}
.ar h4{font-size:19px;scroll-margin-top:4px}`,
j:($,$$,root)=>{
const A=$('.ar'),H=$$('h4'),L=$$('nav a');
const d=()=>{let k=0;H.forEach((h,i)=>{if(h.offsetTop-A.scrollTop<60)k=i});if(A.scrollTop+A.clientHeight>=A.scrollHeight-2)k=H.length-1;L.forEach((a,i)=>{a.classList.toggle('on',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
L.forEach((a,i)=>a.onclick=e=>{e.preventDefault();A.scrollTop=H[i].offsetTop-4;H[i].focus({preventScroll:true})});A.onscroll=d;d();
}});
U({id:'nv-skip',c:'nav',n:'跳到主要內容',e:'Skip link',d:'平常看不到，用 Tab 進來第一個出現。',y:['每個有導覽列的網站'],x:['沒有，都該有'],t:['要是頁面第一個可聚焦的東西','主內容加 tabindex="-1" 才接得到焦點','不能用 display:none 藏'],k:'按 Tab 出現，Enter 跳過去',
h:`<div class="pg"><a class="sk" href="#mc">跳到主要內容</a><div class="nv m">網站名稱、選單一、選單二、選單三</div><div id="mc" tabindex="-1">主要內容從這裡開始</div></div><p class="m">點一下上面的框，再按 Tab 試試</p>`,
s:`.pg{position:relative;border:1px solid var(--l);border-radius:var(--r);overflow:hidden;margin-bottom:8px}
.sk{position:absolute;left:8px;top:8px;padding:10px 16px;background:var(--a);color:var(--on);border-radius:var(--r);transform:translateY(-70px)}
.sk:focus{transform:none}
.nv{padding:18px;background:var(--b)}
#mc{padding:28px 18px;font-weight:700}
#mc:focus{outline:3px solid var(--a);outline-offset:-6px}`,j:($,$$,root)=>{$('.sk').onclick=e=>{e.preventDefault();$('#mc').focus()}}});
U({id:'nv-seg',c:'nav',n:'分段控制',e:'Segmented control',d:'兩到四種檢視方式，直接並排切換。',y:['清單／地圖、日／週／月'],x:['超過 5 個，改用下拉或頁籤'],t:['底層用單選鈕','每段等寬，字數接近','切換後內容不要整頁跳動'],k:'方向鍵切換',
h:`<fieldset class="sg"><legend class="sr">時間範圍</legend>${['日','週','月'].map((x,i)=>`<label><input type="radio" name="sg"${i==1?' checked':''}><span>${x}</span></label>`).join('')}</fieldset>`,
s:`.sg{display:inline-flex!important;padding:4px!important;border-radius:calc(var(--r) + 4px);background:var(--l)!important}
.sg input{position:absolute;opacity:0}
.sg span{display:grid;place-items:center;min-width:76px;height:40px;border-radius:var(--r);cursor:pointer}
.sg :checked+span{background:var(--s);font-weight:700;box-shadow:0 1px 4px #0003}
.sg :focus-visible+span{outline:3px solid var(--a)}`});
U({id:'nv-tree',c:'nav',n:'樹狀選單',e:'Tree view',d:'一層層打開資料夾。',y:['檔案、部門、文件章節'],x:['只有兩層，用手風琴更簡單'],t:['縮排加箭頭，看得出層級','記住打開過的資料夾','整棵樹只佔一個 Tab 停留點'],k:'上下鍵移動，右鍵展開，左鍵收合',
h:`<ul role="tree" aria-label="檔案" class="tr"><li role="treeitem" aria-expanded="true" tabindex="0"><span>${I('folder')}專案</span><ul role="group"><li role="treeitem" aria-expanded="false" tabindex="-1"><span>${I('folder')}圖片</span><ul role="group"><li role="treeitem" tabindex="-1"><span>${I('file')}封面.png</span></li><li role="treeitem" tabindex="-1"><span>${I('file')}地圖.png</span></li></ul></li><li role="treeitem" tabindex="-1"><span>${I('file')}說明.md</span></li></ul></li><li role="treeitem" tabindex="-1"><span>${I('file')}待辦.txt</span></li></ul>`,
s:`.tr ul{padding-left:22px}
.tr li{outline:0!important}
.tr span{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 8px;border-radius:6px;cursor:pointer}
.tr [aria-expanded]>span::before{content:"";border:5px solid transparent;border-left:7px solid;border-right:0}
.tr [aria-expanded=true]>span::before{transform:rotate(90deg)}
.tr li:not([aria-expanded])>span::before{content:"";width:7px}
.tr [aria-expanded=false]>ul{display:none}
.tr span:hover{background:var(--b)}
.tr li:focus-visible>span{outline:3px solid var(--a);outline-offset:-3px}`,
j:($,$$,root)=>{
const T=$('.tr'),vis=()=>$$('[role=treeitem]').filter(x=>!x.parentElement.closest('[aria-expanded=false]'));
const go=l=>{if(!l)return;$$('[role=treeitem]').forEach(x=>x.tabIndex=-1);l.tabIndex=0;l.focus()};
const ex=(l,o)=>l.hasAttribute('aria-expanded')&&l.setAttribute('aria-expanded',o);
T.onclick=e=>{const l=e.target.closest('li');if(l){ex(l,l.getAttribute('aria-expanded')!=='true');go(l)}};
T.onkeydown=e=>{const l=root.activeElement,v=vis(),i=v.indexOf(l),o=l.getAttribute('aria-expanded');if(i<0)return;const K={ArrowDown:()=>go(v[i+1]),ArrowUp:()=>go(v[i-1]),Home:()=>go(v[0]),End:()=>go(v[v.length-1]),ArrowRight:()=>o==='false'?ex(l,true):o&&go(v[i+1]),ArrowLeft:()=>o==='true'?ex(l,false):go(l.parentElement.closest('li')),Enter:()=>ex(l,o!=='true')}[e.key];if(K){e.preventDefault();K()}};
}});
U({id:'nv-top-btn',c:'nav',n:'回到頂端',e:'Back to top',d:'捲了一段才出現，一按就回去。',y:['很長的頁面'],x:['兩三個畫面的短頁'],t:['捲超過約兩個畫面才顯示','不要蓋住右下角其他按鈕','尊重減少動態設定，直接跳也可以'],
h:`<div class="bx"><div class="sc" tabindex="0" aria-label="長頁面"><p>往下捲看看</p>${'<div></div>'.repeat(6)}</div><button class="tp" hidden aria-label="回到頂端">${I('up')}</button></div>`,
s:`.bx{position:relative}
.sc{height:220px;overflow:auto;border:1px solid var(--l);border-radius:var(--r);padding:16px}
.sc div{height:80px;margin-top:12px;background:var(--b);border-radius:var(--r)}
.tp{position:absolute;right:26px;bottom:14px;display:grid;place-items:center;width:48px;height:48px;border:0;border-radius:50%;background:var(--a);color:var(--on)}`,
j:($,$$,root)=>{
const s=$('.sc'),b=$('.tp');s.onscroll=()=>b.hidden=s.scrollTop<120;
b.onclick=()=>{s.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});s.focus({preventScroll:true})};
}});
