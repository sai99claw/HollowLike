{
const cv=document.getElementById('scene'),ctx=cv.getContext('2d'),wrap=document.getElementById('stage'),stat=document.getElementById('stat');
const VH=400,ROOM=1800,GY=350;
const C={ink:'#17151a',paper:'#e8dcc3',azure:'#3d82a8',azL:'#a6dcec',ver:'#d4412f',moss:'#66753f'};
const PLATS=[{x:330,y:268,w:230},{x:880,y:244,w:270},{x:1380,y:276,w:220}];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let VW=711,S=1,cssW=0,cssH=0,layers=[],tex=null,vig=null,fogA=null,fogB=null,sky=null;
function R(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const canFilter=(()=>{try{ctx.filter='blur(1px)';const ok=ctx.filter==='blur(1px)';ctx.filter='none';return ok}catch(e){return false}})();
function torn(pts,j,r){const p=new Path2D(),n=pts.length;let first=true;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,m=Math.max(1,Math.round(L/7)),nx=-dy/L,ny=dx/L;for(let k=0;k<m;k++){const t=k/m,o=(r()-.5)*j,x=a[0]+dx*t+nx*o,y=a[1]+dy*t+ny*o;if(first){p.moveTo(x,y);first=false}else p.lineTo(x,y)}}p.closePath();return p}
function ribbon(b,w0,w1){const L=[],Rr=[];for(let i=0;i<=28;i++){const t=i/28,u=1-t,x=u*u*u*b[0]+3*u*u*t*b[2]+3*u*t*t*b[4]+t*t*t*b[6],y=u*u*u*b[1]+3*u*u*t*b[3]+3*u*t*t*b[5]+t*t*t*b[7],dx=3*u*u*(b[2]-b[0])+6*u*t*(b[4]-b[2])+3*t*t*(b[6]-b[4]),dy=3*u*u*(b[3]-b[1])+6*u*t*(b[5]-b[3])+3*t*t*(b[7]-b[5]),l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*t)/2;L.push([x-dy/l*w,y+dx/l*w]);Rr.push([x+dy/l*w,y-dx/l*w])}return L.concat(Rr.reverse())}
function piece(c,p,fill,o={}){const sh=o.sh??3;if(sh){c.save();c.translate(sh,sh*1.2);c.fillStyle=o.shc||'rgba(8,6,8,.35)';c.fill(p);c.restore()}c.fillStyle=fill;c.fill(p);if(o.rim!==0){const rw=o.rw||1.5;c.save();c.clip(p);c.translate(rw,rw);c.strokeStyle=o.rim||'rgba(255,224,176,.55)';c.lineWidth=rw*2;c.stroke(p);c.restore()}if(o.line){c.strokeStyle=o.line;c.lineWidth=o.lw||1.2;c.stroke(p)}}
function blur(g,px,fn){if(canFilter){g.save();g.filter='blur('+(px*S).toFixed(1)+'px)';fn();g.restore()}else{const a=g.globalAlpha;g.globalAlpha=a*.3;for(const d of [[-1,0],[1,0],[0,-1],[0,1]]){g.save();g.translate(d[0]*px*.7,d[1]*px*.7);fn();g.restore()}g.globalAlpha=a*.4;fn();g.globalAlpha=a}}
function layer(p,draw,seed){const w=(ROOM-VW)*p+VW,c=document.createElement('canvas');c.width=Math.ceil(w*S);c.height=Math.ceil(VH*S);const g=c.getContext('2d');g.scale(S,S);draw(g,w,R(seed));return{c,p,w}}

