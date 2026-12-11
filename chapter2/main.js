import { chapter, postcard } from './story.js';
import { drawChapter, places } from './world.js';
import { Audio } from '../src/audio.js';

const $=id=>document.getElementById(id);
const stage=$('outing-world'),panel=$('outing-panel');
const dialog=$('outing-dialog'),dialogBody=$('outing-dialog-body');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const key='anas-sama:outing:v1', soundKey=key+':muted';
const read=(name)=>{try{return JSON.parse(localStorage.getItem(name))}catch{return null}};
const write=(name,value)=>{try{localStorage.setItem(name,JSON.stringify(value))}catch{/* Some local-file browsers disable storage. */}};
const load=()=>{
 const saved=read(key);
 return saved?.version===1&&places[saved.scene]&&saved.state&&Array.isArray(saved.state.photos)&&Array.isArray(saved.queue)&&
  Number.isFinite(saved.world?.x)&&Number.isFinite(saved.world?.npc)?saved:null;
};
const node=(tag,text,cls)=>{
 const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;
};
const button=(text,run,cls)=>{
 const b=node('button',text,cls);b.type='button';b.onclick=()=>{unlock();b.blur();run()};return b;
};
function actions(...children){const e=node('div',null,'actions');e.append(...children);return e}
let state,scene='room',world={x:70,npc:410},queue=[],current,mode='menu',typed;
let frame=0,last=0,ambienceAt=0;
let muted=read(soundKey)===true, audio;
const music=new Audio({music:!muted,sound:false,volume:.75});
const musicPlaces={room:'bedroom',street:'street',cafe:'cafe',ice:'cafeOut',stop:'street',tram:'street',kiosk:'sea',shore:'sunset',watch:'sunset',cart:'sea',bench:'evening',question:'bedroom',yes:'living',last:'ending'};
function unlock(){
 if(muted)return;
 music.unlock();
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{/* Audio is optional. */}
}
function tone(freq,duration,volume=.06,delay=0,type='sine'){
 if(muted||audio?.state!=='running')return;
 const at=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
 o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(volume,at+.025);
 g.gain.exponentialRampToValueAtTime(.001,at+duration);o.connect(g).connect(audio.destination);o.start(at);o.stop(at+duration);
}
function noise(duration,freq,volume){
 if(muted||audio?.state!=='running')return;
 const at=audio.currentTime,buffer=audio.createBuffer(1,Math.round(duration*audio.sampleRate),audio.sampleRate);
 const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1;
 const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
 source.buffer=buffer;filter.type='lowpass';filter.frequency.value=freq;
 gain.gain.setValueAtTime(.001,at);gain.gain.linearRampToValueAtTime(volume,at+duration*.34);
 gain.gain.exponentialRampToValueAtTime(.001,at+duration);source.connect(filter).connect(gain).connect(audio.destination);source.start();
}
function sound(name){
 if(name==='shutter'){noise(.13,2800,.22);tone(175,.13,.04)}
 if(name==='door'){noise(.42,330,.19);tone(145,.26,.04)}
 if(name==='bell'){tone(792,.42,.05);tone(1188,.34,.027,.07)}
 if(name==='tram'){noise(.85,550,.25);tone(122,.72,.04,0,'triangle')}
 if(name==='ring')tone(660,.7,.07);
 if(name==='click')tone(420,.08,.035);
}
function muteLabel(){$('outing-sound').textContent=muted?'شغّلي الصوت':'اكتمي الصوت'}
$('outing-sound').onclick=()=>{
 muted=!muted;music.preferences.music=!muted;write(soundKey,muted);muteLabel();unlock();
 if(muted){audio?.suspend().catch(()=>{});music.context?.suspend().catch(()=>{})}
};
$('outing-bag').onclick=()=>{unlock();bag()};
muteLabel();
const fresh=()=>({photos:[],date:new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',year:'numeric'}).format(new Date())});
function setup(name){
 const [x,npc]=places[name];
 return {x,npc,face:1,camera:0,rose:!!state?.rose,flavor:state?.flavor,ring:!!state?.ring,roseOtherHand:!!state?.ring,
  standAt:state?.tram,railTime:0,ride:name==='tram',sit:name==='last'&&state?.reply===2,
  box:name==='yes'?'open':null,anasHand:name==='yes'?{x:17,y:-32}:null,hiddenRose:name==='street'};
}
function checkpoint(includeCurrent=true){
 if(!state)return;
 write(key,{version:1,state,scene,world:{...world,count:0,flash:0,walk:false,npcWalk:false},
  queue:includeCurrent&&current?[current,...queue]:queue,album:mode==='album'});
}
function showMenu(){
 if(dialog.open)dialog.close();
 mode='menu';current=null;typed=null;world=setup('room');scene='room';
 stage.parentElement.hidden=false;
 $('outing-title').hidden=false;$('outing-bag').hidden=true;music.place='dawn';
 const saved=load(), buttons=[button('ابدئي اليوم',()=>start(),'primary')];
 if(saved)buttons.unshift(button('كمّلي اليوم',()=>start(saved),'primary'));
 panel.replaceChildren(actions(...buttons));
}
function start(saved){
 state=saved?.state??fresh();stage.parentElement.hidden=false;$('outing-title').hidden=true;$('outing-bag').hidden=false;
 if(saved){
  scene=saved.scene;music.place=musicPlaces[scene];world=saved.world;queue=saved.queue;current=null;
  if(saved.album){album();return}
  advance();
 }else enter('room');
}
function enter(name,arrived=setup(name)){
 scene=name;music.place=musicPlaces[name];current=null;world=arrived;queue=[...chapter(state)[name]];
 if(scene==='street')sound('door');
 checkpoint(false);advance();
}
function stopWalk(){world.walk=false;world.npcWalk=false}
function showLine(step){
 mode='line';
 const name=node('p',step.speaker+(step.message?' — رسالة':''),'speaker '+(step.speaker==='سما'?'sama':''));
 const body=node('p',null,'line');body.setAttribute('aria-label',step.text);
 typed={body,letters:Array.from(step.text),start:performance.now(),done:false};
 panel.replaceChildren(name,body,actions(button('كمّلي ›',confirm,'primary')));
 body.onclick=confirm;if(reduced)finishLine();
}
function finishLine(){if(typed){typed.body.textContent=typed.letters.join('');typed.done=true}}
function confirm(){
 if(dialog.open)return;
 if(mode==='line'){
  if(typed?.done){typed=null;advance()}else finishLine();
 }else if(mode==='action'&&near(current.x)){
  const effect=current.fx;mode='busy';paintAction();play(effect,advance);
 }
}
const near=x=>x==null||Math.abs(world.x-x)<=23;
function paintAction(){
 const active=mode==='action'&&near(current.x), walk=(mode==='action'||mode==='walk')&&current.x!=null;
 world.marker=walk?current.x:null;
 const signature=mode+':'+active;
 if(panel.dataset.active===signature)return;
 panel.dataset.active=signature;
 if(active)panel.replaceChildren(actions(button(current.label,confirm,'primary')));
 else panel.replaceChildren();
}
function showChoice(step){
 mode='choice';
 const row=actions(...step.options.map((option,index)=>button(option.label,()=>selectChoice(step,index))));
 row.classList.add('choices');panel.replaceChildren(row);
}
function selectChoice(step,index){
 if(mode!=='choice'||dialog.open||current!==step||!step.options[index])return;
 stopWalk();state[step.key]=index;
 queue.unshift(...step.options[index].items);current=null;sound('click');advance();
}
async function advance(){
 stopWalk();typed=null;world.marker=null;panel.dataset.active='';
 current=queue.shift();
 if(!current){mode='busy';panel.replaceChildren();return}
 if(current.scene){await travel(current.scene);return}
 if(current.text)showLine(current);
 else if(current.options)showChoice(current);
 else if(current.label||current.near){
  if(!near(current.x)){
   mode='busy';panel.replaceChildren();checkpoint();
   const goAlong=['ice','stop','kiosk','shore','cart','bench','last'].includes(scene);
   world.marker=current.x;
   await walkTo(current.x,goAlong?current.x-43:null);
  }
  if(current.near){advance();return}
  mode='action';paintAction();
 }
 else{mode='busy';panel.replaceChildren();play(current.fx,advance);return}
 checkpoint();
}
const nap=ms=>new Promise(resolve=>setTimeout(resolve,reduced?Math.min(ms,120):ms));
function glide(n,update){
 const start=performance.now(), length=reduced?Math.min(n,110):n;
 return new Promise(resolve=>{
  const tick=now=>{
   const f=Math.min(1,(now-start)/length);update(f*f*(3-2*f));
   if(f<1)requestAnimationFrame(tick);else resolve();
  };
  requestAnimationFrame(tick);
 });
}
const coastWalk=new Set(['shore','watch','cart','bench','question','yes','last']);
async function walkTo(target,npcTarget=null){
 const from=world.x,startNpc=world.npc,initialCamera=world.camera||0;
 const distance=Math.max(Math.abs(target-from),npcTarget==null?0:Math.abs(npcTarget-startNpc));
 if(distance<1)return;
 world.walk=Math.abs(target-from)>1;world.npcWalk=npcTarget!=null&&Math.abs(npcTarget-startNpc)>1;
 if(world.walk)world.face=Math.sign(target-from);
 if(world.npcWalk)world.anasFace=Math.sign(npcTarget-startNpc);
 world.sit=false;world.samaHand=null;world.anasHand=null;
 const camera=coastWalk.has(scene)?Math.max(0,Math.min(95,(Math.min(455,target)-225)*.43)):0;
 await glide(Math.max(350,distance*7),f=>{
  world.x=from+(target-from)*f;
  if(npcTarget!=null)world.npc=startNpc+(npcTarget-startNpc)*f;
  world.stride=f*distance/34;world.camera=initialCamera+(camera-initialCamera)*f;
 });
 stopWalk();world.anasFace=world.npc>=world.x?-1:1;
}
async function travel(name){
 mode='busy';panel.replaceChildren();checkpoint();
 if(['question','yes','last','watch'].includes(name)){
  if(name==='question'){
   world.face=world.npc>=world.x?1:-1;
   world.anasFace=-world.face;
  }
  enter(name,{...world,marker:null,zoom:0,ride:false});
  return;
 }
 const outgoing=scene==='room'?49:scene==='stop'?311:scene==='tram'?462:scene==='cafe'?49:510+(world.camera||0);
 if(scene==='room'){world.window=false;world.door=1}
 if(scene==='cafe')world.door=1;
 await walkTo(outgoing,scene==='room'?null:outgoing-42);
 await glide(230,f=>world.fade=f);
 scene=name;music.place=musicPlaces[name];world=setup(name);
 const {x,npc}=world;
 const entrance=name==='tram'?461:name==='cafe'?47:-15;
 world.x=entrance;world.npc=entrance-38;world.fade=1;
 if(name==='cafe')world.door=1;
 await glide(230,f=>world.fade=1-f);
 await walkTo(x,npc);
 world.door=0;
 enter(name,world);
}
async function takePhoto(kind){
 const before={...world};
 const camera=scene==='shore'?40:0;
 if(kind!=='objects')await walkTo(kind==='first'?250:261,kind==='first'?303:310);
 const snapshot={...world,x:kind==='first'?250:261,npc:kind==='first'?303:310,camera,photo:true,
  marker:null,zoom:0,gaze:kind==='first'?state.gaze:0,flash:0,stillLife:kind==='objects',
  ring:kind==='second',sit:false,face:1,anasFace:-1,box:null,photoKind:kind,
  samaHand:kind==='second'?{x:13,y:-40}:null,anasHand:null,rose:true,offer:false};
 world=snapshot;
 if(kind!=='objects'){
  for(let n=3;n>0;n--){world.count=n;tone(490,.13,.032);await nap(1000)}
  world.count=0;
 }
 const item={kind,scene:kind==='first'?'shore':'last',world:{...world}};
 state.photos=state.photos.filter(p=>(p.kind==='first')!==(kind==='first'));state.photos.push(item);
 sound('shutter');world.flash=1;await nap(100);world.flash=0;
 await showPhoto(item,true);
 world=kind==='objects'?before:{...before,x:world.x,npc:world.npc,face:world.face,camera:world.camera};
}
async function play(effect,done){
 switch(effect){
  case 'phone':world.phone=true;sound('click');break;
  case 'window':world.face=1;world.samaHand={x:12,y:-48};await nap(430);world.window=true;await nap(520);break;
  case 'door':sound('door');break;
  case 'adjust':world.samaHand={x:5,y:-45};await nap(410);world.samaHand=null;break;
  case 'offer':world.offer=true;world.hiddenRose=false;world.anasHand={x:17,y:-41};await nap(410);break;
  case 'rose':{
   await walkTo(world.x,world.x+48);world.anasHand={x:20,y:-42};world.samaHand={x:20,y:-42};
   await nap(420);world.offer=false;world.rose=state.rose=true;
   world.anasHand=null;await nap(220);world.samaHand=null;break;
  }
  case 'cafe':sound('bell');world.flowerOnTable=true;world.sit=true;await nap(390);break;
  case 'taste':world.samaHand={x:state.cup===0?18:12,y:world.sit?-32:-52};await nap(470);world.samaHand=null;break;
  case 'receipt':state.receipt=true;sound('click');break;
  case 'retrieve':world.flowerOnTable=false;world.sit=false;break;
  case 'iceOut':
   await walkTo(475,520);sound('bell');await glide(190,f=>world.fade=f);
   world.outside=true;world.flavor=state.flavor;world.x=-23;world.npc=13;
   await glide(190,f=>world.fade=1-f);await walkTo(216,269);break;
  case 'scoop':world.anasHand={x:24,y:-39};await nap(430);world.anasHand=null;break;
  case 'lend':world.lent=true;break;
  case 'napkin':world.anasHand={x:17,y:-36};await nap(350);world.lent=false;world.anasHand=null;break;
  case 'tramArrival':world.tramArrival=0;sound('tram');await glide(1350,f=>world.tramArrival=f);world.door=1;break;
  case 'tramDoor':sound('door');await nap(400);break;
  case 'seat':await walkTo(208,266);world.sit=true;break;
  case 'pole':await walkTo(317,376);world.samaHand={x:-13,y:-54};break;
  case 'tramStop':world.ride=false;sound('tram');await nap(490);break;
  case 'flip':await showCard(true,true);break;
  case 'card':state.card=true;sound('click');break;
  case 'setup':world.samaHand={x:16,y:-45};await nap(330);world.samaHand=null;world.tripod=true;break;
  case 'photoOne':await takePhoto('first');break;
  case 'photoTwo':await takePhoto('second');break;
  case 'stillLife':await takePhoto('objects');break;
  case 'watch':world.anasHand={x:8,y:-60};if(scene==='tram')world.emotion='laugh';await nap(690);world.anasHand=null;break;
  case 'return':await walkTo(world.x,world.x+36);break;
  case 'pocket':world.anasHand={x:1,y:-29};await nap(250);world.anasHand=null;break;
  case 'pause':await nap(580);break;
  case 'oldPhoto':await showOldPhoto();break;
  case 'approach':world.anasHand={x:-1,y:-30};await nap(260);break;
  case 'hesitate':world.anasHand={x:-4,y:-28};await glide(600,f=>world.zoom=f);world.anasHand=null;break;
  case 'openRing':
   world.anasHand={x:3,y:-30};await nap(300);world.kneel=true;world.anasHand={x:23,y:-38};world.box='closed';
   await nap(510);world.box='open';sound('ring');break;
  case 'lookRing':world.lookRing=true;await nap(440);world.lookRing=false;break;
  case 'rise':world.kneel=false;world.anasHand={x:17,y:-32};await nap(300);break;
  case 'closeRing':world.box='closed';await nap(340);world.kneel=false;world.box=null;world.anasHand=null;break;
  case 'wear':world.roseOtherHand=true;world.samaHand={x:21,y:-34};world.anasHand={x:23,y:-34};await nap(590);
   world.ring=state.ring=true;world.box=null;sound('ring');world.anasHand=null;await nap(330);world.samaHand=null;break;
  case 'sitBoth':world.sit=true;await nap(420);break;
  case 'write':state.written=postcard(state);await showCard(true,true);break;
  case 'album':album();return;
 }
 current=null;done();
}

function modal(title){
 stopWalk();$('outing-dialog-title').textContent=title;dialogBody.replaceChildren();
 if(!dialog.open)dialog.showModal();
}
$('outing-close').onclick=()=>dialog.close();
function untilClose(){return new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}))}
function preview(item){
 const canvas=node('canvas');canvas.width=480;canvas.height=270;canvas.setAttribute('aria-label',item.kind==='first'?'الصورة الأولى':'الصورة التانية');
 drawChapter(canvas,item.scene,item.world,3.6);return canvas;
}
function showPhoto(item,story=false){
 modal(item.kind==='first'?'الصورة الأولى':'الصورة التانية');dialogBody.append(preview(item),actions(button(story?'كمّلي ›':'ارجعي للألبوم',()=>dialog.close(),'primary')));
 return untilClose();
}
function cardFront(){
 const c=node('canvas');c.width=220;c.height=108;const x=c.getContext('2d');
 const rect=(x0,y,w,h,color)=>{x.fillStyle=color;x.fillRect(x0,y,w,h)};
 rect(0,0,220,108,'#f4d7a9');rect(5,5,210,98,'#e9bcab');rect(8,62,204,37,'#80a8ae');
 rect(24,40,64,31,'#60888a');rect(28,45,56,14,'#e4c4a0');for(let i=0;i<4;i++)rect(35+i*12,45,2,14,'#806275');
 rect(19,70,75,3,'#775a6d');rect(86,67,35,3,'#ac5c65');rect(118,67,3,13,'#ac5c65');rect(118,78,62,3,'#ac5c65');
 rect(148,55,53,3,'#f4d4ac');for(let i=0;i<6;i++)rect(151+i*9,55,2,13,'#f4d4ac');
 return c;
}
function cardElement(back,onFlip){
 const card=node('div',null,'postcard');
 if(back){
  if(state.written){
   card.append(node('time',state.written.date),node('p',state.written.text),node('p',state.written.detail));
   if(state.written.receipt)card.append(node('span','الإيصال','receipt'));
  }else card.append(node('div',null,'blank-card'));
 }else card.append(cardFront());
 card.append(button('قلّبي الكارت',onFlip));return card;
}
function showCard(back,story=false){
 modal('الكارت');
 const draw=()=>dialogBody.replaceChildren(cardElement(back,()=>{back=!back;draw()}),actions(button(story?'كمّلي ›':'ارجعي',()=>dialog.close(),'primary')));
 draw();return untilClose();
}
function showOldPhoto(){
 modal('الصورة القديمة');
 const item={kind:'old',scene:'last',world:{x:272,npc:314,face:1,anasFace:1,sit:true}};
 dialogBody.append(preview(item),actions(button('كمّلي ›',()=>dialog.close(),'primary')));return untilClose();
}
function bag(){
 if(!state||mode==='menu'||mode==='busy'||dialog.open)return;
 modal('الشنطة');
 const list=node('ul');
 if(state.rose)list.append(node('li','الوردة'));
 if(state.receipt)list.append(node('li','الإيصال'));
 if(!state.rose&&!state.card)list.append(node('li','الشنطة فاضية'));
 dialogBody.append(list);
 if(state.card)dialogBody.append(button('الكارت',()=>showCard(false)));
}
function album(){
 mode='album';current=null;$('outing-bag').hidden=true;$('outing-title').hidden=true;
 stage.parentElement.hidden=true;
 checkpoint(false);
 const grid=node('div',null,'photo-grid');
 for(const [i,p] of state.photos.entries()){
  const label=i===0?'الصورة الأولى':'الصورة التانية';
  const view=button(label,()=>showPhoto(p),'photo');
  view.setAttribute('aria-label',label);
  view.prepend(preview(p));grid.append(view);
 }
 let back=true;
 const card=node('div');
 const draw=()=>card.replaceChildren(cardElement(back,()=>{back=!back;draw()}));draw();
 panel.replaceChildren(node('h2','المشوار ده ليكي'),...(state.reply===2?[node('p','شوية زيادة')]:[]),grid,card,
  actions(button('العبِي من أول اليوم',()=>start(),'primary'),button('القائمة الرئيسية',showMenu)));
}

