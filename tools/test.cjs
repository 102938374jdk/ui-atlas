// node tools/test.cjs units0|units1|flow|layout [截圖資料夾]　需要本機 Edge，每段約一分鐘內
const {chromium}=require('../../scholar-duel/tests/node_modules/playwright-core'),path=require('path');
const [mode,out]=process.argv.slice(2),url='file:///'+path.resolve(__dirname,'../index.html').replace(/\\/g,'/');
(async()=>{
const srv=await chromium.launchServer({channel:'msedge',args:['--disable-gpu','--disable-extensions']}),b=await chromium.connect(srv.wsEndpoint()),bad=[];let step='',done=0;
const quit=async n=>{console.log(mode,'完成',done,bad.length?'問題：\n'+bad.join('\n'):'沒有問題');await Promise.race([srv.close().catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);try{srv.process().kill()}catch{}process.exit(n)};
setTimeout(()=>{bad.push('逾時，停在 '+step);quit(1)},80000);
const c=await b.newContext({viewport:{width:1200,height:850}}),p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>bad.push(step+' 程式錯誤 '+e.message));p.on('console',m=>m.type()==='error'&&bad.push(step+' '+m.text()));
const go=async h=>{step=h;await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(70)},ok=(v,s)=>{done++;if(!v)bad.push(step+' '+s)};
const shot=n=>out&&p.screenshot({path:`${out}/${n}.png`});
const S=s=>p.locator('[data-u] '+s);
try{await p.goto(url,{waitUntil:'load',timeout:25000});
if(mode.startsWith('units')){const n=+mode[5],ids=await p.evaluate(()=>ALL.map(o=>o.id));if(!n)ok(new Set(ids).size===ids.length,'編號重複');
 await p.setViewportSize({width:360,height:760});if(mode.includes('n')&&mode.endsWith('n')){await p.evaluate(()=>localStorage.setItem('uia-skin',7));await p.reload()}
 for(const id of ids.filter((_,i)=>i%2===n)){await go('u-'+id);await p.waitForFunction(()=>document.querySelector('[data-u]')?.shadowRoot).catch(()=>{});await p.waitForTimeout(40);const r=await p.evaluate(()=>{const e=document.querySelector('[data-u]'),r=e.shadowRoot;if(!r)return{no:1};const u=r.querySelector('.u'),B=u.getBoundingClientRect(),w=[];
  const clip=x=>{for(let a=x.parentElement;a&&a!==u;a=a.parentElement)if(getComputedStyle(a).overflowX!=='visible')return 1;return x.closest('dialog,[hidden],.sr')};
  r.querySelectorAll('.u *').forEach(x=>{const q=x.getBoundingClientRect();if(q.width&&q.right>B.right+3&&!clip(x))w.push(x.tagName+'.'+(x.getAttribute('class')||''))});
  const noname=[...r.querySelectorAll('button,input,select,textarea,a[href]')].filter(x=>!x.closest('[hidden]')&&!(x.textContent.trim()||x.getAttribute('aria-label')||x.getAttribute('aria-labelledby')||x.labels&&x.labels.length)).map(x=>x.outerHTML.slice(0,70));
  const L=c=>c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),C=s=>(s.match(/[\d.]+/g)||[]).map(Number),low=[];
  r.querySelectorAll('.u *').forEach(x=>{if(![...x.childNodes].some(n=>n.nodeType===3&&n.data.trim())||!x.getClientRects().length||x.closest('.sr,:disabled,[aria-disabled=true],svg,option'))return;let bg=null;for(let a=x;a;a=a.parentElement){const s=getComputedStyle(a);if(+s.opacity<1||s.backgroundImage!=='none')return;const c=C(s.backgroundColor);if(c.length===3){bg=c;break}if(c[3]>0)return}bg=bg||C(getComputedStyle(document.querySelector('.sbox')).backgroundColor);const s=getComputedStyle(x),fg=C(s.color);if(fg.length>3)return;const[p,q]=[L(fg),L(bg)].sort((m,n)=>n-m),k=(p+.05)/(q+.05),z=parseFloat(s.fontSize),big=z>=24||z>=18.6&&s.fontWeight>=700;if(k<(big?3:4.5)-.01)low.push(x.textContent.trim().slice(0,12)+' '+k.toFixed(1))});
  return{low:low.slice(0,3),sw:document.documentElement.scrollWidth,w:w.slice(0,3),noname,t:/undefined|NaN|\[object/.test(u.textContent),h:B.height,code:document.querySelector('.code code').textContent}});
  ok(!r.no,'沒有裝上示範');if(r.no)continue;ok(r.sw<=360,'整頁橫向溢出 '+r.sw);ok(!r.w.length,'示範超出 '+r.w);ok(!r.noname.length,'沒有名稱 '+r.noname);ok(!r.low.length,'字看不清楚 '+r.low);ok(!r.t,'出現 undefined');ok(r.h>30,'示範是空的');ok(!/undefined/.test(r.code.split('<script>')[0]),'程式碼有 undefined');
  // 匯出的整份程式碼要能獨立執行
  if(mode[6]==='x'){const q=await c.newPage();q.on('pageerror',e=>bad.push(id+' 匯出後錯誤 '+e.message));await q.setContent(r.code);await q.close()}}}
if(mode==='flow'){
 await go('u-btn-loading');await S('.go').click();ok(await S('.go').getAttribute('aria-disabled')==='true','沒停用');
 await go('u-nv-tabs');await S('[role=tab]').first().focus();await p.keyboard.press('ArrowRight');ok(await S('#p1').isVisible(),'頁籤方向鍵');
 for(const [id,b,m] of [['nv-menu','.btn','.mn'],['btn-split','.a2','.mn']]){await go('u-'+id);await S(b).first().click();ok(await S(m).isVisible(),'選單沒開');await p.keyboard.press('ArrowDown');await p.keyboard.press('Escape');ok(!await S(m).isVisible(),'Esc 沒關')}
 await go('u-ov-modal');await S('.op').click();await S('#mi').fill('測試');await S('dialog .p').click();ok((await S('.st').innerText()).includes('已建立'),'對話框結果');await S('.op').click();await p.keyboard.press('Escape');await p.waitForTimeout(300);ok((await S('.st').innerText()).includes('沒有變更'),'Esc 結果');
 await go('u-in-combobox');await S('#cb').fill('台南');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');ok(await S('#cb').inputValue()==='台南市','自動完成');
 await go('u-in-calendar');await S('.hd button').last().click();await S('.ds button').nth(9).click();ok((await S('.st').innerText()).includes('10 日'),'日曆');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');ok((await S('.st').innerText()).includes('11 日'),'日曆方向鍵');
 await go('u-dt-table');await S('th button').first().click();ok(await S('th').first().getAttribute('aria-sort')==='ascending','排序');
 await go('u-dt-kanban');await S('[data-i="0"] button').click();ok(await S('[data-c="1"] article').count()===2,'看板');
 await go('u-mo-sort');await S('li').first().locator('button').last().click();ok((await S('li').first().innerText()).includes('跑步'),'排序');
 await go('u-nv-page');await S('[aria-label="下一頁"]').click();ok((await S('.st').innerText()).includes('第 5 頁'),'分頁');
 await go('u-nv-tree');await S('[role=treeitem]').first().focus();await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowRight');ok(await p.locator('[data-u]').getByText('封面.png').isVisible(),'樹');
 await go('u-fm-wizard');await S('#w1').fill('小雨');await S('.nx').click();await S('.nx').click();ok((await S('.sm').innerText()).includes('小雨，2 位'),'分步');
 await go('u-fm-validate');await S('.btn').click();ok(await S('.er:visible').count()===2,'驗證');
 await go('u-btn-undo');await S('.ls button').first().click();await S('.un button').click();ok(await S('.ls li').count()===3,'復原');
 await go('u-in-tags');await S('input').fill('<b>x');await p.keyboard.press('Enter');ok(await S('.tg li b').count()===0&&await S('.tg li').count()===3,'標籤跳脫');
 await go('u-nv-cmd');await S('.op').click();await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');ok((await S('.st').innerText()).includes('前往設定'),'指令');
 await go('u-pg-search');await S('label input').first().check();ok((await S('[role=status]').innerText())==='2 堂課','篩選');
 await go('u-pg-booking');await S('[value="14:00"]').check({force:true});ok(await S('aside .btn').isEnabled(),'預約');
 await go('u-bk-pricing');await S('.yr input').check();ok((await S('.pr .hi .y').innerText()).includes('3,000'),'年繳');
 step='站內';await go('home');await p.fill('#hq','購物車');await p.click('.go button');await p.waitForTimeout(150);ok(await p.locator('.grid article').count()>0,'首頁搜尋');await p.fill('#pq','zzz');ok((await p.innerText('#ct')).includes('找不到'),'搜不到');await p.fill('#pq','');
 await p.click('[data-sk="7"]');await go('u-btn-hierarchy');ok((await p.innerText('.code code')).includes('#8fb4ff'),'配色進程式碼');await p.click('[role=tab][data-t=css]');ok((await p.innerText('.code code')).includes('共用樣式'),'分頁');
 await go('skills');await p.click('[data-lv="2"]');ok(await p.locator('.sk').count()===4,'skill 篩選');await go('rules');ok((await p.innerText('.cc output')).endsWith(':1'),'對比');
 await p.click('#fold');ok(await p.evaluate(()=>document.body.classList.contains('fold')),'收合')}
 const con=await p.evaluate(()=>{const L=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),R=(a,b)=>{const[x,y]=[L(a),L(b)].sort((m,n)=>n-m);return(x+.05)/(y+.05)};return SKINS.flatMap(k=>[['on/a',k[2],k[1],4.5],['f/s',k[3],k[7],4.5],['m/b',k[4],k[8],4.5],['lc/s',k[6],k[7],3],['a/s',k[1],k[7],4.5]].filter(x=>R(x[1],x[2])<x[3]).map(x=>k[0]+' '+x[0]+' '+R(x[1],x[2]).toFixed(2)))});step='配色對比';if(mode==='flow')con.forEach(x=>bad.push('對比不足 '+x));
if(mode.startsWith('guide')){const part=mode.slice(5);
 // 文字被硬切（沒有刪節號）、或兩段文字疊在一起
 const textbad=()=>p.evaluate(()=>{const r=document.querySelector('.stage [data-u]').shadowRoot,bad=[],L=[];const w=document.createTreeWalker(r.querySelector('.u'),4);
  while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.data.trim()||e.closest('.sr,style,option,[hidden]')||!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;const g=document.createRange();g.selectNodeContents(n);const R=[...g.getClientRects()].filter(q=>q.width>1);if(!R.length)continue;
   const el=getComputedStyle(e);let cut=false,scroll=false;for(let a=e;a&&a!==r;a=a.parentElement){const s=getComputedStyle(a),q=a.getBoundingClientRect();if(/auto|scroll/.test(s.overflowX)){scroll=true;break}if(s.overflowX==='hidden'&&R.some(x=>x.right>q.right+2)){if(s.textOverflow==='ellipsis'){scroll=true;break}cut=true}}
   if(cut)bad.push('硬切：'+n.data.slice(0,12));if(!scroll)L.push([n.data.slice(0,12),R])}
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(L[i][1].some(a=>L[j][1].some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>7)))bad.push('重疊：'+L[i][0]+'／'+L[j][0]);return bad.slice(0,4)});
 const over=(sel)=>p.evaluate(sel=>{const e=document.querySelector(sel),r=e.shadowRoot,B=e.getBoundingClientRect(),w=[];const clip=x=>{for(let a=x.parentElement;a;a=a.parentElement)if(getComputedStyle(a).overflowX!=='visible')return 1;return x.closest('dialog,[hidden],.sr,svg')};r.querySelectorAll('.u *').forEach(x=>{const q=x.getBoundingClientRect();if(q.width&&q.right>B.right+3&&!clip(x))w.push(x.tagName+'.'+(x.getAttribute('class')||'')+' '+Math.round(q.right-B.right))});return w.slice(0,3)},sel);
 await p.setViewportSize({width:360,height:760});
 const W=await p.evaluate(()=>Object.keys(WORST).map(id=>{const o=ALL.find(x=>x.id===id);return [id,!!o,o?WORST[id].slice(1).filter(x=>!o.h.includes(x[0])).map(x=>x[0]):[]]}));
 if(part!=='2')for(const [id,has,miss] of W){step='極端 '+id;ok(has,'沒有這個元件');if(!has)continue;ok(!miss.length,'找不到要換的字 '+miss);await go('u-'+id);await p.click('[data-bad="1"]');const w=await over('.stage [data-u]');step='極端 '+id;ok(!w.length,'超出 '+w);ok(await p.evaluate(()=>document.documentElement.scrollWidth<=360),'整頁溢出');{const t=await textbad();ok(!t.length,'文字 '+t)}if(['dt-list','dt-comments','nv-side','bk-team','nv-steps','dt-bars'].includes(id))out&&await p.locator('.stage').screenshot({path:`${out}/w-${id}.png`,timeout:15000})}
 if(part!=='1'){const F=await p.evaluate(()=>FIXES.map(f=>f.id));for(const id of F){await go('fix-'+id);ok(await p.evaluate(()=>document.documentElement.scrollWidth<=360&&[...document.querySelectorAll('[data-f]')].every(e=>e.shadowRoot.querySelector('.u').offsetHeight>40)),'毛病頁版面')}
 await go('words');const bw=await p.evaluate(()=>WORDS.filter(w=>w[5]&&!ALL.some(o=>o.id===w[5])).map(w=>w[1]+w[5]));ok(!bw.length,'連結錯 '+bw);for(const b of await p.locator('[data-w]').all())await b.click();ok(await p.evaluate(()=>document.documentElement.scrollWidth<=360),'名詞溢出');await p.fill('#wq','彈一下');ok((await p.innerText('.ws h3')).includes('彈入'),'名詞搜尋');
 await go('fix');await p.fill('#fq','網址列');ok(await p.locator('.fg a').count()===1,'症狀搜尋');
 await go('skills');await p.click('[data-in]');ok(await p.locator('.sk').count()===3,'已安裝篩選');
 await p.setViewportSize({width:1200,height:850});
 await go('fix-image');await p.waitForTimeout(100);const pos=()=>p.evaluate(()=>[...document.querySelectorAll('[data-f]')].map(e=>Math.round(e.shadowRoot.querySelector('p').getBoundingClientRect().top)));await p.click('#go');await p.waitForTimeout(150);const a=await pos();await p.waitForTimeout(600);const b2=await pos();ok(b2[0]-a[0]>30&&b2[1]===a[1],'圖片示範沒有對比 '+a+' '+b2);
 await go('u-mo-swipe');const li=await S('li').first().boundingBox();await p.mouse.move(li.x+40,li.y+20);await p.mouse.down();await p.mouse.move(li.x+li.width*.7,li.y+20,{steps:6});await p.mouse.up();await p.waitForTimeout(350);ok(await S('li').count()===2,'滑掉');await S('.btn').click();ok(await S('li').count()===3,'放回');
 await go('u-mo-shared');await S('li button').nth(1).click();ok(await S('.bg').isVisible(),'大圖');await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(450);ok(!await S('.bg').isVisible(),'大圖關閉');
 await go('u-mo-shake');await S('.btn').click();ok((await S('#pe').innerText()).includes('不對'),'搖晃');await S('#pin').fill('2580');await S('.btn').click();ok((await S('#pe').innerText()).includes('開了'),'密碼對');
 await go('u-mo-tabline');await S('[role=tab]').first().focus();await p.keyboard.press('ArrowRight');ok((await S('.st').innerText()).includes('待付款'),'底線頁籤');
 await go('u-mo-rubber');await S('.kn').focus();await p.keyboard.press('ArrowRight');ok(+await S('.kn').getAttribute('aria-valuenow')===10,'回彈鍵盤');
 await go('u-mo-spring');await S('.btn').click();await p.waitForTimeout(300);ok(/translateX\([1-9]/.test(await S('.sp i').getAttribute('style')),'彈簧沒動');
 await go('u-in-rich');await S('.ed p').first().click();await p.keyboard.press('Control+A');await S('[data-c=italic]').click();ok(await S('.ed i, .ed em').count()>0,'斜體');
 await go('u-nav-glass');await S('[role=tab]').first().focus();await p.keyboard.press('ArrowRight');ok((await S('.st').innerText()).includes('行程'),'玻璃頁籤');
 await go('u-ov-glass');await S('.op').click();ok(await S('.mn').isVisible(),'玻璃選單開');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.waitForTimeout(400);ok((await S('.st').innerText()).includes('複製連結')&&!await S('.mn').isVisible(),'玻璃選單選');await S('.op').click();await p.keyboard.press('Escape');await p.waitForTimeout(400);ok(!await S('.mn').isVisible()&&await p.evaluate(()=>document.querySelector('.stage [data-u]').shadowRoot.activeElement?.className.includes('op')),'玻璃選單 Esc');
 await go('fix-interrupt');await p.waitForTimeout(1700);await p.click('#go');await p.waitForTimeout(150);const J=await p.evaluate(()=>new Promise(d=>{const m=[...document.querySelectorAll('[data-f]')].map(e=>e.shadowRoot.querySelector('.mn')),L=[[],[]],t0=performance.now();const f=t=>{m.forEach((x,i)=>L[i].push(+getComputedStyle(x).opacity));t-t0<450?requestAnimationFrame(f):d(L.map(a=>Math.max(...a)))};requestAnimationFrame(f)}));ok(J[0]>.93&&J[1]<.9,'中斷示範沒有對比 '+J);
}}
if(mode==='layout')for(const w of [1280,720,360]){await p.setViewportSize({width:w,height:w<500?760:850});for(const h of ['home','parts','pages','styles','rules','skills','fix','fix-email','words','u-in-calendar','u-pg-dashboard']){await go(h);await p.waitForTimeout(250);step=w+' '+h;ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'橫向溢出');ok(await p.locator('h1').first().isVisible(),'沒有標題');if(h==='pages')ok(await p.evaluate(()=>[...document.querySelectorAll('.pgs .st')].every(e=>e.clientHeight>200)&&document.querySelector('.pgs [data-u]').shadowRoot?.querySelector('.u').offsetHeight>100),'縮圖是空的');await shot(w+'-'+h)}}
}catch(e){bad.push(step+' 中斷 '+e.message.split('\n').slice(0,3).join(' '))}
await quit(bad.length?1:0)})();