function build(){
 const r0=R(7);
 tex=document.createElement('canvas');tex.width=tex.height=256;{const g=tex.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=200+r0()*55;d.data[i]=v;d.data[i+1]=v*.97;d.data[i+2]=v*.9;d.data[i+3]=255}g.putImageData(d,0,0);g.strokeStyle='rgba(120,100,80,.18)';for(let i=0;i<60;i++){g.lineWidth=.5+r0();g.beginPath();const x=r0()*256,y=r0()*256;g.moveTo(x,y);g.quadraticCurveTo(x+r0()*30-15,y+r0()*30-15,x+r0()*40-20,y+r0()*40-20);g.stroke()}}
 tex=ctx.createPattern(tex,'repeat');
 sky=ctx.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#d99a5c');sky.addColorStop(.35,'#8a6a5c');sky.addColorStop(.75,'#3b3036');sky.addColorStop(1,'#231d22');
 fogA=ctx.createLinearGradient(0,0,0,VH);fogA.addColorStop(0,'rgba(236,184,128,.34)');fogA.addColorStop(.6,'rgba(170,140,130,.12)');fogA.addColorStop(1,'rgba(120,110,120,.05)');
 fogB=ctx.createLinearGradient(0,230,0,VH);fogB.addColorStop(0,'rgba(200,205,215,0)');fogB.addColorStop(.6,'rgba(200,205,215,.16)');fogB.addColorStop(1,'rgba(200,205,215,.05)');
 vig=ctx.createRadialGradient(VW*.42,VH*.42,VH*.35,VW*.5,VH*.5,VW*.78);vig.addColorStop(0,'rgba(20,14,16,0)');vig.addColorStop(1,'rgba(20,14,16,.55)');
 layers=[
  layer(.18,(g,w,r)=>{const o=g.createRadialGradient(w*.22,10,10,w*.22,10,300);o.addColorStop(0,'rgba(255,214,150,.8)');o.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=o;g.fillRect(0,0,w,VH);
   const sh=[];for(let i=0;i<6;i++){const x=w*(i+.5)/6+(r()-.5)*60,tw=50+r()*60,bw=120+r()*90,l=(r()-.5)*50;sh.push(torn([[x-tw/2,-20],[x+tw/2,-20],[x+bw/2+l,VH*.72],[x+bw*.9+l,VH+20],[x-bw*.9+l,VH+20],[x-bw/2+l,VH*.72]],9,r))}
   for(let i=0;i<4;i++){const x=r()*w,y=110+r()*150;sh.push(torn(ribbon([x,y,x+120,y-70,x+260,y-40,x+380,y+50],38,18),6,r))}
   g.globalAlpha=.16;blur(g,16,()=>{g.fillStyle='#3a2e33';sh.forEach(p=>g.fill(p))});g.globalAlpha=1;
   blur(g,4,()=>{g.fillStyle='rgba(62,48,52,.42)';sh.forEach(p=>g.fill(p))});
   for(let i=0;i<40;i++){g.fillStyle='rgba(40,30,34,'+(.05+r()*.08)+')';g.beginPath();g.arc(r()*w,r()*VH,4+r()*30,0,7);g.fill()}
  },11),
  layer(.42,(g,w,r)=>{for(let i=0;i<7;i++){const x=i*w/6-120+r()*80,y=VH*(.85+r()*.1),h=180+r()*120,sp=260+r()*180;const p=torn(ribbon([x,y,x+sp*.2,y-h,x+sp*.75,y-h,x+sp,y],46,26),5,r);blur(g,1.2,()=>piece(g,p,'rgba(52,40,40,.8)',{sh:6,shc:'rgba(10,6,8,.25)',rim:'rgba(255,190,120,.45)',rw:2}))}
   for(let i=0;i<14;i++){const x=r()*w,l=60+r()*160;g.strokeStyle='rgba(40,30,30,.5)';g.lineWidth=1+r()*2.5;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+12,l*.3,x-10,l*.7,x+4,l);g.stroke()}
   g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=i*w/3.5-60+r()*90,gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,'rgba(255,190,120,.16)');gr.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+50+r()*40,0);g.lineTo(x+300,VH);g.lineTo(x+180,VH);g.fill()}g.globalCompositeOperation='source-over';
  },23),
  layer(.7,(g,w,r)=>{for(let i=0;i<5;i++){const x=i*w/4-100+r()*120,h=150+r()*90,sp=220+r()*120;const p=torn(ribbon([x,VH,x+sp*.15,VH-h-40,x+sp*.8,VH-h,x+sp,VH-20],30,18),3.5,r);piece(g,p,'#4a372d',{sh:5,rim:'rgba(255,206,150,.6)',line:'rgba(18,12,10,.7)'})}
   for(let i=0;i<10;i++){const x=r()*w,y=290+r()*40,rw=60+r()*90;piece(g,torn([[x-rw,VH],[x-rw*.6,y+10],[x,y],[x+rw*.7,y+14],[x+rw,VH]],4,r),'#33282a',{sh:3,rim:'rgba(255,200,150,.35)'})}
   for(let i=0;i<9;i++){const x=60+i*w/9+r()*60,l=40+r()*110;g.strokeStyle='rgba(30,22,22,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+8,l/2,x,l);g.stroke();
    g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(x,l+8,2,x,l+8,46);gl.addColorStop(0,'rgba(127,224,214,.45)');gl.addColorStop(1,'rgba(127,224,214,0)');g.fillStyle=gl;g.fillRect(x-50,l-40,100,100);g.globalCompositeOperation='source-over';
    const b=new Path2D();b.ellipse(x,l+8,7,10,0,0,7);piece(g,b,'#9be9de',{sh:2,rim:'rgba(255,255,255,.8)',line:'rgba(20,60,60,.6)'})}
  },37),
  layer(1,(g,w,r)=>{slab(g,-10,GY,w+20,60,r,1);PLATS.forEach(p=>{g.strokeStyle='#2a1f1a';g.lineWidth=7;g.beginPath();g.moveTo(p.x+30,p.y+16);g.bezierCurveTo(p.x+10,p.y+50,p.x+50,GY-30,p.x+20,GY);g.stroke();g.beginPath();g.moveTo(p.x+p.w-40,p.y+16);g.bezierCurveTo(p.x+p.w-10,p.y+60,p.x+p.w-60,GY-40,p.x+p.w-30,GY);g.stroke();slab(g,p.x,p.y,p.w,18,r,0)});
   for(let i=0;i<14;i++){const x=r()*w,s=6+r()*8;g.strokeStyle='#d8c9a6';g.lineWidth=2;g.beginPath();g.moveTo(x,GY+1);g.lineTo(x,GY-s);g.stroke();const cap=new Path2D();cap.ellipse(x,GY-s,s*.8,s*.45,0,Math.PI,0);cap.closePath();piece(g,cap,r()<.5?'#c9b48a':'#8fd9cf',{sh:2,line:'rgba(30,20,10,.7)',lw:1})}
  },41),
  layer(1.32,(g,w,r)=>{g.fillStyle='#120e11';g.strokeStyle='#120e11';for(let x=80;x<w;x+=330+r()*200){for(let k=0;k<3;k++){const l=50+r()*90,xx=x+k*14;g.lineWidth=7-k*2;g.beginPath();g.moveTo(xx,-5);g.bezierCurveTo(xx+16,l*.4,xx-14,l*.7,xx+6,l);g.stroke()}g.beginPath();g.ellipse(x+10,-6,40,22,0,0,7);g.fill()}
   for(let x=200;x<w;x+=520+r()*260){const p=[];for(let i=0;i<=10;i++)p.push([x+i*12,VH-8-(i%2?28+r()*18:4)]);p.push([x+120,VH+5],[x,VH+5]);g.fill(torn(p,3,r))}
  },53)];
}
function slab(g,x,y,w,h,r,big){const p=torn([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],2.2,r);piece(g,p,big?'#3b2d26':'#4a382c',{sh:big?0:6,rim:'rgba(255,214,160,.55)',line:'rgba(10,8,8,.85)'});
 g.save();g.clip(p);for(let i=0;i<w/18;i++){g.fillStyle=r()<.5?'rgba(20,14,12,.16)':'rgba(140,110,80,.08)';g.beginPath();g.ellipse(x+r()*w,y+r()*h,10+r()*40,4+r()*10,0,0,7);g.fill()}g.restore();
 const m=[];for(let i=0;i<=w;i+=6)m.push([x+i,y-3+r()*2]);for(let i=Math.floor(w/6)*6;i>=0;i-=6)m.push([x+i,y+4+r()*4+(r()<.14?r()*12:0)]);piece(g,torn(m,1.4,r),C.moss,{sh:2,rim:'rgba(232,240,170,.55)',line:'rgba(20,26,10,.7)'})}

