// 網頁區塊
U({id:'bk-hero-split',c:'block',n:'左右主視覺',e:'Split hero',d:'左邊一句話加一顆按鈕，右邊讓人看到東西。',y:['產品、課程、活動首頁'],x:['還沒想清楚要說什麼'],t:['標題講得到什麼，不玩文字遊戲','一顆主按鈕，最多再一個連結','窄畫面改成上下排'],
h:`<section class="hr"><div><h2>週末去山上，<br>裝備我們幫你帶</h2><p>帳篷、睡袋、爐具一次租好，營地現場領取。</p><div class="row"><a class="btn p" href="#">看可租日期</a><a href="#">怎麼運作</a></div></div>${PIC('#ffd9a0','#c46a3a','#5a3a2e')}</section>`,
s:`.hr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:24px;align-items:center;background:var(--b);padding:24px;border-radius:var(--r)}
.hr h2{font-size:clamp(28px,5vw,40px);line-height:1.2}
.hr p{margin:12px 0 18px}
.hr>svg{width:100%;aspect-ratio:4/3;border-radius:var(--r)}`});
U({id:'bk-hero-full',c:'block',n:'滿版主視覺',e:'Full-bleed hero',d:'圖鋪滿，字放在乾淨的地方。',y:['旅遊、餐廳、品牌'],x:['圖很花，字看不清楚'],t:['文字區另外留底色，不壓在圖上','高度別佔滿整個畫面，露出下一段','圖要輕，首屏圖不要延遲載入'],
h:`<section class="hf">${PIC('#a9d3e6','#3f7f97','#1f4f63')}<div><h2>海邊的小旅館</h2><p>12 間房，每間都看得到海</p><a class="btn p" href="#">查空房</a></div></section>`,
s:`.hf{border-radius:var(--r);overflow:hidden;background:var(--s);border:1px solid var(--l)}
.hf>svg{display:block;width:100%;height:210px}
.hf div{padding:22px;text-align:center}
.hf h2{font-size:clamp(28px,6vw,42px);line-height:1.2}
.hf p{margin:6px 0 16px}`});
U({id:'bk-features',c:'block',n:'特色三欄',e:'Feature grid',d:'三個理由，每個一句標題加一句說明。',y:['首頁第二段'],x:['湊字數，三個其實在講同一件事'],t:['標題寫好處，不寫功能名','圖示同一套','也可以改成一大兩小，比較不呆板'],
h:`<section class="ft">${[['cal','當天也能約','開放到前一小時'],['user','同一位老師','每次都認得你'],['undo','臨時有事免費改','三小時前都可以']].map(x=>`<div>${I(x[0],30)}<h3>${x[1]}</h3><p class="m">${x[2]}</p></div>`).join('')}</section>`,
s:`.ft{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:24px}
.ft svg{color:var(--a);margin-bottom:10px}
.ft h3{font-size:19px}`});
U({id:'bk-bento',c:'block',n:'便當格',e:'Bento grid',d:'大小不同的格子，重要的佔大格。',y:['產品總覽、作品集'],x:['內容要照順序讀'],t:['最多一到兩個大格','每格只講一件事','手機排成一欄時，順序也要合理'],
h:`<section class="bt"><div class="a"><b>98%</b><p>訂單準時送達</p></div><div><h3>24 小時客服</h3></div><div class="c"><h3>全台 320 個取貨點</h3></div><div class="d"><h3>一鍵退貨</h3><p>不用列印任何單據</p></div></section><p class="m no">數字為示範</p>`,
s:`.u{container-type:inline-size}
.bt{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:118px;gap:10px}
.bt div{display:flex;flex-direction:column;justify-content:flex-end;padding:16px;border-radius:var(--r);background:var(--b);border:1px solid var(--l)}
.bt .a{grid-area:span 2/span 1;background:var(--a);color:var(--on);border:0}
.bt .a b{font-size:46px;line-height:1.1}
.bt .d{grid-column:span 2}
.bt h3{font-size:18px}
.no{margin-top:6px!important}
@container (max-width:430px){.bt{grid-template-columns:1fr 1fr}.bt .d{grid-column:span 2}}`});
U({id:'bk-pricing',c:'block',n:'價格方案',e:'Pricing table',d:'三個方案並排，推薦的那個凸顯。',y:['訂閱、課程、會員'],x:['只有一種價格'],t:['切換年繳時，寫出一年總共多少','按鈕寫方案名','差別先列，相同的省略'],k:'空白鍵切換年月繳',
h:`<label class="yr"><input type="checkbox" role="switch"> 年繳，省兩個月</label><div class="pr">${[['個人',0,['3 個專案','社群支援']],['小隊',300,['不限專案','版本紀錄','信件支援'],1],['公司',900,['權限管理','專人協助']]].map(x=>`<section class="${x[3]?'hi':''}"><h3>${x[0]}${x[3]?' <small>最多人選</small>':''}</h3><p class="n"><b data-p="${x[1]}"></b> 元／月</p><p class="m y"></p><ul>${x[2].map(t=>`<li>${I('check',18)}${t}</li>`).join('')}</ul><button class="btn ${x[3]?'p':''}">選${x[0]}</button></section>`).join('')}</div>`,
s:`.yr{display:flex;align-items:center;gap:10px;min-height:44px;margin-bottom:8px}
.yr input{width:22px;height:22px;accent-color:var(--a)}
.pr{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
.pr section{display:flex;flex-direction:column;gap:6px;padding:18px;border:1px solid var(--l);border-radius:var(--r);background:var(--s)}
.pr .hi{border:2px solid var(--a)}
.pr small{color:var(--a);font-size:14px}
.n b{font-size:32px;font-variant-numeric:tabular-nums}
.y{min-height:26px}
.pr ul{flex:1;margin:4px 0 12px!important}
.pr li{display:flex;gap:6px;align-items:center}
.pr li svg{color:var(--ok)}`,
j:($,$$,root)=>{
const c=$('.yr input');const d=()=>$$('[data-p]').forEach(b=>{const p=+b.dataset.p;b.textContent=c.checked?Math.round(p*10/12):p;b.closest('section').querySelector('.y').textContent=!p?'永遠免費':c.checked?`一次付 ${(p*10).toLocaleString()} 元`:'隨時可停'});c.onchange=d;d();
}});
U({id:'bk-testimonial',c:'block',n:'使用者評語',e:'Testimonials',d:'真人、真名、具體的改變。',y:['首頁中段、方案頁'],x:['沒有真實評語時，不要自己編'],t:['挑有具體細節的話','附姓名和身分，並取得同意','兩三則就好，不用跑馬燈'],
h:`<div class="tm">${[['以前排班要一個晚上，現在十分鐘。','示範姓名 A','咖啡店店長'],['新人第一天就會用，不用我教。','示範姓名 B','診所櫃台']].map(x=>`<figure><blockquote>${x[0]}</blockquote><figcaption><b>${x[1]}</b><span class="m">${x[2]}</span></figcaption></figure>`).join('')}</div>`,
s:`.tm{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.tm figure{display:flex;flex-direction:column;justify-content:space-between;gap:18px;padding:20px;border-radius:var(--r);background:var(--b)}
.tm blockquote{margin:0;font-size:20px;font-weight:600;line-height:1.5}
.tm figcaption{display:grid}`});
U({id:'bk-logos',c:'block',n:'合作標誌牆',e:'Logo wall',d:'一排單色標誌，讓人知道誰也在用。',y:['有真實合作對象時'],x:['沒有授權就放別人的商標'],t:['統一成單色、視覺大小接近','每個標誌都要有 alt','五到八個就夠'],
h:`<p class="m c">他們也在用（示範名稱）</p><div class="lw">${['北風書店','ORBIT','小山製茶','Maple','七號倉庫'].map((x,i)=>`<span style="font:${['800 20px serif','900 22px system-ui','700 19px system-ui','italic 700 24px Georgia,serif','900 19px system-ui'][i]};letter-spacing:${i==1?'.18em':0}">${x}</span>`).join('')}</div>`,
s:`.c{text-align:center;margin-bottom:14px!important}
.lw{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:18px 36px;color:var(--m)}`});
U({id:'bk-cta',c:'block',n:'行動呼籲',e:'Call to action',d:'頁面快結束時，再邀請一次。',y:['長頁面的最後一段'],x:['每一段都放一個'],t:['一句話加一顆按鈕','寫出按了會怎樣、要多久','用滿版主色和其他段落分開'],
h:`<section class="ct"><div><h2>先試教一堂再決定</h2><p>50 分鐘，不滿意不收費</p></div><a class="btn" href="#">預約試教</a></section>`,
s:`.ct{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;padding:30px;border-radius:var(--r);background:var(--a);color:var(--on)}
.ct h2{font-size:28px;line-height:1.3}
.ct .btn:focus-visible{outline-color:var(--on)}`});
U({id:'bk-footer',c:'block',n:'頁尾',e:'Footer',d:'找不到東西的人會來這裡，分類放好。',y:['每個網站'],x:['把整個網站地圖塞進來'],t:['連結分成兩到四組','聯絡方式和隱私權政策一定要有','重要條款不要用太淡的灰字'],
h:`<footer class="fo"><div><b class="lo">山海行</b><p>02-5555-0123<br>週一到週五 9:00–18:00</p></div>${[['服務','行程','裝備租借','包團'],['幫助','常見問題','退改規則','聯絡我們']].map(g=>`<nav aria-label="${g[0]}"><h4>${g[0]}</h4>${g.slice(1).map(x=>`<a href="#">${x}</a>`).join('')}</nav>`).join('')}<p class="cp">© 2026 山海行（示範）　<a href="#">隱私權政策</a></p></footer>`,
s:`.fo{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:20px;padding:26px;background:var(--b);border-top:4px solid var(--a)}
.lo{font-size:22px}
.fo nav a{display:block;padding:5px 0;color:var(--f)}
.cp{grid-column:1/-1;border-top:1px solid var(--l);padding-top:14px!important}`});
U({id:'bk-team',c:'block',n:'團隊介紹',e:'Team grid',d:'臉、名字、做什麼，一眼認識。',y:['關於我們、師資'],x:['人員常異動卻沒人更新'],t:['照片裁切方式一致','寫這個人負責什麼','可點的話，整張卡都可點'],
h:`<ul class="te">${[['阿佳','帶團、排路線','#f3c9a5','#3a2a22','#c2502f'],['小林','裝備與維修','#e8b48e','#1f1f28','#2f6f8f'],['米米','客服與訂單','#f6d3b8','#6a3f25','#5f8a4a']].map(x=>`<li><svg viewBox="0 0 120 120" aria-hidden="true"><path fill="var(--b)" d="M0 0h120v120H0z"/><path fill="${x[4]}" d="M18 120c2-26 20-36 42-36s40 10 42 36z"/><path fill="${x[2]}" d="M50 70h20v20q-10 8-20 0z"/><ellipse cx="60" cy="52" rx="22" ry="26" fill="${x[2]}"/><path fill="${x[3]}" d="M36 54c-4-26 10-36 24-36s28 10 24 36c-4-10-8-16-14-20-10 6-22 6-28 6-3 4-5 8-6 14z"/><circle cx="52" cy="54" r="2.500"/><circle cx="68" cy="54" r="2.500"/><path d="M53 65q7 6 14 0" fill="none" stroke="#7a3a2a" stroke-width="2.500" stroke-linecap="round"/></svg><b>${x[0]}</b><span class="m">${x[1]}</span></li>`).join('')}</ul>`,
s:`.te{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.te li{display:grid;align-content:start;min-width:0;overflow-wrap:anywhere}
.te svg{width:100%;border-radius:var(--r);margin-bottom:8px}`});
U({id:'bk-contact',c:'block',n:'聯絡區塊',e:'Contact section',d:'先給最快的方法，再給表單。',y:['店家、診所、工作室'],x:['只有表單，沒說多久會回'],t:['寫明多久內回覆','電話用 tel: 連結，手機可直接撥','營業時間寫文字，不只放圖'],
h:`<section class="co"><div><h3>直接打給我們最快</h3><p><a class="te" href="#">02-5555-0123</a></p><p class="m">週二到週日 10:00–19:00</p></div><form class="col"><label class="lb" for="cq">或留下問題，一個工作天內回信</label><textarea class="in" id="cq" rows="3"></textarea><button class="btn p">送出問題</button></form></section>`,
s:`.co{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:24px;padding:22px;border-radius:var(--r);background:var(--b)}
.te{font-size:26px;font-weight:800}`,j:($,$$,root)=>{$('form').onsubmit=e=>{e.preventDefault();$('.btn').textContent='收到了，謝謝'}}});
