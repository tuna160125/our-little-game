import { art, W, H } from '../src/art.js';
import { sprite, flower, handAnchor } from '../assets/characters.js';

export const places={
 room:[70,410],street:[126,246],cafe:[181,290],ice:[95,220],stop:[200,153],tram:[237,179],
 kiosk:[112,174],shore:[106,166],watch:[260,330],cart:[103,68],bench:[98,64],question:[243,292],yes:[243,292],last:[243,292]
};
const palettes={sun:'#f6c698',rose:'#d985a3',shade:'#5b3c58',ink:'#392a47',amber:'#ffe3a6',teal:'#62afad'};
const night=new Set(['bench','question','yes','last']);
const coast=new Set(['shore','watch','cart',...night]);
const bound=(x,a,b)=>Math.max(a,Math.min(b,x));
export function drawChapter(canvas,scene,w,t){
 const ctx=canvas.getContext('2d'),a=art(ctx),{box,oval,poly}=a;
 const x=w.x,npc=w.npc;
 const bench=night.has(scene), sun=scene==='room', view=scene==='room'&&w.window;
 const cam=w.camera||0;
 const background={scene:scene==='cafe'?5:scene==='street'?1:10,light:1,door:w.door||0,dusk:0,people:[]};
 ctx.clearRect(0,0,W,H);
 if(sun&&!view){
  a.world('bedroom',t,0,background);
  box(315,54,87,67,'#e9b38e');box(317,55,83,44,'#f5c9a5');oval(376,76,12,11,'#ffe5a5');
  for(let i=0;i<7;i++){const h=8+(i*7)%18;box(320+i*11,118-h,10,h,'#be8d8b')}
  box(356,55,3,65,'#9c7181');box(315,95,87,2,'#9c7181');
  poly([[324,120],[393,120],[468,256],[226,253]],'#ffda9e39');
  box(142,183,59,6,'#9e6e79');box(146,189,4,28,'#805c71');box(192,189,4,28,'#805c71');
  box(160,178,17,5,'#49394e');box(162,178,13,3,w.phone?'#d3bacb':'#ffcdb2');
  if(!w.phone&&Math.sin(t*5)>.05)oval(169,179,13,7,'#fff0b76b');
 }else if(scene==='cafe')a.world('cafe',t,0,background);
 else if(scene==='ice'&&!w.outside){
  a.world('cafe',t,0,background);
  box(318,108,139,84,'#815c80');box(321,111,133,78,'#bca6bd');
  box(323,117,129,43,'#93c1cd');box(326,120,124,23,'#b5d4d2');
  for(let i=0;i<6;i++){
   box(329+i*20,139,16,16,'#f4d1bd');oval(337+i*20,138,8,4,['#f6ba71','#997182','#edb5c0'][i%3]);
  }
  box(323,160,129,3,'#f5dad0');box(327,173,119,2,'#9e7c9c');
  box(347,88,71,13,'#684c6a');ctx.fillStyle='#ffe3bd';ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillText('آيس كريم',382,98);ctx.textAlign='start';
 }else if(scene==='tram'){
  box(0,0,W,H,'#c4857d');box(0,147,W,123,'#72576a');box(0,190,W,80,'#91747e');
  for(let i=0;i<3;i++){
   const x=18+i*155;
   box(x,42,142,103,'#63485e');box(x+4,46,134,94,'#ebbaad');
   ctx.save();ctx.beginPath();ctx.rect(x+5,47,132,92);ctx.clip();
   for(let j=0;j<8;j++){
    const at=x+((j*34-(w.railTime||0)*58+26000)%259)-35;
    const h=22+j%3*13;
    box(at,136-h,31,h,['#b08794','#c2939b','#a78e9f'][j%3]);box(at+5,140-h,6,8,'#f7d19a');
    box(at+17,144-h,6,8,'#efd4ae');
   }
   ctx.restore();box(x+69,44,4,98,'#977185');
   box(x+10,165,111,29,'#9b606d');box(x+10,193,111,8,'#e0a48b');
   box(x+14,201,5,20,'#63475d');box(x+113,201,5,20,'#63475d');
  }
  for(const p of [151,306,455]){box(p,23,4,202,'#e8bc97');box(p+4,23,2,202,'#825e71')}
  box(0,24,W,6,'#e6ad8d');box(0,233,W,2,'#ac8a89');
 }else if(coast.has(scene)){
  a.world('sunset',t,cam,{...background,hideBench:true,dusk:bench?.78:scene==='cart'?.34:scene==='watch'?.18:.075});
  if(bench){
   box(0,0,W,137,'#29265166');
   for(let i=0;i<26;i++){const p=(i*67+21)%476,y=(i*19+7)%96;box(p,y,1,i%6===0?2:1,Math.sin(t+i)>.1?'#f8dec2':'#948eb9')}
  }
  if(!bench){
   box(0,190,W,3,'#a67981');box(0,201,W,2,'#c59190');
   for(let i=0;i<10;i++)box(i*54-(cam%54),188,3,26,'#956e7c');
  }
  if(scene==='cart')flowerCart(a,344-cam,225);
  if(bench){
   const reveal=scene==='bench'?bound((x-118)/173,0,1):1;
   const bx=308-cam;
   ctx.save();ctx.globalAlpha=reveal;
   box(bx-57,187,115,9,'#8a5467');box(bx-56,188,113,2,'#ce9079');
   box(bx-56,199,113,5,'#bc7e77');box(bx-61,211,123,6,'#e6a48a');
   box(bx-53,216,4,13,'#6e4a64');box(bx+49,216,4,13,'#6e4a64');
   for(const y of [190,202]){box(bx-52,y,2,19,'#68455d');box(bx+48,y,2,19,'#68455d')}
   for(const px of [bx-99,bx+94]){box(px,98,4,127,'#754f69');box(px+1,99,1,126,'#bd8a85')}
   for(let i=0;i<19;i++){
    const px=bx-97+i*10.5,y=103+Math.sin(i/18*Math.PI)*19;
    box(px,y,11,1,'#a77d8d');oval(px,y+3,5,4,'#ffca844a');box(px-1,y+1,3,3,palettes.amber);
   }
   flowerCart(a,bx+79,226,true);flowerCart(a,bx-79,226,true);
   const px=bx-14;box(px,128,29,24,'#fce2bf');box(px+2,130,25,17,'#8773a2');
   box(px+2,141,25,4,'#d4979c');oval(px+18,139,4,4,'#f5b399');
   box(px+8,138,4,8,'#403448');box(px+13,138,4,8,'#e7b2a2');
   box(px+13,126,4,5,'#c28c72');
   ctx.restore();
   if(scene==='bench'&&reveal<.99){box(0,0,W,270,'#30294325');box(153-cam,117,3,106,'#694e73')}
  }
 }else{
  a.world('street',t,cam,background);
  if(scene==='stop'){
   box(122,110,7,112,'#684d62');box(117,104,65,16,'#759eab');box(121,106,57,12,'#b3dad0');
   ctx.fillStyle='#513f58';ctx.font='bold 9px sans-serif';ctx.fillText('محطة الترام',124,116);
   for(const y of [238,249]){box(0,y,W,2,'#5c5367');box(0,y+2,W,1,'#d6a6a1')}
   const at=-270+(w.tramArrival??0)*450;
   box(at,113,277,104,'#5d7a8b');box(at+4,117,269,79,'#86aab0');box(at+4,187,269,4,'#e0be91');
   for(let i=0;i<5;i++){
    const p=at+12+i*53;box(p,127,43,35,'#405368');box(p+3,130,37,29,'#d9bc9d');box(p+19,130,2,29,'#806b7c');
   }
   box(at+96,126,32,72,w.door?'#564657':'#759ca4');box(at+105,128,2,68,'#eebc9f');
   for(const p of [at+31,at+244])oval(p,219,13,8,'#4c4053');
  }
  if(scene==='kiosk'){
   box(272,101,123,114,'#8a596f');box(277,111,112,96,'#d89897');box(284,128,101,57,'#674558');
   for(let i=0;i<11;i++)box(270+i*12,96,12,13,i%2?'#d88e9b':'#ffe2b8');
   box(280,182,110,5,'#fac4a1');
   for(let i=0;i<7;i++){box(287+i*13,162,10,19,'#edc5a7');box(289+i*13,164,6,9,i%2?'#8abbae':'#dc97a4')}
  }
 }
 if(w.marker!=null&&!w.photo&&!view){
  const mx=w.marker-cam,y=235+Math.round(Math.sin(t*4));
  box(mx-5,y,11,1,'#ffe1a7');box(mx-4,y+1,9,1,'#ffe1a7');box(mx-2,y+2,5,1,'#ffe1a7');
 }
 if(w.tripod&&!w.photo){
  const px=(scene==='shore'?307:352)-cam;
  poly([[px,186],[px+2,186],[px+9,219],[px+7,219]],'#513b56');
  poly([[px,186],[px+2,187],[px-6,219],[px-8,219]],'#513b56');
  box(px-6,183,13,6,'#45364c');box(px-4,184,7,3,'#80a6ad');
 }
 if(w.stillLife){
  box(181,181,116,31,'#a26b75');box(181,181,116,3,'#e9a38b');
  box(229,169,32,19,'#f7dbb2');box(232,171,25,13,'#96b9b9');box(234,177,19,2,'#d77c82');
  ctx.save();ctx.translate(210,179);ctx.rotate(-1);flower(a,0,0);ctx.restore();
 }else{
  const floor=224;
  const sama={name:'Sama',x:(view?0:x-cam),y:floor,face:w.face??1,pose:w.sit?'sit':w.walk?'walk':'idle',stridePhase:w.stride,emotion:w.gaze===1?'laugh':w.emotion||'smile',hand:w.samaHand,farHand:w.roseOtherHand?{x:-9,y:-33}:null,lean:w.lookRing?2:0};
  const anas={name:'Anas',x:(view?317:npc-cam),y:floor,face:view?-1:(w.anasFace??(npc>=x?-1:1)),pose:w.kneel?'kneel':w.sit?'sit':w.npcWalk?'walk':'idle',stridePhase:w.stride,emotion:w.gaze===1?'laugh':'smile',hand:view?{x:16,y:-65}:w.anasHand};
  if(view||scene!=='room'){
   sprite(ctx,a,anas,t);
  }
  if(!view)sprite(ctx,a,sama,t);
  if(w.photo&&w.gaze===0){
   const px=sama.x;box(px-10,140,15,12,'#4c424c');oval(px-2,146,6,8,'#eab28e');
   box(px-6,144,3,1,'#50343b');box(px,144,3,1,'#50343b');box(px-4,149,4,w.photoKind==='second'?2:1,'#a35859');
  }
  const grip=(person,far=false)=>{const h=handAnchor(person,t,far);return [person.x+person.face*h.x,person.y+h.y]};
  const flowerOwner=w.flowerOnTable?null:w.rose||w.offer||view?(w.offer||w.lent||view?anas:sama):null;
  if(flowerOwner||w.flowerOnTable){
   const [px,py]=w.flowerOnTable?[245,174]:view||w.hiddenRose?[anas.x+11,anas.y-34]:grip(flowerOwner,flowerOwner===sama&&w.roseOtherHand);
   flower(a,px,py-9);
  }
  if(scene==='cafe')a.cafeTable(0,t);
  if(scene==='ice'&&w.outside){
   for(const [index,p] of [sama,anas].entries()){
    const [px,py]=grip(p);box(px-4,py-4,9,8,'#ebc2a8');oval(px,py-5,4,2,index===0&&w.flavor===1?'#a4736d':'#f7bf72');
   }
  }
  if(w.box){
   const [px,py]=grip(anas);box(px-6,py-4,13,7,'#964f71');box(px-6,py+1,13,2,'#69395b');
   if(w.box==='open'){box(px-6,py-10,13,6,'#c17c92');box(px-4,py-8,9,3,'#633b58');box(px,py-4,3,2,'#ffdf96');box(px+1,py-6,1,2,'#fff2c7')}
  }
  if(w.ring){
   const [px,py]=grip(sama);box(px+1,py-1,3,2,'#fbe09b');box(px+2,py-2,1,1,'#fff8d4');
  }
 }
 if(w.count){
  ctx.font='bold 34px Georgia';ctx.textAlign='center';ctx.fillStyle='#402a4c';ctx.fillText(w.count,242,77);ctx.fillStyle='#fff0d0';ctx.fillText(w.count,240,75);ctx.textAlign='start';
 }
 if(w.flash)box(0,0,W,H,'#fff5d6a6');
 if(w.zoom){
  const copy=document.createElement('canvas');copy.width=W;copy.height=H;copy.getContext('2d').drawImage(canvas,0,0);
  const inset=12*w.zoom;ctx.imageSmoothingEnabled=false;ctx.drawImage(copy,inset,inset,W-2*inset,H-2*inset,0,0,W,H);
 }
 if(w.fade)box(0,0,W,H,'rgba(33,25,41,'+w.fade+')');
}
function flowerCart(art,x,y,small=false){
 const {box,oval}=art;
 if(!small){box(x-27,y-47,57,32,'#8f6278');box(x-31,y-48,64,6,'#d69dae');oval(x-16,y-3,8,7,'#62445f');oval(x+19,y-3,8,7,'#62445f')}
 else{box(x-11,y-12,22,12,'#9c627c');box(x-11,y-13,22,2,'#db9e9a')}
 for(let i=0;i<(small?6:11);i++){
  const px=x+(i-(small?3:5))*(small?3:5),py=y-(small?14:47)-i%3*5;
  box(px,py,1,10,'#80a076');oval(px,py,small?2:3,2,['#e89da9','#f4c6a3','#c784ad'][i%3]);
 }
}