/* ---------- state ---------- */
const keys={},pressed={};let auto=true,idle=0,pan=false,paused=false,vis=true;
const pl={x:260,y:GY,vx:0,vy:0,face:1,onG:true,hp:5,atk:null,q:false,hurt:0,inv:0,run:0,throwT:0,coyote:0};
const blades=[0,1,2,3,4].map(i=>({i,st:'hand',x:0,y:0,vx:0,vy:0,a:0,on:null,ox:0,oy:0,tr:[],hit:new Set(),life:0,spd:0}));
let en=[],eid=0,parts=[],stains=[],seals=[],scraps=[],slash=null,freeze=0,shakeT=0,shakeA=0,slow=0,camX=0,wave=0,clock=0,waveT=0;
function mk(type,x){const pg=type==='pang';return{type,x,y:-40-Math.random()*80,vx:0,vy:0,face:-1,hp:pg?12:3,poise:pg?5:0,st:'fall',tm:0,fl:0,w:pg?96:42,h:pg?60:26,cd:1+Math.random(),stun:0,id:++eid,walk:0,crack:0}}
function spawnWave(){wave++;const base=pl.x<ROOM/2?ROOM*.55:ROOM*.08;en=[mk('beetle',base+40),mk('beetle',base+260),mk('pang',base+420),mk('beetle',base+600)]}
function doFreeze(t){freeze=Math.min(.16,Math.max(freeze,t))}
function shake(a){if(!reduce){shakeA=Math.max(shakeA,a);shakeT=.22}}
function floorAt(x,y0,y1){if(y1>=GY&&y0<=GY+1)return GY;for(const p of PLATS)if(x>p.x&&x<p.x+p.w&&y0<=p.y+1&&y1>=p.y)return p.y;return null}

function splatter(x,y,dir,n,col){for(let i=0;i<n;i++){const a=(Math.random()-.5)*1.6-.35,s=180+Math.random()*520;parts.push({x,y,vx:Math.cos(a)*s*dir+(Math.random()-.5)*80,vy:Math.sin(a)*s-120*Math.random(),r:1.2+Math.random()*3.6,life:.5+Math.random()*.5,col:col||'ink',wall:Math.random()<.45})}}
function bleed(x,y,r,col){stains.push({x,y,r0:r*.45,r1:r*(1.8+Math.random()*.8),age:0,seed:Math.random()*6,col:col||'ink'});if(stains.length>170)stains.splice(0,stains.length-170)}
function hitEnemy(e,dmg,dir,kind,hx,hy){if(e.st==='dead')return;const heavy=kind==='s3'||kind==='rec';e.hp-=dmg;e.fl=.09;
 if(e.type==='pang'&&e.st==='stag'){e.vx=dir*140;doFreeze(heavy?.1:.06);shake(heavy?6:3)}
 else if(e.type==='pang'){e.poise-=dmg;if(e.poise<=0){e.st='stag';e.tm=0;e.vx=dir*180;e.crack=1;doFreeze(.15);shake(10);for(let i=0;i<10;i++)scraps.push(scrap(e.x,e.y-e.h*.6,dir,'#e9d7a0'))}else{doFreeze(heavy?.085:.055);shake(heavy?5:3)}}
 else{e.st='hit';e.tm=0;e.stun=heavy?.45:.26;e.vx=dir*(heavy?430:230)*(e.type==='pang'?.5:1);if(heavy)e.vy=-300;doFreeze(heavy?.11:.065);shake(heavy?7:4)}
 splatter(hx,hy,dir,heavy?28:15);bleed(hx+dir*8,hy-4,heavy?13:8);
 if(e.hp<=0)kill(e,dir)}
function scrap(x,y,dir,col){return{x,y,vx:dir*(80+Math.random()*260)+(Math.random()-.5)*120,vy:-200-Math.random()*260,a:Math.random()*6,va:(Math.random()-.5)*14,s:3+Math.random()*5,col,life:1.6+Math.random()}}
function kill(e,dir){e.st='dead';e.tm=0;const cy=e.y-e.h*.5;splatter(e.x,cy,dir,46);splatter(e.x,cy,-dir,14);bleed(e.x,cy-10,22);bleed(e.x+dir*30,cy+6,14);seals.push({x:e.x,y:cy-e.h*.4-10,age:0});for(let i=0;i<16;i++)scraps.push(scrap(e.x,cy,dir,['#e8dcc3','#8b929c','#2b2428'][i%3]));doFreeze(.13);shake(9)}

function startAtk(){if(pl.atk&&pl.atk.ph!=='rec'){pl.q=true;return}if(pl.atk&&pl.atk.ph==='rec'){const s=pl.atk.step%3+1;pl.atk={step:s,t:0,ph:'wind',hit:new Set()};return}pl.atk={step:1,t:0,ph:'wind',hit:new Set()}}
const AT=[null,{w:.05,a:.08,r:.18,a0:-2.1,a1:.7,rad:46},{w:.05,a:.08,r:.18,a0:.9,a1:-1.5,rad:48},{w:.08,a:.1,r:.3,a0:-2.6,a1:1.1,rad:60}];
function throwOrRecall(){const home=blades.every(b=>b.st==='hand');if(home){const an=[-.26,-.13,0,.13,.26];blades.forEach((b,k)=>{b.st='fly';b.x=pl.x+pl.face*14;b.y=pl.y-44;const a=an[k]-(pl.onG?.04:0);b.vx=Math.cos(a)*pl.face*980;b.vy=Math.sin(a)*980;b.life=0;b.hit=new Set();b.tr=[];b.on=null});pl.throwT=.22;shake(2)}else{blades.forEach(b=>{if(b.st==='hand')return;if(b.on&&b.on.st!=='dead'){const d=Math.sign(pl.x-b.x)||1;hitEnemy(b.on,2,d,'rec',b.x,b.y)}b.st='ret';b.on=null;b.spd=200;b.hit=new Set()});pl.throwT=.22}}

