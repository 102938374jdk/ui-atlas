// 共用層：U() 登記元件、ICO 圖示、BASE 基本樣式、匯出程式碼
// 一筆元件：{id,c 分類,n 中文名,e 英文名,d 一句話,y 適合,x 不適合,t 重點,k 鍵盤,h HTML,s CSS,j ($,$$,root)=>{…}}
// j 只能用參數拿元素（示範跑在 Shadow DOM 裡，匯出時 root 會換成 document）
const ALL=[];const U=o=>ALL.push(o);
const P={plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6L6 18',check:'M5 12.5l4.5 4.5L19 7.5',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l4.5 4.5',menu:'M4 7h16M4 12h16M4 17h16',more:'M5 12h.01M12 12h.01M19 12h.01',heart:'M12 20S4 15 4 9.3C4 6.4 6.2 4.5 8.4 4.5c1.6 0 2.9.9 3.6 2.2.7-1.300 2-2.200 3.600-2.200 2.200 0 4.400 1.900 4.400 4.800C20 15 12 20 12 20z',star:'M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.500 20c.8-3.600 3.900-5.500 7.500-5.500s6.700 1.900 7.500 5.500',home:'M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z',bell:'M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4',trash:'M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13M10.500 10.500v6M13.500 10.500v6',edit:'M4 20l1-4.500L16 4.500l3.500 3.500-11 11zM13.500 7l3.500 3.500',copy:'M9 9h11v11H9zM5.500 15H4V4h11v1.500',link:'M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',file:'M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500',up2:'M12 16V5M7.500 9L12 4.500 16.500 9M4.500 15.500V20h15v-4.500',dl:'M12 4.500V16M7.500 11.500L12 16l4.500-4.500M4.500 16v4h15v-4',cal:'M4.500 6h15v14h-15zM4.500 10h15M8.500 3.500V7M15.500 3.500V7',eye:'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12M12 9.300a2.700 2.700 0 1 0 0 5.400 2.700 2.700 0 0 0 0-5.400',gear:'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800',info:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 11v5.500M12 7.500h.01',warn:'M12 4L2.800 20h18.400zM12 10v4.500M12 17.300h.01',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',cart:'M3 4.500h2.500l2.200 11h10l2-8H6.300M9 19.500h.01M16.500 19.500h.01',grid:'M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z',list:'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',mail:'M3.500 5.500h17v13h-17zM3.500 7l8.500 6 8.500-6',lock:'M5.500 11h13v9.500h-13zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',grip:'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2.500V5M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700',moon:'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',wifi:'M3 9.500a13 13 0 0 1 18 0M6.300 13a8 8 0 0 1 11.400 0M9.500 16.300a3.600 3.600 0 0 1 5 0M12 19.500h.01',chat:'M4 5h16v11.500h-9L6.500 20v-3.500H4z',folder:'M3.500 6h6l2 2.500h9V19h-17z',undo:'M8.500 5L4 9.500 8.500 14M4.500 9.500H14a5 5 0 0 1 0 10h-3',ext:'M14 4.500h5.500V10M19.500 4.500L11 13M9 6H4.500v13.500H18V15'};
const I=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

