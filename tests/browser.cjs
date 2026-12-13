const {chromium,devices}=require('playwright');
const assert=require('node:assert/strict');
const url=require('url').pathToFileURL(process.cwd()+'/index.html').href;
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-webgl','--enable-unsafe-swiftshader']});
try {
for(const mobile of [false,true]){
 const p=await b.newPage(mobile?{...devices['iPhone 13'],deviceScaleFactor:1}:{viewport:{width:1200,height:780}});
 const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
 await p.addInitScript(()=>{
 const Original=window.AudioContext;
 window.AudioContext=class extends Original{
 createDynamicsCompressor(){
 const compressor=super.createDynamicsCompressor();
 window.meter=this.createAnalyser();
 compressor.connect(window.meter);
 return compressor;
 }
 };
 });
 p.setDefaultTimeout(18000);
 await p.goto(url);
 await p.waitForTimeout(1200);
 const shot=async name=>{
   if(process.env.SCREENSHOT_DIR) await p.screenshot({path:require('node:path').join(process.env.SCREENSHOT_DIR,(mobile?'phone':'desk')+name+'.png')});
 };
 await shot('menu');
 assert.deepEqual(errors,[]);
 await p.click('#settings > summary');
 await p.locator('#volume').fill('95');
 await p.click('#sound');
 assert.equal(await p.getAttribute('#sound','aria-pressed'),'false');
 await p.click('#sound');
 await p.click('#settings > summary');
 await p.click('#start');
 await p.waitForSelector('#menu',{state:'hidden'});
 if(mobile){
 const c=await p.context().newCDPSession(p);
 const w=await p.locator('#wheel').boundingBox(),g=await p.locator('[data-input=accelerate]').boundingBox();
 const touch=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{id:1,x:w.x+w.width*x,y:w.y+w.height*y},{id:2,x:g.x+20,y:g.y+20}]});
 await touch('touchStart',.5,.09);await touch('touchMove',.85,.25);
 await p.waitForFunction(()=>+document.querySelector('#speed').textContent>5);
 await p.waitForFunction(()=>+document.querySelector('#wheel').getAttribute('aria-valuenow')>0);
 await shot('drive');
 await touch('touchMove',.2,.2);
 await p.waitForFunction(()=>+document.querySelector('#wheel').getAttribute('aria-valuenow')<0);
 await shot('left');
 await touch('touchEnd');
 await p.waitForFunction(()=>document.querySelector('#wheel').getAttribute('aria-valuenow')==='0');
 }else{
 await p.keyboard.down('KeyW');
 await p.waitForFunction(()=>+document.querySelector('#speed').textContent>28);
 await shot('drive');
 await p.keyboard.up('KeyW');
 }
 const signal=await p.evaluate(()=>{let a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);return Math.max(...a.map(Math.abs))});
 console.log({mobile,signal});
 assert(signal>.02);
 if(mobile){
 await p.setViewportSize({width:844,height:390});
 await p.waitForTimeout(400);await shot('wide');
 }
 if(mobile) {
   const stop=await p.locator('[data-input=hardBrake]').boundingBox();
   const c=await p.context().newCDPSession(p);
   await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stop.x+20,y:stop.y+20,id:4}]});
   await p.waitForFunction(()=>document.querySelector('#speed').textContent==='0');
   await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }
 await p.click('#view-pause');
 await p.waitForSelector('#menu');
 if(!mobile)for(const world of ['samruddhi','harbor','willow']){
 await p.selectOption('#world',world);await p.waitForTimeout(700);
 await p.click('#start');await p.waitForTimeout(800);await shot(world);await p.click('#view-pause');
 }
 assert.deepEqual(errors,[]);
 await p.close();
}
}finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
