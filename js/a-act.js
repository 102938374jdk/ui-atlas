// 按鈕與操作
U({id:'btn-hierarchy',c:'act',n:'主次按鈕',e:'Button hierarchy',d:'一個畫面只有一顆最顯眼，其他退後，使用者就不用猜。',y:['表單送出、對話框底部、頁面主要行動'],x:['每顆都做成實心，等於沒有重點'],t:['文字用動詞開頭：「儲存變更」比「確定」清楚','手機上可點範圍至少 44px 高','按下時縮到 0.97，讓人感覺有按到'],k:'Enter 或空白鍵啟動',
h:`<div class="row"><button class="btn p">儲存變更</button><button class="btn">預覽</button><button class="btn t">取消</button></div>`});
U({id:'btn-loading',c:'act',n:'處理中的按鈕',e:'Loading button',d:'送出後原地轉圈，寬度不變，避免重複送出。',y:['送出表單、付款、上傳'],x:['一眨眼就完成的動作，轉圈只會閃一下'],t:['保留原本文字，旁邊加轉圈','用 aria-disabled 擋重複點擊，焦點不會跳走','完成後要明確說「已儲存」'],
h:`<button class="btn p go"><span class="sp" hidden></span><span class="tx">儲存變更</span></button><p class="m st" role="status"></p>`,
s:`.sp{width:18px;height:18px;border:3px solid currentColor;border-right-color:transparent;border-radius:50%;animation:sp .7s linear infinite}
.st{min-height:26px;margin-top:8px}
@keyframes sp{to{transform:rotate(1turn)}}`,
j:($,$$,root)=>{
const b=$('.go');
b.onclick=()=>{
  if(b.getAttribute('aria-disabled')==='true')return;
  b.setAttribute('aria-disabled','true');$('.sp').hidden=false;$('.st').textContent='儲存中…';
  setTimeout(()=>{b.removeAttribute('aria-disabled');$('.sp').hidden=true;$('.st').textContent='已儲存'},1600);
};
}});
U({id:'btn-icon',c:'act',n:'圖示按鈕',e:'Icon button',d:'空間小的地方用圖示，但一定要有名字。',y:['工具列、卡片角落、大家都認得的動作'],x:['意思不通用的圖示，請直接寫字'],t:['每顆都要有 aria-label','圖示 20px，可點範圍仍是 44px','同一套圖示用同樣的線條粗細'],
h:`<div class="row"><button class="ib" aria-label="編輯" title="編輯">${I('edit')}</button><button class="ib" aria-label="複製" title="複製">${I('copy')}</button><button class="ib" aria-label="下載" title="下載">${I('dl')}</button><button class="ib del" aria-label="刪除" title="刪除">${I('trash')}</button></div>`,s:`.del{color:var(--no)}`});
U({id:'btn-toggle',c:'act',n:'收藏切換鈕',e:'Toggle button',d:'同一顆按鈕代表開和關，按下去狀態會留著。',y:['收藏、按讚、釘選、靜音'],x:['按下去會跳頁的動作'],t:['用 aria-pressed 說明目前狀態','不能只靠顏色，形狀也要變（空心變實心）','數字用等寬數字，跳動時不會晃'],
h:`<button class="btn fav" aria-pressed="false">${I('heart')}收藏 <b>128</b></button>`,
s:`.fav b{font-variant-numeric:tabular-nums}
.fav[aria-pressed=true]{color:var(--a);border-color:var(--a)}
.fav[aria-pressed=true] path{fill:currentColor}`,
j:($,$$,root)=>{
const b=$('.fav');
b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=on?129:128};
}});
U({id:'btn-split',c:'act',n:'分割按鈕',e:'Split button',d:'左邊直接做最常用的，右邊箭頭收著其他做法。',y:['有一個預設動作，加上 2–4 種變化'],x:['每種做法一樣常用，改用並排按鈕'],t:['兩個可點區要有明顯分隔線','箭頭鈕要有自己的名字','選單從按鈕下方長出來'],k:'方向鍵移動、Esc 關閉並回到箭頭鈕',
h:`<div class="w"><div class="sb"><button class="btn p a1">發布</button><button class="btn p a2" aria-label="其他發布方式" aria-haspopup="menu" aria-expanded="false">${I('down')}</button></div><div class="mn" role="menu" hidden><button role="menuitem" tabindex="-1">排程發布</button><button role="menuitem" tabindex="-1">存成草稿</button><button role="menuitem" tabindex="-1">只給連結的人看</button></div><p class="m st" role="status"></p></div>`,
s:`.w{position:relative;min-height:190px}
.sb{display:inline-flex}
.a1{border-radius:var(--r) 0 0 var(--r)!important}
.a2{border-radius:0 var(--r) var(--r) 0!important;border-left:1px solid var(--on)!important;padding:8px 12px!important}
.mn{position:absolute;top:50px;left:0;width:200px;background:var(--s);border:1px solid var(--l);border-radius:var(--r);padding:6px;box-shadow:0 8px 24px #0002}
.mn button{display:block;width:100%;min-height:44px;padding:8px 12px;border:0;background:none;text-align:left;border-radius:6px}
.mn button:is(:hover,:focus){background:var(--b)}
.st{padding-top:8px}`,
j:($,$$,root)=>{
const t=$('.a2'),m=$('.mn'),it=$$('.mn button'),w=$('.w');
const set=(o,f=true)=>{m.hidden=!o;t.setAttribute('aria-expanded',o);$('.st').hidden=o;if(o)it[0].focus();else if(f)t.focus()};
t.onclick=()=>set(m.hidden);
t.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true)}};
m.onkeydown=e=>{const i=it.indexOf(root.activeElement),n=it.length;
  if(e.key==='Escape')set(false);
  const to={ArrowDown:(i+1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[e.key];
  if(to!==undefined){e.preventDefault();it[to].focus()}};
it.forEach(b=>b.onclick=()=>{set(false);$('.st').textContent='已選：'+b.textContent});
$('.a1').onclick=()=>$('.st').textContent='已發布';
w.addEventListener('focusout',e=>{if(!m.hidden&&!w.contains(e.relatedTarget))set(false,false)});
}});
U({id:'btn-group',c:'act',n:'工具列按鈕組',e:'Toolbar',d:'相關的小動作黏在一起，看起來是同一組。',y:['文字編輯、檢視切換'],x:['超過 5 顆，多的收進「更多」'],t:['整組只佔一個 Tab 停留點','目前啟用的要有明顯底色','整組加上 aria-label'],k:'Tab 進入整組，左右鍵在按鈕間移動',
h:`<div class="tb" role="toolbar" aria-label="文字格式"><button aria-pressed="true" aria-label="粗體"><b>B</b></button><button aria-pressed="false" aria-label="斜體" tabindex="-1"><i>I</i></button><button aria-pressed="false" aria-label="底線" tabindex="-1"><u>U</u></button><button aria-pressed="false" aria-label="刪除線" tabindex="-1"><s>S</s></button></div><p class="pv">試試看這段文字</p>`,
s:`.tb{display:inline-flex;border:1px solid var(--lc);border-radius:var(--r);overflow:hidden}
.tb button{width:46px;height:44px;border:0;border-right:1px solid var(--l);background:var(--s);font-size:18px}
.tb button:last-child{border:0}
.tb [aria-pressed=true]{background:var(--a);color:var(--on)}
.tb :focus-visible{outline-offset:-4px;outline-color:currentColor}
.pv{margin-top:14px;font-size:20px;font-weight:700}`,
j:($,$$,root)=>{
const b=$$('.tb button'),p=$('.pv');
const on=i=>b[i].getAttribute('aria-pressed')==='true';
const draw=()=>{p.style.fontWeight=on(0)?700:400;p.style.fontStyle=on(1)?'italic':'';p.style.textDecoration=[on(2)&&'underline',on(3)&&'line-through'].filter(Boolean).join(' ')||'none'};
b.forEach((x,i)=>{x.onclick=()=>{x.setAttribute('aria-pressed',!on(i));draw()};
  x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const n=b[(i+d+b.length)%b.length];x.tabIndex=-1;n.tabIndex=0;n.focus()}});
}});
U({id:'btn-fab',c:'act',n:'浮動主按鈕',e:'Floating action button',d:'固定在右下角，拇指最好按的位置，一頁只放一顆。',y:['手機上的「新增」「撰寫」'],x:['桌面版畫面很寬時，放在標題旁更好找'],t:['清單底部多留空白，最後一筆才不會被蓋住','避開手機底部安全區','捲動時可以縮成只剩圖示'],
h:`<div class="ph"><ul>${['晨會重點','採購清單','讀書筆記','旅行想法','待回信件'].map(x=>`<li>${x}</li>`).join('')}</ul><button class="fab">${I('plus')}新增筆記</button></div>`,
s:`.ph{position:relative;height:250px;max-width:300px;border:1px solid var(--l);border-radius:20px;background:var(--b);overflow:hidden}
.ph ul{height:100%;overflow:auto;padding:12px 12px 80px}
.ph li{background:var(--s);padding:12px 14px;border-radius:var(--r);margin-bottom:8px}
.fab{position:absolute;right:14px;bottom:14px;display:flex;align-items:center;gap:8px;min-height:52px;padding:0 20px;border:0;border-radius:26px;background:var(--a);color:var(--on);font-weight:700;box-shadow:0 6px 16px #0004}`,
j:($,$$,root)=>{
$('.fab').onclick=()=>{const l=document.createElement('li');l.textContent='新筆記';$('ul').prepend(l);$('ul').scrollTop=0};
}});
U({id:'btn-copy',c:'act',n:'複製按鈕',e:'Copy to clipboard',d:'按一下就複製，原地換成打勾，兩秒後變回來。',y:['分享連結、程式碼、優惠碼'],x:['內容很短又很好選取時，可以省略'],t:['真的複製成功才顯示打勾','失敗時選取文字，讓人自己複製','按鈕寬度固定，換字時不會跳'],
h:`<div class="cp"><input class="in" readonly aria-label="分享連結" value="https://example.com/s/8f2a"><button class="btn p">${I('copy')}<span>複製</span></button></div><p class="sr" role="status"></p>`,
s:`.cp{display:flex;gap:8px;max-width:420px}
.cp .btn{flex:none;min-width:116px}`,
j:($,$$,root)=>{
const b=$('.btn'),i=$('.in'),t=b.querySelector('span');
b.onclick=async()=>{
  try{await navigator.clipboard.writeText(i.value);t.textContent='已複製';$('.sr').textContent='已複製連結'}
  catch{i.select();t.textContent='請按 Ctrl+C'}
  setTimeout(()=>{t.textContent='複製';$('.sr').textContent=''},2000);
};
}});
U({id:'btn-hold',c:'act',n:'長按確認',e:'Hold to confirm',d:'按住一秒多才會執行，防止手滑，又不用跳視窗。',y:['清空、結束錄影這類不常按的動作'],x:['重要到需要說明後果時，請用確認對話框'],t:['進度直接畫在按鈕上，放開就退回','要有不用長按的替代做法：這裡連按兩次也可以','文字先寫清楚要按住'],k:'按住空白鍵，或連按兩次 Enter',
h:`<button class="hd"><span>按住清空</span></button><p class="m st" role="status">按住，或連按兩次</p>`,
s:`.hd{position:relative;overflow:hidden;min-height:48px;padding:0 28px;border:2px solid var(--no);border-radius:var(--r);background:var(--s);color:var(--no);font-weight:700;user-select:none;-webkit-user-select:none}
.hd::before{content:"";position:absolute;inset:0;background:var(--no);opacity:.22;transform:scaleX(0);transform-origin:left;transition:transform .2s ease-out}
.hd.on::before{transform:scaleX(1);transition:transform 1.2s linear}
.hd span{position:relative}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const b=$('.hd'),s=$('.st');let t,last=0;
const done=()=>{off();s.textContent='已清空'};
const on=()=>{if(b.classList.contains('on'))return;b.classList.add('on');t=setTimeout(done,1200)};
const off=()=>{b.classList.remove('on');clearTimeout(t)};
b.onpointerdown=on;b.onpointerup=b.onpointerleave=b.onpointercancel=b.onblur=off;
b.onkeydown=e=>{if(e.key===' ')on()};b.onkeyup=off;
b.onclick=()=>{const n=Date.now();if(n-last<600)done();last=n};
}});
U({id:'btn-undo',c:'act',n:'刪除後可復原',e:'Undo instead of confirm',d:'先做，再給一條後路，比每次問「確定嗎」順手。',y:['刪信件、移除項目、封存'],x:['真的無法復原的動作，要先確認'],t:['復原提示至少留幾秒，或留到下一個動作','提示要說刪了什麼','焦點移到「復原」鍵，鍵盤也來得及按'],
h:`<ul class="ls"></ul><div class="un" role="status"></div>`,
s:`.ls li{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--l);padding:4px 0}
.un{min-height:52px;margin-top:8px}
.un div{display:flex;align-items:center;justify-content:space-between;background:var(--f);color:var(--s);border-radius:var(--r);padding:4px 6px 4px 14px}
.un button{min-height:44px;border:0;background:none;color:inherit;font-weight:700;text-decoration:underline;padding:0 10px}
.un button:focus-visible{outline-color:currentColor;outline-offset:-4px}`,
j:($,$$,root)=>{
let L=['會議照片','舊版提案','收據掃描'];const X=$('.ls').dataset;
const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const draw=()=>{$('.ls').innerHTML=L.map((x,i)=>`<li>${x}<button class="ib" data-i="${i}" aria-label="刪除${x}">${icon}</button></li>`).join('')||'<li class="m">清單空了</li>'};
draw();
$('.ls').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const old=[...L],n=L.splice(+b.dataset.i,1)[0];draw();
  $('.un').innerHTML=`<div>已刪除「${n}」<button>復原</button></div>`;
  const u=$('.un button');u.focus();u.onclick=()=>{L=old;draw();$('.un').innerHTML='';$('.ls button').focus()}};
}});
U({id:'btn-link',c:'act',n:'連結還是按鈕',e:'Link vs button',d:'會換地方的是連結，會做事的是按鈕。',y:['連結：開頁面、跳段落；按鈕：送出、開關、刪除'],x:['用 div 假裝按鈕，鍵盤會按不到'],t:['連結文字要看得懂去哪裡，不寫「點這裡」','內文裡的連結保留底線','會開新分頁就加圖示並說明'],
h:`<div class="col"><p>想知道退款多久到帳，可以看<a href="#">退款時間說明</a>。</p><p><a class="ex" href="#">運送範圍地圖${I('ext',16)}<span class="sr">（開新分頁）</span></a></p><div><button class="btn">申請退款</button></div></div>`,s:`.ex{display:inline-flex;align-items:center;gap:4px}`});
U({id:'btn-dial',c:'act',n:'展開式快捷鈕',e:'Speed dial',d:'按一下加號，往上展開幾個常用動作。',y:['手機上有 3–5 種新增方式'],x:['只有一種動作，直接做就好'],t:['每個小鈕旁邊都要有字','加號轉 45 度變成關閉','收起時用 inert，Tab 才不會進去'],k:'Esc 收起',
h:`<div class="sd"><ul inert>${[['拍照上傳','eye'],['選擇檔案','file'],['寫筆記','edit']].map(x=>`<li><button><span>${x[0]}</span>${I(x[1])}</button></li>`).join('')}</ul><button class="mn" aria-expanded="false" aria-label="新增">${I('plus',26)}</button></div>`,
s:`.sd{display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-end;gap:12px;height:250px;max-width:280px}
.sd ul{display:grid;gap:8px;justify-items:end;opacity:0;transform:translateY(10px);transition:opacity .16s ease-out,transform .16s ease-out}
.sd.o ul{opacity:1;transform:none}
.sd li button{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 16px;border:1px solid var(--l);border-radius:22px;background:var(--s);font-weight:600}
.mn{display:grid;place-items:center;width:56px;height:56px;border:0;border-radius:50%;background:var(--a);color:var(--on)}
.mn svg{transition:transform .16s ease-out}
.o .mn svg{transform:rotate(45deg)}`,
j:($,$$,root)=>{
const d=$('.sd'),m=$('.mn'),u=$('ul');
const set=o=>{d.classList.toggle('o',o);u.inert=!o;m.setAttribute('aria-expanded',o)};
m.onclick=()=>set(!d.classList.contains('o'));
d.onkeydown=e=>{if(e.key==='Escape'){set(false);m.focus()}};
$$('li button').forEach(b=>b.onclick=()=>{set(false);m.focus()});
}});