document.addEventListener('keydown',e=>{
 if(dialog.open)return;
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 if(e.repeat)return;
 if(k==='e'||(k==='Enter'||k===' ')&&e.target.tagName!=='BUTTON'&&['line','action'].includes(mode)){e.preventDefault();unlock();confirm()}
 if(mode==='choice'&&/^[1-3]$/.test(k)){e.preventDefault();unlock();selectChoice(current,Number(k)-1)}
});
function tick(now){
 const dt=last?Math.min(.04,(now-last)/1000):0;last=now;frame+=dt;
 if(!dialog.open){
  if(typed&&!typed.done){
   const n=Math.floor((now-typed.start)/18);
   if(n>=typed.letters.length)finishLine();else typed.body.textContent=typed.letters.slice(0,n).join('');
  }
  if(world.ride)world.railTime+=dt;
  if(now>ambienceAt){
   ambienceAt=now+2000;
   if(mode!=='menu'&&['shore','watch','cart','bench','question','yes','last'].includes(scene))noise(1.9,420,.11);
   if(scene==='tram'&&world.ride)noise(.9,210,.14);
  }
 }
 if(mode!=='album')drawChapter(stage,scene,world,frame);
 requestAnimationFrame(tick);
}
showMenu();requestAnimationFrame(tick);
