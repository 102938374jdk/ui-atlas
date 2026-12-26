// node tools/build-skills.cjs <暫存資料夾>：合併掃描資料，產生 js/n-skills.js
const fs=require('fs'),{execFileSync:x}=require('child_process'),S=process.argv[2];
const meta=Object.fromEntries(fs.readFileSync(S+'/meta.tsv','utf8').trim().split('\n').map(l=>{const a=l.trim().split('\t');return [a[0].toLowerCase(),a]}));
const cnt={};let tot=0;for(const p of '01')for(const l of fs.readFileSync(`${S}/${p}.jsonl`,'utf8').trim().split('\n')){const k=JSON.parse(l).k.split('/')[0];cnt[k]=(cnt[k]||0)+1;tot++}
const rows=fs.readFileSync(__dirname+'/skills-src.tsv','utf8').trim().split(/\r?\n/).map(l=>{const [r,c,d,v,t='']=l.split('\t'),m=meta[r.toLowerCase()],k=r.replace('/','_');if(!m)throw r;
 const h=x('git',['-C',`${S}/repos/${k}`,'rev-parse','--short=10','HEAD']).toString().trim();return {r,c,d,v:+v,t,s:+m[1],l:({NONE:'沒有授權檔',NOASSERTION:'自訂條款'})[m[2]]||m[2],p:m[3],n:cnt[k]||0,h}});
if(rows.length!==Object.keys(meta).length)throw 'count '+rows.length;
fs.writeFileSync(__dirname+'/../js/n-skills.js',`// 由 tools/build-skills.cjs 產生，不要直接改\nconst SKTOTAL=${tot},SKDATE='2026-12-26',SKILLS=[\n${rows.map(r=>JSON.stringify(r)).join(',\n')}];\n`);
console.log(rows.length,tot,[0,1,2].map(v=>rows.filter(r=>r.v===v).length));
