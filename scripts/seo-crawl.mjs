// Read-only crawl of public sitemap pages; never requests customer/admin APIs.
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
const run = promisify(execFile)
const [baseArg, output] = process.argv.slice(2)
const base = baseArg.replace(/\/$/, '')
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const attrs = s => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1], decode(m[2])]))
const get = async url => {
  if (process.env.VERCEL_CLI_PATH) {
    const {stdout}=await run(process.execPath,[process.env.VERCEL_CLI_PATH,'curl',new URL(url).pathname,'--deployment',base,'--scope','omar41oa43-3103s-projects','--','--silent','--write-out','\n%{http_code}'],{maxBuffer:10*1024*1024,timeout:60000})
    const split=stdout.lastIndexOf('\n')
    return {status:Number(stdout.slice(split+1).trim()),final:url,text:stdout.slice(0,split)}
  }
  const r = await fetch(url, {signal:AbortSignal.timeout(60000), headers:{'User-Agent':'KBI-SEO-Audit/1.0'}})
  return {status:r.status, final:r.url, text:await r.text()}
}
const sitemap = (await get(`${base}/sitemap.xml`)).text
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => decode(m[1]))
if (!urls.length) throw new Error('No sitemap URLs found; check authentication or response before crawling')
const pages = []
for (let i=0; i<urls.length; i+=4) {
  pages.push(...await Promise.all(urls.slice(i,i+4).map(async url => {
    try {
      const r = await get(url.replace('https://kbi.services', base))
      const tags = [...r.text.matchAll(/<(?:meta|link|a)\b[^>]*>/g)].map(m=>attrs(m[0]))
      const jsonld = [...r.text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>{try{return JSON.parse(m[1])}catch{return {error:'invalid JSON'}}})
      return {url,status:r.status,final:r.final,title:decode(r.text.match(/<title>(.*?)<\/title>/s)?.[1]??''),html:attrs(r.text.match(/<html[^>]*>/)?.[0]??''),meta:Object.fromEntries(tags.filter(a=>a.name||a.property).map(a=>[a.name||a.property,a.content])),canonical:tags.filter(a=>a.rel==='canonical').map(a=>a.href),alternates:Object.fromEntries(tags.filter(a=>a.hreflang).map(a=>[a.hreflang,a.href])),links:[...new Set(tags.filter(a=>a.href).map(a=>a.href))],jsonld}
    } catch(e) {return {url,error:e.message}}
  })))
}
await fs.mkdir(path.dirname(output),{recursive:true})
await fs.writeFile(output, JSON.stringify({time:new Date().toISOString(),base,sitemap,robots:(await get(`${base}/robots.txt`)).text,pages},null,2))
const issues = pages.filter(p=>p.status!==200||JSON.stringify(p.canonical)!==JSON.stringify([p.url])||p.meta?.robots?.includes('noindex')).map(p=>p.url)
console.log(JSON.stringify({pages:pages.length,issueUrls:issues,saved:output}))
