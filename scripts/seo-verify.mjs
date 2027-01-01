import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
const data=JSON.parse(await fs.readFile(process.argv[2],'utf8'))
const errors=[]
const check=(ok,message)=>{if(!ok) errors.push(message)}
const index=new Map(data.pages.map(p=>[p.url,p]))
const titles=new Set(), descriptions=new Set()
for(const p of data.pages){
 check(p.status===200,`${p.url}: HTTP ${p.status??p.error}`)
 check(JSON.stringify(p.canonical)===JSON.stringify([p.url]),`${p.url}: canonical`)
 check(p.title&&!titles.has(p.title),`${p.url}: missing/duplicate title`);titles.add(p.title)
 check(p.meta?.description&&!descriptions.has(p.meta.description),`${p.url}: missing/duplicate description`);descriptions.add(p.meta?.description)
 check(!p.meta?.robots?.includes('noindex'),`${p.url}: noindex`)
 check(p.meta?.['og:title']===p.title,`${p.url}: OG title mismatch`)
 check(p.meta?.['twitter:title']===p.title,`${p.url}: Twitter title mismatch`)
 check(p.meta?.['og:image']&&p.meta?.['twitter:image'],`${p.url}: social image missing`)
 for(const [lang,url] of Object.entries(p.alternates??{})){
  const target=index.get(url)
  check(Boolean(target),`${p.url}: ${lang} target absent from sitemap`)
  check(target&&JSON.stringify(target.alternates)===JSON.stringify(p.alternates),`${p.url}: nonreciprocal alternates`)
 }
 for(const item of p.jsonld??[]){check(!item.error,`${p.url}: JSON parse`)}
 const flat=(p.jsonld??[]).flat()
 for(const item of flat.filter(x=>x['@type']==='Service'&&x.provider)) check(flat.some(x=>x['@id']===item.provider['@id']),`${p.url}: unresolved provider`)
}
check(data.pages.length===71,'Unexpected sitemap inventory; review intentional change')
check(data.robots.includes('OAI-SearchBot'),'OAI-SearchBot rule missing')
const output={time:new Date().toISOString(),pages:data.pages.length,errors}
await fs.writeFile(process.argv[2].replace('.json','-validation.json'),JSON.stringify(output,null,2))
console.log(JSON.stringify(output,null,2));assert.equal(errors.length,0)
