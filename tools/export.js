// Usage: node export.js <html> <outdir> <name> <w> <h> [pdfFormat]
const {chromium}=require('playwright');
const [html,out,name,w,h,fmt]=process.argv.slice(2);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('fail '+r.url()));
await p.goto('file://'+require('path').resolve(html));
await p.waitForFunction(()=>document.body.dataset.ready||!document.querySelector('script:not([src])'),{timeout:8000});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const pages=await p.$$('section.page');
for(let i=0;i<pages.length;i++)await pages[i].screenshot({path:`${out}/${name}-${String(i+1).padStart(2,'0')}.png`});
await p.pdf(fmt?{path:`${out}/${name}.pdf`,format:fmt,printBackground:true}:{path:`${out}/${name}.pdf`,width:w+'px',height:h+'px',printBackground:true});
console.log(name,pages.length,'pages',errs);await b.close()})();
