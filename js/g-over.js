// 浮層
const DLG=`dialog{border:0;padding:0;background:var(--s);color:var(--f);font:inherit}
dialog::backdrop{background:#0008}`;
U({id:'ov-modal',c:'over',n:'對話框',e:'Modal dialog',d:'蓋住畫面，先處理這件事再回去。',y:['需要專心填的小表單、重要決定'],x:['內容長到要捲動，開新頁面'],t:['用 dialog 標籤，焦點和 Esc 都內建','關掉後焦點回到原本的按鈕','從 0.96 放大到 1，不要從 0 開始'],k:'Tab 只在框內循環，Esc 關閉',
h:`<button class="btn p op">新增活動</button><dialog aria-labelledby="mt"><form method="dialog"><h3 id="mt">新增活動</h3><label class="lb" for="mi">活動名稱</label><input class="in" id="mi"><div class="ft"><button class="btn" value="no">取消</button><button class="btn p" value="ok">建立</button></div></form></dialog><p class="m st" role="status"></p>`,
s:DLG+`
dialog{width:min(420px,92vw);border-radius:16px;padding:24px}
dialog[open]{animation:mo .22s cubic-bezier(.23,1,.32,1)}
@keyframes mo{from{opacity:0;transform:scale(.96)}}
dialog h3{margin-bottom:16px}
.ft{display:flex;justify-content:flex-end;gap:10px;margin-top:22px}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const d=$('dialog');$('.op').onclick=()=>{d.returnValue='';d.showModal();$('#mi').focus()};
$('form').onsubmit=e=>{e.preventDefault();d.close(e.submitter?e.submitter.value:'ok')};
d.onclick=e=>{if(e.target===d&&e.clientY&&(b=>e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)(d.getBoundingClientRect()))d.close()};
d.onclose=()=>$('.st').textContent=d.returnValue==='ok'?'已建立活動':'沒有變更';
}});
U({id:'ov-confirm',c:'over',n:'危險確認',e:'Alert dialog',d:'刪了救不回來時，寫出會失去什麼。',y:['刪帳號、清空資料'],x:['可以復原的動作，直接做並給復原'],t:['標題講後果，不寫「確定嗎」','按鈕寫動作：「刪除相簿」「保留」','焦點先放在安全的那顆'],k:'Esc 等於取消',
h:`<button class="btn dl">刪除相簿</button><dialog role="alertdialog" aria-labelledby="ct" aria-describedby="cd"><h3 id="ct">刪除「京都 2025」？</h3><p id="cd">裡面 214 張照片會一起刪除，無法復原。</p><div class="ft"><button class="btn no">保留相簿</button><button class="btn ye">刪除相簿</button></div></dialog><p class="m st" role="status"></p>`,
s:DLG+`
dialog{width:min(400px,92vw);border-radius:16px;padding:24px}
dialog p{margin-top:8px!important}
.ft{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;margin-top:22px}
.dl{color:var(--no);border-color:var(--no)!important}
.ye{background:var(--no)!important;color:var(--s)!important;border-color:var(--no)!important}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const d=$('dialog');$('.dl').onclick=()=>{d.showModal();$('.no').focus()};$('.no').onclick=()=>d.close();$('.ye').onclick=()=>{d.close();$('.st').textContent='相簿已刪除（示範）'};
}});
U({id:'ov-drawer',c:'over',n:'側邊抽屜',e:'Drawer',d:'從旁邊滑出來，後面的畫面還看得到。',y:['購物車、篩選、單筆詳情'],x:['需要全神貫注的重要決定'],t:['細節從右邊，選單從左邊','寬約 320–480px，手機滿版','滑出約 0.3 秒，關閉要更快'],k:'Esc 關閉',
h:`<button class="btn op">${I('cart')}購物車（2）</button><dialog aria-labelledby="dt"><div class="hd"><h3 id="dt">購物車</h3><button class="ib" aria-label="關閉">${I('x')}</button></div><ul><li>手沖壺<b>1,280</b></li><li>濾紙 100 張<b>150</b></li></ul><button class="btn p">結帳，共 1,430 元</button></dialog>`,
s:DLG+`
dialog{width:min(380px,100vw);max-width:none;height:100dvh;max-height:none;margin:0 0 0 auto;padding:20px}
dialog[open]{display:flex;flex-direction:column;animation:dr .3s cubic-bezier(.32,.72,0,1)}
@keyframes dr{from{transform:translateX(100%)}}
dialog ul{flex:1;overflow:auto}
dialog li{display:flex;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--l)}
.hd{display:flex;justify-content:space-between;align-items:center}`,
j:($,$$,root)=>{
const d=$('dialog');$('.op').onclick=()=>d.showModal();$('.ib').onclick=()=>d.close();$('dialog .p').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&e.clientX&&e.clientX<d.getBoundingClientRect().left)d.close()};
}});
U({id:'ov-sheet',c:'over',n:'底部面板',e:'Bottom sheet',d:'手機上從下面升起，拇指剛好碰得到。',y:['手機的分享、選項、篩選'],x:['桌面版，改用選單或對話框'],t:['上方有把手，但也要有關閉鈕','內容不超過螢幕八成五高','底部留安全區'],k:'Esc 關閉',
h:`<button class="btn op">分享</button><dialog aria-labelledby="sh"><i></i><h3 id="sh">分享到</h3><div class="g">${[['link','複製連結'],['mail','電子郵件'],['chat','訊息'],['dl','存成圖片']].map(x=>`<button>${I(x[0],24)}${x[1]}</button>`).join('')}</div><button class="btn cl">關閉</button></dialog>`,
s:DLG+`
dialog{width:min(560px,100vw);max-width:none;max-height:85dvh;margin:auto auto 0;padding:10px 20px calc(20px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0}
dialog[open]{animation:sh .3s cubic-bezier(.32,.72,0,1)}
@keyframes sh{from{transform:translateY(100%)}}
dialog i{display:block;width:44px;height:5px;margin:0 auto 14px;border-radius:3px;background:var(--lc)}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}
.g button{display:grid;justify-items:center;gap:8px;padding:12px 2px;border:0;border-radius:var(--r);background:var(--b);font-size:15px}
.cl{width:100%}`,
j:($,$$,root)=>{
const d=$('dialog');$('.op').onclick=()=>d.showModal();$$('dialog button').forEach(b=>b.onclick=()=>d.close());d.onclick=e=>{if(e.target===d&&e.clientY&&e.clientY<d.getBoundingClientRect().top)d.close()};
}});
U({id:'ov-tooltip',c:'over',n:'提示泡泡',e:'Tooltip',d:'停一下或用鍵盤選到，跳出一句說明。',y:['圖示按鈕的名稱、快捷鍵'],x:['重要資訊，手機上沒有滑過'],t:['第一個延遲一下，旁邊的接著馬上出現','滑鼠移到泡泡上不能消失','裡面不放按鈕或連結'],k:'聚焦顯示，Esc 關掉',
h:`<div class="row tt">${[['edit','編輯','E'],['copy','複製','C'],['trash','刪除','Del']].map((x,i)=>`<span><button class="ib" aria-label="${x[1]}" aria-describedby="q${i}">${I(x[0])}</button><span role="tooltip" id="q${i}">快捷鍵 ${x[2]}</span></span>`).join('')}</div>`,
s:`.tt{padding-top:52px}
.tt>span{position:relative}
[role=tooltip]{position:absolute;bottom:100%;left:50%;transform:translate(-50%,4px);padding:6px 10px;border-radius:8px;background:var(--f);color:var(--s);font-size:15px;white-space:nowrap;opacity:0;visibility:hidden;transition:opacity .14s ease-out,transform .14s ease-out,visibility .14s}
.tt>span:is(:hover,:focus-within):not(.no) [role=tooltip]{opacity:1;visibility:visible;transform:translate(-50%,0)}
.tt>span:hover [role=tooltip]{transition-delay:.35s}
.tt.wm>span:hover [role=tooltip]{transition-delay:0s}`,
j:($,$$,root)=>{
const w=$('.tt');let t;w.onpointerover=()=>{clearTimeout(t);t=setTimeout(()=>w.classList.add('wm'),400)};w.onpointerleave=()=>{clearTimeout(t);t=setTimeout(()=>w.classList.remove('wm'),300)};
$$('.tt>span').forEach(s=>{s.onkeydown=e=>{if(e.key==='Escape')s.classList.add('no')};s.onpointerleave=()=>s.classList.remove('no');s.addEventListener('focusout',()=>s.classList.remove('no'))});
}});
U({id:'ov-popover',c:'over',n:'彈出小卡',e:'Popover',d:'點了才開，裡面可以放按鈕和欄位。',y:['快速編輯、小型篩選、人物簡介'],x:['一句話說明，用提示泡泡'],t:['點擊開啟，手機才用得到','點外面或 Esc 就關','靠近邊緣要自動換邊'],k:'Esc 關閉並回到按鈕',
h:`<div class="w"><button class="btn" aria-expanded="false">${I('user')}小雨</button><div class="po" role="dialog" aria-label="小雨的簡介" hidden><b>林小雨</b><p class="m">插畫師，住在台南</p><button class="btn p">追蹤</button></div></div>`,
s:`.w{position:relative;min-height:220px}
.po{position:absolute;top:56px;left:0;width:240px;padding:16px;background:var(--s);border:1px solid var(--l);border-radius:var(--r);box-shadow:0 10px 30px #0003;transform-origin:30px 0;animation:po .18s cubic-bezier(.23,1,.32,1)}
.po::before{content:"";position:absolute;top:-7px;left:28px;width:12px;height:12px;background:inherit;border:inherit;border-width:1px 0 0 1px;transform:rotate(45deg)}
.po .btn{width:100%;margin-top:12px}
@keyframes po{from{opacity:0;transform:scale(.96)}}`,
j:($,$$,root)=>{
const w=$('.w'),b=$('.btn'),p=$('.po'),f=$('.po .btn');const set=o=>{p.hidden=!o;b.setAttribute('aria-expanded',o);if(o)f.focus()};b.onclick=()=>set(p.hidden);
w.onkeydown=e=>{if(e.key==='Escape'){set(false);b.focus()}};w.addEventListener('focusout',e=>{if(!w.contains(e.relatedTarget))set(false)});f.onclick=()=>f.textContent=f.textContent==='追蹤'?'追蹤中':'追蹤';
}});
U({id:'ov-context',c:'over',n:'右鍵選單',e:'Context menu',d:'在東西上按右鍵，跳出和它有關的動作。',y:['檔案管理、畫布、表格'],x:['當成唯一的入口，很多人不會去按'],t:['同樣的動作要有看得到的按鈕','選單不能超出畫面','手機用「更多」按鈕代替'],k:'Shift+F10 或選單鍵開啟，Esc 關閉',
h:`<div class="ar" tabindex="0" aria-label="照片，按右鍵看選項"><span>在這裡按右鍵</span><button class="ib" aria-label="更多動作">${I('more')}</button><div class="mn" role="menu" hidden><button role="menuitem" tabindex="-1">設為封面</button><button role="menuitem" tabindex="-1">下載原檔</button><button role="menuitem" tabindex="-1">移到其他相簿</button></div></div><p class="m st" role="status"></p>`,
s:`.ar{position:relative;display:grid;place-items:center;height:230px;border:2px dashed var(--lc);border-radius:var(--r);background:var(--b)}
.ar>.ib{position:absolute;right:6px;top:6px}
.mn{position:absolute;width:180px;padding:6px;background:var(--s);border:1px solid var(--l);border-radius:var(--r);box-shadow:0 10px 30px #0003}
.mn button{display:block;width:100%;min-height:42px;padding:0 10px;border:0;border-radius:6px;background:none;text-align:left}
.mn button:is(:hover,:focus){background:var(--b)}`,
j:($,$$,root)=>{
const a=$('.ar'),m=$('.mn'),it=$$('.mn button');let back;
const open=(x,y)=>{back=root.activeElement||a;m.hidden=false;m.style.left=Math.max(4,Math.min(x,a.clientWidth-186))+'px';m.style.top=Math.max(4,Math.min(y,a.clientHeight-142))+'px';it[0].focus()};const close=()=>{m.hidden=true;(back||a).focus()};
a.oncontextmenu=e=>{e.preventDefault();const r=a.getBoundingClientRect();open(e.clientX?e.clientX-r.left:20,e.clientY?e.clientY-r.top:20)};
$('.ib').onclick=()=>open(a.clientWidth,46);
m.onkeydown=e=>{const i=it.indexOf(root.activeElement);if(e.key==='Escape')close();const d={ArrowDown:1,ArrowUp:2}[e.key];if(d){e.preventDefault();it[(i+d)%3].focus()}};
it.forEach(b=>b.onclick=()=>{$('.st').textContent='已選：'+b.textContent;close()});m.addEventListener('focusout',e=>{if(!m.contains(e.relatedTarget))m.hidden=true});
}});
U({id:'ov-lightbox',c:'over',n:'燈箱看圖',e:'Lightbox',d:'縮圖點開放大，左右翻看。',y:['相簿、商品照、作品集'],x:['圖本來就夠大'],t:['寫第幾張、共幾張','放大後保留圖說','左右鍵和按鈕都能翻'],k:'左右鍵翻頁，Esc 關閉',
h:`<div class="g"></div><dialog aria-label="看大圖"><div class="bg"></div><div class="ft"><button class="ib" aria-label="上一張">${I('left',26)}</button><p aria-live="polite"></p><button class="ib" aria-label="下一張">${I('right',26)}</button><button class="ib" aria-label="關閉">${I('x',26)}</button></div></dialog>`,
s:DLG+`
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.g button{padding:0;border:0;border-radius:var(--r);overflow:hidden;background:none}
svg.pi{display:block;width:100%}
dialog{width:min(720px,96vw);border-radius:14px;overflow:hidden}
dialog::backdrop{background:#000c}
.ft{display:flex;align-items:center;padding:6px}
.ft p{flex:1;text-align:center}`,
j:($,$$,root)=>{
const D=[['清晨的湖','#cfe6f2','#5b8fa8','#2f5d73'],['秋天的山','#fbdcb0','#c8703a','#7d3f22'],['雨後草原','#dcecd0','#7ba657','#456b35']],pic=c=>`<svg class="pi" viewBox="0 0 320 200" aria-hidden="true"><path fill="${c[1]}" d="M0 0h320v200H0z"/><circle cx="240" cy="54" r="24" fill="#fff"/><path fill="${c[2]}" d="M0 150L90 70l60 56 60-44 110 72v46H0z"/><path fill="${c[3]}" d="M0 172q80-40 160-8t160-10v46H0z"/></svg>`;
const d=$('dialog'),[p,n,x]=$$('.ft button');let k=0;const go=i=>{k=(i+3)%3;$('.bg').innerHTML=pic(D[k]);$('.ft p').textContent=`${D[k][0]}（${k+1}／3）`};
$('.g').innerHTML=D.map(c=>`<button aria-label="放大：${c[0]}">${pic(c)}</button>`).join('');$$('.g button').forEach((b,i)=>b.onclick=()=>{go(i);d.showModal()});
p.onclick=()=>go(k-1);n.onclick=()=>go(k+1);x.onclick=()=>d.close();d.onkeydown=e=>{if(e.key==='ArrowLeft')go(k-1);if(e.key==='ArrowRight')go(k+1)};
}});
U({id:'ov-tour',c:'over',n:'新手導覽',e:'Onboarding tour',d:'第一次來，圈出重點，三步講完。',y:['功能多的工具、大改版後'],x:['用導覽補救難懂的介面'],t:['隨時可以跳過','最多三到五步，寫出第幾步','之後找得到地方重看'],k:'Esc 結束',
h:`<div class="ap"><div class="to"><button class="btn" data-t="從這裡新增第一筆記帳">新增</button><button class="btn" data-t="每月花費會畫成圖">圖表</button><button class="btn" data-t="設定預算和提醒">設定</button></div><div class="tp" role="dialog" aria-label="新手導覽" hidden><p></p><div><span class="m"></span><button class="btn t">跳過</button><button class="btn p">下一步</button></div></div></div><button class="btn t rs">重看導覽</button>`,
s:`.ap{position:relative;min-height:200px;padding:14px;border:1px solid var(--l);border-radius:var(--r);background:var(--b)}
.to{display:flex;gap:10px}
.hi{outline:4px solid var(--a)!important;outline-offset:3px}
.tp{position:absolute;top:76px;left:14px;width:min(290px,calc(100% - 28px));padding:14px;border-radius:var(--r);background:var(--s);box-shadow:0 10px 30px #0004}
.tp div{display:flex;align-items:center;justify-content:space-between;margin-top:10px}`,
j:($,$$,root)=>{
const S=$$('[data-t]'),T=$('.tp'),[sk,nx]=$$('.tp button');let k=0;
const go=(i,f)=>{k=i;S.forEach((s,n)=>s.classList.toggle('hi',n===k));T.hidden=k>=S.length;if(k<S.length){$('.tp p').textContent=S[k].dataset.t;$('.tp span').textContent=`${k+1}／${S.length}`;nx.textContent=k===S.length-1?'完成':'下一步';if(f)nx.focus()}else if(f)$('.rs').focus()};
nx.onclick=()=>go(k+1,true);sk.onclick=()=>go(9,true);$('.rs').onclick=()=>go(0,true);T.onkeydown=e=>{if(e.key==='Escape')go(9,true)};go(0);
}});
U({id:'ov-cookie',c:'over',n:'Cookie 同意',e:'Cookie consent',d:'拒絕和接受一樣好按，不擋住內容。',y:['有用到非必要 Cookie 的網站'],x:['完全沒追蹤，就不用跳'],t:['兩顆按鈕一樣大、一樣顯眼','不要預先勾選非必要項目','之後能在頁尾改'],
h:`<div class="bx"><p class="m">頁面內容照樣看得到</p><section aria-label="Cookie 設定"><p>我們想用 Cookie 統計哪些頁面有人看。不同意也能正常使用。</p><div class="row"><button class="btn">只用必要的</button><button class="btn">同意統計</button></div></section></div><button class="btn t" hidden>Cookie 設定</button>`,
s:`.bx{position:relative;height:270px;padding:16px;border:1px solid var(--l);border-radius:var(--r);background:var(--b)}
section{position:absolute;left:12px;right:12px;bottom:12px;padding:16px;border-radius:var(--r);background:var(--s);box-shadow:0 6px 24px #0003}
section .btn{flex:1 1 130px}
section .row{margin-top:12px}`,
j:($,$$,root)=>{const s=$('section'),r=$('.t');$$('section button').forEach(b=>b.onclick=()=>{s.hidden=true;r.hidden=false;r.focus()});r.onclick=()=>{s.hidden=false;r.hidden=true;$('section button').focus()}}});
