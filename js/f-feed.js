// 回饋與狀態
U({id:'fb-toast',c:'feed',n:'角落通知',e:'Toast',d:'做完了小聲說一句，幾秒後自己走。',y:['儲存成功、已複製'],x:['錯誤或需要處理的事，會來不及看'],t:['用 role="status" 讓報讀器也聽到','滑過或聚焦時暫停倒數','進場和離場走同一個方向'],
h:`<button class="btn p">儲存設定</button><div class="ts" role="status"></div>`,
s:`.u{position:relative;min-height:190px}
.ts{position:absolute;right:0;bottom:0;display:grid;gap:8px;width:min(300px,100%)}
.ts div{display:flex;align-items:center;gap:6px;padding:4px 4px 4px 14px;border-radius:var(--r);background:var(--f);color:var(--s);animation:tin .3s cubic-bezier(.23,1,.32,1)}
.ts span{flex:1}
.ts button{width:40px;height:40px;border:0;background:none;color:inherit;font-size:20px}
.ts .ot{opacity:0;transform:translateY(12px);transition:.2s ease-out;transition-property:opacity,transform}
@keyframes tin{from{opacity:0;transform:translateY(16px)}}`,
j:($,$$,root)=>{
let n=0;$('.btn').onclick=()=>{const t=document.createElement('div');t.innerHTML='<span></span><button aria-label="關閉通知">×</button>';t.firstChild.textContent=`設定已儲存（第 ${++n} 次）`;const B=$('.ts');B.append(t);while(B.children.length>3)B.firstChild.remove();
  let h;const bye=()=>{t.classList.add('ot');setTimeout(()=>t.remove(),200)},run=()=>h=setTimeout(bye,4000);run();
  t.onpointerenter=t.onfocusin=()=>clearTimeout(h);t.onpointerleave=t.onfocusout=()=>{clearTimeout(h);run()};t.querySelector('button').onclick=bye};
}});
U({id:'fb-banner',c:'feed',n:'頁面橫幅',e:'Banner',d:'和整個網站有關的事，放最上面，可以關。',y:['停機公告、颱風延遲出貨'],x:['單一欄位的問題'],t:['一次只放一條','寫明什麼時候、影響什麼','關掉後記住，不要每頁再跳'],
h:`<div class="bn">${I('info')}<p><b>1 月 5 日 02:00–04:00 系統維護</b>，期間無法結帳。<a href="#">看詳情</a></p><button class="ib" aria-label="關閉公告">${I('x')}</button></div>`,
s:`.bn{display:flex;align-items:flex-start;gap:10px;padding:10px 6px 10px 16px;background:var(--b);border-block:2px solid var(--a)}
.bn>.i{margin-top:3px;color:var(--a)}
.bn p{flex:1}
.bn .ib{margin:-8px 0}`,j:($,$$,root)=>{$('.ib').onclick=()=>$('.bn').hidden=true}});
U({id:'fb-alert',c:'feed',n:'提示框',e:'Inline alert',d:'放在相關內容旁邊：資訊、成功、警告、錯誤。',y:['表單上方、段落之間'],x:['整頁到處都是框'],t:['圖示、文字、顏色三個一起用','一到兩句話，附上能做的事','錯誤才用 role="alert"'],
h:`<div class="col">${[['info','if','週末送件，下週一開始處理。'],['check','ok','付款完成，收據已寄出。'],['warn','no','卡片被拒絕。請換一張卡，或聯絡發卡銀行。']].map(x=>`<div class="al ${x[1]}">${I(x[0])}<p>${x[2]}</p></div>`).join('')}</div>`,
s:`.al{display:flex;gap:10px;padding:12px 14px;border:1px solid currentColor;border-radius:var(--r);background:var(--s)}
.al p{color:var(--f)}
.al .i{margin-top:2px}
.if{color:var(--a)}
.ok{color:var(--ok)}
.no{color:var(--no)}`});
U({id:'fb-progress',c:'feed',n:'進度條',e:'Progress bar',d:'知道還要多久，就願意等。',y:['上傳、匯出、超過 10 秒的工作'],x:['不到一秒的動作'],t:['旁邊寫百分比或剩下多少','可以取消','不知道進度時用來回跑的樣式'],
h:`<div class="hd"><span id="pn">上傳 作品集.zip</span><b>0%</b></div><progress max="100" value="0" aria-labelledby="pn"></progress><div class="row"><button class="btn">開始上傳</button><span class="m st" role="status"></span></div>`,
s:`.hd{display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}
progress{appearance:none;display:block;width:100%;height:12px;margin:6px 0 14px;border:0;border-radius:6px;overflow:hidden;background:var(--l)}
progress::-webkit-progress-bar{background:var(--l)}
progress::-webkit-progress-value{background:var(--a);transition:width .15s linear}
progress::-moz-progress-bar{background:var(--a)}`,
j:($,$$,root)=>{
let t,v=0;const b=$('.btn'),p=$('progress'),s=$('.st');const d=()=>{p.value=v;$('b').textContent=v+'%'};
const stop=m=>{clearInterval(t);t=0;b.textContent='重新上傳';s.textContent=m};
b.onclick=()=>{if(t){v=0;d();return stop('已取消')}v=0;b.textContent='取消';s.textContent='上傳中';t=setInterval(()=>{if(!p.isConnected)return clearInterval(t);v=Math.min(100,v+4);d();if(v===100)stop('上傳完成')},120)};
}});
U({id:'fb-spinner',c:'feed',n:'轉圈與跳點',e:'Spinner',d:'短暫等待用，附上在等什麼。',y:['1–10 秒、不知道進度'],x:['整頁載入，骨架更好'],t:['先等 150–300 毫秒再出現，快的就不閃','出現後至少停 300 毫秒','減少動態時改成文字'],
h:`<div class="row lo"><span role="status"><i class="sp"></i>載入中…</span><span aria-hidden="true"><i class="dt"></i><i class="dt"></i><i class="dt"></i></span><span aria-hidden="true"><i class="ba"></i><i class="ba"></i><i class="ba"></i><i class="ba"></i></span></div>`,
s:`.lo{gap:36px!important}
.lo span{display:inline-flex;align-items:center;gap:6px;min-height:40px}
.sp{width:28px;height:28px;border:4px solid var(--l);border-top-color:var(--a);border-radius:50%;animation:r .8s linear infinite}
.dt{width:12px;height:12px;border-radius:50%;background:var(--a);animation:b .9s ease-in-out infinite}
.ba{width:6px;height:28px;border-radius:3px;background:var(--a);animation:h .9s ease-in-out infinite}
i:nth-child(2){animation-delay:.12s}
i:nth-child(3){animation-delay:.24s}
i:nth-child(4){animation-delay:.36s}
@keyframes r{to{transform:rotate(1turn)}}
@keyframes b{0%,60%,100%{transform:none}30%{transform:translateY(-9px)}}
@keyframes h{0%,100%{transform:scaleY(.4)}50%{transform:none}}`});
U({id:'fb-skeleton',c:'feed',n:'骨架畫面',e:'Skeleton',d:'先畫出內容的形狀，載好後原地換上。',y:['卡片、清單、文章載入'],x:['小按鈕或一瞬間的載入'],t:['形狀和真的內容一樣大，換上時不跳','容器加 aria-busy','全部一起換，不要一塊一塊蹦'],
h:`<div class="card sk" aria-busy="true"><i class="pi"></i><div><i></i><i></i><i style="width:60%"></i></div></div><button class="btn t">重新載入</button>`,
s:`.sk{display:flex;gap:14px;min-height:118px;margin-bottom:6px}
.sk>div{flex:1;display:grid;gap:10px;align-content:center}
.sk i{display:block;height:16px;border-radius:5px;background:linear-gradient(90deg,var(--l) 30%,var(--b) 50%,var(--l) 70%) 0/250% 100%;animation:sh 1.4s linear infinite}
.sk .pi{flex:none;width:84px;height:84px;border-radius:var(--r)}
.sk[aria-busy=false] .pi{background:var(--a);animation:none}
@keyframes sh{from{background-position:100% 0}to{background-position:0 0}}`,
j:($,$$,root)=>{
const c=$('.sk'),h=c.lastElementChild.innerHTML;let t;const go=()=>{clearTimeout(t);c.setAttribute('aria-busy','true');c.lastElementChild.innerHTML=h;t=setTimeout(()=>{c.setAttribute('aria-busy','false');c.lastElementChild.innerHTML='<b>海邊的夏天</b><p class="m">三天兩夜，適合第一次露營</p>'},1800)};$('.btn').onclick=go;go();
}});
U({id:'fb-empty',c:'feed',n:'空狀態',e:'Empty state',d:'還沒有資料時，說明這裡會有什麼，再給第一步。',y:['第一次使用、清單被清空'],x:['找不到搜尋結果，要另外寫'],t:['插圖和內容有關','一句話加一顆按鈕','不要怪使用者'],
h:`<div class="em"><svg viewBox="0 0 160 110" width="160" aria-hidden="true"><ellipse cx="80" cy="100" rx="62" ry="7" fill="var(--l)"/><path d="M36 38h88l10 56H26z" fill="var(--a)"/><path d="M36 38l-14 18h40l8-18zM124 38l14 18H98l-8-18z" fill="var(--a)" opacity=".65"/><path d="M50 38l4-22h34l12 22z" fill="var(--s)" stroke="var(--f)" stroke-width="2"/><path d="M60 24h22M58 31h30" stroke="var(--lc)" stroke-width="2"/></svg><h3>還沒有收藏的食譜</h3><p class="m">看到喜歡的，按愛心就會放進這裡</p><button class="btn p">逛逛食譜</button></div>`,
s:`.em{display:grid;justify-items:center;gap:6px;text-align:center;padding:16px}
.em .btn{margin-top:10px}`});
U({id:'fb-404',c:'feed',n:'找不到頁面',e:'404 page',d:'承認迷路了，然後給三條路。',y:['每個網站都要有'],x:['只有一個大大的 404'],t:['說人話，不只寫代碼','放搜尋框和熱門頁面','保留原本的導覽列'],
h:`<div class="nf"><svg viewBox="0 0 220 110" aria-hidden="true"><path d="M0 104h220" stroke="var(--lc)" stroke-width="3"/><path d="M106 24h8v80h-8z" fill="var(--f)"/><path d="M50 26h92l14 13-14 13H50z" fill="var(--a)"/><path d="M170 60H88L74 72l14 12h82z" fill="var(--s)" stroke="var(--f)" stroke-width="3"/><path d="M20 104c0-16 8-22 14-22s14 6 14 22z" fill="var(--lc)"/></svg><div><h3>這條路不通</h3><p class="m">頁面可能搬走了，或網址打錯。</p><div class="row"><a class="btn p" href="#">回首頁</a><a href="#">看熱門文章</a><a href="#">回報問題</a></div></div></div>`,
s:`.nf{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;align-items:center}
.nf h3{font-size:28px}
.nf .row{margin-top:14px;gap:16px}`});
U({id:'fb-success',c:'feed',n:'完成畫面',e:'Success screen',d:'確認成功，再講接下來會發生什麼。',y:['付款、報名、送件之後'],x:['儲存設定這種小事'],t:['編號可以複製，之後查得到','寫「什麼時候會收到什麼」','給一個自然的下一步'],
h:`<div class="card su"><i>${I('check',34)}</i><h3>報名完成</h3><p>確認信會在 5 分鐘內寄到 amy@example.com</p><p class="m">報名編號 B-1042</p><div class="row"><button class="btn p">加入行事曆</button><button class="btn t">邀朋友一起</button></div></div>`,
s:`.su{display:grid;justify-items:center;gap:8px;text-align:center;padding:26px 16px}
.su i{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--ok);color:var(--s);animation:po .35s cubic-bezier(.23,1,.32,1)}
.su i path{stroke-dasharray:30;animation:dr .4s .15s ease-out backwards}
.su .row{justify-content:center;margin-top:8px}
@keyframes po{from{transform:scale(.8);opacity:0}}
@keyframes dr{from{stroke-dashoffset:30}}`});
U({id:'fb-offline',c:'feed',n:'離線提示',e:'Offline notice',d:'斷線時說清楚：還能做什麼、東西有沒有存。',y:['手機常用、要填資料的網站'],x:['斷線一秒就跳出來'],t:['恢復後自動消失或說「已連線」','寫明資料先存在這台裝置','需要網路的按鈕才停用'],
h:`<div class="of" role="status"></div><button class="btn">模擬斷線</button>`,
s:`.of{display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 14px;margin-bottom:12px;border-radius:var(--r);background:var(--b)}
.of.x{background:var(--f);color:var(--s)}
.of i{width:10px;height:10px;border-radius:50%;background:var(--ok)}
.of.x i{background:none;border:2px solid currentColor}`,
j:($,$$,root)=>{
let on=true;const d=()=>{$('.of').className='of'+(on?'':' x');$('.of').innerHTML='<i></i>'+(on?'已連線，內容都是最新的':'沒有網路。你可以繼續寫，連線後會自動送出');$('.btn').textContent=on?'模擬斷線':'恢復連線'};$('.btn').onclick=()=>{on=!on;d()};d();
}});
U({id:'fb-badge',c:'feed',n:'未讀紅點',e:'Notification badge',d:'有新東西就亮，看過就熄。',y:['訊息、通知、購物車'],x:['拿來行銷，會被忽略'],t:['數字太大寫 99+','按鈕名稱要包含數量','打開就算看過'],
h:`<button class="be">${I('bell',26)}<em>3</em></button><p class="m st">有 3 則新通知</p>`,
s:`.be{position:relative;display:grid;place-items:center;width:56px;height:56px;border:1px solid var(--l);border-radius:50%;background:var(--s)}
.be em{position:absolute;top:2px;right:-2px;min-width:24px;border-radius:12px;background:var(--no);color:var(--s);font:700 14px/24px system-ui}
.st{margin-top:8px}`,
j:($,$$,root)=>{
const b=$('.be'),e=$('em');let n=3;const d=()=>{e.hidden=!n;b.setAttribute('aria-label',n?`通知，${n} 則未讀`:'通知');$('.st').textContent=n?`有 ${n} 則新通知`:'都看過了，再按一次重來'};b.onclick=()=>{n=n?0:3;d()};d();
}});
U({id:'fb-countdown',c:'feed',n:'倒數計時',e:'Countdown',d:'真的有期限才用，寫出確切結束時間。',y:['報名截止、保留座位'],x:['假的限時優惠'],t:['旁邊寫出結束的日期時間','不要每秒朗讀','時間到要換成別的內容，不是停在 00'],
h:`<p>座位保留中，請在時間內完成付款</p><div class="cd" role="timer"><b>05</b><span>分</span><b>00</b><span>秒</span></div>`,
s:`.cd{display:flex;align-items:baseline;gap:8px;margin-top:8px}
.cd b{min-width:74px;padding:4px 10px;border-radius:var(--r);background:var(--f);color:var(--s);font-size:38px;text-align:center;font-variant-numeric:tabular-nums}`,
j:($,$$,root)=>{
const end=Date.now()+3e5,[m,s]=$$('.cd b');const d=()=>{const r=Math.max(0,Math.ceil((end-Date.now())/1000));m.textContent=String(Math.floor(r/60)).padStart(2,0);s.textContent=String(r%60).padStart(2,0);if(!r)$('p').textContent='保留時間已過，請重新選位'};
const t=setInterval(()=>{if(!m.isConnected||Date.now()>end+1500)return clearInterval(t);d()},500);d();
}});
