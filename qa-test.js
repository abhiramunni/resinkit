const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/resinkit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=(el,t)=>el.dispatchEvent(new dom.window.Event(t||'input',{bubbles:true}));
// default: round d10 depth.8 count4 waste10 ratio2 pig3 kit899/1000
// one=pi*25*.8=62.83 total=62.83*4*1.1=276.46 resin184.3 hard92.15 pig8.29 cost248.3 per62.08
ok($('totalMl').textContent==='276 ml','total '+$('totalMl').textContent);
ok($('resinMl').textContent==='184 ml','resin '+$('resinMl').textContent);
ok($('hardMl').textContent==='92 ml','hard '+$('hardMl').textContent);
ok($('pigMl').textContent==='8.3 ml','pig '+$('pigMl').textContent);
ok($('layers').textContent==='1 layer','layers '+$('layers').textContent);
ok($('pourCost').textContent==='₹249','cost '+$('pourCost').textContent);
ok($('pieceCost').textContent==='₹62','per '+$('pieceCost').textContent);
ok($('mixSub').textContent.includes('4 x round coaster'),'mixsub '+$('mixSub').textContent);
ok($('heroVerdict').textContent.includes('276 ml'),'hero verdict');
// seeds: 276+420+96+1800=2592 ml, 248+378+86+1618=2330, curing 3 (30h,6h,48h)
ok($('statProjects').textContent==='4','projects '+$('statProjects').textContent);
ok($('statMl').textContent==='2,592 ml','stat ml '+$('statMl').textContent);
ok($('statSpent').textContent==='₹2,330','spent '+$('statSpent').textContent);
ok($('statCuring').textContent==='3','curing '+$('statCuring').textContent);
ok(d.querySelectorAll('#shelfGrid .proj').length===4,'4 cards');
ok($('shelfGrid').textContent.includes('Demould ready'),'demould ready present');
ok($('shelfGrid').textContent.includes('Fully cured'),'fully cured present');
// tray 30x20 depth1 count1 waste0 ratio2: area600 total600 resin400 hard200
d.querySelector('[data-mould="tray"]').click();
$('dimA').value='30';fire($('dimA'));$('dimB').value='20';fire($('dimB'));
$('depth').value='1';fire($('depth'));$('count').value='1';fire($('count'));
$('waste').value='0';fire($('waste'));
ok($('totalMl').textContent==='600 ml','tray total '+$('totalMl').textContent);
ok($('resinMl').textContent==='400 ml','tray resin');
ok($('hardMl').textContent==='200 ml','tray hard');
ok($('dimBRow').style.display!=='none','dimB visible for tray');
// depth 2.4 craft max1 -> 3 layers, total 600*2.4=1440
$('depth').value='2.4';fire($('depth'));
ok($('layers').textContent==='3 layers','3 layers '+$('layers').textContent);
ok($('totalMl').textContent==='1,440 ml','deep total '+$('totalMl').textContent);
ok($('pourNote').textContent.includes('3 layers'),'layer note');
// deep pour resin max5 -> 1 layer
$('resinType').value='5';fire($('resinType'),'change');
ok($('layers').textContent==='1 layer','deep pour 1 layer');
$('resinType').value='1';fire($('resinType'),'change');
// pigment warning
$('pigment').value='8';fire($('pigment'));
ok($('pourNote').textContent.includes('above 6%'),'pigment warning');
$('pigment').value='3';fire($('pigment'));
// ratio 1:1 on 1440 -> 720/720
$('ratio').value='1';fire($('ratio'),'change');
ok($('resinMl').textContent==='720 ml','1:1 resin '+$('resinMl').textContent);
ok($('hardMl').textContent==='720 ml','1:1 hard');
$('ratio').value='2';fire($('ratio'),'change');
// bangle outer10 wall.8 depth1 count1 waste0: pi*(25-17.64)=23.12 ->23
d.querySelector('[data-mould="bangle"]').click();
$('dimA').value='10';fire($('dimA'));$('depth').value='1';fire($('depth'));
ok($('totalMl').textContent==='23 ml','bangle total '+$('totalMl').textContent);
ok($('dimBRow').style.display==='none','dimB hidden for bangle');
// save pour adds project
$('savePour').click();
ok($('statProjects').textContent==='5','5 after save');
ok(d.querySelectorAll('#shelfGrid .proj').length===5,'5 cards');
ok($('shelfGrid').textContent.includes('Setting'),'new pour setting');
// mark first finished
d.querySelector('[data-done="0"]').click();
ok($('shelfGrid').textContent.includes('Finished'),'finished pill');
// delete first
d.querySelector('[data-del="0"]').click();
ok($('statProjects').textContent==='4','4 after delete');
// safety ticks
const boxes=d.querySelectorAll('#safetyList input[type=checkbox]');
ok(boxes.length===7,'7 safety items');
boxes[0].click();boxes[1].click();
ok($('safetyCount').textContent.startsWith('2 of 7'),'safety count '+$('safetyCount').textContent);
// quiz: answer all correctly (right indexes 1,1,1,0,1,1)
const rights=[1,1,1,0,1,1];
for(let i=0;i<6;i++){
  ok($('quizStep').textContent===`Question ${i+1} of 6`,'quiz step '+(i+1));
  d.querySelectorAll('#quizOpts button')[rights[i]].click();
  ok($('quizWhy').textContent.startsWith('Correct'),'quiz why '+(i+1));
  $('quizNext').click();
}
ok($('quizQ').textContent.includes('Flawless'),'quiz flawless '+$('quizQ').textContent);
ok($('quizBest').textContent==='6 of 6','quiz best '+$('quizBest').textContent);
$('quizNext').click(); // play again
ok($('quizStep').textContent==='Question 1 of 6','quiz restart');
// wrong answer marks right one
d.querySelectorAll('#quizOpts button')[0].click();
ok($('quizWhy').textContent.startsWith('Not quite'),'wrong why');
ok(d.querySelectorAll('#quizOpts button')[1].classList.contains('right'),'right highlighted');
// remove samples
$('removeSamples').click();
ok($('statProjects').textContent==='0','0 after remove samples');
ok($('shelfGrid').textContent.includes('empty'),'empty shelf text');
// erase two-tap
$('eraseAll').click();
ok($('eraseAll').textContent.includes('Tap again'),'erase armed');
$('eraseAll').click();
ok($('safetyCount').textContent.startsWith('0 of 7'),'safety reset');
ok(errors.length===0,'no js errors: '+errors.join(';'));
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g,'')),'no pictographic emoji');
console.log(`QA: ${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