/* ---------- update ---------- */
function update(dt){clock+=dt;
 // input
 let L=keys.l,Rt=keys.r,J=pressed.j,A=pressed.a,K=pressed.k;
 if(auto){const t=en.filter(e=>e.st!=='dead').sort((a,b)=>Math.abs(a.x-pl.x)-Math.abs(b.x-pl.x))[0];L=Rt=false;J=A=K=false;
  if(t){const dx=t.x-pl.x;if(Math.abs(dx)>58+t.w*.4){if(dx<0)L=true;else Rt=true}else{pl.face=Math.sign(dx)||1;if(Math.random()<.2)A=true}if(t.y<GY-40&&pl.onG&&Math.random()<.04)J=true;if(t.st==='wind'&&pl.onG&&Math.random()<.05)J=true}
  if((clock%7)<dt*1.5&&blades.every(b=>b.st==='hand'))K=true;if(blades.some(b=>b.st==='stuck')&&(clock%7)>2.2&&(clock%7)<2.2+dt*1.5)K=true}
 for(const k in pressed)pressed[k]=false;
 const hard=pl.hurt>0;
 const atkLock=pl.atk&&pl.atk.ph!=='rec'&&pl.onG;
 const want=(Rt?1:0)-(L?1:0);
 if(!hard){if(want&&!atkLock){pl.vx+=(want*240-pl.vx)*Math.min(1,dt*18);pl.face=want}else pl.vx*=Math.pow(.0005,dt);}
 else pl.vx*=Math.pow(.05,dt);
 if(J&&(pl.onG||pl.coyote>0)&&!hard){pl.vy=-640;pl.onG=false;pl.coyote=0}
 if(A&&!hard)startAtk();
 if(K&&!hard)throwOrRecall();
 pl.vy+=1900*dt;const y0=pl.y;pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;pl.x=Math.max(20,Math.min(ROOM-20,pl.x));
 const f=pl.vy>=0?floorAt(pl.x,y0,pl.y):null;if(f!==null){pl.y=f;pl.vy=0;if(!pl.onG)shake(1);pl.onG=true;pl.coyote=.08}else{if(pl.onG&&pl.y<GY)pl.coyote=.08;pl.onG=false;pl.coyote-=dt}
 if(pl.onG&&Math.abs(pl.vx)>20)pl.run+=dt*Math.abs(pl.vx)/22;
 pl.inv-=dt;pl.hurt-=dt;pl.throwT-=dt;
 if(pl.atk){const a=pl.atk,s=AT[a.step];a.t+=dt;if(a.ph==='wind'&&a.t>s.w){a.ph='act';slash={step:a.step,t:0,face:pl.face,x:pl.x,y:pl.y}}
  if(a.ph==='act'){const reach=a.step===3?84:68,x0=pl.face>0?pl.x:pl.x-reach,x1=x0+reach;for(const e of en){if(e.st==='dead'||a.hit.has(e.id))continue;if(e.x+e.w/2>x0&&e.x-e.w/2<x1&&e.y-e.h<pl.y+6&&e.y>pl.y-72){a.hit.add(e.id);hitEnemy(e,a.step===3?2:1,pl.face,a.step===3?'s3':'s',e.x-pl.face*e.w*.35,Math.min(e.y-e.h*.5,pl.y-34))}}if(a.t>s.w+s.a)a.ph='rec'}
  if(a.ph==='rec'&&a.t>s.w+s.a+s.r*.4&&pl.q){pl.q=false;pl.atk={step:a.step%3+1,t:0,ph:'wind',hit:new Set()}}else if(a.ph==='rec'&&a.t>s.w+s.a+s.r)pl.atk=null}
 if(slash){slash.t+=dt;slash.x=pl.x;slash.y=pl.y;if(slash.t>.2)slash=null}
 // enemies
 for(const e of en){e.tm+=dt;e.fl-=dt;e.cd-=dt;const pg=e.type==='pang',ey0=e.y;e.vy+=1900*dt;
  if(e.st==='fall'){if(e.og)e.st='walk'}
  else if(e.st==='walk'){const dx=pl.x-e.x;e.face=Math.sign(dx)||e.face;if(Math.abs(dx)<(pg?200:130)&&e.cd<=0&&Math.abs(pl.y-e.y)<80){e.st='wind';e.tm=0;e.vx=0}else{e.vx=e.face*(pg?50:78);e.walk+=dt*(pg?4:9)}}
  else if(e.st==='wind'){e.vx*=.8;if(e.tm>(pg?.7:.5)){e.st='lunge';e.tm=0;e.vx=e.face*(pg?560:470);if(!pg)e.vy=-180}}
  else if(e.st==='lunge'){if(e.tm>(pg?.55:.3)){e.st='rec';e.tm=0}if(pl.inv<=0&&Math.abs(pl.x-e.x)<e.w/2+12&&pl.y>e.y-e.h-60&&pl.y-60<e.y){pl.inv=.9;pl.hurt=.28;pl.vx=e.face*320;pl.vy=-300;pl.hp--;if(pl.hp<=0)pl.hp=5;splatter(pl.x,pl.y-40,e.face,12,'az');shake(7);doFreeze(.08);pl.atk=null}}
  else if(e.st==='rec'){e.vx*=Math.pow(.02,dt);if(e.tm>.6){e.st='walk';e.cd=1.2+Math.random()}}
  else if(e.st==='hit'){e.vx*=Math.pow(.04,dt);if(e.tm>e.stun){e.st='walk';e.cd=.5}}
  else if(e.st==='stag'){e.vx*=Math.pow(.03,dt);if(e.tm>1.5){e.st='walk';e.poise=5;e.crack=0;e.cd=.6}}
  else if(e.st==='dead'){e.vx*=.9}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.x=Math.max(30,Math.min(ROOM-30,e.x));const ff=e.vy>=0?floorAt(e.x,ey0,e.y):null;if(ff!==null){e.y=ff;e.vy=0;e.og=true}else e.og=false}
 en=en.filter(e=>!(e.st==='dead'&&e.tm>.35));
 if(!en.length&&!waveT){waveT=1.8;slow=.5}
 if(waveT){waveT-=dt;if(waveT<=0){waveT=0;spawnWave()}}
 // blades
 for(const b of blades){if(b.st==='fly'){b.life+=dt;b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a=Math.atan2(b.vy,b.vx);for(const e of en){if(e.st==='dead'||b.hit.has(e.id))continue;if(Math.abs(b.x-e.x)<e.w/2&&b.y>e.y-e.h&&b.y<e.y){b.hit.add(e.id);hitEnemy(e,1,Math.sign(b.vx),'b',b.x,b.y);b.st='stuck';b.on=e;b.ox=b.x-e.x;b.oy=b.y-e.y;break}}
   if(b.st==='fly'&&(b.life>.55||b.x<10||b.x>ROOM-10||b.y>GY-3)){b.st='stuck';b.on=null;if(b.y>GY-3)b.y=GY-3}}
  else if(b.st==='stuck'){if(b.on){if(b.on.st==='dead')b.on=null;else{b.x=b.on.x+b.ox;b.y=b.on.y+b.oy}}}
  else if(b.st==='ret'){const tx=pl.x,ty=pl.y-44,dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy);b.spd=Math.min(1900,b.spd+4200*dt);b.vx=dx/d*b.spd;b.vy=dy/d*b.spd;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a=Math.atan2(b.vy,b.vx);
   for(const e of en){if(e.st==='dead'||b.hit.has(e.id))continue;if(Math.abs(b.x-e.x)<e.w/2+4&&b.y>e.y-e.h-4&&b.y<e.y+4){b.hit.add(e.id);hitEnemy(e,2,Math.sign(b.vx)||1,'rec',b.x,b.y)}}
   if(d<20){b.st='hand';b.tr=[]}}
  if(b.st!=='hand'){b.tr.push([b.x,b.y]);if(b.tr.length>(b.st==='stuck'?1:11))b.tr.shift()}}
 // particles
 for(const p of parts){p.vy+=980*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.wall&&p.life<.35){bleed(p.x,p.y,p.r*1.6,p.col);p.life=0}else if(p.y>=GY){bleed(p.x,GY+2+Math.random()*6,p.r*1.5,p.col);p.life=0}}
 parts=parts.filter(p=>p.life>0);
 for(const s of stains)s.age+=dt;stains=stains.filter(s=>s.age<9);
 for(const s of seals)s.age+=dt;seals=seals.filter(s=>s.age<1.1);
 for(const s of scraps){s.vy+=520*dt;s.vx*=Math.pow(.3,dt);s.vy=Math.min(s.vy,120);s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;s.life-=dt;if(s.y>GY+8){s.y=GY+8;s.vy=0;s.va=0;s.vx=0}}
 scraps=scraps.filter(s=>s.life>0);
}

