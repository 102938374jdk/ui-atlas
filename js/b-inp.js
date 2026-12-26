// 輸入元件
U({id:'in-text',c:'inp',n:'文字欄位',e:'Text field',d:'標籤在上、說明在下，錯誤寫在欄位旁邊。',y:['所有要打字的地方'],x:['只能選幾種答案時，改用選項'],t:['提示文字（placeholder）不能代替標籤','字級至少 16px，iPhone 才不會自動放大畫面','用 autocomplete 讓瀏覽器幫忙填'],
h:`<div class="col"><div><label class="lb" for="t1">姓名</label><input class="in" id="t1" autocomplete="name" aria-describedby="t1h"><p class="m" id="t1h">請填和證件相同的名字</p></div><div><label class="lb" for="t2">電子郵件</label><input class="in bad" id="t2" type="email" value="amy@" aria-invalid="true" aria-describedby="t2e"><p class="er" id="t2e">少了 @ 後面的網域，例如 amy@example.com</p></div></div>`,
s:`.bad{border:2px solid var(--no)!important}
.er{color:var(--no);margin-top:4px!important}`});
U({id:'in-password',c:'inp',n:'密碼欄位',e:'Password field',d:'可以看到自己打什麼，規則邊打邊打勾。',y:['註冊、改密碼'],x:['登入時不需要顯示規則'],t:['允許貼上，密碼管理工具才能用','新密碼用 autocomplete="new-password"','規則一開始就寫出來，不要等錯了才說'],
h:`<label class="lb" for="pw">設定密碼</label><div class="pw"><input class="in" id="pw" type="password" autocomplete="new-password" aria-describedby="pr"><button class="ib" type="button" aria-pressed="false" aria-label="顯示密碼">${I('eye')}</button></div><ul id="pr" class="ru"><li data-r=".{10,}">至少 10 個字</li><li data-r="[0-9]">有數字</li><li data-r="[A-Za-z]">有英文字母</li></ul>`,
s:`.pw{position:relative}
.pw .in{padding-right:52px}
.pw .ib{position:absolute;right:0;top:0}
.pw [aria-pressed=true]{color:var(--a)}
.ru{display:grid;gap:2px;margin-top:8px!important}
.ru li::before{content:"○ ";color:var(--m)}
.ru .ok{color:var(--ok)}
.ru .ok::before{content:"✓ ";color:inherit}`,
j:($,$$,root)=>{
const i=$('#pw'),b=$('.ib');
b.onclick=()=>{const s=i.type==='password';i.type=s?'text':'password';b.setAttribute('aria-pressed',s)};
i.oninput=()=>$$('.ru li').forEach(l=>l.classList.toggle('ok',new RegExp(l.dataset.r).test(i.value)));
}});
U({id:'in-search',c:'inp',n:'搜尋框',e:'Search input',d:'邊打邊找，一鍵清空，找不到時給方向。',y:['超過一個畫面的清單'],x:['只有十來筆，直接列出來'],t:['清除鍵按完，焦點回到輸入框','顯示找到幾筆','沒結果時建議換關鍵字，不要只寫「無資料」'],k:'Esc 清空',
h:`<div class="se">${I('search')}<input class="in" type="search" aria-label="搜尋水果" placeholder="搜尋水果"><button class="ib" aria-label="清除" hidden>${I('x')}</button></div><p class="m ct" role="status"></p><ul class="rs"></ul>`,
s:`.se{position:relative}
.se>.i{position:absolute;left:13px;top:12px;color:var(--m)}
.se .in{padding:8px 48px 8px 42px}
.se input::-webkit-search-cancel-button{display:none}
.se .ib{position:absolute;right:0;top:0}
.ct{margin:8px 0!important}
.rs{display:flex;flex-wrap:wrap;gap:8px;min-height:80px;align-content:start}
.rs li{padding:4px 12px;background:var(--b);border-radius:var(--r)}
mark{background:none;color:var(--a);font-weight:700}`,
j:($,$$,root)=>{
const D=['芒果','鳳梨','芭樂','蓮霧','木瓜','香蕉','西瓜','火龍果','百香果','釋迦'],i=$('input'),b=$('.ib');
const draw=()=>{const q=i.value.trim(),r=D.filter(x=>x.includes(q));b.hidden=!i.value;
  $('.ct').textContent=r.length?`找到 ${r.length} 種`:`找不到「${q}」，試試「瓜」或「果」`;
  $('.rs').innerHTML=r.map(x=>`<li>${q?x.replace(q,'<mark>'+q+'</mark>'):x}</li>`).join('')};
const clr=()=>{i.value='';draw();i.focus()};
i.oninput=draw;b.onclick=clr;i.onkeydown=e=>{if(e.key==='Escape')clr()};draw();
}});
U({id:'in-textarea',c:'inp',n:'多行輸入與字數',e:'Textarea with counter',d:'寫多少長多高，快到上限才提醒。',y:['留言、備註、自我介紹'],x:['一行就能答完的問題'],t:['超過時顯示超出幾字，不要直接吃掉','欄位高度隨內容長高','字數不要每打一字就朗讀，快滿才說'],
h:`<label class="lb" for="ta">給店家的話</label><textarea class="in" id="ta" rows="3" aria-describedby="cn">可以幫我把發票放在包裹裡嗎？</textarea><p class="cn m" id="cn"></p><p class="sr" role="status"></p>`,
s:`.cn{text-align:right;font-variant-numeric:tabular-nums}
.cn.ov{color:var(--no);font-weight:700}
#ta{field-sizing:content;min-height:92px;max-height:220px}`,
j:($,$$,root)=>{
const a=$('#ta'),c=$('.cn'),M=60;
const d=()=>{const n=[...a.value].length;c.textContent=n>M?`超過 ${n-M} 字`:`${n}／${M}`;c.classList.toggle('ov',n>M);a.setAttribute('aria-invalid',n>M);$('.sr').textContent=n>M-10?c.textContent:''};
a.oninput=d;d();
}});
U({id:'in-stepper',c:'inp',n:'數量增減',e:'Number stepper',d:'小範圍的數字，用加減比打字快。',y:['購物數量、人數、份數'],x:['範圍很大，例如年份或金額'],t:['到上下限就停用按鈕','中間的數字也能直接打','數字變化要讓螢幕報讀聽得到'],k:'上下鍵增減，Home／End 到最小最大',
h:`<div class="lb" id="ql">數量</div><div class="qs"><button class="ib" aria-label="減少">${I('minus')}</button><input inputmode="numeric" role="spinbutton" aria-labelledby="ql" aria-valuemin="1" aria-valuemax="9" value="2"><button class="ib" aria-label="增加">${I('plus')}</button></div><p class="m">每人限購 9 件</p>`,
s:`.qs{display:inline-flex;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);margin-bottom:6px}
.qs input{width:52px;border:0;background:none;text-align:center;font-weight:700;font-variant-numeric:tabular-nums}
.qs button:disabled{opacity:.35;cursor:not-allowed}`,
j:($,$$,root)=>{
const i=$('input'),[a,b]=$$('button');let v=2;
const set=n=>{v=Math.min(9,Math.max(1,n||1));i.value=v;i.setAttribute('aria-valuenow',v);a.disabled=v===1;b.disabled=v===9};
a.onclick=()=>set(v-1);b.onclick=()=>set(v+1);i.onchange=()=>set(parseInt(i.value,10));
i.onkeydown=e=>{const n={ArrowUp:v+1,ArrowDown:v-1,Home:1,End:9}[e.key];if(n!==undefined){e.preventDefault();set(n)}};set(2);
}});
U({id:'in-select',c:'inp',n:'下拉選單',e:'Native select',d:'先用瀏覽器內建的，手機上最好按，也最不會壞。',y:['5–15 個固定選項'],x:['少於 5 個用單選鈕；很多個用可搜尋的'],t:['第一項寫「請選擇」，不要偷選','用 optgroup 分組','有合理預設值就先選好'],k:'打字可跳到選項，方向鍵切換',
h:`<label class="lb" for="ct">取貨門市</label><div class="sl"><select class="in" id="ct"><option value="">請選擇</option><optgroup label="北部"><option>台北車站店</option><option>板橋店</option></optgroup><optgroup label="南部"><option>台南店</option><option>左營店</option></optgroup></select>${I('down')}</div>`,
s:`.sl{position:relative;max-width:320px}
.sl select{appearance:none;padding-right:44px}
.sl .i{position:absolute;right:12px;top:12px;pointer-events:none}`});
U({id:'in-combobox',c:'inp',n:'可搜尋的選單',e:'Combobox',d:'打幾個字就縮小範圍，適合選項很多的時候。',y:['國家、城市、同事名單'],x:['選項很少，打字反而慢'],t:['符合的字要標出來','沒有結果要說，不要整個消失','接後端時延遲 200–300 毫秒再查'],k:'上下鍵選、Enter 確定、Esc 關閉',
h:`<label class="lb" for="cb">縣市</label><div class="cb"><input class="in" id="cb" role="combobox" aria-expanded="false" aria-controls="cbl" aria-autocomplete="list" autocomplete="off" placeholder="輸入縣市，例如「台」"><ul id="cbl" role="listbox" aria-label="縣市" hidden></ul></div>`,
s:`.cb{position:relative;min-height:230px}
.cb ul{position:absolute;top:50px;left:0;right:0;max-height:176px;overflow:auto;background:var(--s);border:1px solid var(--l);border-radius:var(--r);box-shadow:0 8px 24px #0002;padding:4px!important}
.cb li{min-height:40px;padding:7px 10px;border-radius:6px;cursor:pointer}
.cb li[aria-selected=true]{background:var(--a);color:var(--on)}
.cb mark{background:none;color:inherit;font-weight:800;text-decoration:underline}`,
j:($,$$,root)=>{
const D='台北市 新北市 桃園市 台中市 台南市 高雄市 基隆市 新竹市 新竹縣 苗栗縣 彰化縣 南投縣 雲林縣 嘉義市 嘉義縣 屏東縣 宜蘭縣 花蓮縣 台東縣 澎湖縣 金門縣 連江縣'.split(' ');
const i=$('#cb'),u=$('#cbl');let r=[],k=-1;
const open=o=>{u.hidden=!o;i.setAttribute('aria-expanded',o);if(!o){k=-1;i.removeAttribute('aria-activedescendant')}};
const draw=()=>{const q=i.value.trim().replace('臺','台');r=D.filter(x=>x.includes(q));if(k>=r.length)k=-1;
  u.innerHTML=r.map((x,n)=>`<li role="option" id="o${n}" aria-selected="${n===k}">${q?x.replace(q,'<mark>'+q+'</mark>'):x}</li>`).join('')||'<li role="option" aria-disabled="true">沒有符合的縣市</li>';
  if(k>=0){i.setAttribute('aria-activedescendant','o'+k);$('#o'+k).scrollIntoView({block:'nearest'})}};
const pick=n=>{if(r[n]){i.value=r[n];open(false)}};
i.oninput=()=>{k=-1;draw();open(true)};i.onclick=()=>{draw();open(true)};
i.onkeydown=e=>{if(e.key==='Escape')open(false);
  if(e.key==='Enter'&&k>=0){e.preventDefault();pick(k)}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(u.hidden){draw();open(true)}const n=r.length;if(n){k=e.key==='ArrowDown'?(k+1)%n:(k<=0?n:k)-1;draw()}}};
u.onpointerdown=e=>{e.preventDefault();const l=e.target.closest('li');if(l)pick([...u.children].indexOf(l))};
i.onblur=()=>open(false);
}});
U({id:'in-tags',c:'inp',n:'多標籤輸入',e:'Tag input',d:'打完按 Enter 變成一顆標籤，可以一顆顆移除。',y:['文章標籤、收件人、技能'],x:['只能從固定清單選，用多選核取方塊'],t:['重複的不要加兩次','每顆的移除鍵要唸得出名字','說明怎麼新增'],k:'Enter 新增；空白時按 Backspace 刪最後一顆',
h:`<label class="lb" for="tg">文章標籤</label><div class="tg"><ul></ul><input id="tg" aria-describedby="tgh"></div><p class="m" id="tgh">輸入後按 Enter</p><p class="sr" role="status"></p>`,
s:`.tg{display:flex;flex-wrap:wrap;gap:6px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);padding:6px}
.tg:focus-within{outline:3px solid var(--a);outline-offset:2px}
.tg ul{display:contents}
.tg li{display:flex;align-items:center;background:var(--b);border-radius:6px;padding-left:10px}
.tg li button{width:32px;height:32px;border:0;background:none;font-size:18px}
.tg input{flex:1;min-width:90px;min-height:32px;border:0;outline:0!important;background:none}`,
j:($,$$,root)=>{
let T=['設計','網站'];const i=$('#tg'),u=$('ul'),s=$('.sr');
const draw=()=>{u.textContent='';T.forEach((x,n)=>{const l=document.createElement('li'),b=document.createElement('button');l.textContent=x;b.textContent='×';b.type='button';b.setAttribute('aria-label','移除 '+x);b.onclick=()=>{T.splice(n,1);s.textContent='已移除 '+x;draw();i.focus()};l.append(b);u.append(l)})};
i.onkeydown=e=>{const v=i.value.trim();
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(v&&!T.includes(v)){T.push(v);s.textContent='已加入 '+v}i.value='';draw()}
  if(e.key==='Backspace'&&!i.value&&T.length){s.textContent='已移除 '+T.pop();draw()}};
draw();
}});
U({id:'in-checkbox',c:'inp',n:'核取方塊與全選',e:'Checkbox group',d:'可以選很多個；只選一部分時，全選會顯示橫線。',y:['篩選條件、批次選取'],x:['開了馬上生效的設定，用開關'],t:['整行都可以點，不只小方塊','用 fieldset 和 legend 說明這一組','部分選取用 indeterminate'],k:'空白鍵勾選',
h:`<fieldset><legend class="lb">要收到哪些通知</legend><label class="ck al"><input type="checkbox"> 全部</label><div class="sub">${['訂單進度','優惠活動','每月摘要'].map((x,i)=>`<label class="ck"><input type="checkbox"${i<1?' checked':''}> ${x}</label>`).join('')}</div></fieldset>`,
s:`.ck{display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer}
.ck input{width:20px;height:20px;accent-color:var(--a);margin:0}
.al{font-weight:600;border-bottom:1px solid var(--l)}
.sub{padding-left:30px}`,
j:($,$$,root)=>{
const a=$('.al input'),s=$$('.sub input');
const d=()=>{const n=s.filter(x=>x.checked).length;a.checked=n===s.length;a.indeterminate=n>0&&n<s.length};
a.onchange=()=>{s.forEach(x=>x.checked=a.checked);d()};s.forEach(x=>x.onchange=d);d();
}});
U({id:'in-radio-card',c:'inp',n:'單選卡片',e:'Radio cards',d:'選項需要說明時，把單選鈕放大成卡片。',y:['運送方式、方案、付款方式'],x:['選項只有幾個字，用一般單選鈕'],t:['底層還是真的 radio，鍵盤就能用','選中時框線變粗，不只變色','先選好最常見的'],k:'方向鍵切換選項',
h:`<fieldset class="col"><legend class="lb">運送方式</legend>${[['超商取貨','2–3 天到店','60 元'],['宅配到府','1–2 天送達','100 元'],['門市自取','今天 18:00 後','免運']].map((x,i)=>`<label class="rc"><input type="radio" name="sh"${i?'':' checked'}><span><b>${x[0]}</b><span class="m">${x[1]}</span></span><b>${x[2]}</b></label>`).join('')}</fieldset>`,
s:`.rc{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);cursor:pointer}
.rc span{flex:1;display:grid}
.rc input{width:20px;height:20px;accent-color:var(--a);margin:0}
.rc:has(:checked){box-shadow:inset 0 0 0 2px var(--a);border-color:var(--a);background:var(--b)}`});
U({id:'in-switch',c:'inp',n:'開關',e:'Switch',d:'像電燈開關，撥了馬上生效。',y:['設定頁的單一開關'],x:['要按「儲存」才生效的，用核取方塊'],t:['標籤寫被控制的東西，不寫「開啟／關閉」','狀態不能只靠顏色，圓點位置也會變','整行可點'],k:'空白鍵切換',
h:`<div class="col">${[['深夜勿擾','22:00 到 07:00 不響鈴',1],['已讀回條','對方看得到你讀了',0]].map((x,i)=>`<label class="sw"><span><b>${x[0]}</b><span class="m">${x[1]}</span></span><input type="checkbox" role="switch"${x[2]?' checked':''}></label>`).join('')}</div>`,
s:`.sw{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;cursor:pointer}
.sw>span{display:grid}
.sw input{appearance:none;flex:none;width:52px;height:30px;margin:0;border-radius:15px;background:var(--lc);position:relative;cursor:pointer;transition:background .15s}
.sw input::before{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .15s ease-out}
.sw input:checked{background:var(--a)}
.sw input:checked::before{transform:translateX(22px)}`});
U({id:'in-slider',c:'inp',n:'滑桿',e:'Slider',d:'抓個大概的時候最順手，旁邊要看得到數字。',y:['音量、亮度、預算範圍'],x:['需要精準數字，請給輸入框'],t:['數值即時顯示','已選的部分填色','兩端標最小和最大'],k:'方向鍵微調，Home／End 到兩端',
h:`<div class="hd"><label class="lb" for="rg">字體大小</label><output for="rg">18 px</output></div><input id="rg" type="range" min="12" max="32" value="18"><div class="hd m"><span>12</span><span>32</span></div><p class="pv">預覽文字</p>`,
s:`.hd{display:flex;justify-content:space-between}
.hd output{font-weight:700;font-variant-numeric:tabular-nums}
#rg{--v:30%;appearance:none;width:100%;height:32px;margin:0;background:linear-gradient(var(--a),var(--a)) 0 50%/var(--v) 6px no-repeat,linear-gradient(var(--l),var(--l)) 0 50%/100% 6px no-repeat;border-radius:4px}
#rg::-webkit-slider-thumb{appearance:none;width:26px;height:26px;border-radius:50%;background:var(--s);border:3px solid var(--a)}
#rg::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--s);border:3px solid var(--a)}
.pv{height:52px;overflow:hidden}`,
j:($,$$,root)=>{
const r=$('#rg');const d=()=>{r.style.setProperty('--v',(r.value-12)/20*100+'%');$('output').textContent=r.value+' px';$('.pv').style.fontSize=r.value+'px'};r.oninput=d;d();
}});
U({id:'in-range2',c:'inp',n:'雙向範圍滑桿',e:'Range slider',d:'兩個把手圈出最低和最高。',y:['價格區間、年份區間'],x:['手機上範圍很細時，改成兩個輸入框'],t:['兩個把手不能互相越過','各自有名字：最低、最高','旁邊顯示目前範圍'],k:'Tab 在兩個把手間移動，方向鍵調整',
h:`<div class="hd"><b id="pl">價格</b><output></output></div><div class="r2" role="group" aria-labelledby="pl"><input type="range" aria-label="最低價" min="0" max="3000" step="100" value="600"><input type="range" aria-label="最高價" min="0" max="3000" step="100" value="2100"></div>`,
s:`.hd{display:flex;justify-content:space-between}
.r2{--x:20%;--y:70%;position:relative;height:44px;background:linear-gradient(90deg,var(--l) var(--x),var(--a) var(--x) var(--y),var(--l) var(--y)) 0 50%/100% 6px no-repeat}
.r2 input{position:absolute;inset:0;width:100%;height:44px;margin:0;appearance:none;background:none;pointer-events:none}
.r2 input::-webkit-slider-thumb{appearance:none;pointer-events:auto;width:26px;height:26px;border-radius:50%;background:var(--s);border:3px solid var(--a);cursor:grab}
.r2 input::-moz-range-thumb{pointer-events:auto;width:20px;height:20px;border-radius:50%;background:var(--s);border:3px solid var(--a)}`,
j:($,$$,root)=>{
const [a,b]=$$('.r2 input'),w=$('.r2');
const d=()=>{w.style.setProperty('--x',a.value/30+'%');w.style.setProperty('--y',b.value/30+'%');$('output').textContent=`${(+a.value).toLocaleString()}–${(+b.value).toLocaleString()} 元`};
a.oninput=()=>{if(+a.value>b.value-100)a.value=b.value-100;d()};b.oninput=()=>{if(+b.value<+a.value+100)b.value=+a.value+100;d()};d();
}});
U({id:'in-date',c:'inp',n:'日期欄位',e:'Date input',d:'生日用打的，近期日期用選的。',y:['生日：三格分開填；預約：瀏覽器內建日期欄'],x:['用日曆選生日，要翻幾十年'],t:['三格的標籤寫年、月、日','inputmode="numeric" 叫出數字鍵盤','用 autocomplete="bday-…" 自動帶入'],
h:`<div class="col"><fieldset><legend class="lb">生日</legend><div class="dt"><label>年<input class="in" inputmode="numeric" maxlength="4" autocomplete="bday-year"></label><label>月<input class="in" inputmode="numeric" maxlength="2" autocomplete="bday-month"></label><label>日<input class="in" inputmode="numeric" maxlength="2" autocomplete="bday-day"></label></div></fieldset><div><label class="lb" for="dd">預約日期</label><input class="in" id="dd" type="date"></div></div>`,
s:`.dt{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;max-width:300px}
.dt label{font-size:15px}
#dd{max-width:300px}`});
U({id:'in-calendar',c:'inp',n:'日曆選擇器',e:'Date picker',d:'要看星期幾、要避開某些天的時候用。',y:['訂房、預約、請假'],x:['很久以前的日期'],t:['今天和選中的日子要分得出來','不能選的日子直接停用','月份標題要能被報讀'],k:'方向鍵移動一天或一週',
h:`<div class="cl card"><div class="hd"><button class="ib" aria-label="上個月">${I('left')}</button><b aria-live="polite"></b><button class="ib" aria-label="下個月">${I('right')}</button></div><div class="wk" aria-hidden="true">${[...'日一二三四五六'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ds"></div></div><p class="m st" role="status">請選日期</p>`,
s:`.cl{max-width:330px;padding:8px!important}
.hd{display:flex;align-items:center;justify-content:space-between}
.wk,.ds{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}
.wk{color:var(--m)}
.ds button{height:42px;padding:0;border:0;border-radius:var(--r);background:none;font-variant-numeric:tabular-nums}
.ds button:hover:enabled{background:var(--b)}
.ds .td{box-shadow:inset 0 0 0 1px var(--lc);font-weight:700}
.ds button[aria-pressed=true]{background:var(--a);color:var(--on)}
.ds button:disabled{color:var(--m);opacity:.55;text-decoration:line-through;cursor:not-allowed}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const now=new Date(),T=new Date(now.getFullYear(),now.getMonth(),now.getDate());let y=T.getFullYear(),m=T.getMonth(),sel=null;
const draw=()=>{$('b').textContent=`${y} 年 ${m+1} 月`;const f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
  $('.ds').innerHTML='<span></span>'.repeat(f)+Array.from({length:n},(_,i)=>{const d=new Date(y,m,i+1);return `<button data-d="${i+1}" aria-label="${m+1} 月 ${i+1} 日" class="${+d===+T?'td':''}" aria-pressed="${sel===+d}" ${d<T?'disabled':''}>${i+1}</button>`}).join('')};
const mv=k=>{const d=new Date(y,m+k,1);y=d.getFullYear();m=d.getMonth();draw()};
const [p,q]=$$('.hd button');p.onclick=()=>mv(-1);q.onclick=()=>mv(1);
$('.ds').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.d;sel=+new Date(y,m,n);draw();$(`[data-d="${n}"]`).focus();$('.st').textContent=`已選 ${y} 年 ${m+1} 月 ${n} 日`};
$('.ds').onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!k)return;e.preventDefault();const b=$(`[data-d="${+root.activeElement.dataset.d+k}"]`);if(b&&!b.disabled)b.focus()};
draw();
}});
U({id:'in-slots',c:'inp',n:'時段選擇',e:'Time slots',d:'把還能選的時間直接攤開，一次點完。',y:['預約看診、餐廳、面談'],x:['任意時間都可以，用時間欄位'],t:['額滿的留著並寫「額滿」，不要讓人以為漏掉','依上午、下午分組','選完在按鈕上重複一次時間'],k:'方向鍵切換時段',
h:`<fieldset><legend class="lb">選擇時段</legend>${[['上午',['09:00','10:00','11:00']],['下午',['14:00','15:00','16:00']]].map(g=>`<p class="m">${g[0]}</p><div class="sl">${g[1].map(t=>`<label><input type="radio" name="tm" value="${t}"${t==='10:00'||t==='15:00'?' disabled':''}><span>${t}${t==='10:00'||t==='15:00'?'<small>額滿</small>':''}</span></label>`).join('')}</div>`).join('')}</fieldset><button class="btn p" disabled>請先選時段</button>`,
s:`.sl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 12px}
.sl input{position:absolute;opacity:0}
.sl span{display:grid;place-content:center;text-align:center;min-height:52px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);cursor:pointer;line-height:1.3}
.sl small{font-size:13px}
.sl :checked+span{background:var(--a);color:var(--on);border-color:var(--a);font-weight:700}
.sl :focus-visible+span{outline:3px solid var(--a);outline-offset:2px}
.sl :disabled+span{border-style:dashed;color:var(--m);background:var(--b);cursor:not-allowed}`,
j:($,$$,root)=>{
$$('input').forEach(i=>i.onchange=()=>{const b=$('.btn');b.disabled=false;b.textContent='預約 '+i.value});
}});
U({id:'in-otp',c:'inp',n:'驗證碼輸入',e:'One-time code',d:'看起來六格，其實是一個欄位，貼上才不會壞。',y:['簡訊驗證、兩步驟登入'],x:['密碼或會員編號'],t:['autocomplete="one-time-code" 可自動帶入簡訊碼','一定要能貼上','重新寄送要有倒數，並說寄到哪裡'],
h:`<label class="lb" for="op">輸入 6 位數驗證碼</label><p class="m">已傳到 09xx-xxx-123</p><input id="op" class="op" inputmode="numeric" autocomplete="one-time-code" maxlength="6"><p class="m st" role="status">打滿 6 個數字會自動送出</p>`,
s:`.op{display:block;width:276px;max-width:100%;height:56px;margin:10px 0;padding:0 0 0 15px;border:0;border-radius:var(--r);letter-spacing:30.500px;font:700 26px/56px "Cascadia Mono",Consolas,"Courier New",monospace!important;background:repeating-linear-gradient(90deg,var(--s) 0 40px,transparent 40px 46px);box-shadow:inset 0 -3px var(--lc);overflow:hidden}`,
j:($,$$,root)=>{
const i=$('#op');i.oninput=()=>{i.value=i.value.replace(/\D/g,'');$('.st').textContent=i.value.length===6?'驗證中…':`還差 ${6-i.value.length} 個數字`};
}});
U({id:'in-upload',c:'inp',n:'檔案上傳',e:'File dropzone',d:'可以拖，也可以按；上傳前先講清楚限制。',y:['附件、相片、作業'],x:['只收一張小圖，用簡單按鈕就好'],t:['拖曳之外一定要有按鈕','格式和大小限制寫在框裡','每個檔案可以單獨移除'],k:'Enter 或空白鍵開啟選檔',
h:`<label class="dz"><input type="file" multiple class="sr" accept="image/*,.pdf">${I('up2',28)}<b>選擇檔案，或拖到這裡</b><span class="m">JPG、PNG、PDF，每個 5 MB 以內</span></label><ul class="fl" aria-live="polite"></ul>`,
s:`.dz{display:grid;justify-items:center;gap:4px;padding:24px 16px;border:2px dashed var(--lc);border-radius:var(--r);background:var(--s);text-align:center;cursor:pointer}
.dz.ov{border-color:var(--a);background:var(--b)}
.dz:focus-within{outline:3px solid var(--a);outline-offset:2px}
.dz .i{color:var(--a)}
.fl li{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--l)}
.fl span{flex:1;overflow-wrap:anywhere}
.fl .er{color:var(--no)}`,
j:($,$$,root)=>{
const z=$('.dz'),u=$('.fl'),i=$('input');
const add=fs=>[...fs].forEach(f=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button'),bad=f.size>5e6||!/^image\/|pdf$/.test(f.type);
  s.textContent=f.name+(bad?'：格式不符或超過 5 MB':`（${Math.max(1,Math.round(f.size/1024))} KB）`);s.className=bad?'er':'';b.className='ib';b.textContent='×';b.setAttribute('aria-label','移除 '+f.name);b.onclick=()=>{l.remove();i.focus()};l.append(s,b);u.append(l)});
i.onchange=()=>{add(i.files);i.value=''};
z.ondragover=e=>{e.preventDefault();z.classList.add('ov')};z.ondragleave=()=>z.classList.remove('ov');
z.ondrop=e=>{e.preventDefault();z.classList.remove('ov');add(e.dataTransfer.files)};
}});
U({id:'in-color',c:'inp',n:'顏色選擇',e:'Color picker',d:'先給配好的色票，需要時再自己調。',y:['標籤顏色、主題設定'],x:['顏色有固定意義時，直接給名稱'],t:['每個色票要有名字，不能只有顏色','選中的加上打勾','同時顯示色碼，可以複製'],k:'方向鍵切換色票',
h:`<fieldset><legend class="lb">標籤顏色</legend><div class="sw">${[['磚紅','#b3392b'],['橘','#b35309'],['松綠','#1f7a4d'],['天藍','#1f6fb8'],['紫','#7a3fb0']].map((x,i)=>`<label title="${x[0]}"><input type="radio" name="cl" value="${x[1]}" aria-label="${x[0]}"${i==3?' checked':''}><span style="background:${x[1]}">${I('check')}</span></label>`).join('')}<label class="cu">自訂<input type="color" value="#1f6fb8"></label></div></fieldset><p><span class="tg">工作</span> <code></code></p>`,
s:`.sw{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.sw [type=radio]{position:absolute;opacity:0}
.sw span{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:#fff;cursor:pointer}
.sw svg{opacity:0}
.sw :checked+span svg{opacity:1}
.sw :focus-visible+span{outline:3px solid var(--f);outline-offset:2px}
.cu{display:flex;align-items:center;gap:6px}
.cu input{width:44px;height:44px;padding:2px;border:1px solid var(--lc);border-radius:8px;background:none}
.tg{padding:4px 12px;border-radius:var(--r);color:#fff}`,
j:($,$$,root)=>{
const set=v=>{const n=[1,3,5].map(k=>parseInt(v.substr(k,2),16)),t=$('.tg');t.style.background=v;t.style.color=n[0]*.3+n[1]*.59+n[2]*.11>150?'#111':'#fff';$('code').textContent=v};
$$('[type=radio]').forEach(r=>r.onchange=()=>set(r.value));$('[type=color]').oninput=e=>{$$('[type=radio]').forEach(r=>r.checked=false);set(e.target.value)};set('#1f6fb8');
}});
U({id:'in-rating',c:'inp',n:'星級評分',e:'Star rating',d:'五顆星其實是五個單選鈕。',y:['商品評價、滿意度'],x:['只想知道喜不喜歡，用讚就好'],t:['旁邊用文字說明這是幾分','滑過先預覽，點了才算','只顯示分數時，用文字寫「4.2 分，共 5 分」'],k:'方向鍵加減星數',
h:`<fieldset><legend class="lb">這次體驗如何</legend><div class="rt">${[1,2,3,4,5].map(i=>`<label><input type="radio" name="rt" value="${i}" aria-label="${i} 顆星"${i==4?' checked':''}>${I('star',32)}</label>`).join('')}</div></fieldset><p class="m tx" role="status"></p>`,
s:`.rt{display:inline-flex}
.rt label{padding:6px;cursor:pointer;color:var(--lc)}
.rt input{position:absolute;opacity:0}
.rt label:has(:checked),.rt label:has(~label :checked){color:var(--a)}
.rt label:has(:checked) path,.rt label:has(~label :checked) path{fill:currentColor}
.rt:hover label{color:var(--a)}
.rt:hover label path{fill:currentColor}
.rt label:hover~label{color:var(--lc)}
.rt label:hover~label path{fill:none}
.rt label:focus-within{outline:3px solid var(--a);border-radius:8px}`,
j:($,$$,root)=>{
const T=['','很不滿意','不太滿意','普通','滿意','非常滿意'];const d=()=>{const v=$(':checked').value;$('.tx').textContent=`${v} 分，${T[v]}`};$$('input').forEach(i=>i.onchange=d);d();
}});
