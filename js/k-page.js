// 整頁範例（店名、人名、數字皆為虛構）
U({id:'pg-landing',c:'page',n:'活動首頁',e:'Landing page',d:'主視覺、三個理由、評語、最後再邀請一次。',y:['課程、活動、單一產品'],x:['要展示很多種商品'],t:['一頁只有一個目標','第一屏就看得到主按鈕','主按鈕的字從頭到尾一樣'],
h:`<header class="n"><b>山海陶藝</b><a class="btn" href="#">報名體驗</a></header><section class="h"><div><h1>兩小時，<br>捏一個自己的杯子</h1><p>第一次玩陶也沒關係，老師一對四帶你做。</p><a class="btn p" href="#">報名體驗</a><p class="m">每人 980 元，含燒製</p></div><svg viewBox="0 0 320 260" aria-hidden="true"><path fill="var(--b)" d="M0 0h320v260H0z"/><path fill="var(--l)" d="M0 196h320v64H0z"/><ellipse cx="160" cy="214" rx="104" ry="16" fill="var(--lc)" opacity=".5"/><path d="M222 104c52-12 60 62 0 66" fill="none" stroke="var(--a)" stroke-width="16"/><path d="M88 74h144l-14 128q-58 18-116 0z" fill="var(--a)"/><path d="M190 74h42l-14 128q-14 5-28 7z" opacity=".2"/><ellipse cx="160" cy="74" rx="72" ry="16" fill="var(--f)"/><path d="M96 120q64 22 130 0M100 146q60 20 122 0" stroke="var(--s)" stroke-width="5" fill="none"/></svg></section><section class="t">${[['不用帶東西','圍裙和工具都有'],['做壞免費重來','老師會幫你救'],['四週後取件','也可以寄到家']].map(x=>`<div><h2>${x[0]}</h2><p class="m">${x[1]}</p></div>`).join('')}</section><section class="c"><h2>這個週末還有 6 個位子</h2><a class="btn" href="#">報名體驗</a></section>`,
s:`.u{container-type:inline-size;background:var(--s)}
.n{display:flex;justify-content:space-between;align-items:center;padding:12px 24px;border-bottom:1px solid var(--l)}
.n b{font-size:20px}
.h{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;padding:28px 24px}
.h h1{font-size:clamp(30px,6cqw,52px);line-height:1.2}
.h p{margin:14px 0!important}
.h svg{width:100%;border-radius:20px}
.t{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:28px 24px;border-top:1px solid var(--l)}
.t h2{font-size:20px}
.c{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center;padding:30px 24px;background:var(--a);color:var(--on)}
@container (max-width:600px){.h,.t{grid-template-columns:1fr}.h svg{order:-1}}`});
U({id:'pg-dashboard',c:'page',n:'儀表板',e:'Dashboard',d:'先三個數字，再一張圖，最後是要處理的事。',y:['每天要看狀況的人'],x:['一個月看一次的報表'],t:['最重要的放左上','圖表標題直接寫結論','清單列出「現在要做的」'],
h:`<div class="db"><nav aria-label="主選單"><b>小店管家</b>${[['home','今天',1],['list','訂單'],['user','顧客'],['gear','設定']].map(x=>`<a href="#"${x[2]?' aria-current="page"':''}>${I(x[0])}<span>${x[1]}</span></a>`).join('')}</nav><main><h1>今天比上週三忙</h1><div class="s">${[['營業額','18,420 元'],['來客','164 人'],['平均消費','112 元']].map(x=>`<div class="card"><p class="m">${x[0]}</p><b>${x[1]}</b></div>`).join('')}</div><div class="g"><section class="card"><h2>中午 12 點賣最多</h2><div class="br" role="img" aria-label="每小時營業額，12 點最高">${[20,35,48,100,82,40,30,56,62].map((v,i)=>`<i class="${v==100?'x':''}" style="height:${v}%"></i>`).join('')}</div><div class="ax m"><span>9 時</span><span>13 時</span><span>17 時</span></div></section><section class="card"><h2>要處理</h2><ul>${['牛奶剩 3 瓶','2 筆退款待確認','明天班表缺 1 人'].map(x=>`<li>${x}${I('right',18)}</li>`).join('')}</ul></section></div></main></div>`,
s:`.u{container-type:inline-size}
.db{display:grid;grid-template-columns:170px 1fr;background:var(--b);min-height:480px}
.db nav{background:var(--s);border-right:1px solid var(--l);padding:16px 10px}
.db nav b{display:block;padding:0 10px 16px;font-size:18px}
.db nav a{display:flex;gap:10px;align-items:center;height:44px;padding:0 10px;border-radius:var(--r);color:var(--f);text-decoration:none}
.db nav [aria-current]{background:var(--a);color:var(--on);font-weight:700}
main{padding:20px}
h1{font-size:26px;margin-bottom:14px!important}
h2{font-size:18px;margin-bottom:10px!important}
.s{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.s b{font-size:24px;font-variant-numeric:tabular-nums}
.g{display:grid;grid-template-columns:2fr 1fr;gap:12px;margin-top:12px}
.br{display:flex;align-items:flex-end;gap:6px;height:170px;border-bottom:2px solid var(--lc)}
.br i{flex:1;background:var(--lc);border-radius:4px 4px 0 0}
.br .x{background:var(--a)}
.ax{display:flex;justify-content:space-between}
.g li{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:12px 0;border-top:1px solid var(--l)}
@container (max-width:640px){.db{grid-template-columns:1fr}.db nav{display:flex;overflow-x:auto;border:0;border-bottom:1px solid var(--l);padding:8px}.db nav b{display:none}.db nav a{flex:none}.s,.g{grid-template-columns:1fr}}`});
U({id:'pg-login',c:'page',n:'登入頁',e:'Login page',d:'一邊表單，一邊品牌氣氛。',y:['會員系統'],x:['在這裡放廣告'],t:['欄位只有兩個','手機上圖案縮成上方一條','註冊連結放在表單下面'],
h:`<div class="lg"><form><b class="lo">慢讀書房</b><h1>歡迎回來</h1><label class="lb" for="pu">電子郵件</label><input class="in" id="pu" type="email" autocomplete="username"><label class="lb" for="pp">密碼</label><input class="in" id="pp" type="password" autocomplete="current-password"><button class="btn p">登入</button><p><a href="#">忘記密碼</a>　<a href="#">註冊新帳號</a></p></form><svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="var(--a)" d="M0 0h400v520H0z"/><path fill="var(--on)" opacity=".14" d="M60 60h280v210H60z"/><circle cx="270" cy="130" r="34" fill="var(--on)" opacity=".85"/><path d="M60 270V214q70-50 140-10t140-6v72z" fill="var(--on)" opacity=".3"/><path fill="var(--f)" d="M0 400h400v120H0z"/>${[[60,150,'s'],[92,120,'b'],[124,165,'l'],[160,135,'s'],[196,155,'b']].map(x=>`<path fill="var(--${x[2]})" d="M${x[0]} ${400-x[1]*.7}h28V400h-28z"/>`).join('')}<path fill="var(--s)" d="M270 340h70l-8 60h-54z"/><path d="M340 352c26-2 26 30-4 30" fill="none" stroke="var(--s)" stroke-width="8"/><path d="M292 326c-8-14 8-18 0-34M316 326c-8-14 8-18 0-34" stroke="var(--on)" stroke-width="4" fill="none" opacity=".7"/></svg></div>`,
s:`.u{container-type:inline-size}
.lg{display:grid;grid-template-columns:1fr 1fr;min-height:480px;background:var(--s)}
.lg form{align-self:center;display:grid;padding:28px;max-width:400px;width:100%;margin:auto}
.lo{color:var(--a)}
.lg h1{font-size:32px;margin:4px 0 18px}
.lg .in{margin-bottom:16px}
.lg .btn{margin:4px 0 14px}
.lg svg{width:100%;height:100%}
@container (max-width:600px){.lg{grid-template-columns:1fr}.lg svg{height:150px;order:-1}}`});
U({id:'pg-product',c:'page',n:'商品頁',e:'Product page',d:'大圖、價格、選項、購買鈕，都在第一屏。',y:['網路商店'],x:['需要客製報價的服務'],t:['運費和到貨時間寫在按鈕旁','沒貨的選項留著並標示','評價放在看得到的地方'],
h:`<div class="pd"><svg viewBox="0 0 320 320" aria-hidden="true"><path fill="var(--b)" d="M0 0h320v320H0z"/><ellipse cx="160" cy="272" rx="100" ry="14" fill="var(--l)"/><path class="bg" d="M84 116q76-34 152 0l12 146q-88 22-176 0z"/><path d="M200 104q22 4 36 12l12 146q-14 4-30 6z" opacity=".18"/><path d="M116 116c0-86 88-86 88 0" fill="none" stroke="var(--f)" stroke-width="10"/><rect x="112" y="176" width="96" height="60" rx="8" fill="none" stroke="var(--s)" stroke-width="4"/></svg><div><h1>週末帆布包</h1><p class="m">4.7 分，183 則評價</p><p class="pr">890 元</p><fieldset><legend class="lb">顏色：<span class="cn">磚紅</span></legend><div class="cs">${[['磚紅','#b3472f'],['墨綠','#2f5a47'],['深藍','#2b4270']].map((x,i)=>`<label><input type="radio" name="pc" value="${x[1]}" data-n="${x[0]}" aria-label="${x[0]}"${i?'':' checked'}><span style="background:${x[1]}"></span></label>`).join('')}</div></fieldset><button class="btn p">加入購物車</button><p class="m" role="status">現貨，明天寄出，滿千免運</p></div></div>`,
s:`.u{container-type:inline-size}
.pd{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;padding:24px;background:var(--s)}
.pd>svg{width:100%;border-radius:16px}
.bg{fill:var(--c,#b3472f);transition:fill .2s}
.pd h1{font-size:32px;line-height:1.3}
.pr{font-size:28px;font-weight:800;margin:8px 0 14px!important}
.cs{display:flex;gap:12px;margin-bottom:18px}
.cs input{position:absolute;opacity:0}
.cs span{display:block;width:44px;height:44px;border-radius:50%;cursor:pointer;border:3px solid var(--s);box-shadow:0 0 0 1px var(--lc)}
.cs :checked+span{box-shadow:0 0 0 3px var(--f)}
.cs :focus-visible+span{outline:3px solid var(--a);outline-offset:5px}
.pd .btn{width:100%;margin-bottom:8px}
@container (max-width:560px){.pd{grid-template-columns:1fr}}`,
j:($,$$,root)=>{$$('.cs input').forEach(i=>i.onchange=()=>{$('.bg').style.setProperty('--c',i.value);$('.cn').textContent=i.dataset.n});$('.btn').onclick=()=>$('[role=status]').textContent=`已放入購物車：${$('.cn').textContent}`}});
U({id:'pg-article',c:'page',n:'文章頁',e:'Article page',d:'標題、摘要、舒服的行寬，旁邊放目錄。',y:['部落格、新聞、教學'],x:['內容只有兩三句'],t:['內文一行約 35 個中文字','標題下寫日期和閱讀時間','目錄在窄畫面移到文章上方'],
h:`<article class="ap"><header><p class="m">生活　12 月 20 日　讀 4 分鐘</p><h1>陽台種菜，從一盆九層塔開始</h1><p class="sm">日照半天、排水要好、摸到土乾再澆，三件事顧好就會活。</p></header><nav aria-label="目錄"><b>這篇有</b><a href="#">選盆器</a><a href="#">放哪裡</a><a href="#">什麼時候澆水</a></nav><div class="tx"><h2>選盆器</h2><p>底部要有洞，水才流得出去。盆子太小土很快就乾，直徑 20 公分左右最好照顧。</p>${PIC('#fbe7bd','#7d9f55','#4d6a34')}<h2>放哪裡</h2><p>找一個每天曬得到半天太陽的位置。葉子變得又細又長，通常就是光不夠。</p></div></article>`,
s:`.u{container-type:inline-size}
.ap{display:grid;grid-template-columns:minmax(0,34em) 170px;gap:10px 40px;justify-content:center;padding:32px 24px;background:var(--s);line-height:1.85}
.ap header{grid-column:1/-1}
.ap h1{font-size:clamp(28px,5cqw,42px);line-height:1.3;text-wrap:balance}
.sm{font-size:19px;margin:12px 0 18px!important}
.tx{grid-column:1;grid-row:2}
.tx svg{display:block;width:100%;aspect-ratio:2;border-radius:var(--r);margin:22px 0}
.tx h2{font-size:23px;margin:10px 0 6px!important}
.ap nav{grid-column:2;grid-row:2;border-left:3px solid var(--l);padding-left:16px;align-self:start}
.ap nav a{display:block;padding:4px 0}
@container (max-width:640px){.ap{grid-template-columns:1fr}.ap nav{grid-column:1;grid-row:2}.tx{grid-row:3}}`});
U({id:'pg-settings',c:'page',n:'設定頁',e:'Settings page',d:'左邊分類、右邊一項一行，改了就存。',y:['帳號、偏好、權限'],x:['把每天要用的功能藏在這裡'],t:['每項寫清楚開了會怎樣','危險的放最下面、分開來','存好了要說一聲'],
h:`<div class="st"><nav aria-label="設定分類">${['一般','通知','隱私','帳號'].map((x,i)=>`<a href="#"${i==1?' aria-current="page"':''}>${x}</a>`).join('')}</nav><main><h1>通知</h1>${[['新訂單','有人下單就通知',1],['每日摘要','每天早上 8 點一封信',1],['功能更新','大約每月一次',0]].map(x=>`<label><span><b>${x[0]}</b><span class="m">${x[1]}</span></span><input type="checkbox" role="switch"${x[2]?' checked':''}></label>`).join('')}<label><span><b>安靜時段</b><span class="m">這段時間不通知</span></span><select class="in" style="width:auto"><option>22:00–07:00</option><option>不設定</option></select></label><p class="ok" role="status"></p><section><b>停用所有通知</b><button class="btn">全部關閉</button></section></main></div>`,
s:`.u{container-type:inline-size}
.st{display:grid;grid-template-columns:150px 1fr;background:var(--s);min-height:440px}
.st nav{padding:20px 10px;border-right:1px solid var(--l)}
.st nav a{display:block;padding:10px 14px;border-radius:var(--r);color:var(--f);text-decoration:none}
.st [aria-current]{background:var(--b);font-weight:700;color:var(--a)!important}
main{padding:24px}
h1{font-size:28px;margin-bottom:8px!important}
label{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--l);cursor:pointer}
label>span{display:grid}
label .in{width:auto}
input{width:22px;height:22px;accent-color:var(--a)}
.ok{min-height:34px;padding-top:8px!important;color:var(--ok)}
section{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-top:14px;padding:16px;border:1px solid var(--no);border-radius:var(--r)}
@container (max-width:560px){.st{grid-template-columns:1fr}.st nav{display:flex;overflow-x:auto;padding:8px;border:0;border-bottom:1px solid var(--l)}.st nav a{flex:none}}`,
j:($,$$,root)=>{const s=()=>{$('.ok').textContent='已儲存'};$$('input,select').forEach(i=>i.onchange=s);$('section .btn').onclick=()=>{$$('input').forEach(i=>i.checked=false);s()}}});
U({id:'pg-booking',c:'page',n:'預約頁',e:'Booking page',d:'左邊選，右邊即時顯示選了什麼、多少錢。',y:['診所、美髮、場地'],x:['需要先溝通才能報價'],t:['摘要一直看得到','還沒選完，按鈕說明缺什麼','取消規則寫在送出前'],
h:`<div class="bk"><div><h1>預約剪髮</h1><fieldset><legend class="lb">服務</legend>${[['剪髮','600'],['剪髮加洗髮','800'],['染髮','2200']].map((x,i)=>`<label><input type="radio" name="bs" value="${x[1]}" data-n="${x[0]}"${i?'':' checked'}><span>${x[0]}<b>${(+x[1]).toLocaleString()} 元</b></span></label>`).join('')}</fieldset><fieldset><legend class="lb">時間（週六）</legend><div class="tm">${['10:00','11:30','14:00','15:30'].map(x=>`<label><input type="radio" name="bt" value="${x}"><span>${x}</span></label>`).join('')}</div></fieldset></div><aside><h2>你的預約</h2><p class="a"></p><p class="b m"></p><p class="t"></p><button class="btn p" disabled>先選時間</button><p class="m">前一天都可以免費取消</p></aside></div>`,
s:`.u{container-type:inline-size}
.bk{display:grid;grid-template-columns:1.6fr 1fr;gap:28px;padding:24px;background:var(--s);align-items:start}
.bk h1{font-size:30px;margin-bottom:12px}
.bk fieldset{margin-bottom:18px}
.bk input{position:absolute;opacity:0}
.bk label span{display:flex;justify-content:space-between;padding:12px 14px;margin-bottom:8px;border:1px solid var(--lc);border-radius:var(--r);cursor:pointer}
.bk :checked+span{border-color:var(--a);box-shadow:inset 0 0 0 1px var(--a);background:var(--b)}
.bk :focus-visible+span{outline:3px solid var(--a);outline-offset:2px}
.tm{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.tm span{justify-content:center!important;padding:12px 4px!important}
aside{padding:20px;border-radius:var(--r);background:var(--b);display:grid;gap:6px}
.t{font-size:28px;font-weight:800}
@container (max-width:600px){.bk{grid-template-columns:1fr}.tm{grid-template-columns:1fr 1fr}}`,
j:($,$$,root)=>{const d=()=>{const s=$('[name=bs]:checked'),t=$('[name=bt]:checked');$('.a').textContent=s.dataset.n;$('.b').textContent=t?`週六 ${t.value}`:'還沒選時間';$('.t').textContent=(+s.value).toLocaleString()+' 元';const b=$('aside .btn');b.disabled=!t;b.textContent=t?'確認預約':'先選時間'};$$('input').forEach(i=>i.onchange=d);$('aside .btn').onclick=()=>$('aside .btn').textContent='預約完成';d()}});
U({id:'pg-portfolio',c:'page',n:'作品集',e:'Portfolio',d:'字很少、圖很大，讓作品自己說。',y:['設計、攝影、插畫、學生作品'],x:['每件都放，沒有挑過'],t:['挑 4–8 件最好的','每件寫你負責什麼','聯絡方式一直看得到'],
h:`<div class="pf"><header><h1>許小滿</h1><p>插畫與繪本。目前在台南，接受 2027 年春季後的合作。</p><a href="#">hello@example.com</a></header><div class="w">${[['《海的抽屜》繪本','#f6cf8e','#2f7d8c','#173f52'],['市場地圖','#f2a489','#8f3b3a','#4a1f2b'],['夜貓子月曆','#c9c2ea','#4d4a86','#25234f'],['山裡的郵差','#cfe0b4','#58803f','#2b4a2a']].map(x=>`<a href="#">${PIC(x[1],x[2],x[3])}<span>${x[0]}</span></a>`).join('')}</div></div>`,
s:`.u{container-type:inline-size}
.pf{padding:28px 24px;background:var(--s)}
.pf header{display:grid;grid-template-columns:1.2fr 1fr;gap:4px 24px;align-items:end;margin-bottom:26px}
.pf h1{font-size:clamp(44px,11cqw,92px);line-height:1;grid-row:span 2}
.w{display:grid;grid-template-columns:3fr 2fr;gap:16px}
.w a{display:flex;flex-direction:column;color:var(--f);text-decoration:none}
.w svg{display:block;width:100%;height:210px}
.w span{padding:8px 0}
.w a:hover span{text-decoration:underline}
.w a:nth-child(3){order:1}
@container (max-width:560px){.pf header,.w{grid-template-columns:1fr}.pf h1{grid-row:auto}}`});
U({id:'pg-restaurant',c:'page',n:'餐廳頁',e:'Restaurant page',d:'菜單、時間、地址、訂位，四件事一頁解決。',y:['餐廳、咖啡店、小店'],x:['菜單只放一張掃描圖'],t:['營業時間放在上半部','菜單用文字，手機才看得清楚','電話和訂位鈕固定好找'],
h:`<div class="rs"><header><svg viewBox="0 0 300 200" aria-hidden="true"><path fill="var(--a)" d="M0 0h300v200H0z"/><ellipse cx="150" cy="156" rx="110" ry="16" fill="var(--f)" opacity=".35"/><path d="M52 92h196c0 46-40 68-98 68S52 138 52 92z" fill="var(--s)"/><path d="M190 158c34-8 58-30 58-66h-26c0 30-12 52-32 66z" fill="var(--l)"/><ellipse cx="150" cy="92" rx="98" ry="22" fill="var(--b)"/><ellipse cx="150" cy="93" rx="84" ry="16" fill="#c98a3b"/><path d="M90 92q15-10 30 0t30 0 30 0 30 0M100 99q15-9 30 0t30 0 30 0" fill="none" stroke="#ffe6b0" stroke-width="4"/><ellipse cx="180" cy="88" rx="18" ry="8" fill="#fff"/><ellipse cx="180" cy="87" rx="8" ry="4" fill="#f2a12e"/><path d="M120 60c-10-14 10-20 0-36M150 56c-10-14 10-20 0-36M180 60c-10-14 10-20 0-36" fill="none" stroke="var(--on)" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg><div><h1>巷尾麵店</h1><p>每天 11:00–20:00，週二休息</p><p>台南市中西區示範路 12 號</p><div class="row"><a class="btn p" href="#">訂位</a><a class="btn" href="#">06-555-0188</a></div></div></header><section><h2>菜單</h2><dl>${[['招牌乾麵','手工麵、油蔥、肉燥','70'],['清燉牛肉麵','燉四小時','180'],['燙青菜','看當天市場有什麼','40'],['滷味拼盤','兩人份','120']].map(x=>`<div><dt>${x[0]}<span class="m">${x[1]}</span></dt><dd>${x[2]}</dd></div>`).join('')}</dl></section></div>`,
s:`.u{container-type:inline-size}
.rs{background:var(--s)}
.rs header{display:grid;grid-template-columns:1fr 1fr;background:var(--b)}
.rs header svg{display:block;width:100%;height:100%;min-height:200px}
.rs header>div{padding:26px;align-self:center}
.rs h1{font-size:clamp(32px,6cqw,48px);line-height:1.2;margin-bottom:8px}
.rs .row{margin-top:16px}
.rs section{padding:26px}
.rs h2{font-size:24px;margin-bottom:6px}
dl{display:grid;grid-template-columns:1fr 1fr;gap:0 40px}
dl div{display:flex;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px dashed var(--lc)}
dt{font-weight:700;display:grid}
dt span{font-weight:400}
dd{font-weight:700}
@container (max-width:600px){.rs header,dl{grid-template-columns:1fr}}`});
U({id:'pg-search',c:'page',n:'搜尋結果頁',e:'Search results',d:'左邊條件、右邊結果，改條件馬上更新。',y:['租屋、商品、課程'],x:['總共不到十筆'],t:['筆數和排序放在結果上方','條件要能一次清除','手機把條件收進按鈕'],
h:`<div class="sr2"><aside><details open><summary class="btn">篩選條件</summary><fieldset><legend class="lb">類型</legend>${['手作','運動','語言'].map(x=>`<label><input type="checkbox" value="${x}"> ${x}</label>`).join('')}</fieldset><button class="btn t">清除條件</button></details></aside><main><div class="tp"><p role="status"></p><select class="in" aria-label="排序"><option value="1">價格低到高</option><option value="-1">價格高到低</option></select></div><ul></ul></main></div>`,
s:`.u{container-type:inline-size}
.sr2{display:grid;grid-template-columns:180px 1fr;gap:24px;padding:24px;background:var(--s);min-height:420px;align-items:start}
summary{width:100%;margin-bottom:12px}
label{display:flex;align-items:center;gap:10px;min-height:42px}
label input{width:20px;height:20px;accent-color:var(--a)}
.tp{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.tp .in{width:auto}
main li{display:flex;justify-content:space-between;gap:16px;padding:16px 0;border-top:1px solid var(--l)}
main li a{font-size:19px;font-weight:700}
main li b{white-space:nowrap}
@container (max-width:560px){.sr2{grid-template-columns:1fr;gap:8px}}`,
j:($,$$,root)=>{
const D=[['皮件入門','手作','中山區，週六下午',1200],['晨間瑜伽','運動','大安區，平日 7:00',300],['日語五十音','語言','線上，八堂',2400],['木湯匙一日課','手作','北投區，週日',1500],['抱石體驗','運動','內湖區，每天',650]];
const d=()=>{const t=$$('label input:checked').map(i=>i.value),r=D.filter(x=>!t.length||t.includes(x[1])).sort((a,b)=>(a[3]-b[3])*$('select').value);$('[role=status]').textContent=`${r.length} 堂課`;$('main ul').innerHTML=r.map(x=>`<li><div><a href="#">${x[0]}</a><p class="m">${x[1]}，${x[2]}</p></div><b>${x[3].toLocaleString()} 元</b></li>`).join('')};
$$('input,select').forEach(i=>i.onchange=d);$('.t').onclick=()=>{$$('input').forEach(i=>i.checked=false);d()};d();
}});
U({id:'pg-chat',c:'page',n:'聊天介面',e:'Chat interface',d:'自己在右、對方在左，輸入框固定在下面。',y:['客服、AI 助理、私訊'],x:['一次性的聯絡，用表單'],t:['新訊息進來自動捲到底，但正在往上看時不要拉走','用 role="log" 讓報讀器唸新訊息','等待時顯示對方正在輸入'],
h:`<div class="ch"><header><b>花店小幫手</b><span class="m">自動回覆，非真人</span></header><div class="lg" role="log" aria-label="對話" tabindex="0"><p>你好，想找什麼場合的花？</p><p class="me">朋友畢業</p><p>向日葵很適合，花束 680 元起。想要今天拿嗎？</p></div><div class="qk">${['今天拿','改天拿','看照片'].map(x=>`<button>${x}</button>`).join('')}</div><form><input class="in" aria-label="訊息" placeholder="輸入訊息"><button class="btn p">送出</button></form></div>`,
s:`.ch{display:flex;flex-direction:column;height:480px;max-width:520px;margin:auto;background:var(--s);border:1px solid var(--l)}
.ch header{display:grid;padding:14px 18px;border-bottom:1px solid var(--l)}
.lg{flex:1;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:18px;background:var(--b)}
.lg p{align-self:flex-start;max-width:78%;padding:10px 14px;border-radius:4px 16px 16px 16px;background:var(--s);border:1px solid var(--l);overflow-wrap:anywhere}
.lg .me{align-self:flex-end;border-radius:16px 4px 16px 16px;background:var(--a);color:var(--on);border:0}
.qk{display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px 0}
.qk button{min-height:40px;padding:0 14px;border:1px solid var(--a);border-radius:20px;background:none;color:var(--a)}
.ch form{display:flex;gap:8px;padding:12px 14px}`,
j:($,$$,root)=>{
const L=$('.lg'),i=$('.in');const add=(t,m)=>{const near=L.scrollHeight-L.scrollTop-L.clientHeight<80,p=document.createElement('p');p.textContent=t;if(m)p.className='me';L.append(p);if(m||near)L.scrollTop=L.scrollHeight;return p};
const say=t=>{if(!t.trim())return;add(t.trim(),true);const w=add('正在輸入…');setTimeout(()=>{w.textContent=`收到「${t.trim()}」，我幫你記下來了。`},900)};
$('form').onsubmit=e=>{e.preventDefault();say(i.value);i.value=''};$$('.qk button').forEach(b=>b.onclick=()=>say(b.textContent));
}});
U({id:'pg-checkout',c:'page',n:'結帳頁',e:'Checkout',d:'拿掉多餘的導覽，只剩填資料和看總額。',y:['網路商店最後一步'],x:['強迫先註冊會員'],t:['可以不註冊直接買','運費一開始就算進來','按鈕寫出金額'],
h:`<div class="ck"><form class="col"><h1>結帳</h1><div><label class="lb" for="kn">收件人</label><input class="in" id="kn" autocomplete="name"></div><div><label class="lb" for="kt">手機</label><input class="in" id="kt" type="tel" autocomplete="tel"></div><div><label class="lb" for="ka">地址</label><input class="in" id="ka" autocomplete="street-address"></div><fieldset><legend class="lb">付款方式</legend>${['信用卡','貨到付款','超商付款'].map((x,i)=>`<label class="py"><input type="radio" name="py"${i?'':' checked'}> ${x}</label>`).join('')}</fieldset><button class="btn p">付款 1,020 元</button><p class="m" role="status">付款前都可以改</p></form><aside><h2>訂單</h2><dl><div><dt>週末帆布包 × 1</dt><dd>890</dd></div><div><dt>明信片 × 1</dt><dd>50</dd></div><div><dt>運費</dt><dd>80</dd></div><div class="to"><dt>總共</dt><dd>1,020 元</dd></div></dl></aside></div>`,
s:`.u{container-type:inline-size}
.ck{display:grid;grid-template-columns:1.4fr 1fr;background:var(--s)}
.ck form{padding:26px;gap:16px}
.ck h1{font-size:30px}
.ck aside{padding:26px;background:var(--b)}
.py{display:flex;align-items:center;gap:10px;min-height:44px}
.py input{width:20px;height:20px;accent-color:var(--a)}
dl div{display:flex;justify-content:space-between;padding:10px 0}
.to{border-top:2px solid var(--f);font-size:20px;font-weight:800;margin-top:8px}
@container (max-width:600px){.ck{grid-template-columns:1fr}.ck aside{order:-1}}`,j:($,$$,root)=>{$('form').onsubmit=e=>{e.preventDefault();$('[role=status]').textContent='示範頁面，沒有真的付款'}}});
