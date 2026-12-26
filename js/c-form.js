// 表單與流程
U({id:'fm-validate',c:'form',n:'離開欄位才檢查',e:'Inline validation',d:'打字時不吵你，離開欄位才說哪裡不對；改對了馬上消失。',y:['大部分表單'],x:['每打一個字就跳紅字'],t:['錯誤寫「怎麼改」，不只寫「格式錯誤」','用 aria-describedby 把錯誤連到欄位','送出時焦點跳到第一個錯的欄位'],
h:`<form class="col" novalidate><div><label class="lb" for="a">電子郵件</label><input class="in" id="a" type="email" autocomplete="email" aria-describedby="ae"><p class="er" id="ae"></p></div><div><label class="lb" for="b">手機</label><input class="in" id="b" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="be"><p class="er" id="be"></p></div><div><button class="btn p">送出</button></div><p class="st" role="status"></p></form>`,
s:`.er{color:var(--no)}
.er:empty{display:none}
.in[aria-invalid=true]{border:2px solid var(--no)}
.st{color:var(--ok)}`,
j:($,$$,root)=>{
const R={a:v=>!v?'請填電子郵件':/^\S+@\S+\.\S+$/.test(v)?'':'請檢查格式，例如 amy@example.com',b:v=>!v?'請填手機號碼':/^09\d{8}$/.test(v.replace(/[\s-]/g,''))?'':'手機是 09 開頭共 10 碼'};
const F=$$('.in');const ck=i=>{const m=R[i.id](i.value.trim());i.setAttribute('aria-invalid',!!m);$('#'+i.id+'e').textContent=m;return !m};
F.forEach(i=>{i.onblur=()=>i.value&&ck(i);i.oninput=()=>i.getAttribute('aria-invalid')==='true'&&ck(i)});
$('form').onsubmit=e=>{e.preventDefault();const bad=F.filter(i=>!ck(i));$('.st').textContent=bad.length?'':'已送出，謝謝';if(bad[0])bad[0].focus()};
}});
U({id:'fm-wizard',c:'form',n:'分步表單',e:'Multi-step form',d:'一次只問一件事，隨時能回上一步，填過的不會不見。',y:['題目多、分得出階段'],x:['總共只有三四欄，一頁填完更快'],t:['顯示第幾步、共幾步','上一步不檢查，下一步才檢查','最後一步讓人看過再送出'],
h:`<form class="card"><p class="m pg" aria-live="polite"></p><div class="bar"><i></i></div><section><label class="lb" for="w1">怎麼稱呼你</label><input class="in" id="w1" required></section><section hidden><label class="lb" for="w2">幾位用餐</label><input class="in" id="w2" type="number" min="1" max="12" value="2" required></section><section hidden><h3 tabindex="-1">確認資料</h3><p class="sm"></p></section><div class="ft"><button type="button" class="btn t bk">上一步</button><button class="btn p nx">下一步</button></div></form>`,
s:`.bar{height:6px;border-radius:3px;background:var(--l);margin:6px 0 16px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--a);transition:width .25s ease-out}
section{min-height:84px}
.ft{display:flex;justify-content:space-between;margin-top:14px}`,
j:($,$$,root)=>{
const S=$$('section');let k=0;
const go=(n,f=true)=>{k=n;S.forEach((s,i)=>s.hidden=i!==k);$('.pg').textContent=`第 ${k+1} 步，共 3 步`;$('.bar i').style.width=(k+1)/3*100+'%';$('.bk').style.visibility=k?'visible':'hidden';$('.nx').textContent=k===2?'送出訂位':'下一步';
  if(k===2)$('.sm').textContent=`${$('#w1').value}，${$('#w2').value} 位`;if(f)S[k].querySelector('input,h3').focus()};
$('.bk').onclick=()=>go(k-1);
$('form').onsubmit=e=>{e.preventDefault();const i=S[k].querySelector('input');if(i&&!i.reportValidity())return;if(k<2)return go(k+1);$('.sm').textContent='訂位完成，已寄出確認信';$('.ft').hidden=true};
go(0,false);
}});
U({id:'fm-summary',c:'form',n:'錯誤總覽',e:'Error summary',d:'長表單送出失敗時，最上面列出所有問題，點了直接跳過去。',y:['欄位多、會捲動的表單'],x:['兩三個欄位的小表單'],t:['送出後焦點移到總覽','每一項都是連到欄位的連結','欄位旁邊也要留錯誤訊息'],
h:`<div class="es" tabindex="-1" role="alert"><b>有 2 個地方要修改</b><ul><li><a href="#e1">身分證字號少一碼</a></li><li><a href="#e2">還沒選看診日期</a></li></ul></div><div class="col"><div><label class="lb" for="e1">身分證字號</label><input class="in" id="e1" value="A12345678" aria-invalid="true"></div><div><label class="lb" for="e2">看診日期</label><input class="in" id="e2" type="date" aria-invalid="true"></div></div>`,
s:`.es{border:2px solid var(--no);border-radius:var(--r);padding:12px 16px;margin-bottom:16px}
.es a{color:var(--no);display:inline-block;padding:4px 0}
.in{border:2px solid var(--no)!important}`,j:($,$$,root)=>{
$$('.es a').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).focus()});
}});
U({id:'fm-login',c:'form',n:'登入表單',e:'Sign-in form',d:'越短越好：帳號、密碼、一顆按鈕，加一條救援路。',y:['會員網站'],x:['看內容前就擋一道登入牆'],t:['autocomplete 寫 username 和 current-password','錯誤只說「帳號或密碼不對」，不透露是哪個','忘記密碼放在看得到的地方'],
h:`<form class="card col lg"><h3>登入</h3><div><label class="lb" for="u">電子郵件</label><input class="in" id="u" type="email" autocomplete="username"></div><div><label class="lb" for="p">密碼</label><input class="in" id="p" type="password" autocomplete="current-password"></div><button class="btn p">登入</button><p class="er" role="alert"></p><a href="#">忘記密碼</a><hr><button type="button" class="btn">改用一次性登入連結</button></form>`,
s:`.lg{max-width:360px;gap:14px!important}
.er{color:var(--no)}
.er:empty{display:none}
hr{width:100%;border:0;border-top:1px solid var(--l);margin:0}`,
j:($,$$,root)=>{
$('form').onsubmit=e=>{e.preventDefault();$('.er').textContent=$('#u').value&&$('#p').value?'帳號或密碼不對，請再試一次':'請填電子郵件和密碼'};
}});
U({id:'fm-address',c:'form',n:'連動選單',e:'Dependent fields',d:'選了縣市，區才出現對應的選項。',y:['地址、分類與子分類'],x:['超過三層，改用搜尋'],t:['上一層沒選時，下一層停用並說明','換了上一層就清掉下一層','只有一個選項時直接幫他選'],
h:`<div class="g2"><div><label class="lb" for="c1">縣市</label><select class="in" id="c1"><option value="">請選擇</option><option>台北市</option><option>台南市</option><option>嘉義市</option></select></div><div><label class="lb" for="c2">行政區</label><select class="in" id="c2" disabled><option>先選縣市</option></select></div></div>`,
s:`.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.in:disabled{background:var(--b);color:var(--m)}`,
j:($,$$,root)=>{
const D={台北市:['中正區','大安區','信義區','士林區'],台南市:['中西區','東區','安平區','永康區'],嘉義市:['東區','西區']},b=$('#c2');
$('#c1').onchange=e=>{const v=D[e.target.value];b.disabled=!v;b.innerHTML=v?'<option value="">請選擇</option>'+v.map(x=>`<option>${x}</option>`).join(''):'<option>先選縣市</option>'};
}});
U({id:'fm-autosave',c:'form',n:'自動儲存',e:'Autosave',d:'停下來就存，旁邊小聲說「已儲存」。',y:['寫文章、筆記、設定'],x:['付款或送件這種要本人按下去的'],t:['停止打字約一秒再存','狀態寫清楚：編輯中、儲存中、已儲存','失敗要留著內容並能重試'],
h:`<div class="hd"><label class="lb" for="n">筆記</label><span class="m st" role="status">已儲存</span></div><textarea class="in" id="n" rows="4">週五前把草稿寄給小林</textarea>`,s:`.hd{display:flex;justify-content:space-between}`,
j:($,$$,root)=>{
let t;$('#n').oninput=()=>{clearTimeout(t);$('.st').textContent='編輯中';t=setTimeout(()=>{$('.st').textContent='儲存中…';t=setTimeout(()=>$('.st').textContent='已儲存',600)},900)};
}});
U({id:'fm-inline-edit',c:'form',n:'原地編輯',e:'Inline edit',d:'點一下文字就能改，不用跳到另一頁。',y:['標題、名稱、單一欄位'],x:['一次要改很多欄'],t:['旁邊放鉛筆圖示，讓人知道可以改','Esc 要能反悔','改完焦點回到原本的地方'],k:'Enter 儲存，Esc 取消',
h:`<div class="ie"><button class="vw"><b>夏季旅行計畫</b>${I('edit')}<span class="sr">編輯標題</span></button><form hidden><input class="in" aria-label="標題"><button class="btn p">儲存</button><button type="button" class="btn t">取消</button></form></div>`,
s:`.ie{min-height:60px}
.vw{display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 10px;border:1px dashed transparent;border-radius:var(--r);background:none;font-size:22px!important;text-align:left}
.vw:hover{border-color:var(--lc)}
.vw svg{color:var(--m)}
.ie form{display:flex;flex-wrap:wrap;gap:8px}
.ie .in{flex:1 1 180px}`,
j:($,$$,root)=>{
const v=$('.vw'),f=$('form'),i=$('.in'),b=$('b');
const set=o=>{f.hidden=!o;v.hidden=o;if(o){i.value=b.textContent;i.select()}else v.focus()};
v.onclick=()=>set(true);$('.btn.t').onclick=()=>set(false);
f.onsubmit=e=>{e.preventDefault();if(i.value.trim())b.textContent=i.value.trim();set(false)};
i.onkeydown=e=>{if(e.key==='Escape')set(false)};
}});
U({id:'fm-newsletter',c:'form',n:'訂閱電子報',e:'Newsletter signup',d:'一欄一鈕，說清楚多久寄一次。',y:['頁尾、文章結尾'],x:['一進站就用彈窗擋住內容'],t:['寫明寄送頻率，和可以隨時取消','成功後原地換成一句話','欄位和按鈕在手機上改成上下排'],
h:`<form class="nl"><h3>每月一封，整理好用的設計文章</h3><div><input class="in" type="email" required aria-label="電子郵件" autocomplete="email" placeholder="你的電子郵件"><button class="btn p">訂閱</button></div><p class="m">隨時可以取消</p></form>`,
s:`.nl{background:var(--b);border-radius:var(--r);padding:20px}
.nl div{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 8px}
.nl .in{flex:1 1 200px}`,
j:($,$$,root)=>{
$('form').onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.textContent='訂閱好了，請到信箱點確認信';p.setAttribute('role','status');$('.nl div').replaceWith(p)};
}});
U({id:'fm-nps',c:'form',n:'推薦分數問卷',e:'NPS survey',d:'0 到 10 分選一個，選完才問原因。',y:['服務結束後、功能用過幾次之後'],x:['使用者還沒真的用過'],t:['兩端寫清楚代表什麼','先問分數，原因選填','可以關掉，而且近期不再問'],k:'方向鍵切換分數',
h:`<fieldset><legend class="lb">你會把我們推薦給朋友嗎</legend><div class="np">${Array.from({length:11},(_,i)=>`<label><input type="radio" name="np" value="${i}"><span>${i}</span></label>`).join('')}</div><div class="en m"><span>完全不會</span><span>一定會</span></div></fieldset><div class="wy" hidden><label class="lb" for="wy">主要原因（選填）</label><textarea class="in" id="wy" rows="2"></textarea></div>`,
s:`.np{display:grid;grid-template-columns:repeat(auto-fit,minmax(38px,1fr));gap:4px}
.np input{position:absolute;opacity:0}
.np span{display:grid;place-items:center;height:44px;border:1px solid var(--lc);border-radius:8px;background:var(--s);cursor:pointer}
.np :checked+span{background:var(--a);color:var(--on);border-color:var(--a)}
.np :focus-visible+span{outline:3px solid var(--a);outline-offset:2px}
.en{display:flex;justify-content:space-between;margin:4px 0 12px}`,
j:($,$$,root)=>{$$('.np input').forEach(i=>i.onchange=()=>$('.wy').hidden=false)}});
