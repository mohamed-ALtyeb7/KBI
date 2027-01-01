import { chromium } from '@playwright/test'
import fs from 'node:fs/promises'
const [base, label] = process.argv.slice(2)
const browser = await chromium.launch({headless:true})
const results=[]
await fs.mkdir(`docs/seo-evidence/${label}`,{recursive:true})
for(const width of [390,1440]) for(const theme of ['light','dark']) for(const route of ['/services/printer-repair','/ar/services/printer-repair','/corporate','/ar/corporate']) {
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'})
  await context.addInitScript(t=>localStorage.setItem('kbi-theme',t),theme)
  const page=await context.newPage()
  const response=await page.goto(base+route,{waitUntil:'networkidle'})
  await page.evaluate(()=>document.fonts.ready)
  await page.screenshot({path:`docs/seo-evidence/${label}/${route.replaceAll('/','_')}-${width}-${theme}.png`,fullPage:true,animations:'disabled'})
  results.push({route,width,theme,status:response.status(),...await page.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,overflow:document.documentElement.scrollWidth>innerWidth+1,text:document.querySelector('#main-content')?.innerText}))})
  await context.close()
}
await browser.close()
await fs.writeFile(`docs/seo-evidence/${label}/summary.json`,JSON.stringify(results,null,2))
console.log(JSON.stringify({captures:results.length,overflow:results.filter(r=>r.overflow).length}))
