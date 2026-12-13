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
 p.setDefaultTimeout(18000);
 await p.goto(url);
 await p.waitForTimeout(1200);
 const shot=async name=>{
   if(process.env.SCREENSHOT_DIR) await p.screenshot({path:require('node:path').join(process.env.SCREENSHOT_DIR,(mobile?'phone':'desk')+name+'.png')});
 };
 await shot('menu');
 assert.deepEqual(errors,[]);
 await p.click('[data-mode=free]');
 if (mobile) {
   for (const layout of ['buttons-left','buttons-right','wheel-right','wheel-left']) {
     await p.locator('#settings').evaluate(el=>el.open=true);
     await p.selectOption('#layout',layout);
     await p.click('#start');
     await p.waitForSelector('#viewport.walking');
     await p.click('#interact');
     await p.waitForSelector('#viewport:not(.walking):not(.switching)');
     const steering=await p.locator(layout.startsWith('wheel')?'#wheel':'.arrows').boundingBox();
     const pedals=await p.locator('.pedals').boundingBox();
     assert.equal(steering.x<pedals.x,layout.endsWith('left'));
     assert.equal(await p.locator('[data-input=hardBrake]').count(),0);
     await shot(layout);
     if (layout.startsWith('buttons')) {
       const button=p.locator('.arrows [data-input=right]');
       const rect=await button.boundingBox();
       const session=await p.context().newCDPSession(p);
       await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+20,y:rect.y+20,id:3}]});
       await p.waitForSelector('.arrows button.held');
       await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     }
     await p.click('#view-pause');
     await p.click('#restart');
   }
 }else{
   for(const id of ['hatch','cab','furia']){
     await p.selectOption('#vehicle',id);
     await p.waitForFunction(id=>document.querySelector('#scene').dataset.carModel===id,id);
     await p.click('#start');
     await p.waitForSelector('#viewport.walking');
     await p.waitForTimeout(300);
     await shot(id+'walk');
     await p.mouse.move(420,330);await p.mouse.click(420,330);await p.waitForFunction(()=>!!document.pointerLockElement);await p.mouse.move(575,341);await p.waitForTimeout(300);await p.evaluate(()=>document.exitPointerLock());
     await p.waitForSelector('#center-view');
     await p.keyboard.press('f');
     await p.waitForSelector('#viewport.switching');
     await p.waitForTimeout(410);
     await shot(id+'door');
     await p.waitForSelector('#viewport:not(.walking):not(.switching)');
     await p.mouse.move(420,330);await p.mouse.click(420,330);await p.waitForFunction(()=>!!document.pointerLockElement);await p.mouse.move(640,330);await p.waitForTimeout(300);await p.evaluate(()=>document.exitPointerLock());
     await p.waitForSelector('#center-view');
     await p.waitForTimeout(500);await shot(id+'look');
     await p.keyboard.press('f');
     await p.waitForSelector('#viewport.walking:not(.switching)');
     await p.keyboard.down('w');await p.waitForTimeout(600);await p.keyboard.up('w');
     await p.click('#view-pause');await p.click('#restart');
   }
 }
 assert.deepEqual(errors,[]);
 await p.close();
}
}finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
