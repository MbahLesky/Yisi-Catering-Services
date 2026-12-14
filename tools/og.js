// Renders social/og-image.html to the website's link-preview image.
// Usage (from the repo root): node tools/og.js
// Output: web/src/app/opengraph-image.jpg (1200 × 630). Kept under 300 KB so WhatsApp shows it.
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const out=path.resolve(__dirname,'../web/src/app/opengraph-image.jpg');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
const errs=[];p.on('requestfailed',r=>errs.push('fail '+r.url()));
await p.goto('file://'+path.resolve(__dirname,'../social/og-image.html'));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await (await p.$('section.page')).screenshot({path:out,type:'jpeg',quality:84});
console.log(out,Math.round(fs.statSync(out).size/1024)+' KB',errs);await b.close()})();
