'use strict';
const $=id=>document.getElementById(id), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), pick=a=>a[Math.floor(Math.random()*a.length)];
const rarity=['Común','Poco común','Raro','Épico','Legendario'];
const baits=['Lombriz','Maíz','Señuelo'],baitIcon=['worm','corn','lure'],zones=['Orilla','Centro','Fondo'];
// ID, display name, rarity, habitat, bait, weight range in g, base price, encounter weight
const species=[
 ['minnow','Pececillo',0,0,0,30,170,8,28],
 ['sardine','Sardina',0,0,2,60,220,10,24],
 ['carp','Carpa',0,1,1,620,4500,15,22],
 ['trout','Trucha',1,1,0,450,2800,24,15],
 ['catfish','Bagre',1,2,0,900,7200,27,14],
 ['angelfish','Pez ángel',1,0,1,90,410,30,12],
 ['salmon','Salmón',2,2,2,1550,9400,48,9],
 ['goldfish','Pez dorado',2,0,1,170,690,45,7],
 ['pufferfish','Pez globo',2,1,0,250,1800,50,7],
 ['koi','Koi',3,1,1,900,6100,80,4],
 ['eel','Anguila',3,2,2,810,4100,95,4],
 ['legendary_fish','Pez estelar',4,2,2,2100,12500,250,1.3]
].map(([id,name,r,z,b,min,max,v,w])=>({id,name,r,z,b,min,max,v,w}));
const fish=id=>species.find(f=>f.id===id),pic=(f,hide=false)=>'<img class="'+(hide?'unknown':'')+'" src="art/'+f.id+'.svg" alt="'+(hide?'Silueta':f.name)+'">';
const weight=g=>g<1000?g+' g':(g/1000).toFixed(2)+' kg';
const money=n=>icon('coin')+n.toLocaleString('es-MX');
const key='pocketFishing.v2',num=x=>Number.isSafeInteger(x)&&x>=0?x:0;
let s={coins:0,xp:0,girl:false,color:0,rod:1,reel:1,box:1,bait:0,baits:[true,false,false],caught:{},best:{},bag:[],total:0,rare:0,perfect:0,sold:0,released:0,claims:[],sound:true,calm:false,night:false};
let saved=true;
try{
 const data=JSON.parse(localStorage.getItem(key));
 if(data) Object.assign(s,data);
 else {
  const old=JSON.parse(localStorage.getItem('pocketFishing.v1'));
  if(old){
   s.coins=num(old.coins);s.girl=old.gender==='girl';s.rod=clamp(num(old.rod),1,5);
   s.total=num(old.total);s.rare=num(old.rare);s.xp=s.total*12;
   for(const f of species)s.caught[f.id]=num(old.seen?.[f.name]);
   for(const n of old.bag||[]){const f=species.find(x=>x.name===n);if(f)s.bag.push({id:f.id,g:0,value:f.v})}
  }
 }
}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(s));saved=true}catch{saved=false;notify('Tu navegador bloqueó el guardado local')}}
let t=0,phase='idle',elapsed=0,press=null,screen='',recent=null,notice=0;
let power=.5,hot=.54,bonus=false,target,ten=0,land=0,burst=false,change=0,hookWindow=2,wait=0,flight=0,popupTime=0;
const cap=()=>12+(s.box-1)*10,lv=()=>Math.floor((Math.sqrt(1+s.xp/7.5)-1)/2)+1,threshold=n=>30*n*(n-1);
const quests=()=>[
 ['Primer lanzamiento','Consigue tu primera captura',s.total,1,25],
 ['Buena puntería','Pesca en los círculos dorados',s.perfect,3,55],
 ['De todo un poco','Descubre especies diferentes',species.filter(f=>s.caught[f.id]).length,5,90],
 ['Vuelta al agua','Libera peces recién pescados',s.released,3,65],
 ['El mercado','Vende peces en la mochila o al pescar',s.sold,15,120],
 ['Aguas profundas','Captura peces raros o mejores',s.rare,8,150],
 ['Bajo las estrellas','Pesca un pez estelar',s.caught.legendary_fish||0,1,350],
 ['Maestría del lago','Completa el diario de especies',species.filter(f=>s.caught[f.id]).length,12,700]
];
let ac;
function tone(freq=520,len=.09,vol=.035,end=freq,delay=0,type='sine'){
 if(!s.sound||!ac)return;
 let a=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(freq,a);o.frequency.exponentialRampToValueAtTime(end,a+len);
 g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+.01);g.gain.exponentialRampToValueAtTime(.0001,a+len);
 o.connect(g).connect(ac.destination);o.start(a);o.stop(a+len+.02);
}
function initSound(){try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}}
function jingle(){[523,659,784,1046].forEach((f,i)=>tone(f,.37,.05,f,i*.085))}
function notify(m){$('toast').textContent=m;$('toast').hidden=false;notice=t+2.45}
function hud(){
 $('coins').textContent=s.coins.toLocaleString('es-MX');$('count').textContent=s.bag.length||'';
 const level=lv(),cur=s.xp-threshold(level),goal=level*60;
 $('rank').innerHTML='<b>Nivel '+level+' <small>'+cur+'/'+goal+' XP</small></b><div class="xp"><div style="width:'+100*cur/goal+'%"></div></div>';
 $('portrait').innerHTML=portrait(s.girl,s.color);
 $('person').innerHTML=fisher(s.girl,s.color);
 $('equipment').innerHTML=icon(baitIcon[s.bait])+'<span>'+baits[s.bait]+'<small>Caña Nv. '+s.rod+' · Cambiar</small></span>';
 $('ready').textContent=quests().some((q,i)=>!s.claims.includes(i)&&q[2]>=q[3])?'!':'';
 $('location').innerHTML=icon(s.night?'moon':'sun')+'Lago Trébol · '+(s.night?'Noche':'Día');
 $('lake').style.filter=s.night?'brightness(.62) saturate(.76) hue-rotate(17deg)':'';
 $('game').classList.toggle('night',s.night);
}
function controls(){
 const full=s.bag.length>=cap();
 const a={
 idle:[full?'Ver mochila':'Lanzar',full?'Vende una captura para hacer espacio':'Mantén y suelta para lanzar',full?'bag':'rod'],
 aim:['¡Suelta!','Apunta a la franja dorada','rod'],
 flight:['Lanzando…','','bob'],
 wait:['Recoger','Espera a que la boya se hunda','bob'],
 bite:['¡Engancha!','Pulsa ahora','bob'],
 fight:['Recoger','Mantén para recoger · Suelta para aflojar','rod'],
 win:['¡Captura!','','star']
 }[phase];
 $('action').innerHTML=icon(a[2])+a[0];$('action').disabled=['flight','win'].includes(phase);
 $('hint').textContent=a[1];$('meter').hidden=!['aim','fight','bite'].includes(phase);
 $('progress').hidden=phase!=='fight';$('sweet').hidden=phase!=='aim';
 $('alert').hidden=phase!=='bite';$('message').hidden=true;
 $('controls').classList.toggle('playing',['aim','fight','bite','wait'].includes(phase));
}
function set(p){phase=p;elapsed=0;controls();if(['bite','fight','aim'].includes(p))tick(0)}
function release(){press=null;$('action').classList.remove('press')}
function reset(){release();set('idle');hot=.13+Math.random()*.74}
function fail(msg){reset();notify(msg);tone(380,.42,.06,110)}
function roll(){
 let weights=species.map(f=>{
  let w=f.w*(f.z===Math.min(2,Math.floor(power*3))?5:.35)*(f.b===s.bait?2.25:1);
  if(f.r>=2)w*=1+.2*(s.rod-1)+(bonus?1.2:0);
  if(s.night && ['eel','legendary_fish','catfish'].includes(f.id))w*=1.85;
  return w;
 });
 let r=Math.random()*weights.reduce((a,b)=>a+b);
 return species.find((f,i)=>(r-=weights[i])<=0)||species[0];
}
function cast(){
 bonus=Math.abs(power-hot)<=.09;target=roll();flight=.52+.22*power;
 wait=(bonus?1.2:2.2)+Math.random()*1.95;
 hookWindow=(s.calm?4.4:2.35)+s.rod*.09-target.r*.13;
 set('flight');tone(270,.3,.025,870);
}
function down(id){
 if(press!==null||screen||['flight','win'].includes(phase))return;
 initSound();$('toast').hidden=true;
 if(phase==='idle'&&s.bag.length>=cap())return openPanel('bag');
 press=id;$('action').classList.add('press');
 if(phase==='idle'){power=.02;set('aim');tone(410,.12)}
 else if(phase==='wait')fail('Recogiste antes de la picada');
 else if(phase==='bite'){ten=20;land=6;burst=false;change=1.25;set('fight');tone(385,.22,.07,990);splash()}
}
function up(id){
 if(press!==id)return;
 release();if(phase==='aim'){if(elapsed<.15)power=.50;cast()}
}
function caught(){
 const f=target,id=f.id,g=Math.round(f.min+(f.max-f.min)*clamp(Math.random()**1.35+(bonus?.13:0)));
 const value=Math.round(f.v*(.75+.6*(g-f.min)/(f.max-f.min))*(bonus?1.25:1));
 const xp=12+f.r*7+(bonus?6:0),before=lv();
 recent={id,g,value,xp,fresh:!s.caught[id],record:g>(s.best[id]||0)};
 s.best[id]=Math.max(s.best[id]||0,g);s.caught[id]=(s.caught[id]||0)+1;
 s.total++;if(f.r>=2)s.rare++;if(bonus)s.perfect++;
 s.bag.push({id,g,value});s.xp+=xp;recent.level=before<lv();
 release();set('win');save();hud();jingle();splash();
}
let renderedMetric='';
function meter(val,label,n,color){
 if(renderedMetric===label+n)return;renderedMetric=label+n;
 $('metric').innerHTML='<span>'+label+'</span><span>'+n+'</span>';
 $('load').style.width=clamp(val,0,100)+'%';$('load').style.background=color;
}
function tick(dt){
 elapsed+=dt;t+=dt;if(notice<t)$('toast').hidden=true;
 if(phase==='aim'){
  power=.5-.5*Math.cos(elapsed*2.15);
  $('sweet').style.left=(hot-.09)*100+'%';$('sweet').style.width='18%';
  meter(power*100,zones[Math.min(2,Math.floor(power*3))],Math.floor(power*24+6)+' m','#55d9ed');
 }else if(phase==='flight'&&elapsed>=flight){
  set('wait');splash();tone(520,.19,.05,140);tone(300,.15,.04,700,.07);
  if(bonus)notify('¡Lance preciso! +25 % al valor');
 }else if(phase==='wait'&&elapsed>=wait){
  set('bite');splash();tone(850,.3,.065,1000);tone(1200,.35,.055,1200,.14);
 }else if(phase==='bite'){
  meter((1-elapsed/hookWindow)*100,'¡Picó!',Math.max(0,hookWindow-elapsed).toFixed(1)+' s','#ffca47');
  if(elapsed>hookWindow)fail('Se escapó. Engancha cuando se hunda la boya.');
 }else if(phase==='fight'){
  if(elapsed>=change){
   burst=!burst;change=elapsed+(burst?.7+Math.random()*.48:1+Math.random()*.72);
   if(burst){splash();tone(190,.2,.032,390,0,'triangle')}
  }
  const pull=press!==null,d=target.r,assist=s.calm?.65:1;
  ten+=dt*(pull?(burst?59+d*6:17+d*2)*assist/(1+.07*(s.rod-1)):burst?-32:-47);
  land+=dt*(pull?(burst?3:26)*(1+.1*(s.reel-1))/(1+d*.19):burst?-4:-2);
  if(pull&&Math.floor(t*9)!==Math.floor((t-dt)*9))tone(190+ten*4,.035,.02,145,0,'triangle');
  if(ten>=100)return fail('Se rompió el sedal. Suelta cuando el pez tire.');
  if(ten<=0){ten=0;if(!pull&&elapsed>2.5&&land<=0)return fail('El pez se soltó. Recoge cuando se calme.')}
  if(land>=100)return caught();
  land=Math.max(0,land);
  if(elapsed>45)return fail('El pez volvió al fondo del lago');
  const warning=burst||ten>73;
  meter(ten,warning?'¡Suelta!':'Mantén pulsado','Tensión '+Math.round(ten)+'%',warning?'#ff7462':'#75e690');
  $('progress').firstChild.style.width=land+'%';
  $('action').classList.toggle('danger',warning);
  const cue=warning?'¡Suelta!':'Recoger';if($('action').lastChild.textContent!==cue)$('action').lastChild.textContent=cue;
 }else if(phase==='win'&&elapsed>.6){reset();openPanel('catch')}
 if(phase!=='fight')$('action').classList.remove('danger')
}
function button(go,name,disabled=false,cls='primary'){return '<button class="'+cls+'" data-do="'+go+'" '+(disabled?'disabled':'')+'>'+name+'</button>'}
function row(im,name,desc,act=''){return '<div class="row">'+im+'<div><b>'+name+'</b><small>'+desc+'</small></div>'+act+'</div>'}
const upgrades=[
 ['rod','Caña','rod',5,85,'Más rarezas y mejor control de tensión'],
 ['reel','Carrete','bob',5,60,'Recoge un 10 % más rápido por nivel'],
 ['box','Mochila','bag',4,45,'Espacio para 10 peces más']
];
const hues=['Menta','Coral','Lavanda','Miel','Cielo'];
const titles={bag:['bag','Mochila'],shop:['shop','Tienda'],bait:['worm','Cebos'],book:['book','Diario de pesca'],quest:['quest','Retos'],profile:['star','Mi personaje'],settings:['gear','Ajustes'],pause:['bob','Pausa'],map:['sun','Lago Trébol'],catch:['star','¡Buena pesca!'],detail:['book','Ficha de especie']};
const captures=n=>n+(n===1?' captura':' capturas');
function moneyBar(txt){return '<div class="split"><b>'+txt+'</b><span class="tag">'+money(s.coins)+'</span></div>'}
let detail,confirmSale=false;
function body(){
 let h='';
 if(screen==='bag'){
  h=moneyBar(s.bag.length+' / '+cap()+' peces');
  if(!s.bag.length)return h+'<div class="center">'+icon('bag')+'<h3>Tu mochila está vacía</h3><p>Vuelve al muelle para pescar.</p></div>'+button('close','Volver',false,'primary full');
  let sum=s.bag.reduce((n,p)=>n+p.value,0);
  h+=button('all',(confirmSale?'Confirmar venta ':'Vender todo ')+money(sum),false,'primary full');
  for(let i=s.bag.length-1;i>=0;i--){
   const p=s.bag[i],f=fish(p.id);
   h+=row(pic(f),f.name,(p.g?weight(p.g):'Anterior')+' · '+rarity[f.r],button('sell-'+i,'Vender '+money(p.value)));
  }
 }else if(screen==='shop'){
  h=moneyBar('Equipo de pesca');
  for(const [k,n,ic,max,base,d] of upgrades){
   const price=base*s[k];
   h+=row(icon(ic),n+' · Nv. '+s[k],d,button('buy-'+k,s[k]>=max?'Máx.':money(price),s[k]>=max||s.coins<price));
  }
  h+='<h3>Cebos permanentes</h3>'+baitList();
 }else if(screen==='bait')h=moneyBar('Elige un cebo')+baitList()+'<p>El cebo aumenta la probabilidad de atraer sus especies favoritas. Puedes reutilizarlo en cada lance.</p>';
 else if(screen==='book'){
  h='<div class="split"><b>'+species.filter(f=>s.caught[f.id]).length+' / 12 especies</b><small>'+captures(s.total)+' · '+s.rare+(s.rare===1?' rara o mejor':' raras o mejores')+'</small></div><div class="grid">';
  for(const f of species){
   const n=s.caught[f.id];
   h+='<button class="slot" data-do="fish-'+f.id+'">'+pic(f,!n)+'<b>'+(n?f.name:'???')+'</b><small>'+(n?(s.best[f.id]?weight(s.best[f.id]):'× '+n):zones[f.z])+'</small></button>'
  }
  h+='</div><p class="note">Toca una silueta para ver dónde buscarla.</p>';
 }else if(screen==='detail'){
  const f=detail,n=s.caught[f.id];
  h='<div class="center"><div class="burst">'+pic(f,!n)+'</div><h3>'+(n?f.name:'Especie por descubrir')+'</h3><p>'+rarity[f.r]+' · '+weight(f.min)+' – '+weight(f.max)+'</p></div>'+
  row(icon(baitIcon[f.b]),baits[f.b],zones[f.z]+' · '+['6 a 13 m','14 a 21 m','22 a 30 m'][f.z]+([4,10,11].includes(species.indexOf(f))?' · Mejor de noche':''))+
  row(icon('quest'),captures(n||0),'Récord personal · '+(s.best[f.id]?weight(s.best[f.id]):'Sin registro'))+button('book','Volver al diario',false,'chip full');
 }else if(screen==='quest'){
  h=moneyBar('Premios del lago');
  quests().forEach(([name,d,n,m,v],i)=>h+=row(icon(s.claims.includes(i)?'star':'quest'),name,d+' · '+Math.min(n,m)+'/'+m,button('claim-'+i,s.claims.includes(i)?'Listo':(n>=m?'Cobrar ':'')+money(v),n<m||s.claims.includes(i))));
 }else if(screen==='profile'){
  h='<div class="flex">'+[0,1].map(i=>button('avatar-'+i,portrait(!!i,s.color)+(i?'Mujer':'Hombre'),false,'slot avatar '+(s.girl===!!i?'selected':''))).join('')+'</div><h3 class="center">Atuendo · '+hues[s.color]+'</h3><div class="flex">'+['#59c9bb','#ff8877','#ae86ef','#ffcd38','#59b4ff'].map((c,i)=>'<button aria-label="'+hues[i]+'" data-do="color-'+i+'" class="swatch '+(i===s.color?'selected':'')+'" style="background:'+c+'" '+(lv()<i?'disabled':'')+'>'+(lv()<i?i:'')+'</button>').join('')+'</div><p class="center">Los colores se desbloquean al subir de nivel.</p>'+row(icon('star'),'Nivel '+lv()+' · '+s.xp+' XP',captures(s.total)+' · '+s.sold+(s.sold===1?' venta · ':' ventas · ')+s.released+(s.released===1?' liberado':' liberados'));
 }else if(screen==='catch'){
  let p=recent,f=fish(p.id);
  h='<div class="center"><span class="tag">'+rarity[f.r]+' · +'+p.xp+' XP</span><div class="burst"><img class="prize" src="art/'+p.id+'.svg" alt=""></div><h3>'+f.name+' · '+weight(p.g)+'</h3><p>'+(p.fresh?'¡Nueva especie! ':p.record?'¡Nuevo récord! ':'')+(p.level?'¡Nivel '+lv()+'! ':'')+(bonus?'Lance preciso +25 %':'')+'</p></div>'+button('close','Guardar y seguir',false,'primary full')+'<div class="flex">'+button('cash','Vender '+money(p.value),false,'chip')+button('free','Liberar +8 XP',false,'chip')+'</div>';
 }else if(screen==='map'){
  h=row(icon('sun'),'De día','Cielo despejado',button('day','Día',!s.night))+row(icon('moon'),'De noche','Más bagres, anguilas y peces estelares',button('night','Noche',s.night))+'<p>La distancia del lance determina en qué zona pescas.</p>'+zones.map((z,i)=>row(icon('bob'),z+' · '+['6 a 13 m','14 a 21 m','22 a 30 m'][i],species.filter(f=>f.z===i).map(f=>f.name).join(', '))).join('');
 }else{
  if(screen==='settings')h=row(icon('gear'),'Sonido','Boya, carrete y capturas',button('sound',s.sound?'Sí':'No'))+row(icon('bob'),'Modo relajado','Más tiempo para enganchar y menos tensión',button('calm',s.calm?'Sí':'No'))+button('fullscreen',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa',!document.fullscreenEnabled,'chip full');
  else h=button('close','Continuar',false,'primary full')+(phase==='idle'?'':button('cancel','Cancelar lance',false,'chip full'));
  h+='<h3>Cómo pescar</h3><p>1. Mantén el botón o la barra espaciadora y suelta en la zona dorada. Un toque rápido lanza al centro.</p><p>2. Espera el signo de exclamación. Pulsa para enganchar.</p><p>3. Mantén para recoger y suelta cuando el pez tire. Llena la barra azul sin que la tensión llegue al 100 %.</p><p>4. Vende para mejorar tu equipo o libera para ganar experiencia. Pulsa Esc para pausar.</p><small>'+(saved?'Guardado automático en este navegador.':'Guardado bloqueado en este navegador.')+'</small>';
 }
 return h;
}
function baitList(){return baits.map((n,i)=>row(icon(baitIcon[i]),n,['Truchas, bagres y peces globo','Carpas, peces dorados y koi','Salmones, anguilas y peces estelares'][i],button('bait-'+i,s.baits[i]?(s.bait===i?'En uso':'Usar'):money(i*40),s.bait===i||(!s.baits[i]&&s.coins<i*40)))).join('')}
function drawPanel(){
 let [ic,title]=titles[screen];
 $('title').innerHTML=icon(ic)+title;
 $('info').innerHTML=body();
}
function openPanel(name){
 if(phase==='win')return;
 if(phase==='aim')reset();
 release();screen=name;confirmSale=false;drawPanel();
 if(!$('panel').open)$('panel').showModal();
 $('info').scrollTop=0;
}
function closePanel(){
 $('panel').close();screen='';recent=null;controls();$('action').focus({preventScroll:true});
}
function act(str){
 const [name,id]=str.split('-'),i=Number(id);
 if(name==='close')return closePanel();
 if(name==='cancel'){reset();return closePanel()}
 if(name==='book')return openPanel('book');
 if(name==='fish'){detail=fish(id);return openPanel('detail')}
 if(name==='fullscreen'){
  (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});
  return;
 }
 if(name==='all'&&!confirmSale){confirmSale=true;drawPanel();return}
 confirmSale=false;
 if(name==='cash'||name==='free'){
  if(screen!=='catch')return;
  const p=s.bag.pop();
  if(name==='cash'){s.coins+=p.value;s.sold++;notify('+'+p.value+' monedas')}
  else{s.xp+=8;s.released++;notify('De vuelta al lago · +8 XP')}
  closePanel()
 }else if(name==='all'||name==='sell'){
  const sold=name==='all'?s.bag.splice(0):s.bag.splice(i,1);
  s.sold+=sold.length;s.coins+=sold.reduce((sum,p)=>sum+p.value,0);jingle()
 }else if(name==='buy'){
  const [k,,,max,base]=upgrades.find(a=>a[0]===id),cost=base*s[k];
  if(s.coins<cost||s[k]>=max)return;
  s.coins-=cost;s[k]++;jingle()
 }else if(name==='bait'){
  if(!s.baits[i]){if(s.coins<i*40)return;s.coins-=i*40;s.baits[i]=true;jingle()}
  s.bait=i;
 }else if(name==='claim'){
  const [,,n,m,v]=quests()[i];
  if(n<m||s.claims.includes(i))return;
  s.coins+=v;s.claims.push(i);jingle()
 }else if(name==='avatar')s.girl=!!i;
 else if(name==='color'&&lv()>=i)s.color=i;
 else if(name==='sound')s.sound=!s.sound;
 else if(name==='calm')s.calm=!s.calm;
 else if(name==='night'||name==='day')s.night=name==='night';
 save();hud();controls();if(screen)drawPanel()
}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
document.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>{initSound();tone();openPanel(el.dataset.go)});
$('close').onclick=closePanel;
$('panel').addEventListener('cancel',e=>{e.preventDefault();closePanel()});
$('panel').onclick=e=>{
 if(e.target===$('panel'))return closePanel();
 const b=e.target.closest('[data-do]');
 if(b){act(b.dataset.do);tone()}
};
document.addEventListener('fullscreenchange',()=>{if(screen)drawPanel()});
const action=$('action');
action.onpointerdown=e=>{
 if(e.button||!e.isPrimary)return;
 e.preventDefault();action.setPointerCapture(e.pointerId);down(e.pointerId)
};
action.oncontextmenu=e=>e.preventDefault();
action.onpointerup=e=>up(e.pointerId);
action.onlostpointercapture=e=>{if(press===e.pointerId){if(phase==='aim')reset();else release()}};
action.onclick=e=>{if(e.detail===0){down('click');up('click')}};
document.addEventListener('keydown',e=>{
 if(screen)return;
 if(e.code==='Escape'&&!e.repeat){e.preventDefault();openPanel('pause')}
 if(e.code==='Space'&&!e.altKey&&!e.ctrlKey){e.preventDefault();if(!e.repeat)down('space')}
});
document.addEventListener('keyup',e=>{if(e.code==='Space')up('space')});
function autoPause(){if(!screen&&!['idle','win'].includes(phase))openPanel('pause')}
window.addEventListener('blur',autoPause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
hud();controls();
