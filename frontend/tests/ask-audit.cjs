const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const axe=require('axe-core')
const url=process.env.AUDIT_URL || 'http://127.0.0.1:5173'
;(async()=>{
const b=await chromium.launch()
try {
const p=await b.newPage({viewport:{width:375,height:810},serviceWorkers:'block',hasTouch:true})
p.on('pageerror',e=>console.log('PageError',e.message))
p.setDefaultTimeout(6000)
const sample={id:'sample',status:'ready',title:'Saved test',description:'A collection of dashboard references',tags:['react','dashboard'],labels:{category:'Design'},image:{width:540,height:800},created_at:new Date().toISOString()}
await p.route('**/api/**',r=>{
const path=new URL(r.request().url()).pathname.split('/').pop()
if(path==='image')return r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="192" height="120"><rect fill="#72a" width="192" height="120"/></svg>'})
if (path==='stream')return r.fulfill({contentType:'text/event-stream',body:'event: answer_chunk\ndata: {"chunk":"A dashboard for design work [sample]."}\n\nevent: sources\ndata: '+JSON.stringify({sources:[sample],insufficient_evidence:false})+'\n\nevent: done\ndata: {}\n\n'})
return r.fulfill({json:({me:{id:'1',email:'review@example.test'},status:{users:1},items:{items:[sample],next_cursor:null},sample,health:{status:'ok'},ready:{status:'ok'}})[path]||{}})
})
async function audit(name){
await p.waitForTimeout(220)
await p.addScriptTag({content:axe.source})
let res=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(x=>x.target.join(' ')).slice(0,3)]))
console.log(name,JSON.stringify(res))
assert.deepEqual(res, [], name)
}
await p.goto(url+'/ask')
await p.locator('textarea').waitFor()
await audit('empty')
await p.locator('textarea').fill('Where is the dashboard?')
await p.locator('textarea').press('Enter')
await p.locator('article a').first().waitFor()
await audit('answer')
await p.getByRole('button',{name:'History',exact:true}).click()
await audit('history')
await p.getByRole('button',{name:'Switch to dark mode'}).click()
await audit('history-dark')
await p.goto(url+'/')
await p.getByRole('searchbox').waitFor()
await audit('library-dark')
await p.getByRole('button',{name:'Switch to light mode'}).click()
await audit('library')
await p.getByRole('combobox',{name:'Filter by status'}).selectOption('ready')
await audit('status')
await p.keyboard.press('Escape')
await p.getByRole('button',{name:'Any label'}).click()
await audit('label')
await p.keyboard.press('Escape')
for(const page of ['/','/ask']){
await p.goto(url+page)
await p.locator(page==='/'?'input[type=search]':'textarea').waitFor()
for(const width of [320,375,640,768,1024,1440]){
await p.setViewportSize({width,height:820})
for (const size of [100,200]){
const overflow=await p.evaluate(size=>{document.documentElement.style.fontSize=size+'%';return [innerWidth, document.documentElement.scrollWidth,Array.from(document.querySelectorAll('button,header a,input:not([hidden])')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.innerText||e.ariaLabel)]},size)
assert.ok(overflow[1]<=width && !overflow[2].length, JSON.stringify([page,width,size,overflow]))
}
}
}
}finally {await b.close()}
})()
