const cv=document.getElementById('g'),c=cv.getContext('2d'),W=960,H=540,GY=440;
cv.width=W;cv.height=H;
let st='intro',T=0,flash=0,px=80,face=1,cd=0,wave=0,toSpawn=0,spawnT=0,bolts=[],shadows=[],keys={},msg='',power=false,sparks=[];
const vill=[250,430,640,820].map(x=>({x,h:100}));
const rnd=(a,b)=>a+Math.random()*(b-a);
function startWave(){wave++;toSpawn=3+wave*2;msg='Wave '+wave+' of 3';setTimeout(()=>msg='',2000)}
function strike(){ // hero bolt: nearest shadow within range
  if(cd>0||st!=='play')return;let best=null,bd=300;
  shadows.forEach(s=>{const d=Math.abs(s.x-px);if(d<bd){bd=d;best=s}});
  cd=.55;if(!best){bolts.push({x:px+face*120,t:.2,seed:Math.random()});return}
  best.hp--;bolts.push({x:best.x,t:.25,seed:Math.random()});flash=.25;
  for(let i=0;i<8;i++)sparks.push({x:best.x,y:GY-20,vx:rnd(-120,120),vy:rnd(-200,0),l:.5});
  if(best.hp<=0)shadows=shadows.filter(s=>s!==best);
}
addEventListener('keydown',e=>{keys[e.key]=1;if(e.code==='Space'){e.preventDefault();strike()}if(st!=='play'&&e.key==='Enter')restart()});
addEventListener('keyup',e=>keys[e.key]=0);
document.querySelectorAll('#ctl button').forEach(b=>{const k=b.dataset.k;
  ['pointerdown'].forEach(ev=>b.addEventListener(ev,e=>{e.preventDefault();k==='s'?strike():keys[k]=1}));
  ['pointerup','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>{if(k!=='s')keys[k]=0}))});
cv.addEventListener('pointerdown',()=>{if(st!=='play')restart()});
function restart(){location.reload()}
function update(d){
  T+=d;cd-=d;flash-=d;
  if(st==='intro'){ // walk to the village, storm gathers, lightning strikes
    px=80+Math.min(T,5)*90;
    if(T<5)msg='A quiet evening. The village is just ahead…';
    else if(T<7)msg='Dark clouds roll in.';
    if(T>7&&!power){power=true;flash=1;bolts.push({x:px,t:.5,seed:1});msg='The lightning chooses her. She is not hurt. She is changed.'}
    if(T>11){st='play';msg='';startWave()}
  }else if(st==='play'){
    const v=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);
    if(v)face=v;px=Math.max(30,Math.min(W-30,px+v*260*d));
    if(toSpawn>0&&(spawnT-=d)<=0){spawnT=1.4;toSpawn--;const l=Math.random()<.5;shadows.push({x:l?-20:W+20,hp:2,ph:rnd(0,9)})}
    shadows.forEach(s=>{const tg=vill.filter(v=>v.h>0).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];if(!tg)return;
      const dx=tg.x-s.x;if(Math.abs(dx)>28)s.x+=Math.sign(dx)*(50+wave*12)*d;else tg.h=Math.max(0,tg.h-18*d)});
    if(toSpawn===0&&!shadows.length){if(wave>=3){st='win'}else{st='pause';setTimeout(()=>{st='play';startWave()},2200);msg='The village cheers! Next wave…'}}
    if(vill.every(v=>v.h<=0))st='lose';
    vill.forEach(v=>{if(v.h>0&&v.h<100&&!shadows.length)v.h=Math.min(100,v.h+10*d)});
  }
  bolts.forEach(b=>b.t-=d);bolts=bolts.filter(b=>b.t>0);
  sparks.forEach(s=>{s.x+=s.vx*d;s.y+=s.vy*d;s.vy+=500*d;s.l-=d});sparks=sparks.filter(s=>s.l>0);
}
function bolt(b){c.strokeStyle='#ffe98a';c.shadowColor='#ffd95a';c.shadowBlur=20;c.lineWidth=4;c.beginPath();let x=b.x,y=0;c.moveTo(x,y);
  let r=b.seed*100;while(y<GY){r=(r*9301+49297)%233280;x+=(r/233280-.5)*50;y+=40;c.lineTo(x,Math.min(y,GY))}c.stroke();c.shadowBlur=0}
function house(x,h){c.fillStyle=h>0?'#3a2f63':'#241d3d';c.fillRect(x-45,GY-60,90,60);c.fillStyle='#6b3a4a';c.beginPath();c.moveTo(x-55,GY-60);c.lineTo(x,GY-105);c.lineTo(x+55,GY-60);c.fill();
  c.fillStyle=h>30?'#ffd95a':'#4a4060';c.fillRect(x-10,GY-40,20,40)}
function villager(v){if(v.h<=0)return;const x=v.x+60;c.fillStyle='#caa';c.beginPath();c.arc(x,GY-30,8,0,7);c.fill();c.fillStyle='#7a9';c.fillRect(x-7,GY-22,14,22);
  c.fillStyle='#0006';c.fillRect(v.x+40,GY-62,40,6);c.fillStyle=v.h>40?'#7be08a':'#ff6b6b';c.fillRect(v.x+40,GY-62,.4*v.h,6)}
function draw(){
  const dark=Math.min(1,T/7);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${40-25*dark},${50-30*dark},${100-50*dark})`);g.addColorStop(1,'#2b2257');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#ffffff18';for(let i=0;i<5;i++){const cx=(i*230+T*8)%1100-100;c.beginPath();c.ellipse(cx,70+i%2*40,110,30,0,0,7);c.fill()}
  c.fillStyle='#17142f';c.fillRect(0,GY,W,H-GY);c.fillStyle='#1f1a40';c.beginPath();c.moveTo(0,GY);for(let x=0;x<=W;x+=80)c.lineTo(x,GY-50-30*Math.sin(x*.013));c.lineTo(W,GY);c.fill();
  vill.forEach(v=>house(v.x,v.h));vill.forEach(villager);
  shadows.forEach(s=>{c.fillStyle='#050510';c.beginPath();c.ellipse(s.x,GY-25+Math.sin(T*6+s.ph)*3,20,28,0,0,7);c.fill();c.fillStyle='#ff4a6a';c.fillRect(s.x-9,GY-34,5,4);c.fillRect(s.x+4,GY-34,5,4)});
  drawHero(c,px,GY-5,.9,power,T);
  bolts.forEach(bolt);sparks.forEach(s=>{c.fillStyle='#ffd95a';c.fillRect(s.x,s.y,3,3)});
  if(flash>0){c.fillStyle=`rgba(255,255,255,${Math.min(1,flash)*.7})`;c.fillRect(0,0,W,H)}
  c.fillStyle='#fff';c.font='700 22px Karla,sans-serif';c.textAlign='center';c.fillText(msg,W/2,60);
  document.getElementById('hud').innerHTML=`<span>${CONFIG.name}</span><span>Wave ${Math.min(wave,3)}/3</span><span>Village happiness: ${Math.round(vill.reduce((a,v)=>a+v.h,0)/4)}%</span>`;
  if(st==='win'||st==='lose'){c.fillStyle='#000b';c.fillRect(0,0,W,H);c.fillStyle='#ffd95a';c.font='48px Gloock,serif';
    c.fillText(st==='win'?'The village is safe!':'The shadows won this night',W/2,200);c.fillStyle='#fff';c.font='22px Karla,sans-serif';
    wrap(st==='win'?CONFIG.ending:'Every hero falls once. Tap or press Enter to try again.',W/2,260)}
}
function wrap(t,x,y){let l='';t.split(' ').forEach(w=>{if((l+w).length>52){c.fillText(l,x,y);y+=32;l=''}l+=w+' '});c.fillText(l,x,y)}
let last=0;(function loop(t){const d=Math.min(.05,(t-last)/1000||0);last=t;update(d);draw();requestAnimationFrame(loop)})(0);
