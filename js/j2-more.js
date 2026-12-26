// 第二批：手勢與進階動態、文字格式編輯器
U({id:'in-rich',c:'inp',n:'文字格式編輯器',e:'Rich text editor',d:'選起文字，套粗體、標題或清單。',y:['公告、文章、有條列的作業'],x:['一兩句話的留言，普通輸入框就好'],t:['只留真的會用到的格式','貼上時去掉外來樣式','按鈕要顯示目前的格式狀態','execCommand 已被標為過時，正式產品請用現成的編輯器套件'],k:'Ctrl+B 粗體，Ctrl+I 斜體；工具列用左右鍵移動',
h:`<div class="re"><div class="tb" role="toolbar" aria-label="文字格式">${[['bold','粗體','<b>B</b>'],['italic','斜體','<i>I</i>'],['h','小標題','<b>H</b>'],['insertUnorderedList','項目清單',I('list')],['removeFormat','清除格式',I('x')]].map((x,i)=>`<button type="button" data-c="${x[0]}" aria-label="${x[1]}" title="${x[1]}"${i<4?' aria-pressed="false"':''} tabindex="${i?-1:0}">${x[2]}</button>`).join('')}</div><div class="ed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="公告內容"><h4>週五校外教學</h4><p>早上 <b>7:40</b> 在校門口集合，請帶：</p><ul><li>水壺</li><li>雨衣</li></ul></div></div>`,
s:`.re{border:1px solid var(--lc);border-radius:var(--r);background:var(--s);overflow:hidden}
.re:focus-within{border-color:var(--a)}
.tb{display:flex;gap:2px;padding:4px;border-bottom:1px solid var(--l);background:var(--b)}
.tb button{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:6px;background:none;font-size:18px}
.tb [aria-pressed=true]{background:var(--a);color:var(--on)}
.tb :focus-visible{outline-offset:-3px}
.ed{min-height:170px;padding:14px 16px;overflow-wrap:anywhere}
.ed:focus-visible{outline:0}
.ed h4{font-size:20px;margin-bottom:6px}
.ed ul{list-style:disc;padding-left:24px}`,
j:($,$$,root)=>{
const ed=$('.ed'),B=$$('.tb button');
const cmd=(c,v)=>document.execCommand(c,false,v),val=()=>String(document.queryCommandValue('formatBlock')).toLowerCase();
const paint=()=>B.forEach(b=>{const c=b.dataset.c;if(b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',c==='h'?val()==='h4':document.queryCommandState(c))});
B.forEach((b,i)=>{
  b.onmousedown=e=>e.preventDefault();
  b.onclick=()=>{ed.focus();const c=b.dataset.c;c==='h'?cmd('formatBlock',val()==='h4'?'p':'h4'):cmd(c);paint()};
  b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:B.length-1}[e.key];if(!d)return;e.preventDefault();b.tabIndex=-1;const n=B[(i+d)%B.length];n.tabIndex=0;n.focus()};
});
ed.onpaste=e=>{e.preventDefault();cmd('insertText',e.clipboardData.getData('text/plain'))};
ed.onkeyup=ed.onmouseup=ed.oninput=paint;
}});
U({id:'mo-swipe',c:'motion',n:'滑掉關閉',e:'Swipe to dismiss',d:'往右一撥就消失，輕輕放開會彈回來。',y:['通知、待辦、郵件列'],x:['刪了救不回來的東西'],t:['拖的時候要緊貼手指，不加延遲','拖得夠遠，或撥得夠快，都算數','一定要有按鈕可以代替滑動','touch-action 設 pan-y，直的捲動留給瀏覽器'],k:'Tab 到關閉鈕，按 Enter',
h:`<ul class="sw">${['包裹已送達管理室','小林回覆了你的留言','明天下午有雨'].map(x=>`<li><span>${x}</span><button class="ib" aria-label="關閉：${x}">${I('x')}</button></li>`).join('')}</ul><button class="btn">全部放回來</button><p class="sr" role="status"></p>`,
s:`.sw{display:grid;gap:8px;min-height:184px;align-content:start;overflow:hidden;margin-bottom:12px!important}
.sw li{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:56px;padding:0 6px 0 16px;border:1px solid var(--l);border-radius:var(--r);background:var(--s);touch-action:pan-y;user-select:none;cursor:grab;transition:transform .28s cubic-bezier(.23,1,.32,1),opacity .2s}
.sw .dr{transition:none;cursor:grabbing}`,
j:($,$$,root)=>{
const ul=$('.sw'),all=$$('li');
const out=li=>{li.style.transform='translateX(110%)';li.style.opacity=0;setTimeout(()=>{li.remove();$('[role=status]').textContent='已關閉，剩 '+ul.children.length+' 則'},220)};
all.forEach(li=>{
  let x0=null,dx=0,t0=0;
  li.onpointerdown=e=>{if(e.target.closest('button'))return;x0=e.clientX;t0=e.timeStamp;dx=0;li.setPointerCapture(e.pointerId);li.classList.add('dr')};
  li.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;li.style.transform='translateX('+(dx>0?dx:dx*.2)+'px)'};
  li.onpointerup=li.onpointercancel=e=>{if(x0===null)return;x0=null;li.classList.remove('dr');const v=dx/Math.max(1,e.timeStamp-t0);e.type==='pointerup'&&(dx>li.offsetWidth*.4||dx>24&&v>.5)?out(li):li.style.transform=''};
  li.querySelector('button').onclick=()=>out(li);
});
$('.btn').onclick=()=>all.forEach(li=>{li.style.transform=li.style.opacity='';ul.append(li)});
}});
U({id:'mo-rubber',c:'motion',n:'拉到底回彈',e:'Rubber-banding',d:'拉過頭會越來越重，放手彈回邊界。',y:['底部面板、可拖的卡片、圖片檢視'],x:['一般網頁捲動，交給瀏覽器就好'],t:['過了邊界，只跟手指距離的一部分','不要硬生生停住，像撞牆','放手後很快彈回，不拖泥帶水'],k:'左右方向鍵移動',
h:`<div class="rb"><div class="kn" role="slider" tabindex="0" aria-label="位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${I('grip')}</div></div><p class="m">往左或往右拉過頭看看</p>`,
s:`.rb{padding:10px 48px;border-radius:40px;background:var(--b);border:1px solid var(--l);overflow:hidden;margin-bottom:8px}
.kn{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--a);color:var(--on);touch-action:none;cursor:grab;transition:transform .4s cubic-bezier(.2,1.3,.4,1)}
.dr{transition:none;cursor:grabbing}`,
j:($,$$,root)=>{
const k=$('.kn'),box=$('.rb');let x=0,from=null,base=0;
const max=()=>box.clientWidth-96-k.offsetWidth;
const put=v=>{k.style.transform='translateX('+v+'px)'};
const end=v=>{x=Math.min(max(),Math.max(0,v));put(x);k.setAttribute('aria-valuenow',Math.round(x/max()*100))};
const band=v=>{const m=max();return v<0?-46*(1-1/(-v*.012+1)):v>m?m+46*(1-1/((v-m)*.012+1)):v};
k.onpointerdown=e=>{from=e.clientX;base=x;k.setPointerCapture(e.pointerId);k.classList.add('dr')};
k.onpointermove=e=>{if(from!==null)put(band(base+e.clientX-from))};
k.onpointerup=k.onpointercancel=e=>{if(from===null)return;const v=base+e.clientX-from;from=null;k.classList.remove('dr');end(v)};
k.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();end(x+d*max()/10)}};
}});
U({id:'mo-spring',c:'motion',n:'彈簧',e:'Spring',d:'用力道和阻力決定動作，不是用秒數。',y:['拖曳放手、可以中途改變的動作'],x:['淡入淡出，用曲線就好'],t:['阻力越小，彈越多下','一般介面彈一點點就夠，別晃個不停','中途改目標，會接著原本的速度走'],
h:`<div class="sp"><i></i></div><div class="col"><label>力道 <b>180</b><input type="range" min="40" max="500" value="180"></label><label>阻力 <b>14</b><input type="range" min="4" max="40" value="14"></label></div><button class="btn p">移到另一邊</button>`,
s:`.sp{height:76px;margin-bottom:10px;border-bottom:2px solid var(--f);container-type:inline-size;overflow:hidden;padding:0 30px}
.sp i{display:block;width:64px;height:64px;margin-top:10px;border-radius:14px;background:var(--a)}
.col label{display:grid;grid-template-columns:auto 3ch 1fr;align-items:center;gap:10px;min-height:44px}
.col b{font-variant-numeric:tabular-nums;text-align:right}
.col input{width:100%;accent-color:var(--a)}
.btn{margin-top:8px}`,
j:($,$$,root)=>{
const el=$('.sp i'),R=$$('input'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let x=0,v=0,to=0,on=false,last=0;
R.forEach(r=>r.oninput=()=>r.parentElement.querySelector('b').textContent=r.value);
const step=t=>{
  if(!el.isConnected)return;
  let dt=Math.min(.032,(t-last)/1000||.016);last=t;
  for(let i=0;i<4;i++){v+=(-R[0].value*(x-to)-R[1].value*v)*dt/4;x+=v*dt/4}
  if(Math.abs(x-to)<.3&&Math.abs(v)<3){x=to;v=0;on=false}
  el.style.transform='translateX('+x+'px)';
  if(on)requestAnimationFrame(step);
};
$('.btn').onclick=()=>{to=to?0:$('.sp').clientWidth-124;if(still){x=to;el.style.transform='translateX('+x+'px)';return}if(!on){on=true;last=performance.now();requestAnimationFrame(step)}};
}});
U({id:'mo-shared',c:'motion',n:'小圖變大圖',e:'Shared element transition',d:'點小圖，它自己長大變成內頁，不會迷路。',y:['作品集、商品、相簿'],x:['前後兩張根本不是同一個東西'],t:['從原本的位置和大小開始長','只動 transform','關閉時縮回同一格，焦點也回去'],k:'Esc 回到清單',
h:`<div class="sh"><ul>${[['#cfe3ee','#4f8296','#2d5d6d','湖邊'],['#ffd9a3','#c46a37','#5b372d','峽谷'],['#dcebc9','#6d9a55','#406339','草原']].map(x=>`<li><button aria-label="看大圖：${x[3]}" data-n="${x[3]}">${PIC(x[0],x[1],x[2])}</button></li>`).join('')}</ul><div class="bg" hidden><div class="im"></div><div class="tx"><b></b><button class="btn">回清單</button></div></div></div>`,
s:`.sh{position:relative;height:270px;overflow:hidden;border-radius:var(--r)}
.sh ul{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.sh li button{display:block;width:100%;padding:0;border:0;border-radius:10px;overflow:hidden;background:none}
.sh svg{display:block;width:100%;aspect-ratio:16/10;height:auto}
.bg{position:absolute;inset:0;background:var(--b)}
.im{width:min(100%,340px);border-radius:10px;overflow:hidden;transform-origin:0 0}
.tx{display:flex;align-items:center;justify-content:space-between;max-width:340px;padding-top:8px}`,
j:($,$$,root)=>{
const bg=$('.bg'),im=$('.im'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let src=null;
const from=()=>{const a=src.getBoundingClientRect(),b=im.getBoundingClientRect();return {transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+')'}};
const o={duration:still?1:320,easing:'cubic-bezier(.23,1,.32,1)'};
$$('li button').forEach(b=>b.onclick=()=>{src=b;im.innerHTML=b.innerHTML;$('.tx b').textContent=b.dataset.n;bg.hidden=false;im.animate([from(),{transform:'none'}],o);$('.tx .btn').focus()});
const back=()=>{if(bg.hidden||!src)return;const s=src;im.animate([{transform:'none'},from()],o).onfinish=()=>{bg.hidden=true;s.focus()}};
$('.tx .btn').onclick=back;$('.sh').onkeydown=e=>{if(e.key==='Escape')back()};
}});
U({id:'mo-tabline',c:'motion',n:'頁籤底線滑動',e:'Sliding tab indicator',d:'底線從舊的滑到新的，看得出換到哪。',y:['頁籤、分段切換、主選單'],x:['頁籤分成好幾排'],t:['底線只有一條，移動它','用 transform 移動和縮放','視窗變寬時重新量位置'],k:'左右鍵切換',
h:`<div class="tl" role="tablist" aria-label="訂單">${['全部','待付款','運送中','完成'].map((x,i)=>`<button role="tab" aria-selected="${!i}" tabindex="${i?-1:0}">${x}</button>`).join('')}<i></i></div><p class="st" role="status">全部訂單</p>`,
s:`.tl{position:relative;display:flex;border-bottom:1px solid var(--l)}
.tl button{flex:none;min-height:46px;padding:0 clamp(10px,3cqw,20px);border:0;background:none;color:var(--m);transition:color .2s}
.tl [aria-selected=true]{color:var(--a)}
.tl i{position:absolute;left:0;bottom:-1px;width:100px;height:3px;background:var(--a);transform-origin:0 0;transition:transform .25s cubic-bezier(.23,1,.32,1)}
.tl :focus-visible{outline-offset:-4px}
.st{padding:16px 4px!important}`,
j:($,$$,root)=>{
const T=$$('[role=tab]'),bar=$('.tl i');
const move=()=>{const t=T.find(x=>x.getAttribute('aria-selected')==='true');bar.style.transform='translateX('+t.offsetLeft+'px) scaleX('+t.offsetWidth/100+')'};
const pick=b=>{T.forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});b.focus({preventScroll:true});move();$('.st').textContent=b.textContent+(b===T[0]?'訂單':'的訂單')};
T.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:T.length-1}[e.key];if(d){e.preventDefault();pick(T[(i+d)%T.length])}}});
new ResizeObserver(move).observe($('.tl'));
}});
U({id:'mo-icon',c:'motion',n:'圖示變形',e:'Icon morph',d:'同一個按鈕換狀態，圖示直接變過去。',y:['選單開關、播放暫停、加入完成'],x:['兩個圖示沒有關係'],t:['0.2 秒左右','按鈕大小不變','名稱或 aria 狀態要跟著改'],
h:`<div class="row"><button class="mi a" aria-label="選單" aria-expanded="false"><i></i><i></i><i></i></button><button class="mi b" aria-label="播放"><i></i><i></i></button><button class="mi c" aria-label="加入清單" aria-pressed="false"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></button></div>`,
s:`.mi{position:relative;display:grid;place-items:center;width:76px;height:76px;border:1px solid var(--lc);border-radius:20px;background:var(--s);color:var(--a)}
.mi i{position:absolute;background:currentColor;transition:transform .22s cubic-bezier(.23,1,.32,1),opacity .15s,clip-path .22s}
.a i{width:32px;height:3px;border-radius:2px}
.a i:nth-child(1){transform:translateY(-9px)}
.a i:nth-child(3){transform:translateY(9px)}
.a.on i:nth-child(1){transform:rotate(45deg)}
.a.on i:nth-child(2){opacity:0}
.a.on i:nth-child(3){transform:rotate(-45deg)}
.b i{width:15px;height:30px}
.b i:nth-child(1){left:23px;clip-path:polygon(0 0,100% 25%,100% 75%,0 100%)}
.b i:nth-child(2){left:37.500px;clip-path:polygon(0 25%,100% 50%,100% 50%,0 75%)}
.b.on i:nth-child(1){clip-path:polygon(0 0,60% 0,60% 100%,0 100%)}
.b.on i:nth-child(2){clip-path:polygon(35% 0,95% 0,95% 100%,35% 100%)}
.c path{transform-origin:center;transition:transform .22s,opacity .15s,stroke-dashoffset .25s}
.c path:nth-child(2){stroke-dasharray:1;stroke-dashoffset:1;opacity:0}
.c.on path:nth-child(1){transform:rotate(90deg) scale(.4);opacity:0}
.c.on path:nth-child(2){stroke-dashoffset:0;opacity:1}`,
j:($,$$,root)=>{
$('.a').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-expanded',b.classList.toggle('on'))};
$('.b').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-label',b.classList.toggle('on')?'暫停':'播放')};
$('.c').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.classList.toggle('on'))};
}});
U({id:'mo-type',c:'motion',n:'打字機',e:'Typewriter',d:'字一個一個冒出來，像有人在打。',y:['首頁一句話、聊天回覆'],x:['長文章，會等到不耐煩'],t:['先把空間留好，旁邊才不會跳','報讀器直接唸完整句子','點一下就顯示全部'],
h:`<button class="ty" aria-label="直接顯示全部"><span class="sr">今天想做點什麼？</span><span aria-hidden="true" class="v">今天想做點什麼？</span></button><button class="btn">重播</button>`,
s:`.ty{display:block;width:100%;margin-bottom:14px;padding:14px 0;border:0;background:none;text-align:left;font-size:clamp(22px,7cqw,30px);font-weight:700}
.v i{font-style:normal;opacity:0}
.v .on{opacity:1}
.v .cu{box-shadow:3px 0 0 var(--a)}`,
j:($,$$,root)=>{
const v=$('.v'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;v.innerHTML=[...v.textContent].map(c=>'<i>'+c+'</i>').join('');
const L=[...v.children];let t;
const all=()=>{clearInterval(t);L.forEach(i=>i.className='on')};
const play=()=>{clearInterval(t);if(still)return all();let n=0;L.forEach(i=>i.className='');t=setInterval(()=>{L[n-1]&&(L[n-1].className='on');if(n>=L.length||!v.isConnected)return clearInterval(t);L[n++].className='on cu'},110)};
$('.btn').onclick=play;$('.ty').onclick=all;play();
}});
U({id:'mo-draw',c:'motion',n:'線條描繪',e:'Line drawing',d:'像有一枝筆把圖畫出來。',y:['簽名、路線、完成打勾、插圖開場'],x:['線條很多的複雜圖'],t:['pathLength 設 1，不用自己量長度','一筆接一筆，順序像真的在畫','一秒左右畫完'],
h:`<svg class="ld" viewBox="0 0 300 170" role="img" aria-label="山、太陽和小屋的線稿"><path pathLength="1" d="M10 148 L78 58 L118 108 L160 40 L236 148"/><path pathLength="1" d="M236 62a22 22 0 1 1 .1 0z"/><path pathLength="1" d="M246 148v-28l20-18 20 18v28"/><path pathLength="1" d="M4 148h292"/></svg><button class="btn">再畫一次</button>`,
s:`.ld{display:block;width:100%;max-width:380px;margin-bottom:10px;fill:none;stroke:var(--a);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.ld path{stroke-dasharray:1;animation:ld .6s ease-in-out backwards}
.ld path:nth-child(2){animation-delay:.5s}
.ld path:nth-child(3){animation-delay:.8s}
.ld path:nth-child(4){animation-delay:1.1s}
@keyframes ld{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}}`,
j:($,$$,root)=>{$('.btn').onclick=()=>{const s=$('.ld'),c=s.cloneNode(true);s.replaceWith(c)}}});
U({id:'mo-shake',c:'motion',n:'錯誤搖晃',e:'Shake',d:'左右晃一下，像搖頭說不對。',y:['密碼錯、驗證碼錯'],x:['只靠搖晃，沒有文字說明'],t:['晃 2–3 下，半秒內停','旁邊一定要寫哪裡錯','有人會頭暈，減少動態時只顯示文字'],
h:`<form class="sk"><label class="lb" for="pin">門鎖密碼</label><input class="in" id="pin" inputmode="numeric" autocomplete="off" aria-describedby="pe" value="1234"><p id="pe" role="alert"></p><button class="btn p">開門</button><p class="m">正確密碼是 2580</p></form>`,
s:`.sk{max-width:300px}
.in{font-size:22px;letter-spacing:.2em}
#pe{min-height:28px;color:var(--no)}
#pe.ok{color:var(--ok)}
.sh{animation:sh .4s;border-color:var(--no)}
@keyframes sh{20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}`,
j:($,$$,root)=>{const i=$('#pin'),p=$('#pe');$('form').onsubmit=e=>{e.preventDefault();const ok=i.value.trim()==='2580';i.classList.remove('sh');void i.offsetWidth;p.className=ok?'ok':'';p.textContent=ok?'門開了':'密碼不對，再試一次';i.setAttribute('aria-invalid',!ok);if(!ok){i.classList.add('sh');i.select()}}}});
U({id:'mo-parallax',c:'motion',n:'視差',e:'Parallax',d:'遠的動得慢、近的動得快，有深度。',y:['故事頁、活動首頁的主視覺'],x:['要專心讀字的地方'],t:['文字跟著正常捲，只動背景','差一點點就夠','減少動態時全部一起動'],
h:`<div class="px" tabindex="0" role="region" aria-label="往下捲看效果"><div class="sc" aria-hidden="true"><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice"><rect width="400" height="260" fill="#bfe0ee"/><circle data-s=".75" cx="300" cy="66" r="30" fill="#fff6d8"/><path data-s=".55" d="M0 190L80 90l60 70 70-100 90 110 50-50 50 60v200H0z" fill="#86b3c4"/><path data-s=".3" d="M0 210q100-60 200-10t200-20v200H0z" fill="#4c8a72"/><path data-s="0" d="M0 236q110-30 210-2t190-8v140H0z" fill="#245a48"/></svg></div><div class="tx"><h3>走進山裡</h3><p>往下捲的時候，太陽和遠山幾乎不動，近的草坡很快就過去了。</p><p>大腦看到這種速度差，會自己補上距離感。</p></div></div>`,
s:`.px{height:300px;overflow-y:auto;border:1px solid var(--l);border-radius:var(--r);background:#245a48}
.sc{height:240px;overflow:hidden}
.sc svg{display:block;width:100%;height:260px}
.tx{position:relative;min-height:320px;padding:24px;background:var(--s)}
.tx h3{font-size:26px;margin-bottom:8px}
.tx p+p{margin-top:12px}`,
j:($,$$,root)=>{const b=$('.px'),L=$$('[data-s]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;b.onscroll=()=>still||L.forEach(l=>l.setAttribute('transform','translate(0 '+Math.min(b.scrollTop,240)*l.dataset.s+')'))}});