/* ---------- draw ---------- */
function drawBlade(c,x,y,a,sc,alpha){c.save();c.translate(x,y);c.rotate(a);c.scale(sc,sc);c.globalAlpha=alpha??1;const p=new Path2D();p.moveTo(-13,0);p.quadraticCurveTo(-2,-6,13,0);p.quadraticCurveTo(-2,5,-13,0);piece(c,p,'#f3efe4',{sh:1.5,rim:0,line:C.azure,lw:1.4});c.strokeStyle='rgba(30,40,50,.7)';c.lineWidth=.8;c.beginPath();c.moveTo(-14,0);c.lineTo(10,0);c.stroke();c.restore()}
function drawBird(c){const t=clock,f=pl.face,run=pl.onG&&Math.abs(pl.vx)>20,ph=pl.run;
 c.save();c.translate(pl.x,pl.y);c.scale(f*.7,.7);
 if(pl.inv>0&&Math.floor(pl.inv*20)%2)c.globalAlpha=.45;
 const bob=run?Math.abs(Math.sin(ph))*-3:Math.sin(t*3)*1.2,lean=run?.12:pl.hurt>0?-.25:0;
 // shadow
 c.fillStyle='rgba(10,6,8,.35)';c.beginPath();c.ellipse(0,1,22,4,0,0,7);c.fill();
 c.translate(0,bob);c.rotate(lean);
 // in-hand blades fan
 const home=blades.filter(b=>b.st==='hand').length;for(let k=0;k<home;k++){const a=-2.5+k*.32+Math.sin(t*2+k)*.04;drawBlade(c,-14+Math.cos(a)*30,-62+Math.sin(a)*30,a+Math.PI/2,1,.95)}
 // tail
 piece(c,torn([[-8,-42],[-38,-36],[-48,-26],[-32,-24],[-8,-31]],1.4,R(3)),'#6c7480',{sh:2,line:C.ink});c.fillStyle='#2c2a30';c.beginPath();c.moveTo(-40,-34);c.lineTo(-48,-26);c.lineTo(-36,-25);c.fill();
 // legs
 const air=!pl.onG,la=air?.6:run?Math.sin(ph)*.7:0,lb=air?-.2:run?-Math.sin(ph)*.7:0;
 for(const [ang,dark] of [[lb,1],[la,0]]){c.save();c.translate(-2,-30);c.rotate(ang);c.strokeStyle=dark?'#2a2428':'#3a3438';c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(0,16);c.stroke();c.strokeStyle=dark?'#a89b7e':'#cbbd9c';c.lineWidth=7;c.beginPath();c.moveTo(0,7);c.lineTo(0,12);c.stroke();c.strokeStyle='#3a3438';c.lineWidth=2.5;c.beginPath();c.moveTo(0,16);c.lineTo(0,29);c.moveTo(0,29);c.lineTo(8,31);c.moveTo(0,29);c.lineTo(-5,31);c.stroke();c.restore()}
 // wing cape
 const wg=new Path2D();wg.moveTo(-2,-66);wg.quadraticCurveTo(-26,-60,-28,-34);wg.quadraticCurveTo(-14,-40,4,-46);wg.closePath();piece(c,wg,'#7d8590',{sh:3,line:C.ink});c.strokeStyle='#26232a';c.lineWidth=3;c.beginPath();c.moveTo(-10,-56);c.lineTo(-22,-48);c.moveTo(-8,-49);c.lineTo(-20,-41);c.stroke();
 // torso
 const bd=new Path2D();bd.ellipse(2,-48,15,20,0,0,7);piece(c,bd,'#d6c6a2',{sh:3,line:C.ink});const ch=new Path2D();ch.ellipse(9,-57,10,10,0,0,7);piece(c,ch,'#a1a8b2',{sh:0,line:'rgba(20,18,24,.6)'});
 const sa=new Path2D();sa.moveTo(-13,-40);sa.lineTo(17,-44);sa.lineTo(17,-38);sa.lineTo(-13,-34);sa.closePath();piece(c,sa,C.azure,{sh:1,rim:'rgba(200,240,255,.6)',line:C.ink});
 const tail=Math.sin(t*6+(run?ph:0))*4;c.strokeStyle=C.azure;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-12,-37);c.quadraticCurveTo(-22,-34+tail,-30,-30+tail*1.4);c.stroke();
 // ruff + head
 const rf=new Path2D();rf.ellipse(5,-67,11,7,0,0,7);const gr=c.createLinearGradient(-6,-70,16,-62);gr.addColorStop(0,'#3f8f6a');gr.addColorStop(1,'#6a4f8c');piece(c,rf,gr,{sh:1,line:C.ink});
 const hd=new Path2D();hd.arc(9,-80,12,0,7);piece(c,hd,'#8b929c',{sh:2,line:C.ink});
 c.fillStyle='#2b2626';c.beginPath();c.moveTo(19,-82);c.lineTo(28,-78.5);c.lineTo(19,-76);c.fill();c.fillStyle='#ece6da';c.beginPath();c.ellipse(19.5,-81.5,2.6,1.8,0,0,7);c.fill();
 c.fillStyle='#e0782c';c.beginPath();c.arc(13,-82,3.2,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(13.6,-82,1.6,0,7);c.fill();
 // arm + knife
 let arm=.6;if(pl.atk){const s=AT[pl.atk.step],a=pl.atk;arm=a.ph==='wind'?s.a0:a.ph==='act'?s.a0+(s.a1-s.a0)*Math.min(1,(a.t-s.w)/s.a):s.a1}else if(pl.throwT>0)arm=-.3;else if(run)arm=.9+Math.sin(ph)*.3;else if(air)arm=-.6;
 c.save();c.translate(4,-60);c.rotate(arm);c.strokeStyle='#7d8590';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(22,0);c.stroke();c.fillStyle='#cbbd9c';c.fillRect(13,-3.5,6,7);
 c.translate(24,0);const kn=new Path2D();kn.moveTo(0,-2);kn.quadraticCurveTo(16,-9,32,-2);kn.quadraticCurveTo(16,3,0,2);kn.closePath();piece(c,kn,'#f5f1e6',{sh:1.5,rim:0,line:C.azure,lw:1.6});c.restore();
 c.restore()}
