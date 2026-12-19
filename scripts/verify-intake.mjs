// Synthetic end-to-end verification. Requires local Chrome and unused loopback ports.
import {chromium} from 'playwright-core'
import {spawn,execFileSync} from 'node:child_process'
import {randomBytes} from 'node:crypto'
import {mkdirSync, mkdtempSync, readFileSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {setTimeout as pause} from 'node:timers/promises'
import assert from 'node:assert/strict'

const proof=process.env.PROOF_DIR||'docs/proof/phase6', folder=mkdtempSync(tmpdir()+'/shores-check-')
mkdirSync(proof,{recursive:true})
const site='http://127.0.0.1:4179', api='http://127.0.0.1:8710', owner='http://127.0.0.1:8711'
const token=randomBytes(32).toString('hex')
const children=[], errors=[], logs=[], posted=[]
const synthetic='trial@example.invalid'
let browser
async function serve(args,url,extra={}){
  const child=spawn('python3',args,{env:{PATH:process.env.PATH,...extra}})
  children.push(child)
  for(const s of [child.stdout,child.stderr])s.on('data',d=>logs.push(String(d)))
  for(let i=0;i<80;i++){
    if(child.exitCode!==null)throw Error('Server did not start')
    try{await fetch(url);return}catch{await pause(75)}
  }
  throw Error('No response from local server')
}
try {
  for (const url of [site,api,owner]) {
    const used=await fetch(url).then(()=>true,()=>false)
    assert.ok(!used,'Port already in use: '+url)
  }
  const output=folder+'/preview'
  execFileSync('python3',['src/build-index.py'],{env:{...process.env,SITE_OUTPUT:output,INTAKE_ORIGIN:'https://intake.example.invalid'}})
  await serve(['_intake/preview.py'],site,{SITE_OUTPUT:output})
  await serve(['_intake/service.py','public'],api,{SITE_ORIGIN:site,INTAKE_DIR:folder})
  await serve(['_intake/service.py','owner'],owner,{OWNER_TOKEN:token,INTAKE_DIR:folder})
  assert.equal((await fetch(site+'/_intake/owner.html')).status,404)
  assert.equal((await fetch(site+'/inbox.sqlite3')).status,404)
  assert.equal((await fetch(site+'/services/us.html')).status,200)
  assert.equal(await (await fetch(site+'/services/us.html')).text(),readFileSync('services/us.html','utf8'))
  const apiCall=(base,path,origin,auth='')=>fetch(base+path,{method:'POST',
    headers:{Origin:origin,'Content-Type':'application/json',Authorization:auth},body:'{}'})
  assert.equal((await apiCall(owner,'/list',owner)).status,401)
  assert.equal((await apiCall(owner,'/list',site,'Bearer '+token)).status,403)
  assert.equal((await apiCall(api,'/list',site)).status,404)
  browser=await chromium.launch({channel:'chrome'})
  const plain=await browser.newPage({javaScriptEnabled:false})
  await plain.goto(site+'/enquire.html')
  assert.equal(await plain.locator('form').isVisible(),false)
  assert.ok(await plain.locator('noscript a').isVisible())
  await plain.close()
  const page=await browser.newPage({reducedMotion:'reduce'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  await page.route('**/*',r=>{
    const req=r.request(),url=new URL(req.url())
    if(![site,owner,api].includes(url.origin)||url.search&&!/^\?market=(tw|au|us)$/.test(url.search)){
      errors.push('Unexpected destination or query');return r.abort()
    }
    if(url.origin===api&&req.method()==='POST')posted.push(req.postDataJSON())
    return r.continue()
  })
  const $=s=>page.locator(s)
  const screen=async(name)=>page.screenshot({path:proof+'/'+name+'.png',fullPage:true})
  const fill=async()=>{
    await $('#intake-name').fill('Demo')
    await $('#intake-email').fill(synthetic)
    await $('#intake-goal').fill('Mobile quote form <b>demo</b>')
  }
  for(const prefix of ['','zh/']){
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:844})
      await page.goto(site+'/'+prefix+'services.html')
      assert.equal(await $('.studio-head .primary').getAttribute('href'),'enquire.html')
      await page.goto(site+'/'+prefix+'enquire.html?market=us')
      await $('.intake-slot-btn').first().waitFor({timeout:5000})
      assert.equal(await $('#intake-market').inputValue(),'us')
      assert.equal(await $('#intake-timezone').inputValue(),'America/Los_Angeles')
      await $('.intake-slot-btn').first().click()
      assert.match(await $('.intake-slot-summary').innerText(),/Taipei|台北/)
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
      await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
      if(width!==320)await screen((prefix?'zh':'en')+width)
    }
    await $('a.lang').click()
    await page.waitForURL('**/enquire.html?market=us')
    assert.equal(await $('#intake-market').inputValue(),'us')
    await fill()
    await $('.intake-submit').click()
    assert.equal(await $('#intake-status').getAttribute('data-tone'),'error')
    await $('#intake-consent').check()
    if(prefix==='')await $('.intake-slot-btn').first().click()
    else await $('#intake-market').selectOption('au')
    await $('.intake-submit').click()
    await page.waitForSelector('#intake-status[data-tone=ok]',{timeout:5000})
    assert.equal(await $('#intake-email').inputValue(),'')
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0)
  }
  assert.equal(posted.length,2)
  assert.ok(posted[0].slot&&!posted[1].slot)
  assert.equal(posted[1].timezone,'Australia/Brisbane')
  await page.setViewportSize({width:980,height:900})
  await page.goto(owner)
  await $('#token').fill(token)
  await $('#unlock').click()
  await page.waitForSelector('article',{timeout:4500})
  assert.equal(await $('article').count(),2)
  assert.equal(await $('article b').count(),0)
  assert.ok((await $('main').textContent()).includes(synthetic))
  assert.ok((await $('main').textContent()).includes('客戶當地'))
  await $('article select').first().selectOption('訪談')
  await $('article textarea').first().fill('核對可用時間')
  await $('article .primary').first().click()
  await page.waitForSelector('#status:text("已儲存")')
  await $('#reload').click()
  await page.waitForSelector('#status:text("共 2")')
  assert.equal(await $('article select').first().inputValue(),'訪談')
  await screen('owner-demo')
  await $('summary').click()
  page.on('dialog',dialog=>dialog.accept())
  async function download(){
    const event=page.waitForEvent('download')
    await $('#download').click()
    return (await event).path()
  }
  const fresh=JSON.parse(readFileSync(await download()))
  assert.equal(fresh.length,2)
  assert.ok(!JSON.stringify(fresh).includes(synthetic))
  const backup=[{...fresh[0],client:'Existing'},{...fresh[1],id:'prev'}]
  await $('#backup').setInputFiles({name:'demo.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))})
  const merged=await download()
  assert.equal(JSON.parse(readFileSync(merged)).length,3)
  if(process.env.WORKBENCH_HTML){
    const bench=await browser.newPage()
    await bench.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort())
    bench.on('dialog',dialog=>dialog.accept())
    await bench.goto(pathToFileURL(process.env.WORKBENCH_HTML).href)
    await bench.locator('#restore').setInputFiles(merged)
    await bench.waitForFunction(()=>document.querySelectorAll('#list button').length===3,null,{timeout:4500})
    assert.match(await bench.locator('#list').innerText(),/Existing/)
    await bench.close()
    console.log('offline workbench restored 3 synthetic rows, existing edits retained')
  }
  await $('article .delete').first().click()
  await page.waitForFunction(()=>document.querySelectorAll('article').length===1)
  await $('#lock').click()
  await $('#unlock').waitFor()
  assert.equal(await $('article').count(),0)
  await page.route(site+'/services.html',r=>r.fulfill({contentType:'text/html',body:readFileSync('services.html')}))
  await page.route(site+'/enquire.html',r=>r.fulfill({contentType:'text/html',body:readFileSync('enquire.html')}))
  await page.goto(site+'/enquire.html')
  assert.equal(await $('form').isVisible(),false)
  await page.waitForURL(site+'/services.html')
  assert.ok(await $('.studio-head').isVisible())
  console.log('no-JS and unconfigured deployment show email fallback')
  assert.deepEqual(errors,[])
  console.log('6 layouts, bilingual POST with/without slot, consent, timezone, CRM auth/edit/delete/lock OK, 0 console errors')
  await page.route(api+'/**',r=>r.fulfill({status:503,headers:{'access-control-allow-origin':site},json:{}}))
  await page.goto(site+'/zh/enquire.html')
  await $('.intake-slot-msg a').waitFor({timeout:4000})
  await fill()
  await $('#intake-consent').check()
  await $('.intake-submit').click()
  await $('#intake-status a').waitFor({timeout:4000})
  assert.equal(await $('#intake-email').inputValue(),synthetic)
  assert.ok(!(await $('#intake-status a').getAttribute('href')).includes('?'))
  assert.ok(!logs.join('').includes(synthetic)&&!logs.join('').includes(token))
  console.log('503 fallback, no draft in URL, input retained, no PII or token in service logs')
} finally {
  await browser?.close()
  for(const child of children)child.kill()
  rmSync(folder,{recursive:true,force:true})
}
