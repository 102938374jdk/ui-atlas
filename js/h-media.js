// 圖文與媒體
U({id:'md-carousel',c:'media',n:'輪播',e:'Carousel',d:'用瀏覽器原生捲動，手指滑、按鈕按都行。',y:['同性質的 3–7 張圖或卡片'],x:['把重要訊息藏在第三張'],t:['露出下一張的邊，讓人知道可以滑','不自動播放；真的要，就給暫停鈕','用 scroll-snap，不用自己算位置'],
h:`<div class="tr" tabindex="0" role="region" aria-label="推薦景點">${[['日月潭','#cfe3ee','#4f8296'],['阿里山','#f3d7b5','#96593a'],['太魯閣','#dfe6d3','#5f7f52'],['墾丁','#fbe3a6','#2f8fa3']].map(x=>`<article>${PIC(x[1],x[2],x[2])}<b>${x[0]}</b></article>`).join('')}</div><div class="row"><button class="btn" aria-label="上一張">${I('left')}</button><button class="btn" aria-label="下一張">${I('right')}</button></div>`,
s:`.tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin-bottom:10px;scrollbar-width:none}
.tr article{flex:0 0 78%;scroll-snap-align:start;border:1px solid var(--l);border-radius:var(--r);overflow:hidden;background:var(--s)}
.tr svg{display:block;width:100%;aspect-ratio:16/9}
.tr b{display:block;padding:10px 14px}`,
j:($,$$,root)=>{
const t=$('.tr'),[a,b]=$$('.btn');const d=()=>{a.disabled=t.scrollLeft<4;b.disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-4};
const go=k=>t.scrollBy({left:k*t.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});a.onclick=()=>go(-1);b.onclick=()=>go(1);t.onscroll=d;a.disabled=true;
}});
U({id:'md-gallery',c:'media',n:'圖庫排版',e:'Image gallery',d:'一大多小，主圖先被看到。',y:['房源、商品、活動照片'],x:['每張同等重要，用平均格子'],t:['先寫好寬高比，載入時不跳','首屏以外的圖加 loading="lazy"','alt 寫看到什麼，不寫「圖片」'],
h:`<div class="gl">${[['#cfe3ee','#4f8296','#2f5d6e'],['#f3d7b5','#b36a3f','#74401f'],['#dfe6d3','#7f9e63','#4c6b3a'],['#e6d8ee','#8a68a8','#553a70'],['#fbe3a6','#d29a2c','#8a5d12']].map(c=>PIC(...c)).join('')}</div>`,
s:`.gl{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;height:260px;border-radius:var(--r);overflow:hidden}
.gl svg{width:100%;height:100%;display:block}
.gl svg:first-child{grid-row:span 2}`});
U({id:'md-compare',c:'media',n:'前後對比',e:'Before / after',d:'拉中間的線，看修改前後差在哪。',y:['修圖、裝潢、改版'],x:['兩張圖角度不同'],t:['底層用 range，鍵盤也能拉','兩邊標示「前」「後」','兩張圖尺寸要一樣'],k:'左右鍵移動分隔線',
h:`<div class="cp"><div>${PIC('#c9c9c9','#8d8d8d','#5f5f5f')}</div><div class="af">${PIC('#ffd9a8','#d1603d','#6d2f4a')}</div><i></i><input type="range" min="0" max="100" value="50" aria-label="對比位置"></div><div class="lg"><span>修改後</span><span>修改前</span></div>`,
s:`.cp{--x:50%;position:relative;border-radius:var(--r);overflow:hidden}
.cp svg{display:block;width:100%;aspect-ratio:16/9}
.cp .af{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x)) 0 0)}
.cp i{position:absolute;top:0;bottom:0;left:var(--x);width:4px;margin-left:-2px;background:#fff}
.cp i::after{content:"";position:absolute;top:50%;left:50%;width:40px;height:40px;transform:translate(-50%,-50%);border-radius:50%;background:#fff;box-shadow:0 2px 8px #0005}
.cp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.cp:has(:focus-visible){outline:3px solid var(--a);outline-offset:2px}
.lg{display:flex;justify-content:space-between;margin-top:6px}`,
j:($,$$,root)=>{$('input').oninput=e=>$('.cp').style.setProperty('--x',e.target.value+'%')}});
U({id:'md-player',c:'media',n:'播放器控制列',e:'Media player',d:'播放、進度、時間，三個就夠用。',y:['Podcast、課程音檔'],x:['只有幾秒的短音效'],t:['不自動播放聲音','播放鈕換圖示時，名稱也要換','進度條可以點也可以用鍵盤'],k:'空白鍵播放，左右鍵調進度',
h:`<div class="card pl"><button class="btn p" aria-label="播放">${I('play')}</button><div><b>第 12 集：把家裡變小</b><input type="range" min="0" max="180" value="24" aria-label="播放進度"><div class="tm m"><span>0:24</span><span>3:00</span></div></div></div><p class="m">示範介面，沒有真的聲音</p>`,
s:`.pl{display:flex;align-items:center;gap:16px;margin-bottom:8px}
.pl>div{flex:1}
.pl .btn{width:56px;height:56px;border-radius:50%;padding:0}
.pl input{width:100%;accent-color:var(--a);margin:8px 0 2px}
.tm{display:flex;justify-content:space-between;font-variant-numeric:tabular-nums}`,
j:($,$$,root)=>{
const b=$('.btn'),r=$('input'),s=$('.tm span'),p=b.querySelector('path'),A=p.getAttribute('d');let t;
const d=()=>{const v=+r.value;s.textContent=`${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`;r.setAttribute('aria-valuetext',s.textContent)};
const stop=()=>{clearInterval(t);t=0;p.setAttribute('d',A);b.setAttribute('aria-label','播放')};
b.onclick=()=>{if(t)return stop();p.setAttribute('d','M8 5v14M16 5v14');b.setAttribute('aria-label','暫停');t=setInterval(()=>{if(!r.isConnected||+r.value>=180)return stop();r.value=+r.value+1;d()},1000)};r.oninput=d;d();
}});
U({id:'md-video',c:'media',n:'影片封面',e:'Video facade',d:'先放封面圖，點了才載入影片，頁面快很多。',y:['嵌入 YouTube、Vimeo'],x:['背景裝飾用的短片'],t:['寫出影片長度','按鈕名稱包含影片標題','附字幕或逐字稿'],
h:`<button class="vd" aria-label="播放影片：三分鐘學會折帳篷">${PIC('#dbe9c9','#6f9a56','#3f6138')}<i>${I('play',34)}</i><span>3:05</span></button><p class="cp"><b>三分鐘學會折帳篷</b></p>`,
s:`.vd{position:relative;display:block;width:100%;padding:0;border:0;border-radius:var(--r);overflow:hidden;background:none}
.vd>svg:first-child{display:block;width:100%;aspect-ratio:16/9}
.vd i{position:absolute;inset:0;margin:auto;display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:var(--a);color:var(--on);transition:transform .15s ease-out}
.vd:hover i{transform:scale(1.07)}
.vd span{position:absolute;right:10px;bottom:10px;padding:2px 8px;border-radius:6px;background:#000c;color:#fff}
.cp{margin-top:8px!important}`,j:($,$$,root)=>{$('.vd').onclick=()=>$('.cp').textContent='這時才放入 iframe 開始播放（示範）'}});
U({id:'md-quote',c:'media',n:'引言',e:'Pull quote',d:'把最值得記住的一句放大。',y:['長文中段、訪談'],x:['一頁超過兩三句'],t:['要寫出處','用 figure、blockquote、figcaption','中文用「」，不用英文引號'],
h:`<figure class="qt"><blockquote>「先讓它能用，再讓它好用，最後才讓它好看。」</blockquote><figcaption class="m">範例引言，請換成真實出處</figcaption></figure>`,
s:`.qt{padding:20px 0;border-block:2px solid var(--f);text-align:center}
.qt blockquote{margin:0 0 10px;font-size:clamp(22px,5vw,30px);font-weight:700;line-height:1.5;text-wrap:balance}`});
U({id:'md-code',c:'media',n:'程式碼區塊',e:'Code block',d:'標語言、可複製，太長自己捲。',y:['教學、說明文件'],x:['一個字的指令，用行內 code'],t:['外層可捲動並能用鍵盤聚焦','複製鈕固定在上方','不要複製到行號'],
h:`<div class="cb"><div><span>CSS</span><button>複製</button></div><pre tabindex="0" aria-label="CSS 程式碼"><code>.btn {
  min-height: 44px;
  padding: 0 18px;
  transition: transform 120ms cubic-bezier(.23, 1, .32, 1);
}</code></pre></div>`,
s:`.cb{border-radius:var(--r);overflow:hidden;background:#1d2130;color:#eef1fa}
.cb>div{display:flex;justify-content:space-between;align-items:center;padding:4px 6px 4px 16px;background:#2a3044}
.cb button{min-height:40px;padding:0 14px;border:0;border-radius:6px;background:none}
.cb button:hover{background:#fff2}
.cb :focus-visible{outline-color:#9db8ff;outline-offset:-3px}
.cb pre{margin:0;padding:16px;overflow-x:auto;font:15px/1.7 "Cascadia Mono",Consolas,"Courier New",monospace}`,
j:($,$$,root)=>{const b=$('.cb button');b.onclick=async()=>{try{await navigator.clipboard.writeText($('code').textContent);b.textContent='已複製'}catch{b.textContent='請手動選取'}setTimeout(()=>b.textContent='複製',2000)}}});
U({id:'md-article',c:'media',n:'文章排版',e:'Article typography',d:'行寬、行高、段距對了，字就好讀。',y:['部落格、公告、說明'],x:['滿版寬的長文，眼睛會跟丟'],t:['中文每行不超過 40 字（WCAG 1.4.8）','行高至少 1.5，中文可以再鬆一點','標題離下面的內文近、離上面的遠'],
h:`<article class="ar"><h3>為什麼要留白</h3><p>空白不是浪費，它告訴眼睛哪些東西是一組。把相關的靠近、不相關的拉開，讀的人不用想，就知道該看哪裡。</p><h4>從段落開始</h4><p>先調行高，再調段距。兩段之間的距離，要比行和行之間大，才看得出來換了一段。</p></article>`,
s:`.ar{max-width:36em;line-height:1.85}
.ar h3{font-size:28px;line-height:1.35;margin-bottom:12px}
.ar h4{font-size:20px;margin:28px 0 6px}
.ar p{text-wrap:pretty}`});
U({id:'md-file',c:'media',n:'附件卡',e:'File card',d:'檔名、類型、大小，按一下就下載。',y:['公告附件、表單下載'],x:['網頁直接寫就好的內容'],t:['先寫出類型和大小','檔名太長從中間截斷，保留副檔名','同時提供網頁版更好'],
h:`<a class="fc" href="#"><i>PDF</i><span><b>114 學年度校外教學同意書.pdf</b><span class="m">240 KB，12 月 3 日更新</span></span>${I('dl',24)}</a>`,
s:`.fc{display:flex;align-items:center;gap:14px;padding:14px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);color:var(--f);text-decoration:none}
.fc:hover{background:var(--b)}
.fc>span{flex:1;display:grid}
.fc b{overflow-wrap:anywhere}
.fc i{display:grid;place-items:center;width:46px;height:56px;border-radius:4px 14px 4px 4px;background:var(--a);color:var(--on);font:700 14px system-ui}`});
