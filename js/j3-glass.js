// 液態玻璃：用 SVG 位移濾鏡讓邊緣的背景彎曲。只有 Chrome／Edge 會彎，其他瀏覽器自動改成毛玻璃
// lens(元件, 圓角, 邊緣寬, 彎曲量) 每個元件各帶一份，複製出去才能單獨用
const GSC='<div class="sc" tabindex="0" role="region" aria-label="風景照片，可以捲動"><div class="ph">'+[['#ffd9a3','#e08a55','#b8674a'],['#cfe3ee','#6fa9bd','#4d8799'],['#f7c9d4','#d9809a','#ad6386'],['#dcebc9','#86b56f','#5f9160'],['#fbe7a8','#e0a83f','#b98038'],['#d5d3f2','#8f8ad0','#6c70b0']].map(x=>PIC(x[0],x[1],x[2])).join('')+'</div></div>';
const GCSS=`.g{position:relative;height:330px;border-radius:20px;overflow:hidden}
.sc{height:100%;overflow-y:auto}
.ph{display:grid;grid-template-columns:1fr 1fr;gap:4px}
.ph svg{display:block;width:100%;height:150px}
.gl{border:0;color:#14161c;background:#ffffff73;backdrop-filter:blur(8px) saturate(1.5);-webkit-backdrop-filter:blur(8px) saturate(1.5);box-shadow:inset 0 1px 1px #fff,inset 1px 0 1px #ffffffb0,inset 0 -1px 2px #ffffff90,0 8px 24px #0003}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){.gl{background:#fff;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}`;
U({id:'act-glass',c:'act',n:'液態玻璃按鈕',e:'Liquid glass button',d:'像一片透明水滴，邊緣會把後面的照片折彎。',y:['浮在照片、地圖、影片上的操作'],x:['純白底的頁面，看不出玻璃','一整頁都是玻璃，會分不出主次'],t:['字和圖示要夠深，玻璃要墊一點白','只有 Chrome 和 Edge 會折彎，其他瀏覽器自動變毛玻璃','開啟「降低透明度」時改成實心','按下去微微鼓起來'],
h:`<div class="g">${GSC}<div class="ba"><button class="gl pi">加入行程</button><button class="gl ro" aria-label="收藏" aria-pressed="false">${I('heart',22)}</button><button class="gl ro" aria-label="預覽">${I('eye',22)}</button></div></div>`,
s:GCSS+`
.ba{position:absolute;left:0;right:0;bottom:24px;display:flex;justify-content:center;gap:12px;pointer-events:none}
.ba button{pointer-events:auto;height:56px;font-weight:600;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.ba button:active{transform:scale(1.08)}
.pi{padding:0 28px;border-radius:28px;font-size:18px}
.ro{display:grid;place-items:center;width:56px;border-radius:50%}
[aria-pressed=true] svg{fill:#c2185b;stroke:#c2185b}`,
j:($,$$,root)=>{
const lens=(el,r,edge,pull)=>{
  const ok=navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==='Chromium');
  const w=el.offsetWidth,h=el.offsetHeight;if(!ok||!w)return;
  // 每一點記錄要往內拿多遠的背景：紅色管左右，綠色管上下，128 是不動
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),len=Math.hypot(ax,ay);
    const depth=r-len-Math.min(Math.max(qx,qy),0),t=Math.max(0,1-Math.max(0,depth)/edge),f=t*t;
    const nx=len?ax/len:qx>qy?1:0,ny=len?ay/len:qx>qy?0:1,k=(j*w+i)*4;
    m.data[k]=128-Math.sign(px)*nx*f*127;m.data[k+1]=128-Math.sign(py)*ny*f*127;m.data[k+2]=128;m.data[k+3]=255;
  }
  x.putImageData(m,0,0);
  const id='lens'+Math.random().toString(36).slice(2),box=el.parentElement;
  if(el.lensSvg)el.lensSvg.remove();
  box.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="'+id+'" x="0" y="0" width="'+w+'" height="'+h+'" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="'+pull*2+'" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
  el.lensSvg=box.lastElementChild;
  el.style.backdropFilter='blur(2px) url(#'+id+') saturate(1.5)';
};
$$('.gl').forEach(b=>lens(b,28,16,46));
$('[aria-pressed]').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
}});
U({id:'nav-glass',c:'nav',n:'液態玻璃頁籤列',e:'Liquid glass tab bar',d:'浮在內容上的底部列，選取的水滴會滑過去。',y:['手機網頁的主要入口，3–5 個'],x:['入口超過 5 個','底下是密密麻麻的文字'],t:['水滴移動時拉長一點，停下再縮回','圖示下面留文字','內容最後要留空間，別被它蓋住'],k:'左右鍵切換',
h:`<div class="g">${GSC}<div class="gl tb" role="tablist" aria-label="主選單"><i></i>${[['home','首頁'],['cal','行程'],['heart','收藏'],['user','我的']].map((x,i)=>`<button role="tab" aria-selected="${!i}" tabindex="${i?-1:0}">${I(x[0],22)}<span>${x[1]}</span></button>`).join('')}</div></div><p class="m st" role="status">現在在：首頁</p>`,
s:GCSS+`
.sc .ph{padding-bottom:96px}
.tb{position:absolute;left:50%;bottom:20px;display:flex;width:min(92%,340px);height:68px;padding:5px;border-radius:34px;transform:translateX(-50%)}
.tb button{position:relative;flex:1;display:grid;place-items:center;align-content:center;padding:0;border:0;border-radius:29px;background:none;color:#14161c;font-size:14px;line-height:1.3}
.tb [aria-selected=true]{color:#0a4fa8;font-weight:700}
.tb i{position:absolute;top:5px;left:5px;width:calc((100% - 10px)/4);height:58px;border-radius:29px;background:#ffffffa8;box-shadow:inset 0 1px 1px #fff,0 2px 8px #0002;transition:transform .4s cubic-bezier(.3,1.3,.5,1)}
.st{padding-top:10px!important}`,
j:($,$$,root)=>{
const lens=(el,r,edge,pull)=>{
  const ok=navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==='Chromium');
  const w=el.offsetWidth,h=el.offsetHeight;if(!ok||!w)return;
  // 每一點記錄要往內拿多遠的背景：紅色管左右，綠色管上下，128 是不動
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),len=Math.hypot(ax,ay);
    const depth=r-len-Math.min(Math.max(qx,qy),0),t=Math.max(0,1-Math.max(0,depth)/edge),f=t*t;
    const nx=len?ax/len:qx>qy?1:0,ny=len?ay/len:qx>qy?0:1,k=(j*w+i)*4;
    m.data[k]=128-Math.sign(px)*nx*f*127;m.data[k+1]=128-Math.sign(py)*ny*f*127;m.data[k+2]=128;m.data[k+3]=255;
  }
  x.putImageData(m,0,0);
  const id='lens'+Math.random().toString(36).slice(2),box=el.parentElement;
  if(el.lensSvg)el.lensSvg.remove();
  box.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="'+id+'" x="0" y="0" width="'+w+'" height="'+h+'" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="'+pull*2+'" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
  el.lensSvg=box.lastElementChild;
  el.style.backdropFilter='blur(2px) url(#'+id+') saturate(1.5)';
};
const T=$$('[role=tab]'),drop=$('.tb i'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
lens($('.tb'),34,18,50);
const pick=n=>{T.forEach((x,i)=>{x.setAttribute('aria-selected',i===n);x.tabIndex=i===n?0:-1});T[n].focus({preventScroll:true});drop.style.transform='translateX('+n*100+'%)';if(!still)drop.animate([{scale:'1 1'},{scale:'1.25 .88',offset:.4},{scale:'1 1'}],380);$('.st').textContent='現在在：'+T[n].textContent};
T.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:T.length-1}[e.key];if(d){e.preventDefault();pick((i+d)%T.length)}}});
}});
U({id:'ov-glass',c:'over',n:'液態玻璃選單',e:'Liquid glass menu',d:'選單從圓按鈕裡長出來，像水滴攤開。',y:['照片、地圖上的「更多」'],x:['選項很多，或要輸入文字'],t:['從按鈕的角落長大，看得出是誰打開的','展開後墊白一點，字才讀得清楚','關閉後焦點回到按鈕'],k:'上下鍵選擇，Esc 關閉',
h:`<div class="g">${GSC}<button class="gl op" aria-label="更多" aria-haspopup="menu" aria-expanded="false">${I('more',24)}</button><div class="gl mn" role="menu" aria-label="照片" hidden>${[['edit','編輯照片'],['copy','複製連結'],['dl','下載原圖'],['trash','刪除']].map(x=>`<button role="menuitem" tabindex="-1">${I(x[0],20)}${x[1]}</button>`).join('')}</div></div><p class="m st" role="status">按右上角的圓鈕</p>`,
s:GCSS+`
.op{position:absolute;top:16px;right:22px;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;transition:opacity .15s}
.op[aria-expanded=true]{opacity:0}
.mn{position:absolute;top:16px;right:22px;width:210px;padding:8px;border-radius:26px;background:#ffffffa6;transform-origin:calc(100% - 26px) 26px}
.mn button{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:0 14px;border:0;border-radius:18px;background:none;color:#14161c;text-align:left}
.mn button:hover,.mn button:focus-visible{background:#ffffffb0}
.mn button:last-child{color:#98130c}
.st{padding-top:10px!important}`,
j:($,$$,root)=>{
const lens=(el,r,edge,pull)=>{
  const ok=navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==='Chromium');
  const w=el.offsetWidth,h=el.offsetHeight;if(!ok||!w)return;
  // 每一點記錄要往內拿多遠的背景：紅色管左右，綠色管上下，128 是不動
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),len=Math.hypot(ax,ay);
    const depth=r-len-Math.min(Math.max(qx,qy),0),t=Math.max(0,1-Math.max(0,depth)/edge),f=t*t;
    const nx=len?ax/len:qx>qy?1:0,ny=len?ay/len:qx>qy?0:1,k=(j*w+i)*4;
    m.data[k]=128-Math.sign(px)*nx*f*127;m.data[k+1]=128-Math.sign(py)*ny*f*127;m.data[k+2]=128;m.data[k+3]=255;
  }
  x.putImageData(m,0,0);
  const id='lens'+Math.random().toString(36).slice(2),box=el.parentElement;
  if(el.lensSvg)el.lensSvg.remove();
  box.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="'+id+'" x="0" y="0" width="'+w+'" height="'+h+'" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="'+pull*2+'" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
  el.lensSvg=box.lastElementChild;
  el.style.backdropFilter='blur(2px) url(#'+id+') saturate(1.5)';
};
const op=$('.op'),mn=$('.mn'),L=$$('[role=menuitem]'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let anim=null;
lens(op,26,15,44);
const grow=[{transform:'scale(.24)',opacity:0,borderRadius:'90px'},{opacity:1,offset:.35},{transform:'none',opacity:1,borderRadius:'26px'}];
const open=()=>{mn.hidden=false;op.setAttribute('aria-expanded',true);lens(mn,26,16,46);if(anim)anim.cancel();if(!still)anim=mn.animate(grow,{duration:340,easing:'cubic-bezier(.3,1.25,.5,1)'});L[0].focus({preventScroll:true})};
const close=back=>{if(op.getAttribute('aria-expanded')!=='true')return;op.setAttribute('aria-expanded',false);if(anim)anim.cancel();if(still)mn.hidden=true;else{anim=mn.animate(grow,{duration:200,direction:'reverse',easing:'ease-in'});anim.onfinish=()=>{mn.hidden=true}}if(back)op.focus({preventScroll:true})};
op.onclick=open;
L.forEach((b,i)=>b.onclick=()=>{$('.st').textContent='你選了：'+b.textContent;close(true)});
mn.onkeydown=e=>{const i=L.indexOf(e.target),d={ArrowDown:1,ArrowUp:L.length-1}[e.key];if(d){e.preventDefault();L[(i+d)%L.length].focus()}if(e.key==='Escape')close(true)};
mn.addEventListener('focusout',e=>{if(e.relatedTarget&&!mn.contains(e.relatedTarget))close(false)});
$('.sc').addEventListener('pointerdown',()=>close(false));
}});
