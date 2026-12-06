// Full-page screenshots of the live projects for the ride's boards (assets/boards/<repo>.webp).
// Run with `npm run boards` (needs Google Chrome installed). Reads src/boards.json:
//   url        page to capture
//   blur       CSS selectors to blur before the shot (logos, contact details)
//   blurText   regular expression; any element whose own text matches is blurred (phone numbers)
//   hide       CSS selectors to remove (footers with addresses)
//   hideSections  text prefixes; a <section> whose text starts with one is removed (people, brands)
// Images are 1024 px wide, at most 4096 px tall, WebP at quality 0.7, encoded by Chrome itself.
import { chromium } from 'playwright-core'
import { readFileSync, writeFileSync } from 'node:fs'

const boards=JSON.parse(readFileSync(new URL('../src/boards.json',import.meta.url)))
const only=process.argv.slice(2)
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const W=1280,OUT=1024,MAX=4096

const browser=await chromium.launch({executablePath:CHROME})
for(const [repo,b] of Object.entries(boards)){
 if(!b.url||(only.length&&!only.includes(repo)))continue
 const page=await browser.newPage({viewport:{width:W,height:800},deviceScaleFactor:1,reducedMotion:'reduce'})
 try{
  await page.goto(b.url,{waitUntil:'networkidle',timeout:45000}).catch(()=>{})
  await page.waitForTimeout(3000)
  for(const name of ['Essential only','Reject','Decline','Only essential','Reject all']){
   const btn=page.getByRole('button',{name,exact:true});if(await btn.count()){await btn.first().click().catch(()=>{});break}
  }
  // Scroll through once so lazy images and reveal-on-scroll sections load, then back to the top.
  await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,150))}scrollTo(0,0)})
  await page.waitForTimeout(1500)
  await page.evaluate(({blur,blurText,hide:gone,hideSections})=>{
   for(const s of gone||[])document.querySelectorAll(s).forEach(el=>el.style.display='none')
   for(const sec of document.querySelectorAll('section'))if((hideSections||[]).some(t=>sec.innerText.trim().startsWith(t)))sec.style.display='none'
   const hide=el=>{el.style.filter='blur(12px)'}
   for(const s of blur||[])document.querySelectorAll(s).forEach(hide)
   if(blurText){const re=new RegExp(blurText);for(const el of document.querySelectorAll('body *'))if([...el.childNodes].some(n=>n.nodeType===3&&re.test(n.textContent)))hide(el)}
   // Fixed headers and banners would repeat down a full-page shot; let them scroll with the page.
   for(const el of document.querySelectorAll('body *')){const p=getComputedStyle(el).position;if(p==='fixed'||p==='sticky')el.style.position='absolute'}
  },{blur:b.blur,blurText:b.blurText,hide:b.hide,hideSections:b.hideSections})
  const height=Math.min(await page.evaluate(()=>document.documentElement.scrollHeight),Math.round(MAX*W/OUT))
  const png=await page.screenshot({fullPage:true,clip:{x:0,y:0,width:W,height}})
  // Scale and encode in a blank page so no image library is needed.
  const enc=await browser.newPage()
  const data=await enc.evaluate(async({src,OUT})=>{
   const img=new Image();img.src=src;await img.decode()
   const c=document.createElement('canvas');c.width=OUT;c.height=Math.round(img.height*OUT/img.width)
   const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height)
   return c.toDataURL('image/webp',.7)
  },{src:'data:image/png;base64,'+png.toString('base64'),OUT})
  await enc.close()
  const buf=Buffer.from(data.split(',')[1],'base64')
  writeFileSync(new URL(`../assets/${b.image}`,import.meta.url),buf)
  console.log(repo,'ok',Math.round(buf.length/1024)+' KB',Math.round(height*OUT/W)+' px tall')
 }catch(e){console.log(repo,'fail',e.message.split('\n')[0])}
 await page.close()
}
await browser.close()