// 配色：a 主色 on 主色上的字 f 字 m 次要字 l 分隔線 lc 控制項邊框 s 表面 b 淺底 r 圓角
const SKINS=[
['五金行藍','#1746c7','#ffffff','#171c2e','#545b70','#dfe3ec','#7d8499','#ffffff','#f1f4fa',10],
['番茄紅','#c22f1f','#ffffff','#2a1713','#6d5650','#eadfdb','#93807a','#ffffff','#fbf2ef',10],
['海水青','#0b6b73','#ffffff','#0f2a2d','#4b6265','#d5e3e4','#71898c','#ffffff','#ecf6f6',14],
['葡萄','#6b2fa0','#ffffff','#241631','#62546f','#e4dcea','#8a7c97','#ffffff','#f6f1fa',16],
['琥珀','#8a6100','#ffffff','#241f10','#635b43','#e8e1cc','#8b8266','#ffffff','#fdf8e6',6],
['墨黑','#1c1c1c','#ffffff','#1c1c1c','#595959','#dedede','#808080','#ffffff','#f4f4f4',2],
['桃粉','#b81f66','#ffffff','#30121f','#70525f','#eedbe3','#967886','#ffffff','#fdf1f6',22],
['夜間','#8fb4ff','#0b1430','#eef1fa','#aab2c8','#343c55','#7a84a3','#171d30','#0f1424',10]];
let SK=0;
const skinVars=(k=SKINS[SK])=>`--a:${k[1]};--on:${k[2]};--f:${k[3]};--m:${k[4]};--l:${k[5]};--lc:${k[6]};--s:${k[7]};--b:${k[8]};--r:${k[9]}px;--ok:${k[0]==='夜間'?'#6fd39a':'#18794a'};--no:${k[0]==='夜間'?'#ff9b8f':'#b8261a'}`;
const BASE=()=>`.u{${skinVars()};font:16px/1.6 "Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;color:var(--f);width:100%}
.u *,.u *::before,.u *::after{box-sizing:border-box;min-width:0}
.u :where(h1,h2,h3,h4,p,ul,ol,dl,dd,figure,fieldset){margin:0;padding:0;border:0}
.u :where(ul,ol){list-style:none}
.u :where(a){color:var(--a)}
.u .i{flex:none;display:block}
.u .m{color:var(--m)}
.u :where(button,input,select,textarea){font:inherit;color:inherit}
.u :is(button,select,summary,[role=button]){cursor:pointer;touch-action:manipulation}
.u :focus-visible{outline:3px solid var(--a);outline-offset:2px}
.u .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:8px 18px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s);color:var(--f);font-weight:600;flex-shrink:0;max-width:100%;overflow-wrap:anywhere;text-decoration:none;transition:transform .12s ease-out}
.u .btn:active{transform:scale(.97)}
.u .btn.p{background:var(--a);border-color:var(--a);color:var(--on)}
.u .btn.t{border-color:transparent;background:transparent;color:var(--a)}
.u .btn:disabled{opacity:.5;cursor:not-allowed}
.u .ib{display:inline-grid;place-items:center;width:44px;height:44px;border:0;border-radius:var(--r);background:transparent;color:inherit}
.u .ib:hover{background:var(--b)}
.u .in{width:100%;min-height:44px;padding:8px 12px;border:1px solid var(--lc);border-radius:var(--r);background:var(--s)}
.u textarea.in{display:block;resize:vertical}
.u .card{background:var(--s);border:1px solid var(--l);border-radius:var(--r);padding:16px}
.u .row{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.u .col{display:grid;gap:10px}
.u .lb{display:block;font-weight:600;margin-bottom:4px}
.u .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.u [hidden]{display:none!important}
@media (prefers-reduced-motion:reduce){.u *,.u *::before,.u *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`;

const body=f=>{const s=f.toString();return s.slice(s.indexOf('=>')+2).trim().slice(1,-1).trim()};
const fmtCss=s=>s.trim().replace(/\s*\n\s*/g,'\n');
const fmtHtml=s=>s.trim().replace(/>\s*</g,'>\n<');
const fullCode=o=>`<!doctype html>
<html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${o.n}</title>
<style>
body{margin:0;padding:24px;background:${SKINS[SK][8]}}
${BASE()}
${fmtCss(o.s||'')}
</style>
<div class="u">
${o.h.trim()}
</div>
${o.j?`<script>
{
const root=document,$=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
${body(o.j)}
}
<\/script>
`:''}</html>`;
// 把示範裝進 Shadow DOM，樣式互不干擾
function mount(el,o){
  const r=el.shadowRoot||el.attachShadow({mode:'open'});
  r.innerHTML=`<style>:host{display:block;width:100%}${BASE()}${o.s||''}</style><div class="u">${o.h}</div>`;
  r.onclick=e=>{const a=e.composedPath().find(x=>x.tagName==='A');if(a&&(a.getAttribute('href')||'').startsWith('#')){e.preventDefault();const t=a.getAttribute('href').slice(1);const g=t&&r.getElementById(t);if(g){g.scrollIntoView({block:'nearest'});g.focus({preventScroll:true})}}};
  r.onsubmit=e=>e.preventDefault();
  if(o.j)o.j(s=>r.querySelector(s),s=>[...r.querySelectorAll(s)],r);
}