function drawEnemy(c,e){const pg=e.type==='pang',f=-e.face;c.save();c.translate(e.x,e.y);let sx=1,sy=1;if(e.st==='hit'&&e.tm<.1){sx=1.15;sy=.85}if(e.st==='wind'){sy=1-.08*Math.min(1,e.tm*3);sx=1+.06*Math.min(1,e.tm*3)}if(e.st==='dead'){c.globalAlpha=Math.max(0,1-e.tm*3);sx=1+e.tm*.8;sy=1-e.tm}
 c.scale(sx*f,sy);c.fillStyle='rgba(10,6,8,.35)';c.beginPath();c.ellipse(0,1,e.w*.55,4,0,0,7);c.fill();
 const warn=e.st==='wind'||e.st==='lunge';
 if(!pg){const leg=Math.sin(e.walk)*3;c.strokeStyle='#1a171c';c.lineWidth=2.4;c.beginPath();for(const lx of [-12,0,12]){c.moveTo(lx,-6);c.lineTo(lx-4+leg*(lx?1:-1),0)}c.stroke();
  const sh=new Path2D();sh.moveTo(-22,-5);sh.quadraticCurveTo(-20,-30,4,-28);sh.quadraticCurveTo(22,-26,20,-5);sh.closePath();
  if(warn){c.save();c.strokeStyle='rgba(212,65,47,'+(.45+.4*Math.sin(clock*40))+')';c.lineWidth=7;c.stroke(sh);c.restore()}
  piece(c,sh,e.fl>0?'#f6f0e4':'#1d1b20',{sh:3,rim:'rgba(220,230,255,.45)',rw:2,line:'#0b0a0c'});c.strokeStyle=C.moss;c.lineWidth=2;c.beginPath();c.moveTo(-21,-7);c.quadraticCurveTo(0,-11,19,-7);c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;c.beginPath();c.arc(-2,-18,10,-2.6,-1.4);c.stroke();
  const hd=new Path2D();hd.ellipse(-22,-10,7,6,0,0,7);piece(c,hd,e.fl>0?'#fff':'#2a262c',{sh:1,line:'#0b0a0c'});c.strokeStyle='#2a262c';c.lineWidth=1.5;c.beginPath();c.moveTo(-27,-13);c.quadraticCurveTo(-34,-22,-30,-26);c.stroke();c.fillStyle=warn?C.ver:'#e9dcc0';c.beginPath();c.arc(-25,-11,1.6,0,7);c.fill()}
 else{const roll=e.st==='lunge';if(roll)c.rotate(-e.tm*14);const by=roll?-30:0;
  const body=new Path2D();if(roll)body.arc(0,-30,30,0,7);else{body.moveTo(-50,-4);body.quadraticCurveTo(-46,-62,6,-60);body.quadraticCurveTo(50,-56,50,-4);body.closePath()}
  if(e.st!=='stag'&&e.poise>0){c.save();c.strokeStyle=warn?'rgba(212,65,47,'+(.5+.4*Math.sin(clock*36))+')':'rgba(240,214,150,.55)';c.lineWidth=warn?9:4;c.stroke(body);c.restore()}
  piece(c,body,e.fl>0?'#fbf3e2':'#5a4636',{sh:4,rim:'rgba(255,214,160,.55)',rw:2,line:'#140e0a'});
  if(!roll){c.save();c.clip(body);for(let row=0;row<4;row++)for(let k=-4;k<5;k++){const x=k*13+(row%2)*6,y=-50+row*12;c.fillStyle=(row+k)%2?'#6b5341':'#4c3a2d';c.beginPath();c.arc(x,y,9,0,Math.PI);c.fill();c.strokeStyle='#1f1610';c.lineWidth=1;c.stroke()}c.restore();
   if(e.crack){c.strokeStyle='#f4e2b0';c.lineWidth=2;c.beginPath();c.moveTo(-10,-58);c.lineTo(-2,-40);c.lineTo(-12,-28);c.moveTo(14,-55);c.lineTo(8,-38);c.stroke()}
   const hd=new Path2D();hd.moveTo(-46,-10);hd.quadraticCurveTo(-70,-14,-78,-6);hd.quadraticCurveTo(-64,0,-46,-2);hd.closePath();piece(c,hd,e.fl>0?'#fff':'#6b5341',{sh:2,line:'#140e0a'});c.fillStyle=warn?C.ver:'#e9dcc0';c.beginPath();c.arc(-62,-8,2,0,7);c.fill();
   c.fillStyle='#2a1f18';for(const lx of [-34,-12,14,34])c.fillRect(lx-4+Math.sin(e.walk+lx)*2,-6,8,7)}
  else{c.strokeStyle='#1f1610';c.lineWidth=2;for(let k=0;k<5;k++){c.beginPath();c.arc(0,-30,8+k*5,k,k+2.2);c.stroke()}}}
 c.restore()}
