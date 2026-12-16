'use strict';
const water=$('water').getContext('2d'),line=$('line').getContext('2d');
let mobile=false,rodLen=178,near=385,far=752,scale=.91,gx,gy;
const sin=Math.sin,cos=Math.cos,pi=Math.PI;
function resize(){
 const w=$('game').clientWidth,h=$('game').clientHeight,ar=w/h;
 mobile=ar<=1.2;
 // Crop only sky and the water beyond the playable zone on wide windows.
 // Narrow windows extend the sky and the lake, preserving the dock proportions.
 const ww=mobile?Math.min(1.75*w,Math.max(1.28*w,1.13*h)):Math.max(w,1.78*h);
 const wh=ww*506/900;
 const left=mobile?-ww*.124:Math.min(0,-(ww-w)*.21);
 const top=(h-wh)*(ar>1.8?.74:.48);
 const world=$('world');
 Object.assign(world.style,{left:left+'px',top:top+'px',width:ww+'px',height:wh+'px'});
 const right=(w-left)/ww*900;
 far=Math.min(759,right-(mobile?105:95));
 near=mobile?357:380;
 scale=mobile?.79:.91;
 gx=225+41*scale;gy=344-49*scale;
 rodLen=Math.min(180,(far-gx)*.78);
 $('person').setAttribute('transform','translate('+(225-scale*67)+' '+(344-scale*163)+') scale('+scale+')');
 $('game').style.background='linear-gradient(#52b5f8 0%,#9ad7f9 50%,#229ccf 50%,#0f79b4 100%)';
}
window.addEventListener('resize',resize);resize();
function ellipse(c,x,y,w,h,color,b=0,ang=0){
 c.beginPath();c.ellipse(x,y,w,h,ang,0,pi*2);
 if(b){c.strokeStyle=color;c.lineWidth=b;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function stroke(c,d,color,width){
 c.beginPath();c.moveTo(...d[0]);if(d.length===3)c.quadraticCurveTo(...d[1],...d[2]);else c.lineTo(...d[1]);
 c.lineCap='round';c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
let drops=[];
const px=p=>near+p*(far-near),py=p=>357+31*sin(pi*p);
function splash(){
 for(let i=0;i<16;i++){
  const v=(Math.random()-.5)*110;
  const a=phase==="fight"?land*.01:phase==="win"?1:0;
  drops.push({x:px(power)*(1-a)+348*a,y:py(power)+13*a,v,b:40+Math.random()*100,a:0})
 }
}
function gleam(c,x,y,z){
 if(z<.1)return;
 c.fillStyle='#fffacc';c.beginPath();c.moveTo(x,y-z);
 for(const [dx,dy] of [[.2,-.2],[.76,0],[.2,.2],[0,1],[-.2,.2],[-.76,0],[-.2,-.2]])c.lineTo(x+z*dx,y+z*dy);
 c.fill()
}
const swimmers=[[438,342,50,1.25],[633,426,86,.93],[570,365,50,.72],[725,381,55,1.14],[393,430,36,.66],[506,335,88,.92]];
function shadow(c,x,y,size,wave,alpha=.27){
 c.save();c.translate(x,y);c.rotate(sin(wave*.43)*.12);c.scale(size,Math.abs(size));c.globalAlpha=alpha;
 c.fillStyle='#003955';c.beginPath();c.moveTo(-13,0);c.quadraticCurveTo(-10,-9,6,-3);c.lineTo(14,-6+sin(wave)*2);c.quadraticCurveTo(11,0,14,5+sin(wave)*2);c.lineTo(6,2);c.quadraticCurveTo(-9,8,-13,0);c.fill();c.restore()
}
function lake(dt){
 const c=water;c.clearRect(0,0,900,506);
 if(s.night)for(let j=0;j<39;j++)gleam(c,250+(j*119)%650,10+j*33%145,1.2+sin(t+j)*1.6);
 swimmers.forEach(([x,y,r,z],i)=>{
  const a=t*.38+i*.91;shadow(c,x+sin(a)*r,y+sin(a*2)*9,(cos(a)<0?1:-1)*z,t*8+i);
 });
 for(let i=0;i<46;i++){
  const x=339+i*127%538,y=317+i*49%180;
  const v=sin(t*1.75+i)*.5+.5;
  ellipse(c,x+v*10,y,1+v*10,.6,'rgba(216,255,255,'+v*.4+')');
  if(i%4===1)gleam(c,x+5,y,Math.pow(v,5)*5);
 }
 for(let i=0;i<12;i++){let a=t*.5+i*8;ellipse(c,44+(i*213)%805+26*sin(a),150+i*37%140+12*cos(a),2,1,'#fffb9c',0,a)}
 // The feeding ring and projected landing position use the same cast curve.
 if(['idle','aim'].includes(phase)){
  const x=px(hot),y=py(hot),r=mobile?21:29;
  ellipse(c,x,y,r,9,'#ffec7344');
  for(let i=0;i<2;i++){
   const a=(t*.67+i*.5)%1;c.globalAlpha=1-a;ellipse(c,x,y,r*(.65+a*.7),7+6*a,'#fff7a3',2);c.globalAlpha=1
  }
  shadow(c,x,y,-1.1,t*7,.42);
  for(let j=0;j<3;j++)gleam(c,x+cos(j*2)*r,y-7-j*4,4+sin(t*4+j)*3)
  if(phase==='aim'){
   const dx=px(power),dy=py(power);ellipse(c,dx,dy,14,5,'white',2);
   for(let j=1;j<24;j++){
    let k=j/24;ellipse(c,gx+(dx-gx)*k,gy+(dy-gy)*k-sin(pi*k)*90,1.7,1.7,'#ffffffdf')
   }
  }
 }
 if(phase==='wait'){
  const p=clamp(elapsed/wait);
  shadow(c,px(power)+63*(1-p),py(power)+12*(1-p),1+target.r*.12,t*9,.4*p)
 }
 for(const o of drops){
  o.a+=dt;const a=o.a,y=o.y-o.b*a+250*a*a;
  if(y<o.y)ellipse(c,o.x+a*o.v,y,1.75,2.75,'#ddffff',0,o.v/90)
 }
 drops=drops.filter(o=>o.a<.6)
}
function pole(){
 let c=line;c.clearRect(0,0,900,506);
 let angle=-.55+.025*sin(t*2),bend=9,progress=clamp(elapsed/flight);
 if(phase==='aim')angle=-.67-power*.73;
 if(phase==='flight')angle=-.30-(.37+.73*power)*(1-clamp(progress*2.6))**2;
 if(phase==='wait'||phase==='bite')angle=-.31+sin(elapsed*3)*.017;
 if(phase==='fight'){angle=-.54+sin(t*6)*.04+(burst?.19:0);bend=20+ten*.65}
 if(phase==='win')angle=-.9;
 let X=gx+cos(angle)*rodLen,Y=gy+sin(angle)*rodLen+bend;
 let bx=px(power),by=py(power);
 const idle=['idle','aim'].includes(phase);
 if(idle){bx=X+sin(t*2)*5;by=Y+66+sin(t*2.4)*2}
 if(phase==='flight'){bx=X+(bx-X)*progress;by=Y+64+(by-Y-64)*progress-sin(pi*progress)*114}
 if(phase==='fight'||phase==='win'){
  const v=phase==='win'?1:land*.01;
  bx+=v*(348-bx)+sin(t*6)*(burst?17:5);by+=v*13+sin(t*9)*3;
  shadow(c,bx,by+3,1.55+target.r*.26,t*16,.55)
 }
 if(!idle&&phase!=='flight'){
  for(let j=0;j<2;j++){const v=(t*(phase==='wait'?.74:1.9)+j*.5)%1;c.globalAlpha=1-v;ellipse(c,bx,by,9+v*29,3+v*7,'#dcffff',1.8);c.globalAlpha=1}
  by-=6;
 }
 if(phase==='bite')by+=8+sin(t*21)*4;
 if(phase==='wait')by+=sin(t*3.2)*2+Math.max(0,sin(elapsed*6-1))**8*4;
 if(phase==='win')by-=sin(clamp(elapsed/.62)*2.5)*129;
 const cable=[[X,Y],[(X+bx)/2,(Y+by)/2+(idle?0:phase==='fight'?3:23)],[bx,by-10]];
 stroke(c,cable,'#243f53aa',2.15);stroke(c,cable,'#fffbde',1.05);
 c.save();c.translate(gx,gy);c.rotate(angle);
 const d=[[0,0],[rodLen*.6,-bend*.22],[rodLen,bend]];
 // Endpoint is derived below in world space, independent of rotation and flex.
 d[2]=[rodLen+bend*sin(angle),bend*cos(angle)];
 stroke(c,d,'#4b2924',5);stroke(c,d,['#ee9d48','#69d2a6','#69cafa','#db95ff','#ffe342'][s.rod-1],2.6);
 for(const a of [.18,.52,.79,1]){
  const x=1.2*rodLen*a*(1-a)+d[2][0]*a*a,y=-.44*bend*a*(1-a)+d[2][1]*a*a;
  ellipse(c,x,y,2.4,3.7,'#452a29');ellipse(c,x,y,1,2,'#ffe789');
 }
 stroke(c,[[-20,0],[17,0]],'#482623',10);
 stroke(c,[[-20,0],[17,0]],'#985132',5.7);
 stroke(c,[[13,0],[16,0]],'#ffd354',6);
 ellipse(c,9,11,8,8,'#432628');ellipse(c,9,11,5.8,5.8,'#ffd258');ellipse(c,9,11,3.8,3.8,'#50708a');
 const a=phase==='fight'&&press!==null?t*15:.7;
 stroke(c,[[9,11],[9+10*cos(a),11+10*sin(a)]],'#432628',2.8);
 ellipse(c,9+10*cos(a),11+10*sin(a),2.8,2.8,'#4d3427');
 ellipse(c,-7,-1,8.4,7.1,'#512e27');ellipse(c,-7,-1,6.5,5.1,'#ffd2a2');
 c.restore();
 if(phase!=='win'){
  stroke(c,[[bx,by-15],[bx,by]],'#4c2a1e',5);stroke(c,[[bx,by-14],[bx,by]],'#ff6340',2.5);
  ellipse(c,bx,by,8.6,10,'#48292a');ellipse(c,bx,by,6.7,8,'#ff5132');
  c.fillStyle='#fffad7';c.beginPath();c.arc(bx,by,6.8,0,pi);c.fill();ellipse(c,bx-2.5,by-4,2,1.4,'#ffebce')
 }else if(images[target.id].naturalWidth)c.drawImage(images[target.id],bx-42,by-14,84,56);
 if(phase==='bite'){let e=$('alert');e.style.left=(bx/9-1.6)+'%';e.style.bottom=(100-by/5.06+4)+'%'}
}
const images={};for(const f of species){let i=new Image();i.src='art/'+f.id+'.svg';images[f.id]=i}
const density=clamp(window.devicePixelRatio||1,1.35,2);
for(const c of [line,water]){
 c.canvas.width=Math.round(900*density);c.canvas.height=Math.round(506*density);
 c.scale(density,density);
}
let last=performance.now();
function frame(now){
 if(!screen&&!document.hidden){
  const dt=clamp((now-last)/1000,0,.15);tick(dt);lake(dt);pole();
 }
 last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
