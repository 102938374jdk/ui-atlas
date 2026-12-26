// 動態效果
U({id:'mo-press',c:'motion',n:'按壓回饋',e:'Press feedback',d:'按下去微微縮小，放開彈回來。',y:['按鈕、卡片、圖示鈕'],x:['一天按幾百次的鍵盤操作'],t:['縮到 0.96–0.97 就夠','100–160 毫秒','只動 transform，不動寬高'],
h:`<div class="row"><button class="bx a">有回饋</button><button class="bx">沒有回饋</button></div>`,
s:`.bx{width:140px;height:90px;border:0;border-radius:18px;background:var(--a);color:var(--on);font-weight:700}
.a{transition:transform .14s cubic-bezier(.23,1,.32,1)}
.a:active{transform:scale(.96)}`});
U({id:'mo-ease',c:'motion',n:'曲線比一比',e:'Easing comparison',d:'同樣 0.8 秒，感覺差很多。',y:['ease-out 給出現的東西；ease-in-out 給畫面上移動的'],x:['介面動畫用 ease-in，會覺得慢半拍'],t:['轉圈、跑馬燈才用等速','一般介面動畫控制在 0.3 秒內','內建曲線偏弱，可自訂 cubic-bezier'],
h:`<div class="es">${[['等速','linear'],['ease-in','ease-in'],['ease-out','ease-out'],['加強版','cubic-bezier(.23,1,.32,1)']].map(x=>`<div><span>${x[0]}</span><p><i style="transition-timing-function:${x[1]}"></i></p></div>`).join('')}</div><button class="btn p">再播一次</button>`,
s:`.es div{display:grid;grid-template-columns:76px 1fr;align-items:center;height:44px}
.es p{position:relative;height:30px;border-radius:15px;background:var(--b);container-type:inline-size}
.es i{display:block;width:30px;height:30px;border-radius:50%;background:var(--a);transition:transform .8s}
.go i{transform:translateX(calc(100cqw - 30px))}
.btn{margin-top:10px}`,j:($,$$,root)=>{$('.btn').onclick=()=>$('.es').classList.toggle('go');setTimeout(()=>$('.es')&&$('.es').classList.add('go'),400)}});
U({id:'mo-stagger',c:'motion',n:'依序出現',e:'Stagger',d:'一個接一個進場，看起來有順序。',y:['第一次進頁面、少量卡片'],x:['每次切換都重播'],t:['間隔 30–80 毫秒','總長別超過半秒，不然是在等動畫','位移 8–12px 就好'],
h:`<ul class="sg"></ul><button class="btn">重播</button>`,
s:`.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px!important}
.sg li{height:76px;border-radius:var(--r);background:var(--a);animation:su .35s cubic-bezier(.23,1,.32,1) backwards;animation-delay:calc(var(--i)*50ms)}
@keyframes su{from{opacity:0;transform:translateY(12px)}}`,j:($,$$,root)=>{const d=()=>$('.sg').innerHTML=Array.from({length:8},(_,i)=>`<li style="--i:${i}"></li>`).join('');$('.btn').onclick=d;d()}});
U({id:'mo-reveal',c:'motion',n:'捲動顯示',e:'Scroll reveal',d:'捲到才輕輕出現。',y:['說故事的長頁'],x:['主要文字和按鈕，慢一步就像壞掉'],t:['沒有程式時內容也要看得到','只播一次','減少動態設定時直接顯示'],
h:`<div class="sc" tabindex="0" aria-label="往下捲">${['往下捲','第一段','第二段','第三段','到底了'].map(x=>`<p>${x}</p>`).join('')}</div>`,
s:`.sc{height:240px;overflow:auto;border:1px solid var(--l);border-radius:var(--r);padding:16px}
.sc p{display:grid;place-items:center;height:130px;margin-bottom:16px;border-radius:var(--r);background:var(--b);font-size:20px;font-weight:700}
.sc .wt{opacity:0;transform:translateY(20px)}
.sc .sn{transition:opacity .4s ease-out,transform .4s cubic-bezier(.23,1,.32,1)}`,
j:($,$$,root)=>{
const s=$('.sc'),P=$$('.sc p').slice(1),o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sn');e.target.classList.remove('wt');o.unobserve(e.target)}}),{root:s,threshold:.25});P.forEach(p=>{p.classList.add('wt');o.observe(p)});
}});
U({id:'mo-progress',c:'motion',n:'閱讀進度',e:'Scroll progress',d:'最上面一條細線，看完多少一目了然。',y:['長文章'],x:['一兩個畫面的短頁'],t:['用 transform: scaleX，不改寬度','裝飾用，加 aria-hidden','顏色和背景要分得出來'],
h:`<div class="bx"><i aria-hidden="true"></i><div class="sc" tabindex="0" aria-label="文章">${'<p>捲動這段文字，看上面的線往右長。閱讀進度讓人知道還剩多少，比較願意讀完。</p>'.repeat(7)}</div></div>`,
s:`.bx{position:relative;border:1px solid var(--l);border-radius:var(--r);overflow:hidden}
.bx i{position:absolute;inset:0 0 auto;height:6px;background:var(--a);transform:scaleX(0);transform-origin:left;z-index:1}
.sc{height:220px;overflow:auto;padding:22px 18px}
.sc p+p{margin-top:14px}`,j:($,$$,root)=>{const s=$('.sc');s.onscroll=()=>$('i').style.transform=`scaleX(${s.scrollTop/(s.scrollHeight-s.clientHeight)})`}});
U({id:'mo-count',c:'motion',n:'數字滾動',e:'Count up',d:'從零跑到目標，強調「很多」。',y:['首頁成果、年度回顧'],x:['儀表板，大家要的是馬上看到數字'],t:['一秒內跑完','等寬數字才不會抖','報讀器只唸最後結果'],
h:`<p class="nu"><span aria-hidden="true">0</span><span class="sr">12,480</span></p><p class="m">本站累計借出的書（示範）</p><button class="btn">重播</button>`,
s:`.nu{font-size:58px;font-weight:800;line-height:1.3;color:var(--a);font-variant-numeric:tabular-nums}
.btn{margin-top:12px}`,
j:($,$$,root)=>{
const e=$('.nu span'),N=12480,q=matchMedia('(prefers-reduced-motion:reduce)').matches;const go=()=>{const t0=performance.now();const f=t=>{const k=q?1:Math.min(1,Math.max(0,(t-t0)/900));e.textContent=Math.round(N*(1-(1-k)**4)).toLocaleString();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};$('.btn').onclick=go;go();
}});
U({id:'mo-flip',c:'motion',n:'翻卡',e:'Flip card',d:'正面問題，背面答案。',y:['單字卡、測驗、遊戲'],x:['重要資訊藏在背面'],t:['點擊翻面，不只滑過','背面用 inert 或 aria-hidden 藏好','翻的時候別放會動的東西'],k:'Enter 或空白鍵翻面',
h:`<button class="fc" aria-expanded="false"><span class="fr">photosynthesis</span><span class="bk" aria-hidden="true">光合作用</span></button>`,
s:`.fc{position:relative;display:block;width:min(300px,100%);height:180px;margin:auto;padding:0;border:0;background:none;perspective:900px;font-size:24px!important;font-weight:700}
.fc span{position:absolute;inset:0;display:grid;place-items:center;border-radius:18px;backface-visibility:hidden;transition:transform .45s cubic-bezier(.77,0,.175,1)}
.fr{background:var(--a);color:var(--on)}
.bk{background:var(--s);border:2px solid var(--a);transform:rotateY(180deg)}
[aria-expanded=true] .fr{transform:rotateY(-180deg)}
[aria-expanded=true] .bk{transform:none}`,
j:($,$$,root)=>{const b=$('.fc');b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);$('.fr').setAttribute('aria-hidden',o);$('.bk').setAttribute('aria-hidden',!o)}}});
U({id:'mo-sort',c:'motion',n:'拖曳排序',e:'Drag to reorder',d:'拖把手換順序，也能用上下鈕。',y:['歌單、待辦、選單順序'],x:['項目很多，要拖很遠'],t:['一定要有不用拖的做法','把手做出六個點','放開後唸出新位置'],k:'用每列的上下鈕移動',
h:`<ol class="so"></ol><p class="sr" role="status"></p>`,
s:`.so li{display:flex;align-items:center;gap:8px;padding:4px 4px 4px 12px;margin-bottom:6px;border:1px solid var(--l);border-radius:var(--r);background:var(--s)}
.so li.dg{opacity:.45}
.so li>span{flex:1}
.so i{cursor:grab;font-style:normal;color:var(--m);letter-spacing:2px}
.so button{width:42px;height:42px;border:0;border-radius:8px;background:none;font-size:18px}
.so button:hover:enabled{background:var(--b)}
.so button:disabled{opacity:.3}`,
j:($,$$,root)=>{
const L=['暖身五分鐘','跑步二十分鐘','核心訓練','伸展'];let g=-1;const u=$('.so');
const mv=(a,b)=>{L.splice(b,0,L.splice(a,1)[0]);draw();$('[role=status]').textContent=`${L[b]} 移到第 ${b+1} 個`};
const draw=()=>{u.innerHTML=L.map((x,i)=>`<li draggable="true"><i aria-hidden="true">⠿</i><span>${x}</span><button data-d="-1" aria-label="${x}往上" ${i?'':'disabled'}>↑</button><button data-d="1" aria-label="${x}往下" ${i<L.length-1?'':'disabled'}>↓</button></li>`).join('');
 [...u.children].forEach((l,i)=>{l.ondragstart=()=>{g=i;l.classList.add('dg')};l.ondragend=()=>l.classList.remove('dg');l.ondragover=e=>e.preventDefault();l.ondrop=e=>{e.preventDefault();if(g>=0&&g!==i)mv(g,i)}})};
u.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=[...u.children].indexOf(b.closest('li')),n=i+ +b.dataset.d,d=b.dataset.d;mv(i,n);const r=u.children[n];(r.querySelector(`[data-d="${d}"]:enabled`)||r.querySelector('button:enabled')).focus()};draw();
}});
U({id:'mo-theme',c:'motion',n:'深淺色切換',e:'Theme toggle',d:'跟著系統，也讓人自己選。',y:['長時間閱讀、晚上會用的網站'],x:['只把背景變黑，其他沒調'],t:['三個選項：淺色、深色、跟系統','深色不用純黑，字也不用純白','選擇存起來，換頁不閃白'],k:'方向鍵切換',
h:`<div class="th"><fieldset><legend class="sr">外觀</legend>${[['sun','淺色'],['moon','深色'],['gear','跟系統']].map((x,i)=>`<label><input type="radio" name="th" value="${i}"${i?'':' checked'}><span>${I(x[0])}${x[1]}</span></label>`).join('')}</fieldset><div class="pv"><b>今晚的月亮</b><p>內文在兩種模式下都要好讀。</p></div></div>`,
s:`.th fieldset{display:flex;gap:6px;margin-bottom:12px}
.th input{position:absolute;opacity:0}
.th label span{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid var(--lc);border-radius:var(--r);cursor:pointer}
.th :checked+span{border-color:var(--a);box-shadow:inset 0 0 0 1px var(--a);font-weight:700}
.th :focus-visible+span{outline:3px solid var(--a);outline-offset:2px}
.pv{padding:22px;border:1px solid var(--l);border-radius:var(--r);background:#fff;color:#1b1e28;transition:background .2s,color .2s}
.dk .pv{background:#181b26;color:#e8eaf2;border-color:#343a4e}`,
j:($,$$,root)=>{const q=matchMedia('(prefers-color-scheme:dark)');const d=()=>{const v=$(':checked').value;$('.th').classList.toggle('dk',v==='1'||v==='2'&&q.matches)};$$('input').forEach(i=>i.onchange=d)}});
U({id:'mo-marquee',c:'motion',n:'跑馬燈',e:'Marquee',d:'慢慢橫移的一條，隨時可以停。',y:['標籤、展覽名稱等氣氛元素'],x:['需要讀完的公告'],t:['超過 5 秒的自動動態要能暫停','滑過也暫停','速度固定用等速'],
h:`<div class="mq"><div>${[0,1].map(i=>`<ul${i?' aria-hidden="true"':''}>${['手作陶器','植物染','木工體驗','活版印刷','蠟燭','竹編'].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div></div><button class="btn" aria-pressed="false">暫停</button>`,
s:`.mq{overflow:hidden;margin-bottom:12px;border-block:2px solid var(--f)}
.mq div{display:flex;width:max-content;animation:mq 22s linear infinite}
.mq ul{display:flex}
.mq li{padding:14px 22px;font-size:20px;font-weight:700;white-space:nowrap}
.mq:hover div,.mq.st div{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}`,j:($,$$,root)=>{const b=$('.btn');b.onclick=()=>{const s=$('.mq').classList.toggle('st');b.textContent=s?'繼續':'暫停'}}});
U({id:'mo-tilt',c:'motion',n:'傾斜卡片',e:'Tilt card',d:'跟著滑鼠微微轉動，有拿在手上的感覺。',y:['作品、票券、收藏卡'],x:['整頁每張卡都在動'],t:['角度 8 度以內','離開時慢慢回正','觸控裝置和減少動態時關掉'],
h:`<div class="st"><div class="tk"><b>山海行</b><h3>單日通行票</h3><p>2026 春季</p></div></div>`,
s:`.st{perspective:800px;padding:20px;display:grid;place-items:center}
.tk{width:min(300px,100%);height:180px;padding:22px;border-radius:18px;background:linear-gradient(120deg,var(--a),color-mix(in srgb,var(--a) 70%,#000));color:var(--on);display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 16px 30px #0003;transition:transform .15s ease-out}
.tk h3{font-size:26px}`,
j:($,$$,root)=>{const s=$('.st'),t=$('.tk');const still=matchMedia('(prefers-reduced-motion:reduce)').matches;s.onpointermove=e=>{if(still||e.pointerType==='touch')return;const r=s.getBoundingClientRect();t.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*16}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*16}deg)`};s.onpointerleave=()=>t.style.transform=''}});