function drawSlash(c){const s=slash,st=AT[s.step],k=s.t/.2,prog=Math.min(1,s.t/.06),fade=1-Math.max(0,(s.t-.06)/.14);c.save();c.translate(s.x+s.face*4,s.y-44);c.scale(s.face,1);
 const a0=st.a0,a1=a0+(st.a1-a0)*prog,ccw=st.a1<st.a0;const rr=R(s.step*97);for(let i=0;i<11;i++){const rad=st.rad-10+i*2.2+(rr()-.5)*2,w=i<4?3.2-i*.4:1+rr()*2.4;c.strokeStyle=i>7?'rgba(61,130,168,'+(.9*fade)+')':'rgba(250,248,240,'+(.95*fade)+')';c.lineWidth=w*(s.step===3?1.4:1);const segs=[];for(let q=0;q<4;q++)segs.push(4+rr()*26,rr()<.5?2+rr()*8:0);c.setLineDash(i<3?[]:segs);c.beginPath();c.arc(0,0,rad,a0,a1,ccw);c.stroke()}c.setLineDash([]);c.restore()}
function drawStains(c){for(const s of stains){const g=Math.min(1,s.age/.55),e=1-Math.pow(1-g,3),r=s.r0+(s.r1-s.r0)*e,al=(s.age<.55?.85:.85*Math.max(0,1-(s.age-.55)/8.4));if(al<=0)continue;const ink=s.col==='az'?'61,130,168':'20,16,22';for(let k=0;k<3;k++){const ox=Math.cos(s.seed+k*2.1)*r*.35,oy=Math.sin(s.seed+k*2.1)*r*.22,rk=r*(k?.62:1);const gd=c.createRadialGradient(s.x+ox,s.y+oy,rk*.15,s.x+ox,s.y+oy,rk);gd.addColorStop(0,'rgba('+ink+','+(al*(k?.55:.8))+')');gd.addColorStop(.7,'rgba('+ink+','+(al*.35)+')');gd.addColorStop(1,'rgba('+ink+',0)');c.fillStyle=gd;c.beginPath();c.arc(s.x+ox,s.y+oy,rk,0,7);c.fill()}}}
function drawSeal(c,s){const p=s.age<.1?1.7-s.age*7:1,al=s.age<.7?1:Math.max(0,1-(s.age-.7)/.4);c.save();c.globalAlpha=al;c.translate(s.x,s.y);c.rotate(-.12);c.scale(p,p);c.fillStyle=C.ver;c.beginPath();c.roundRect?c.roundRect(-13,-13,26,26,3):c.rect(-13,-13,26,26);c.fill();c.fillStyle='#f6ead2';c.font='700 19px "Noto Serif TC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('斬',0,1);c.strokeStyle='#f6ead2';c.lineWidth=1.2;c.strokeRect(-10,-10,20,20);c.restore()}
function hud(c){for(let i=0;i<5;i++){c.save();c.translate(18+i*17,22);c.rotate(-.5);c.globalAlpha=i<pl.hp?1:.25;const p=new Path2D();p.moveTo(0,-10);p.quadraticCurveTo(6,0,0,10);p.quadraticCurveTo(-6,0,0,-10);piece(c,p,'#efe6d2',{sh:1.5,rim:0,line:C.ink,lw:1});c.restore()}
 const home=blades.filter(b=>b.st==='hand').length;for(let i=0;i<5;i++){c.globalAlpha=i<home?1:.28;drawBlade(c,22+i*13,44,-1.2,.55,1)}c.globalAlpha=1}

function draw(){const sx=shakeT>0?(Math.random()-.5)*2*shakeA:0,sy=shakeT>0?(Math.random()-.5)*2*shakeA:0;
 ctx.setTransform(S,0,0,S,0,0);ctx.fillStyle=sky;ctx.fillRect(0,0,VW,VH);
 ctx.save();ctx.translate(sx,sy);
 const [L1,L2,L3,LC,LF]=layers;
 ctx.drawImage(L1.c,-camX*L1.p,0,L1.w,VH);ctx.fillStyle=fogA;ctx.fillRect(-10,0,VW+20,VH);
 ctx.drawImage(L2.c,-camX*L2.p,0,L2.w,VH);ctx.fillStyle=fogA;ctx.globalAlpha=.55;ctx.fillRect(-10,0,VW+20,VH);ctx.globalAlpha=1;
 ctx.drawImage(L3.c,-camX*L3.p,0,L3.w,VH);ctx.fillStyle=fogB;ctx.fillRect(-10,0,VW+20,VH);
 ctx.drawImage(LC.c,-camX,0,LC.w,VH);
 ctx.save();ctx.translate(-camX,0);drawStains(ctx);
 for(const s of scraps){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle=s.col;ctx.globalAlpha=Math.min(1,s.life);ctx.fillRect(-s.s/2,-s.s*.35,s.s,s.s*.7);ctx.restore()}
 for(const e of en)drawEnemy(ctx,e);
 for(const b of blades)if(b.st!=='hand'&&b.tr.length>1){ctx.strokeStyle='rgba(61,130,168,.55)';ctx.lineCap='round';for(let i=1;i<b.tr.length;i++){ctx.lineWidth=i/b.tr.length*5;ctx.beginPath();ctx.moveTo(b.tr[i-1][0],b.tr[i-1][1]);ctx.lineTo(b.tr[i][0],b.tr[i][1]);ctx.stroke()}}
 drawBird(ctx);
 for(const b of blades)if(b.st!=='hand')drawBlade(ctx,b.x,b.y,b.a,1,1);
 if(slash)drawSlash(ctx);
 for(const p of parts){ctx.fillStyle=p.col==='az'?C.azure:'#141016';ctx.beginPath();ctx.ellipse(p.x,p.y,p.r*1.4,p.r,Math.atan2(p.vy,p.vx),0,7);ctx.fill()}
 for(const s of seals)drawSeal(ctx,s);
 ctx.restore();
 ctx.drawImage(LF.c,-camX*LF.p,0,LF.w,VH);
 ctx.restore();
 ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.32;ctx.fillStyle=tex;ctx.setTransform(1,0,0,1,0,0);ctx.fillRect(0,0,cv.width,cv.height);ctx.setTransform(S,0,0,S,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.fillStyle=vig;ctx.fillRect(0,0,VW,VH);
 hud(ctx)}

let last=0;function loop(ts){requestAnimationFrame(loop);if(!vis||!layers.length)return;let dt=Math.min(.033,(ts-last)/1000||0);last=ts;if(paused){draw();return}
 if(shakeT>0){shakeT-=dt;shakeA*=Math.pow(.02,dt)}
 idle+=dt;if(!auto&&idle>6){auto=true;stat.textContent='自動示範中，按任何鍵或按鈕就換你操作'}
 let sdt=dt;if(freeze>0){freeze-=dt;sdt=0}else if(slow>0){slow-=dt;sdt=dt*.3}
 if(sdt>0)update(sdt);
 const target=pan?(Math.sin(ts/4000)*.5+.5)*(ROOM-VW):Math.max(0,Math.min(ROOM-VW,pl.x-VW*.42));camX+=(target-camX)*Math.min(1,dt*(pan?2:5));
 draw()}

function resize(){const w=wrap.clientWidth;if(!w||w===cssW)return;cssW=w;cssH=Math.round(w*(w<600?3/4:9/16));const dpr=Math.min(2,window.devicePixelRatio||1);cv.style.height=cssH+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(cssH*dpr);VW=VH*w/cssH;S=cssH/VH*dpr;build()}
let rt=0;const ro=new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(resize,120)});ro.observe(wrap);resize();
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(cv);
function human(){if(auto){auto=false;stat.textContent='你在操作。停手 6 秒會回到自動示範'}idle=0}
const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'},PM={' ':'j',ArrowUp:'j',w:'j',W:'j',j:'a',J:'a',z:'a',Z:'a',k:'k',K:'k',x:'k',X:'k'};
function onScreen(){const b=cv.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight}
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,button'))return;const m=KM[e.key],p=PM[e.key];if(!m&&!p)return;if(!onScreen())return;e.preventDefault();human();if(m)keys[m]=true;if(p&&!e.repeat)pressed[p]=true});
addEventListener('keyup',e=>{const m=KM[e.key];if(m)keys[m]=false});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k,hold=k==='l'||k==='r';b.addEventListener('pointerdown',e=>{e.preventDefault();human();if(hold)keys[k]=true;else pressed[k]=true;b.setPointerCapture?.(e.pointerId)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{if(hold)keys[k]=false})}
cv.addEventListener('pointerdown',()=>{human();pressed.a=true});
document.getElementById('pan').addEventListener('click',e=>{pan=!pan;e.currentTarget.setAttribute('aria-pressed',pan);e.currentTarget.textContent=pan?'回到角色鏡頭':'鏡頭掃過看景深'});
document.getElementById('pause').addEventListener('click',e=>{paused=!paused;e.currentTarget.textContent=paused?'繼續':'暫停'});
spawnWave();requestAnimationFrame(loop);
}
