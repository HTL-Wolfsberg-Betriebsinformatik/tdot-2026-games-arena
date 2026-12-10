/* Zombie Survival – HTL Wolfsberg
   Canvas-Actionspiel ohne externe Game-Engine. Alle Spielobjekte werden hier gezeichnet. */
(() => {
"use strict";
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const $ = id => document.getElementById(id);
const screens = ["mainMenu","armoryScreen","scoresScreen","settingsScreen","helpScreen","pauseScreen","gameOverScreen"];
const hideScreens = () => screens.forEach(id => $(id).classList.add("hidden"));
const showScreen = id => { hideScreens(); $(id).classList.remove("hidden"); };
const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
const rand = (a,b) => Math.random()*(b-a)+a;
const dist2 = (a,b) => (a.x-b.x)**2+(a.y-b.y)**2;
const fmtTime = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;
const STORE = {coins:"zs_coins_v1", owned:"zs_owned_v1", levels:"zs_levels_v1", scores:"zs_scores_v1"};
const weapons = [
 {id:"pistol",name:"Pistole",price:0,damage:26,rate:310,mag:12,reload:1.1,speed:690,pellets:1,spread:.025,desc:"Zuverlässig und präzise."},
 {id:"smg",name:"MP-5",price:180,damage:15,rate:105,mag:32,reload:1.35,speed:720,pellets:1,spread:.09,desc:"Hohe Feuerrate, kleiner Schaden."},
 {id:"shotgun",name:"Schrotflinte",price:300,damage:17,rate:650,mag:6,reload:1.55,speed:590,pellets:7,spread:.34,desc:"Kurze Distanz, breite Streuung."},
 {id:"rifle",name:"Sturmgewehr",price:450,damage:34,rate:190,mag:24,reload:1.5,speed:850,pellets:1,spread:.045,desc:"Stark und vielseitig."},
 {id:"sniper",name:"Präzisionsgewehr",price:650,damage:95,rate:850,mag:5,reload:1.8,speed:1100,pellets:1,spread:.006,desc:"Sehr hoher Schaden, langsam."}
];
const enemyTypes = {
 walker:{name:"Wanderer",hp:55,speed:52,damage:8,radius:15,score:10,coins:5,color:"#8eaa78"},
 runner:{name:"Runner",hp:32,speed:105,damage:6,radius:12,score:15,coins:7,color:"#c5a36d"},
 brute:{name:"Brute",hp:180,speed:32,damage:18,radius:22,score:30,coins:13,color:"#9d6257"},
 toxic:{name:"Verseuchter",hp:75,speed:45,damage:9,radius:16,score:22,coins:10,color:"#8ebd65"},
 boss:{name:"Boss",hp:850,speed:27,damage:28,radius:34,score:250,coins:100,color:"#b84c43"}
};
let W=innerWidth,H=innerHeight,dpr=1, state="menu", last=0, elapsed=0, score=0,kills=0,wave=1,spawnTimer=0,shake=0;
let player, bullets=[], enemies=[], particles=[], pickups=[], floatingTexts=[], keys={}, mouse={x:W/2,y:H/2,down:false};
let totalCoins=Number(localStorage.getItem(STORE.coins)||0);
let owned=JSON.parse(localStorage.getItem(STORE.owned)||'["pistol"]');
let levels=JSON.parse(localStorage.getItem(STORE.levels)||"{}");
let currentWeapon="pistol", magAmmo={}, reserveAmmo={}, reloading=0, lastShot=0, speedBoost=0, rapidFire=0, runCoins=0, scoreSaved=false;
let soundOn=true, shakeOn=true, toastTimer=0;
const mapCanvas=document.createElement("canvas");
const mapCtx=mapCanvas.getContext("2d");
const audioCtx = (()=>{try{return new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}})();
function beep(freq=180,duration=.05,type="square",gain=.025){if(!soundOn||!audioCtx)return;try{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.value=gain;o.connect(g);g.connect(audioCtx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.stop(audioCtx.currentTime+duration)}catch(e){}}
function resize(){
 dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
 canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 if(player){player.x=clamp(player.x,30,W-30);player.y=clamp(player.y,30,H-30)}
 buildMap();
}
addEventListener("resize",resize);resize();
function weapon(){return weapons.find(w=>w.id===currentWeapon)||weapons[0]}
function level(id){return levels[id]||0}
function stats(w){const lv=level(w.id);return {...w,damage:Math.round(w.damage*(1+lv*.18)),mag:w.mag+lv*2,rate:Math.max(65,w.rate*(1-lv*.07))}}
function saveProgress(){localStorage.setItem(STORE.coins,String(totalCoins));localStorage.setItem(STORE.owned,JSON.stringify(owned));localStorage.setItem(STORE.levels,JSON.stringify(levels))}
function toast(msg){$("toast").textContent=msg;$("toast").classList.remove("hidden");toastTimer=2}
function ammoCapacity(w){return stats(w).mag*14}
function initAmmo(){
 // Viel Startmunition: Auch neue Spieler können sich zuerst auf die Steuerung konzentrieren.
 for(const w of weapons){const s=stats(w);magAmmo[w.id]=s.mag;reserveAmmo[w.id]=s.mag*10}
}
function newGame(){
 hideScreens();$("hud").classList.remove("hidden");state="playing";elapsed=0;score=0;kills=0;wave=1;spawnTimer=.5;bullets=[];enemies=[];particles=[];pickups=[];floatingTexts=[];shake=0;runCoins=0;speedBoost=0;rapidFire=0;reloading=0;lastShot=0;scoreSaved=false;window.__bossMilestone=null;
 player={x:W/2,y:H/2,r:13,hp:100,maxHp:100,angle:0,invuln:0,walk:0,shotFlash:0};currentWeapon=owned.includes(currentWeapon)?currentWeapon:"pistol";initAmmo();updateHud();last=performance.now();
}
function chooseEnemy(){
 const pool=["walker","walker","walker","runner"];
 if(wave>=2)pool.push("brute");
 if(wave>=3)pool.push("toxic","runner");
 if(wave>=5)pool.push("brute","toxic");
 return enemyTypes[pool[Math.floor(Math.random()*pool.length)]];
}
function spawnEnemy(forceBoss=false){
 const side=Math.floor(Math.random()*4),pad=28;let x,y;
 if(side===0){x=rand(0,W);y=-pad}else if(side===1){x=W+pad;y=rand(0,H)}else if(side===2){x=rand(0,W);y=H+pad}else{x=-pad;y=rand(0,H)}
 const type=forceBoss?enemyTypes.boss:chooseEnemy();
 const scale=forceBoss?1:1+(wave-1)*.095;
 enemies.push({type,x,y,r:type.radius,hp:type.hp*scale,maxHp:type.hp*scale,speed:type.speed*(1+Math.min(wave*.025,.45)),damage:type.damage*(1+wave*.035),hit:0,attack:0,phase:rand(0,6)});
 if(forceBoss)toast("BOSS-WARNUNG: Ein Boss nähert sich!");
}
function spawnPickup(x,y,kind){pickups.push({x,y,r:13,kind,life:26,phase:0})}
function burst(x,y,color,n=8){for(let i=0;i<n;i++){const a=rand(0,Math.PI*2),s=rand(35,180);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(.18,.5),max:.5,size:rand(2,4),color})}}
function floatText(x,y,text,color="#fff"){floatingTexts.push({x,y,text,color,life:.8})}
function damagePlayer(amount){if(player.invuln>0||state!=="playing")return;player.hp-=amount;player.invuln=.45;floatText(player.x,player.y-22,`-${Math.ceil(amount)}`,"#ff6c5e");burst(player.x,player.y,"#d85a4f",7);shake=shakeOn?7:0;beep(90,.12,"sawtooth",.04);if(player.hp<=0){player.hp=0;endGame()}}
function shoot(now){
 if(state!=="playing"||reloading>0)return;const w=stats(weapon()),delay=rapidFire>0?w.rate*.55:w.rate;
 if(now-lastShot<delay)return;if(magAmmo[currentWeapon]<=0){startReload();return}
 lastShot=now;magAmmo[currentWeapon]--;player.shotFlash=.09;beep(currentWeapon==="shotgun"?105:currentWeapon==="sniper"?70:220,.045,"square",.018);
 const base=Math.atan2(mouse.y-player.y,mouse.x-player.x);player.angle=base;
 for(let i=0;i<w.pellets;i++){const a=base+rand(-w.spread,w.spread),speed=w.speed;bullets.push({x:player.x+Math.cos(a)*18,y:player.y+Math.sin(a)*18,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,damage:w.damage,life:1.25,r:currentWeapon==="sniper"?4:3,color:currentWeapon==="shotgun"?"#ffbd68":"#ffe6a1"})}
 burst(player.x+Math.cos(base)*18,player.y+Math.sin(base)*18,"#ffb45c",3);updateHud();
}
function startReload(){const w=stats(weapon());if(reloading>0||magAmmo[currentWeapon]>=w.mag||reserveAmmo[currentWeapon]<=0)return;reloading=w.reload;toast("Nachladen…");beep(330,.05,"triangle",.012)}
function finishReload(){const w=stats(weapon()),need=w.mag-magAmmo[currentWeapon],take=Math.min(need,reserveAmmo[currentWeapon]);magAmmo[currentWeapon]+=take;reserveAmmo[currentWeapon]-=take;reloading=0;updateHud()}
function switchWeapon(index){const w=weapons[index-1];if(!w||!owned.includes(w.id))return;currentWeapon=w.id;reloading=0;updateHud();toast(w.name)}
function killEnemy(e){
 const idx=enemies.indexOf(e);if(idx<0)return;enemies.splice(idx,1);kills++;score+=e.type.score;const earned=e.type.coins;totalCoins+=earned;runCoins+=earned;floatText(e.x,e.y-15,`+${e.type.score}  +${earned} Coins`,"#ffc45b");burst(e.x,e.y,e.type.color,e.type===enemyTypes.boss?24:11);beep(420,.035,"triangle",.018);
 // Alle fünf Kills gibt es sicher eine Munitionskiste. Zusätzlich droppen Gegner gelegentlich Extras.
 if(kills%5===0){spawnPickup(e.x,e.y,"ammo");toast("Versorgungskiste: Munition liegt bereit!")}
 else if(Math.random()<.20){
  const roll=Math.random();
  const loot=roll<.48?"ammo":roll<.72?"med":roll<.87?"speed":"rapid";
  spawnPickup(e.x,e.y,loot);
 }
 if(e.type===enemyTypes.boss){score+=150;spawnPickup(e.x+18,e.y,"ammo");toast("Boss besiegt! +150 Bonuspunkte") }
 updateHud();saveProgress();
}
function usePickup(p){
 if(p.kind==="med"){
  const before=player.hp;player.hp=Math.min(100,player.hp+35);toast(`Medikit: +${Math.ceil(player.hp-before)} Leben`);
 }else if(p.kind==="ammo"){
  // Die aktive Waffe bekommt drei Magazine, andere gekaufte Waffen ein Magazin.
  for(const w of weapons){
   if(!owned.includes(w.id))continue;
   const amount=stats(w).mag*(w.id===currentWeapon?3:1);
   reserveAmmo[w.id]=Math.min(ammoCapacity(w),reserveAmmo[w.id]+amount);
  }
  toast("Munitionskiste: Vorräte aufgefüllt!");
 }else if(p.kind==="speed"){speedBoost=8;toast("Speed-Boost aktiviert!")}
 else{rapidFire=8;toast("Rapid Fire aktiviert!")}
 beep(600,.08,"sine",.025);updateHud();
}
function update(dt,now){
 if(state!=="playing")return;elapsed+=dt;player.invuln=Math.max(0,player.invuln-dt);player.shotFlash=Math.max(0,player.shotFlash-dt);speedBoost=Math.max(0,speedBoost-dt);rapidFire=Math.max(0,rapidFire-dt);
 const nextWave=1+Math.floor(kills/12);if(nextWave>wave){
  wave=nextWave;
  // Zwischen den Wellen wird ein Teil des Munitionsvorrats automatisch ergänzt.
  const active=stats(weapon());
  reserveAmmo[currentWeapon]=Math.min(ammoCapacity(active),reserveAmmo[currentWeapon]+active.mag*2);
  toast(`WELLE ${wave} – Nachschub: +${active.mag*2} Schuss`);
  beep(520,.16,"sine",.025);
 }
 spawnTimer-=dt;const maxEnemies=Math.min(42,8+wave*3);if(spawnTimer<=0&&enemies.length<maxEnemies){spawnEnemy();spawnTimer=Math.max(.24,1.35-wave*.075)*rand(.72,1.2)}
 if(wave>=4&&kills>0&&kills%35===0&&!enemies.some(e=>e.type===enemyTypes.boss)&&!window.__bossMilestone){window.__bossMilestone=kills;spawnEnemy(true)}if(kills%35!==0)window.__bossMilestone=null;
 let dx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),dy=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0),len=Math.hypot(dx,dy)||1;
 const speed=(220+(speedBoost>0?90:0));player.x=clamp(player.x+dx/len*speed*dt,18,W-18);player.y=clamp(player.y+dy/len*speed*dt,18,H-18);if(dx||dy)player.walk+=dt*12;
 player.angle=Math.atan2(mouse.y-player.y,mouse.x-player.x);if(mouse.down)shoot(now);
 if(reloading>0){reloading-=dt;if(reloading<=0)finishReload()}
 for(const b of bullets){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt}
 bullets=bullets.filter(b=>b.life>0&&b.x>-30&&b.x<W+30&&b.y>-30&&b.y<H+30);
 for(const e of enemies){
  const a=Math.atan2(player.y-e.y,player.x-e.x),d=Math.hypot(player.x-e.x,player.y-e.y)||1;
  e.angle=a;
  e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;e.hit=Math.max(0,e.hit-dt);e.attack=Math.max(0,e.attack-dt);
  if(d<e.r+player.r+2&&e.attack<=0){damagePlayer(e.damage);e.attack=.72}
 }
 for(const b of bullets){for(const e of [...enemies]){if(dist2(b,e)<(e.r+b.r)**2){e.hp-=b.damage;e.hit=.12;b.life=0;burst(b.x,b.y,"#f3c27b",3);if(e.hp<=0)killEnemy(e);break}}}
 for(const p of pickups){p.life-=dt;p.phase+=dt*4;if(Math.hypot(player.x-p.x,player.y-p.y)<player.r+p.r+4){usePickup(p);p.life=0}}
 pickups=pickups.filter(p=>p.life>0);
 for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.08,dt);p.vy*=Math.pow(.08,dt);p.life-=dt}
 particles=particles.filter(p=>p.life>0);
 for(const f of floatingTexts){f.y-=30*dt;f.life-=dt}floatingTexts=floatingTexts.filter(f=>f.life>0);
 shake=Math.max(0,shake-dt*24);updateHud();
}
function updateHud(){
 $("waveValue").textContent=wave;$("scoreValue").textContent=score.toLocaleString("de-AT");$("killsValue").textContent=kills;$("timeValue").textContent=fmtTime(elapsed);$("coinsValue").textContent=totalCoins.toLocaleString("de-AT");
 $("healthBar").style.width=`${player?player.hp:100}%`;$("healthText").textContent=`${Math.ceil(player?player.hp:100)} / 100`;
 const w=stats(weapon());$("weaponName").textContent=w.name.toUpperCase();$("ammoText").textContent=`${magAmmo[currentWeapon]??w.mag} / ${reserveAmmo[currentWeapon]??0}`;$("reloadText").textContent=reloading>0?"NACHLADEN…":"";
 const powers=[];if(speedBoost>0)powers.push(`SPEED ${Math.ceil(speedBoost)}s`);if(rapidFire>0)powers.push(`RAPID ${Math.ceil(rapidFire)}s`);$("powerStatus").textContent=powers.join(" · ");
}
function buildMap(){
 mapCanvas.width=Math.max(1,Math.floor(W*dpr));mapCanvas.height=Math.max(1,Math.floor(H*dpr));
 mapCtx.setTransform(dpr,0,0,dpr,0,0);
 const g=mapCtx;
 g.clearRect(0,0,W,H);
 const ground=g.createLinearGradient(0,0,W,H);ground.addColorStop(0,"#26312c");ground.addColorStop(.5,"#1b2623");ground.addColorStop(1,"#27302a");
 g.fillStyle=ground;g.fillRect(0,0,W,H);
 // Pflastersteine und kleine Bodenunterschiede – statisch gezeichnet, kein Flackern.
 for(let y=0;y<H;y+=34){for(let x=0;x<W;x+=42){const n=((x*17+y*31)%13);g.fillStyle=n<4?"#2b3630":n<8?"#25302b":"#29342e";g.fillRect(x+1,y+1,39,31);g.strokeStyle="#3b463d";g.globalAlpha=.22;g.strokeRect(x+1,y+1,39,31);g.globalAlpha=1}}
 // Kreuzende Straßen mit Bordsteinen und Gehwegen.
 const roadY=H*.405,roadH=H*.235,roadX=W*.355,roadW=W*.205;
 g.fillStyle="#667066";g.fillRect(0,roadY-8,W,roadH+16);g.fillRect(roadX-8,0,roadW+16,H);
 g.fillStyle="#303735";g.fillRect(0,roadY,W,roadH);g.fillRect(roadX,0,roadW,H);
 g.fillStyle="#454d48";g.fillRect(0,roadY+8,W,5);g.fillRect(0,roadY+roadH-13,W,5);g.fillRect(roadX+8,0,5,H);g.fillRect(roadX+roadW-13,0,5,H);
 // Fahrbahnmarkierungen und beschädigte Zebrastreifen.
 g.strokeStyle="#c5b98c";g.lineWidth=3;g.globalAlpha=.5;g.setLineDash([34,27]);g.beginPath();g.moveTo(0,roadY+roadH/2);g.lineTo(W,roadY+roadH/2);g.moveTo(roadX+roadW/2,0);g.lineTo(roadX+roadW/2,H);g.stroke();g.setLineDash([]);g.globalAlpha=1;
 for(let i=0;i<8;i++){const xx=roadX+18+i*19;g.fillStyle="#b5b39a";g.globalAlpha=.5;g.fillRect(xx,roadY+10,9,24);g.fillRect(xx,roadY+roadH-34,9,24);g.globalAlpha=1}
 // Gebäude mit Schatten, Außenmauern, Fenstern und Dachaufbauten.
 const buildings=[[.025,.065,.245,.245],[.69,.055,.275,.27],[.025,.705,.255,.235],[.72,.715,.255,.215],[.255,.045,.085,.285],[.575,.715,.115,.22],[.845,.39,.125,.205]];
 buildings.forEach(([rx,ry,rw,rh],i)=>{
  const x=rx*W,y=ry*H,w=rw*W,h=rh*H;
  g.save();g.shadowColor="#070b09";g.shadowBlur=18;g.shadowOffsetX=5;g.shadowOffsetY=8;
  const wall=g.createLinearGradient(x,y,x+w,y+h);wall.addColorStop(0,"#596057");wall.addColorStop(.45,"#3d4740");wall.addColorStop(1,"#252e2a");
  g.fillStyle=wall;g.fillRect(x,y,w,h);g.restore();
  g.fillStyle="#202824";g.fillRect(x+7,y+7,w-14,h-14);
  g.strokeStyle="#7d8878";g.lineWidth=2;g.globalAlpha=.45;g.strokeRect(x+7,y+7,w-14,h-14);g.globalAlpha=1;
  // Gebäudeteile und beschädigte Dachflächen.
  g.fillStyle="#4b554b";g.fillRect(x+13,y+13,w*.34,h*.25);g.fillStyle="#29332d";g.fillRect(x+18,y+18,w*.34-10,h*.25-10);
  g.fillStyle="#6c7567";g.fillRect(x+w*.68,y+h*.12,Math.max(14,w*.18),Math.max(12,h*.18));
  g.fillStyle="#17211e";g.fillRect(x+w*.70,y+h*.14,Math.max(10,w*.14),Math.max(8,h*.12));
  // Fensterreihen mit einzelnen warmen Lichtreflexen.
  const cols=Math.max(2,Math.floor(w/38)),rows=Math.max(2,Math.floor(h/38));
  for(let cx=0;cx<cols;cx++)for(let cy=0;cy<rows;cy++){
   const wx=x+16+cx*((w-34)/cols),wy=y+h*.43+cy*((h*.48)/rows);
   if(wx<x+w-12&&wy<y+h-10){g.fillStyle=((cx+cy+i)%5===0)?"#987f53":"#182523";g.fillRect(wx,wy,Math.min(14,(w-34)/cols-5),Math.min(11,(h*.48)/rows-4));g.strokeStyle="#788477";g.globalAlpha=.35;g.strokeRect(wx,wy,Math.min(14,(w-34)/cols-5),Math.min(11,(h*.48)/rows-4));g.globalAlpha=1}
  }
  // Eingang / Tür.
  g.fillStyle="#111a18";g.fillRect(x+w*.43,y+h-28,Math.max(17,w*.13),21);g.fillStyle="#7d795e";g.fillRect(x+w*.54,y+h-17,3,3);
  // Schutt und Dachrisse an der Außenkante.
  g.fillStyle="#777766";for(let k=0;k<5;k++){const rx=x+((k*37+13)%(Math.max(20,w-16))),ry=y+((k*29+11)%(Math.max(20,h-16)));g.fillRect(rx,ry,5+(k%3)*3,3+(k%2)*3)}
 });
 // Ein kleiner verwilderter Mittelstreifen mit Gras, Büschen und Betonplatten.
 g.fillStyle="#304334";g.fillRect(W*.382,H*.435,W*.15,H*.17);g.strokeStyle="#68745a";g.lineWidth=3;g.strokeRect(W*.382,H*.435,W*.15,H*.17);
 for(let i=0;i<19;i++){const x=W*.39+((i*37)%Math.max(35,W*.13)),y=H*.445+((i*23)%Math.max(28,H*.14));g.fillStyle=i%3===0?"#718653":"#3e5a3c";g.beginPath();g.arc(x,y,3+(i%4),0,Math.PI*2);g.fill()}
 // Fahrzeuge: Karosserie, Scheiben, Scheinwerfer, Reifen und Kratzer.
 function drawCar(x,y,angle,color){
  g.save();g.translate(x,y);g.rotate(angle);g.shadowColor="#050807";g.shadowBlur=8;g.shadowOffsetY=5;
  g.fillStyle="#101615";g.fillRect(-29,-16,58,32);g.shadowBlur=0;g.shadowOffsetY=0;
  g.fillStyle=color;g.fillRect(-25,-14,50,28);g.fillStyle="#243a3d";g.fillRect(-11,-11,22,22);
  g.fillStyle="#142226";g.fillRect(-22,-11,9,22);g.fillRect(13,-11,8,22);
  g.fillStyle="#a69b72";g.fillRect(22,-10,3,6);g.fillRect(22,5,3,6);g.fillStyle="#9b5146";g.fillRect(-26,-10,3,6);g.fillRect(-26,5,3,6);
  g.fillStyle="#080d0e";g.fillRect(-19,-18,11,4);g.fillRect(9,-18,11,4);g.fillRect(-19,14,11,4);g.fillRect(9,14,11,4);
  g.strokeStyle="#c4c0a1";g.globalAlpha=.35;g.beginPath();g.moveTo(-14,-8);g.lineTo(-4,-8);g.stroke();g.globalAlpha=1;g.restore();
 }
 drawCar(W*.285,H*.52,0,"#58645f");drawCar(W*.635,H*.52,0,"#665d52");drawCar(W*.47,H*.31,Math.PI/2,"#4e6261");drawCar(W*.48,H*.69,Math.PI/2,"#6a5149");
 // Straßenlaternen mit Lichtkegeln.
 [[W*.075,H*.38],[W*.88,H*.66],[W*.31,H*.66],[W*.66,H*.37]].forEach(([x,y])=>{
  g.strokeStyle="#111a17";g.lineWidth=5;g.beginPath();g.moveTo(x,y+15);g.lineTo(x,y-13);g.lineTo(x+10,y-19);g.stroke();g.fillStyle="#e4c78c";g.shadowColor="#e4c78c";g.shadowBlur=16;g.beginPath();g.arc(x+10,y-19,4,0,Math.PI*2);g.fill();g.shadowBlur=0;
 });
 // Baumkronen / verwilderte Büsche in den Ecken.
 [[.025,.36],[.92,.34],[.27,.91],[.67,.9],[.955,.68]].forEach(([rx,ry],i)=>{
  const x=rx*W,y=ry*H;g.fillStyle="#17231b";g.beginPath();g.arc(x+3,y+5,18,0,Math.PI*2);g.fill();
  g.fillStyle=i%2?"#526b42":"#405d3e";g.beginPath();g.arc(x,y,15,0,Math.PI*2);g.fill();g.fillStyle="#718052";g.beginPath();g.arc(x-5,y-5,6,0,Math.PI*2);g.fill();
 });
 // Kanaldeckel, Risse, Pfützen und Schutt – mit festen Positionen.
 for(let i=0;i<16;i++){
  const x=(i*173+47)%W,y=(i*97+83)%H;
  if((y>roadY&&y<roadY+roadH)||(x>roadX&&x<roadX+roadW)){
   g.strokeStyle="#101716";g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+12+(i%4)*4,y+5+(i%3)*3);g.lineTo(x+18+(i%5)*3,y-3);g.stroke();
  }
  if(i%4===0){g.fillStyle="#192a2b";g.beginPath();g.ellipse(x,y,12,5,.25,0,Math.PI*2);g.fill();g.strokeStyle="#56615a";g.stroke()}
  if(i%3===0){g.fillStyle="#77796a";g.fillRect(x+22,y+13,5,4);g.fillRect(x+29,y+17,4,3)}
 }
 // Dunkle Vignette für den Apokalypse-Look.
 const vignette=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.17,W/2,H/2,Math.max(W,H)*.72);
 vignette.addColorStop(0,"#00000000");vignette.addColorStop(1,"#050909a8");g.fillStyle=vignette;g.fillRect(0,0,W,H);
}
function drawBackground(){ctx.drawImage(mapCanvas,0,0,W,H)}
function drawPlayer(){
 ctx.save();ctx.translate(player.x,player.y);ctx.rotate(player.angle);
 ctx.fillStyle="#0a1012";ctx.beginPath();ctx.ellipse(0,4,14,17,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#d2d7cc";ctx.fillRect(-8,-9,16,19);ctx.fillStyle="#3d5960";ctx.fillRect(-7,-8,14,15);ctx.fillStyle="#c6a37b";ctx.beginPath();ctx.arc(0,-12,7,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#171d1d";ctx.fillRect(4,-4,20,6);ctx.fillStyle="#a9b5ad";ctx.fillRect(17,-3,10,4);
 if(player.shotFlash>0){ctx.fillStyle="#ffd28a";ctx.beginPath();ctx.moveTo(27,-7);ctx.lineTo(42,0);ctx.lineTo(27,7);ctx.fill()}
 ctx.restore();
 if(player.invuln>0&&Math.floor(performance.now()/75)%2===0){ctx.strokeStyle="#ff665a";ctx.lineWidth=2;ctx.beginPath();ctx.arc(player.x,player.y,20,0,Math.PI*2);ctx.stroke()}
}
function drawEnemy(e){
 const type=e.type,boss=type===enemyTypes.boss,runner=type===enemyTypes.runner,brute=type===enemyTypes.brute,toxic=type===enemyTypes.toxic;
 const r=e.r,sway=Math.sin(elapsed*7+e.phase),bodyColor=e.hit>0?"#f0d7b4":type.color;
 ctx.save();ctx.translate(e.x,e.y);ctx.rotate((e.angle||0)+Math.PI/2);
 // Bodenschatten und optionaler Gift-/Boss-Ring.
 ctx.fillStyle="#05090988";ctx.beginPath();ctx.ellipse(2,r*.46,r*1.1,r*.72,0,0,Math.PI*2);ctx.fill();
 if(toxic||boss){ctx.strokeStyle=toxic?"#9cdb67":"#ed9a55";ctx.lineWidth=boss?4:2;ctx.globalAlpha=.55+.18*Math.sin(elapsed*4+e.phase);ctx.beginPath();ctx.arc(0,0,r+(toxic?7:10)+Math.sin(elapsed*5+e.phase)*2,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
 // Beine und Arme: Bewegung sorgt für eine einfache Laufanimation.
 const limb=runner?Math.max(2.5,r*.19):brute?Math.max(5,r*.28):Math.max(3.5,r*.23);
 ctx.lineCap="round";ctx.lineJoin="round";
 ctx.strokeStyle="#252d27";ctx.lineWidth=limb;
 ctx.beginPath();ctx.moveTo(-r*.22,r*.28);ctx.lineTo(-r*(runner?.34:.3),r*(.73+sway*.08));ctx.moveTo(r*.22,r*.28);ctx.lineTo(r*(runner?.34:.3),r*(.73-sway*.08));ctx.stroke();
 ctx.strokeStyle=bodyColor;ctx.lineWidth=limb*.82;
 ctx.beginPath();ctx.moveTo(-r*.48,-r*.12);ctx.lineTo(-r*(boss?1.02:.86),-r*(.31+sway*.07));ctx.moveTo(r*.48,-r*.12);ctx.lineTo(r*(boss?1.02:.86),-r*(.31-sway*.07));ctx.stroke();
 // Hände und Füße.
 ctx.fillStyle=brute?"#76564a":"#65705a";ctx.beginPath();ctx.arc(-r*(boss?1.02:.86),-r*(.31+sway*.07),limb*.58,0,Math.PI*2);ctx.arc(r*(boss?1.02:.86),-r*(.31-sway*.07),limb*.58,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#222a25";ctx.beginPath();ctx.ellipse(-r*.3,r*.78,r*.2,r*.12,-.2,0,Math.PI*2);ctx.ellipse(r*.3,r*.78,r*.2,r*.12,.2,0,Math.PI*2);ctx.fill();
 // Oberkörper mit unterschiedlicher Silhouette.
 const torso=growGradient(ctx,bodyColor,r);
 ctx.fillStyle=torso;ctx.beginPath();
 if(brute||boss){ctx.ellipse(0,r*.02,r*(boss?.79:.7),r*(boss?.72:.67),0,0,Math.PI*2)}
 else if(runner){ctx.ellipse(0,r*.04,r*.43,r*.68,0,0,Math.PI*2)}
 else{ctx.ellipse(0,r*.03,r*.56,r*.62,0,0,Math.PI*2)}
 ctx.fill();ctx.strokeStyle="#17221c";ctx.lineWidth=Math.max(1.5,r*.09);ctx.stroke();
 // Kleidung, Rüstung und zerrissene Stoffdetails.
 ctx.fillStyle=brute?"#51413a":boss?"#5b332f":toxic?"#48583a":runner?"#6e5948":"#46554a";
 ctx.beginPath();ctx.ellipse(0,r*.12,r*(brute?.48:.35),r*.39,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="#a6ad86";ctx.globalAlpha=.45;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-r*.28,-r*.04);ctx.lineTo(r*.2,r*.35);ctx.moveTo(r*.3,-r*.14);ctx.lineTo(-r*.17,r*.28);ctx.stroke();ctx.globalAlpha=1;
 // Kopf, Nacken und Gesicht zeigen die Blickrichtung.
 ctx.fillStyle="#1a211c";ctx.beginPath();ctx.arc(0,-r*.55,r*(boss?.42:.37),0,Math.PI*2);ctx.fill();
 const head=ctx.createRadialGradient(-r*.12,-r*.66,1,0,-r*.52,r*.48);head.addColorStop(0,"#c3b38b");head.addColorStop(1,bodyColor);ctx.fillStyle=head;ctx.beginPath();ctx.arc(0,-r*.55,r*(boss?.4:.36),0,Math.PI*2);ctx.fill();
 // Augenhöhlen und matte, gut erkennbare Augenreflexe.
 ctx.fillStyle="#17201b";ctx.beginPath();ctx.ellipse(-r*.14,-r*.58,r*.09,r*.12,-.2,0,Math.PI*2);ctx.ellipse(r*.14,-r*.58,r*.09,r*.12,.2,0,Math.PI*2);ctx.fill();
 ctx.fillStyle=toxic?"#c8ff75":boss?"#ffb35a":"#d9b36f";ctx.beginPath();ctx.arc(-r*.14,-r*.58,r*.045,0,Math.PI*2);ctx.arc(r*.14,-r*.58,r*.045,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="#302722";ctx.lineWidth=Math.max(1,r*.06);ctx.beginPath();ctx.moveTo(-r*.12,-r*.36);ctx.lineTo(r*.12,-r*.36);ctx.stroke();
 if(brute){ctx.fillStyle="#7e8a7a";ctx.fillRect(-r*.7,-r*.12,r*.25,r*.42);ctx.fillRect(r*.45,-r*.12,r*.25,r*.42);ctx.strokeStyle="#b4b8a0";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-r*.48,-r*.25);ctx.lineTo(-r*.7,-r*.48);ctx.moveTo(r*.48,-r*.25);ctx.lineTo(r*.7,-r*.48);ctx.stroke()}
 if(toxic){for(let i=0;i<4;i++){ctx.fillStyle=i%2?"#c6eb72":"#78a94e";ctx.beginPath();ctx.arc((i-1.5)*r*.22,r*(.1+(i%2)*.18),r*.09,0,Math.PI*2);ctx.fill()}ctx.strokeStyle="#b4ed72";ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(0,0,r*.92,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
 if(boss){ctx.fillStyle="#48302b";ctx.beginPath();ctx.moveTo(-r*.24,-r*.82);ctx.lineTo(-r*.52,-r*1.12);ctx.lineTo(-r*.12,-r*.97);ctx.moveTo(r*.24,-r*.82);ctx.lineTo(r*.52,-r*1.12);ctx.lineTo(r*.12,-r*.97);ctx.fill();ctx.strokeStyle="#f3a45d";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r*.98,0,Math.PI*2);ctx.stroke()}
 ctx.restore();
 if(e.hp<e.maxHp||boss){const bw=e.r*2.35;ctx.fillStyle="#101515";ctx.fillRect(e.x-bw/2,e.y-e.r-14,bw,5);ctx.fillStyle=boss?"#f08b4c":toxic?"#a7d765":"#d65b4e";ctx.fillRect(e.x-bw/2,e.y-e.r-14,bw*clamp(e.hp/e.maxHp,0,1),5);ctx.strokeStyle="#d3d9cb66";ctx.strokeRect(e.x-bw/2,e.y-e.r-14,bw,5)}
}
function growGradient(context,color,radius){const gradient=context.createRadialGradient(-radius*.22,-radius*.3,1,0,0,radius);gradient.addColorStop(0,"#e0d1a1");gradient.addColorStop(.34,color);gradient.addColorStop(1,"#27352d");return gradient}
function draw(){
 ctx.save();if(shake>0)ctx.translate(rand(-shake,shake),rand(-shake,shake));drawBackground();
 for(const p of pickups){
  const colors={med:"#dc5a4f",ammo:"#e4bb5f",speed:"#72c6e4",rapid:"#c18be4"};
  ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=Math.min(1,p.life);
  ctx.shadowColor=colors[p.kind];ctx.shadowBlur=13;ctx.fillStyle="#111b1b";ctx.beginPath();ctx.arc(0,0,p.r+Math.sin(p.phase)*2,0,Math.PI*2);ctx.fill();
  ctx.shadowBlur=0;ctx.strokeStyle=colors[p.kind];ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle=colors[p.kind];ctx.font="bold 14px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(({med:"+",ammo:"▦",speed:"»",rapid:"R"})[p.kind],0,0);ctx.restore();
 }
 for(const b of bullets){ctx.fillStyle=b.color;ctx.shadowColor=b.color;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
 enemies.forEach(drawEnemy);if(player)drawPlayer();
 for(const p of particles){ctx.globalAlpha=clamp(p.life/(p.max||.5),0,1);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size)}ctx.globalAlpha=1;
 for(const f of floatingTexts){ctx.globalAlpha=clamp(f.life/.8,0,1);ctx.fillStyle=f.color;ctx.font="bold 15px Rajdhani";ctx.textAlign="center";ctx.fillText(f.text,f.x,f.y)}ctx.globalAlpha=1;
 ctx.restore();
}
function loop(now){const dt=Math.min((now-last)/1000||0,.033);last=now;if(state==="playing")update(dt,now);draw();if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$("toast").classList.add("hidden")}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
function endGame(){state="over";$("hud").classList.add("hidden");$("finalScore").textContent=score.toLocaleString("de-AT");$("finalKills").textContent=kills;$("finalTime").textContent=fmtTime(elapsed);$("finalCoins").textContent=runCoins;$("playerName").value="";$("saveMessage").textContent="";$("saveScoreBtn").disabled=false;showScreen("gameOverScreen");saveProgress();beep(70,.35,"sawtooth",.035)}
function readScores(){try{return JSON.parse(localStorage.getItem(STORE.scores)||"[]")}catch(e){return []}}
function saveScore(){if(scoreSaved)return;const name=$("playerName").value.trim().slice(0,16)||"Spieler";const list=readScores();list.push({name,score,kills,time:Math.floor(elapsed),date:new Date().toLocaleDateString("de-AT")});list.sort((a,b)=>b.score-a.score);localStorage.setItem(STORE.scores,JSON.stringify(list.slice(0,10)));scoreSaved=true;$("saveMessage").textContent="Ergebnis gespeichert!";$("saveScoreBtn").disabled=true}
function showScores(){const list=readScores();$("scoresList").innerHTML=list.length?list.map((s,i)=>`<div class="score-row"><span>#${i+1}</span><b>${escapeHtml(s.name)}</b><strong>${Number(s.score).toLocaleString("de-AT")} Pkt.</strong><small>${s.kills} Kills · ${fmtTime(s.time)}</small></div>`).join(""):'<p class="muted">Noch keine Einträge. Starte eine Runde!</p>';showScreen("scoresScreen")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function weaponArt(id){
 const commonStart=`<svg class="weapon-svg" viewBox="0 0 320 112" role="img" aria-label="${weapons.find(w=>w.id===id).name}"><defs><linearGradient id="metal-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5c0b4"/><stop offset=".35" stop-color="#596862"/><stop offset="1" stop-color="#202b2a"/></linearGradient><linearGradient id="stock-${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#765c43"/><stop offset="1" stop-color="#332a24"/></linearGradient></defs><ellipse cx="160" cy="88" rx="125" ry="8" fill="#030707" opacity=".55"/>`;
 let shape="";
 if(id==="pistol")shape=`<path d="M65 43 L92 35 L207 35 L232 43 L232 61 L92 61 L75 55 Z" fill="url(#metal-${id})" stroke="#d1d9c9" stroke-width="2"/><path d="M101 61 L154 61 L148 94 L118 94 L109 72 Z" fill="url(#stock-${id})" stroke="#9eaa98" stroke-width="2"/><path d="M155 61 Q174 64 169 78 L163 80" fill="none" stroke="#151c1c" stroke-width="5"/><path d="M232 43 L261 43 L261 54 L232 54 Z" fill="#252f2e"/><path d="M108 43 L195 43" stroke="#dce4d5" stroke-width="2" opacity=".65"/>`;
 else if(id==="smg")shape=`<path d="M42 43 L79 38 L96 45 L96 58 L78 61 L42 58 Z" fill="url(#stock-${id})" stroke="#9eaa98" stroke-width="2"/><path d="M81 40 L223 40 L244 47 L244 62 L89 62 L76 55 Z" fill="url(#metal-${id})" stroke="#c6d0c0" stroke-width="2"/><path d="M244 47 L286 47 L286 55 L244 55 Z" fill="#283332"/><path d="M138 62 L173 62 L169 96 L145 96 Z" fill="#293330" stroke="#89978b" stroke-width="2"/><path d="M99 62 L124 62 L121 83 L104 83 Z" fill="url(#stock-${id})"/><path d="M110 32 L184 32 L184 40 L110 40 Z" fill="#303d3b" stroke="#aeb9aa"/><path d="M97 47 L211 47" stroke="#e1e9d8" stroke-width="2" opacity=".55"/>`;
 else if(id==="shotgun")shape=`<path d="M35 44 L82 39 L101 45 L101 61 L80 64 L35 60 Z" fill="url(#stock-${id})" stroke="#a0aa98" stroke-width="2"/><path d="M92 42 L264 42 L287 46 L287 52 L92 52 Z" fill="url(#metal-${id})" stroke="#d0dacd" stroke-width="2"/><path d="M95 56 L252 56 L252 63 L95 63 Z" fill="#242e2d" stroke="#738178"/><path d="M130 63 L192 63 L188 82 L138 82 Z" fill="url(#stock-${id})" stroke="#97836a" stroke-width="2"/><path d="M260 42 L299 42 L299 52 L260 52 Z" fill="#1c2524"/><path d="M111 48 L265 48" stroke="#eff2dc" stroke-width="2" opacity=".55"/>`;
 else if(id==="rifle")shape=`<path d="M28 42 L71 36 L92 43 L92 61 L68 64 L28 59 Z" fill="url(#stock-${id})" stroke="#a6b0a1" stroke-width="2"/><path d="M77 40 L234 40 L251 47 L251 61 L85 61 L72 54 Z" fill="url(#metal-${id})" stroke="#d0d9ce" stroke-width="2"/><path d="M251 47 L296 47 L296 54 L251 54 Z" fill="#202b2a"/><path d="M139 61 L173 61 L166 98 L143 98 Z" fill="#293330" stroke="#839086" stroke-width="2"/><path d="M104 61 L135 61 L130 75 L109 75 Z" fill="url(#stock-${id})"/><path d="M112 30 L190 30 L190 40 L112 40 Z" fill="#35413e" stroke="#aab7a8"/><path d="M92 48 L220 48" stroke="#eff2dc" stroke-width="2" opacity=".6"/>`;
 else shape=`<path d="M18 45 L69 39 L94 44 L94 60 L69 64 L18 59 Z" fill="url(#stock-${id})" stroke="#a6b0a1" stroke-width="2"/><path d="M75 41 L272 41 L291 46 L291 52 L75 52 Z" fill="url(#metal-${id})" stroke="#d0d9ce" stroke-width="2"/><path d="M129 53 L158 53 L152 98 L133 98 Z" fill="#293330" stroke="#829087" stroke-width="2"/><path d="M112 25 L196 25 L196 39 L112 39 Z" fill="#303b39" stroke="#c1cdbd" stroke-width="2"/><path d="M143 28 L183 28" stroke="#e6edde" stroke-width="3"/><circle cx="164" cy="32" r="7" fill="#1b2524" stroke="#a9b6a6" stroke-width="2"/><path d="M270 41 L309 41 L309 49 L270 49 Z" fill="#1d2726"/><path d="M98 46 L267 46" stroke="#eff2dc" stroke-width="2" opacity=".6"/>`;
 return commonStart+shape+`<path d="M61 79 L268 79" stroke="#78867b" stroke-width="1" opacity=".25"/></svg>`;
}
function renderArmory(){
 $("menuCoins").textContent=totalCoins.toLocaleString("de-AT");
 $("weaponList").innerHTML=weapons.map(w=>{
  const own=owned.includes(w.id),lv=level(w.id),price=w.price,upgrade=120+lv*110;
  return `<article class="weapon-card"><div class="weapon-art">${weaponArt(w.id)}</div><div class="weapon-copy"><h3>${w.name}</h3><p>${w.desc}</p><p class="weapon-meta">Schaden ${stats(w).damage} · Magazin ${stats(w).mag} · Level ${lv}</p></div>${own?`<button data-equip="${w.id}" ${currentWeapon===w.id?'disabled':''}>${currentWeapon===w.id?'Ausgerüstet':'Ausrüsten'}</button><button data-upgrade="${w.id}" ${lv>=5?'disabled':''}>${lv>=5?'Max. Level':`Upgrade · ${upgrade} Coins`}</button>`:`<button data-buy="${w.id}" ${totalCoins<price?'disabled':''}>Kaufen · ${price} Coins</button>`}</article>`
 }).join("");
 $("weaponList").querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{const w=weapons.find(x=>x.id===b.dataset.buy);if(totalCoins>=w.price){totalCoins-=w.price;owned.push(w.id);saveProgress();renderArmory();toast(`${w.name} gekauft!`)}});
 $("weaponList").querySelectorAll("[data-equip]").forEach(b=>b.onclick=()=>{currentWeapon=b.dataset.equip;renderArmory();if(state==="playing")updateHud()});
 $("weaponList").querySelectorAll("[data-upgrade]").forEach(b=>b.onclick=()=>{const id=b.dataset.upgrade,lv=level(id),cost=120+lv*110;if(lv<5&&totalCoins>=cost){totalCoins-=cost;levels[id]=lv+1;saveProgress();renderArmory();if(state==="playing"&&id===currentWeapon){magAmmo[id]=Math.min(stats(weapon()).mag,magAmmo[id]+2)}toast("Waffe verbessert!")}});
}
function pause(){if(state!=="playing")return;state="paused";showScreen("pauseScreen")}
function resume(){if(state!=="paused")return;state="playing";hideScreens();last=performance.now()}
$("startBtn").onclick=newGame;$("scoresBtn").onclick=showScores;$("settingsBtn").onclick=()=>showScreen("settingsScreen");$("helpBtn").onclick=()=>showScreen("helpScreen");
$("armoryBtn").onclick=()=>{renderArmory();showScreen("armoryScreen")};$("armoryBackBtn").onclick=()=>showScreen("mainMenu");
$("scoresBackBtn").onclick=()=>showScreen("mainMenu");$("settingsBackBtn").onclick=()=>showScreen("mainMenu");$("helpBackBtn").onclick=()=>showScreen("mainMenu");
$("soundToggle").onchange=e=>soundOn=e.target.checked;$("shakeToggle").onchange=e=>shakeOn=e.target.checked;
$("pauseBtn").onclick=pause;$("resumeBtn").onclick=resume;$("pauseArmoryBtn").onclick=()=>{renderArmory();showScreen("armoryScreen")};$("pauseMenuBtn").onclick=()=>{state="menu";$("hud").classList.add("hidden");showScreen("mainMenu")};
$("restartBtn").onclick=newGame;$("gameOverMenuBtn").onclick=()=>{state="menu";showScreen("mainMenu")};$("saveScoreBtn").onclick=saveScore;
document.addEventListener("keydown",e=>{keys[e.code]=true;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();if(e.code==="Escape"){if(state==="playing")pause();else if(state==="paused")resume()}if(e.code==="KeyR"&&state==="playing")startReload();if(state==="playing"&&/^Digit[1-5]$/.test(e.code))switchWeapon(Number(e.code.slice(5)))});
document.addEventListener("keyup",e=>keys[e.code]=false);
canvas.addEventListener("mousemove",e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
canvas.addEventListener("mousedown",e=>{if(e.button===0){mouse.down=true;if(audioCtx&&audioCtx.state==="suspended")audioCtx.resume()}});
addEventListener("mouseup",e=>{if(e.button===0)mouse.down=false});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state==="playing")pause()});
renderArmory();
})();
