import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import puppeteer from 'puppeteer'

const root=resolve(process.env.DIST_DIR||'dist')
const guide=resolve(process.env.GUIDE_REPO_PATH||'../claude-code-ultimate-guide')
const server=createServer(async(req,res)=>{
  try {
    let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))
    if(path!==root&&!path.startsWith(root+sep))throw Error('outside build')
    if((await stat(path)).isDirectory())path+='/index.html'
    res.setHeader('content-type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2'})[extname(path)]||'application/octet-stream')
    res.end(await readFile(path))
  } catch {res.statusCode=404;res.end('Not found')}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const origin=`http://127.0.0.1:${server.address().port}`
const browser=await puppeteer.launch({headless:true,...(process.env.PUPPETEER_EXECUTABLE_PATH?{executablePath:process.env.PUPPETEER_EXECUTABLE_PATH}:{})})
const checks=[]
function contrast(rgbA,rgbB){
  const luminance=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
  const parse=value=>{const parts=value.match(/[\d.]+/g)?.map(Number);assert.ok(parts&&parts.length>=3,`Unsupported color: ${value}`);return parts.slice(0,3)}
  const a=luminance(parse(rgbA)),b=luminance(parse(rgbB));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
async function tabTo(page,predicate,key='Tab'){
  for(let i=0;i<40;i++){
    await page.keyboard.press(key)
    if(await page.evaluate(predicate))return
  }
  throw Error('Expected control not reached through keyboard navigation')
}
try {
  for(const theme of ['light','dark']){
    const context=await browser.createBrowserContext(),page=await context.newPage()
    await page.setViewport({width:1440,height:1000})
    await page.evaluateOnNewDocument(theme=>{
      localStorage.setItem('theme',theme)
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.__testCopy=text}}})
    },theme)
    await page.setRequestInterception(true)
    page.on('request',async request=>{
      const u=new URL(request.url()),prefix='/FlorianBruniaux/claude-code-ultimate-guide/main/examples/'
      if(u.origin===origin)return request.continue()
      if(u.hostname==='raw.githubusercontent.com'&&u.pathname.startsWith(prefix)){
        const base=resolve(guide,'examples'),path=resolve(base,decodeURIComponent(u.pathname.slice(prefix.length)))
        if(path.startsWith(base+sep))try{return await request.respond({status:200,contentType:'text/plain',headers:{'access-control-allow-origin':'*'},body:await readFile(path)})}catch{}
      }
      return request.abort()
    })
    await page.goto(origin+'/examples/',{waitUntil:'networkidle0'})
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(()=>document.activeElement?.classList.contains('skip-to-content')),true)
    const skipColors=await page.$eval('.skip-to-content',e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor}))
    assert.ok(contrast(skipColors.color,skipColors.background)>=4.5,'Skip link contrast must reach 4.5:1')
    await page.keyboard.press('Enter')
    assert.equal(new URL(page.url()).hash,'#main-content')
    checks.push(`${theme}: visible skip link works`)

    await page.reload({waitUntil:'networkidle0'})
    assert.equal(await page.$eval('#announcement-banner',e=>e.getAttribute('role')),'region')
    await tabTo(page,()=>document.activeElement?.id==='ann-close')
    await page.keyboard.press('Enter')
    assert.equal(await page.$('#announcement-banner'),null)
    assert.equal(await page.evaluate(()=>document.activeElement?.tagName),'H1')
    await page.reload({waitUntil:'networkidle0'})
    assert.equal(await page.$('#announcement-banner'),null)
    checks.push(`${theme}: announcement dismissal restores focus and persists`)

    await page.keyboard.press('/')
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'searchInput')
    await page.keyboard.type('sandbox-native')
    await page.waitForSelector('[data-action="view"]',{visible:true})
    await page.waitForFunction(()=>document.querySelectorAll('.file-item').length===1)
    await tabTo(page,()=>document.activeElement?.hasAttribute('data-toggle-category'))
    const category=await page.evaluate(()=>document.activeElement?.getAttribute('data-toggle-category'))
    await page.keyboard.press('Space')
    await page.waitForFunction(category=>document.activeElement?.getAttribute('data-toggle-category')===category&&document.activeElement?.getAttribute('aria-expanded')==='false',{},category)
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('aria-expanded')),'false')
    await page.keyboard.press('Enter')
    await page.waitForFunction(category=>document.activeElement?.getAttribute('data-toggle-category')===category&&document.activeElement?.getAttribute('aria-expanded')==='true',{},category)
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('aria-expanded')),'true')
    await tabTo(page,()=>document.activeElement?.getAttribute('data-action')==='view')
    await page.keyboard.press('Enter')
    await page.waitForSelector('.file-content pre',{visible:true})
    assert.equal(await page.$eval('.file-content code',e=>e.textContent.startsWith('Error loading file:')),false,'The actual fixture content must load')
    assert.equal(await page.$eval('.file-content pre',e=>e.tabIndex),0)
    assert.ok(await page.$eval('.file-content pre',e=>e.getAttribute('aria-label')?.startsWith('Source: ')))
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('data-action')),'copy')
    await page.keyboard.press('Enter')
    await page.waitForFunction(()=>typeof window.__testCopy==='string'&&window.__testCopy===document.querySelector('.file-content code')?.textContent)
    await tabTo(page,()=>document.activeElement?.tagName==='PRE')
    await page.keyboard.press('Escape')
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'searchInput')
    assert.equal(await page.$eval('#searchInput',e=>e.value),'')
    checks.push(`${theme}: category, source region, copy adapter and Escape work by keyboard`)
    await context.close()
  }
  console.log(JSON.stringify({passed:true,scope:'Built Examples keyboard regression; clipboard uses a local test adapter.',checks},null,2))
} finally {
  let deadline
  const closed=await Promise.race([
    browser.close().then(()=>true),
    new Promise(resolve=>{deadline=setTimeout(()=>resolve(false),10000)}),
  ])
  clearTimeout(deadline)
  if(!closed){
    console.warn('Browser cleanup deadline reached; disposing remaining browser handles.')
    browser.disconnect()
    const child=browser.process()
    if(child?.exitCode===null)child.kill('SIGKILL')
    for(const stream of child?.stdio||[])stream?.destroy?.()
  }
  const stopped=new Promise(r=>server.close(r))
  server.closeAllConnections()
  await stopped
}
// Reached only after all assertions and cleanup succeeded. Assertion failures
// propagate through finally and keep a nonzero exit status.
process.exit(0)
