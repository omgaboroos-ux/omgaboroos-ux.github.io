// The run: nine lives, ten seconds each. Clock, world, words, input, and the loop.
'use strict';
const DT=1/60,LIFE=10,TEST=location.hash.includes('test');
const PL={hit:PALS.hit,sun:PALS.sun,mint:PALS.mint,pink:PALS.pink,lilac:PALS.lilac,night:['#2b3189','#363fa0','#4b56bb','#6b45a6'],flood:['#2f9be6','#4fb0f1','#7cccf9','#ffa95c'],snow:['#8fc4ee','#aad6f6','#d3ecfc','#6f93d6'],disco:['#5b2aa8','#7236c4','#8f4fe0','#ff5f9e'],party:['#ff8fb0','#ffa9c2','#ffcad8','#6d5be0'],show:['#6b2350','#873064','#b04c80','#e2935a']};
const EVT={night:'NIGHT FALLS',flood:'A FLOOD',snow:'IT SNOWS',disco:'DISCO!',tiny:'EVERYTHING IS TINY',party:'PARTY TIME',flip:'UPSIDE DOWN',show:'SHOWTIME',gold:'THE 10TH LIFE!'};
const G={mode:'title',t:0,u:0,i:0,plan:[],game:null,lives:[],score:0,best:+LS.get('best')||0,runs:+LS.get('runs')||0,mod:'',pal:'hit',pal0:'hit',mk:0,sh:0,paused:false,touched:0,sp:9,lt:9,keyed:0,cam:null};
let SH=v=>{G.sh=Math.max(G.sh,v)};ADD=p=>{G.score+=p;G.sp=0};
// ---------- the plan of a run ----------
function plan(){const mids=shuf([mkDrop,mkSort,mkPlug,mkFish,mkSqueeze,mkMelt]);let mods;do mods=shuf(['night','flood','snow','disco','tiny','party']);while(mods[mids.indexOf(mkPlug)]=='tiny'||mods[mids.indexOf(mkSqueeze)]=='tiny');
 const pals=shuf(['sun','mint','lilac']);const a=mids.map((f,i)=>({f,mod:mods[i]}));return[{f:d=>mkPour(0,{first:1}),mod:''},a[0],a[1],a[2],{f:d=>mkPour(d),mod:'flip'},a[3],a[4],a[5],{f:mkTen,mod:'show'}].map((r,i)=>({...r,pal:r.mod=='tiny'?pals[0]:r.mod=='flip'?pals[1]:r.mod||'hit',d:Math.min(1,(i+Math.min(3,G.runs)*.8)/9)}))}
function startRun(){G.plan=plan();G.lives=[];G.score=0;G.i=-1;G.ten=0;FXS=[];AU.pour(false);nextRound();G.pal0=G.pal;G.runs++;LS.set('runs',G.runs)}
function nextRound(){G.i++;const r=G.plan[G.i];G.pal0=G.pal;G.game=r.f(r.d);G.mod=r.mod;G.pal=PL[r.pal]?r.pal:'hit';G.mk=0;HG=r.mod=='party'?5:0;FXS=[];G.mode='intro';G.t=0;G.touched=0;G.sec=0;SFX('whoosh',.9,.6);
 AU.music(G.i>=4&&G.i<8?'sunny_souq':'dulcimer_dance',G.i>=4&&G.i<8?1+.03*(G.i-4):G.i==9?1.05:.86+.03*G.i);if(r.mod=='flip')SFX('boing',.6,.8)}
const saved=()=>G.lives.filter(a=>a).length,ok=()=>G.game.ok?G.game.ok():G.game.n>=G.game.target;
function endRound(){const w=ok();G.lives.push(w);G.mode='out';G.t=0;G.won=w;G.lt=0;G.game.off&&G.game.off();AU.pour(false);const x=lifeX(G.i);if(G.game.id!='ten')if(w){SFX('bell',1,.9);SFX('mrrp',1.2,.8)}else{SFX('creak',.7,.7);SFX('meow3',.7,.9)}else if(!w)SFX('creak',.7,.6);if(w)G.score+=50;else fx('gh',x,1700,{d:1.9,z:1.5});SH(10)}
function lifeX(i){const n=G.ten?10:9;return 540+(i-(n-1)/2)*(n==10?102:110)}
// ---------- one sixtieth of a second ----------
function step(){G.u+=DT;G.t+=DT;G.sp+=DT;G.lt+=DT;G.sh=Math.max(0,G.sh-DT*60);fxStep(DT);const g=G.game,m=G.mode;
 if(m=='title'){if(G.t>=LIFE+1){G.t=0;G.game=g.off&&g.off()||mkPour(0,{first:1});return}BOT=1;g.bot(DT,G.t);g.step(DT);BOT=0;AU.pour(false)}
 else if(m=='intro'){G.mk=Math.min(1,G.t/.8);if(g.live)g.step(DT);if(TEST&&G.bot&&g.id=='fish')g.move(540);if(G.t>=(G.i==0?1.25:1.1)){G.mode='play';G.t=0;G.mk=1;G.sec=0;SFX('clack',1.2,.7);if(IN.down&&g.hint=='hold')g.press(IN.x,IN.y,IN.key)}}
 else if(m=='play'){if(G.bot)g.bot(DT,G.t);g.R0=G.t;g.t0=G.t;g.step(DT);const s=Math.floor(G.t+1e-6);if(s>G.sec&&s<=10){G.sec=s;G.tick=G.u;if(!(g.free&&s>2)){SFX('tick',s%2?1:1.25,s>=7?.9:.45);if(s>=7&&s<10)SFX('tap',.8,.7)}if(g.free&&s==3)AU.music(null)}
  if(g.free?g.finished():G.t>=LIFE-1e-6)endRound()}
 else if(m=='out'){if(g.free)g.step(DT);if(G.t>=(g.free?2.5:1.35)){G.mode='wipe';G.t=0;G.sw=0;SFX('splash',.75,.8);SFX('whoosh',.6,.6)}}
 else if(m=='wipe'){if(!G.sw&&G.t>=.42){G.sw=1;FXS=[];const last=G.i>=G.plan.length-1;if(last&&!G.ten&&saved()>=7){G.ten=1;G.plan.push({f:d=>mkFish(.5,{gold:1}),mod:'gold',pal:'sun',d:1});SFX('bell',1.5,.8)}G.fin=G.i>=G.plan.length-1;if(!G.fin){const r=G.plan[G.i+1];SFX('meow'+ri(1,3),1.1,.6);G.nx=r.mod}else{endRun()}}if(G.t>=1.25){if(G.fin){G.mode='end';G.t=0}else nextRound()}}
 if(!FXS.length&&m=='end'&&G.t<6&&G.rec&&rnd()<.05)love(300+rnd()*480,700,1)}
function endRun(){const s=saved();G.score+=s==9&&!G.ten?100:0;G.rec=G.score>G.best;if(G.rec){G.best=G.score;LS.set('best',G.best)}G.tub={v:VS[VI.tub]};pics(G.tub.v);HG=0;G.mod='';G.pal='hit';G.pal0='hit';AU.music('little_puzzle',1);SFX(s>=5?'bell':'mrrp',1,.8);SFX('purr',1,.9)}
const RANK=s=>s>=10?'TEN OUT OF TEN!':s==9?'NINE LIVES LEGEND':s>=7?'MASTER OF TIME':s>=5?'QUICK CAT':s>=3?'HOUSE CAT':'PUDDLE';
// ---------- input: finger, mouse, space ----------
let BOT=0;const IN={down:false,x:540,y:960,key:false,ids:new Set()};
const toStage=(px,py)=>{const k=cvs.width/(innerWidth||1);return[(px*k-V.ox)/V.s,(py*k-V.oy)/V.s]};
const unmap=(x,y)=>{const m=G.cam;if(!m)return[x,y];const p=m.inverse().transformPoint(new DOMPoint(x,y));return[p.x,p.y]},G_unmap=(x,y)=>{if(!G.cam)return[x,y];const p=G.cam.transformPoint(new DOMPoint(x,y));return[p.x,p.y]};
const MUTE=()=>[V.w?Math.min(V.SR-78,1002+Math.max(0,V.SR-1080)):1002,V.ST+84];
function G_press(x=540,y=960,key){if(BOT){G.game.press(x,y,true);return}if(G.paused){G.paused=false;return}const m=G.mode;IN.down=true;IN.x=x;IN.y=y;IN.key=!!key;
 if(m=='title'){SFX('pop',1,.8);SFX('meow1',1.2,.7);G.game.off();startRun();return}if(m=='end'){if(G.t>.6){SFX('pop',1,.8);startRun()}return}
 if(m=='play'){G.touched=1;const p=unmap(x,y);G.game.press(p[0],p[1],!!key)}else if(m=='intro'&&G.game.id=='fish'&&!key){const p=unmap(x,y);G.game.move(p[0])}}
function G_release(){if(BOT){G.game.release();return}IN.down=false;if(G.mode=='play')G.game.release()}
function moveTo(x,y){IN.x=x;IN.y=y;if((G.mode=='play'||G.mode=='intro')&&G.game.move&&!G.paused){if(G.mode=='play')G.touched=1;G.game.move(unmap(x,y)[0])}}
function relAll(){IN.ids.clear();if(IN.down)G_release();if(G.game&&G.game.keys)G.game.keys(0)}
const setMute=m=>{AU.setMute(m)},isMute=(x,y)=>{const m=MUTE();return Math.hypot(x-m[0],y-m[1])<78};
addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();try{window.focus()}catch(z){}AU.start();const[x,y]=toStage(e.clientX,e.clientY);if(isMute(x,y)){setMute(!AU.mute);return}const had=IN.ids.size;IN.ids.add(e.pointerId);const h=G.game&&G.game.hint;if(!had||h=='tap'||h=='mash'||h=='point')G_press(x,y)},{passive:false});
addEventListener('pointermove',e=>{const[x,y]=toStage(e.clientX,e.clientY);moveTo(x,y)});
const up=e=>{AU.start();if(IN.ids.delete(e.pointerId)&&!IN.ids.size)G_release()};addEventListener('pointerup',up);addEventListener('pointercancel',up);
for(const n of['touchstart','touchmove','touchend','contextmenu','gesturestart','dblclick'])document.addEventListener(n,e=>{if(e.cancelable)e.preventDefault()},{passive:false});
addEventListener('touchend',()=>AU.start());
const KH={};addEventListener('keydown',e=>{const k=e.code;if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Spacebar'].includes(e.key))e.preventDefault();if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;AU.start();G.keyed=1;
 if(k=='KeyM')setMute(!AU.mute);else if(k=='KeyP'||k=='Escape'){if(G.paused)G.paused=false;else pause()}else if(k=='Space'||k=='Enter'||k=='ArrowUp'||k=='ArrowDown'||k=='KeyW'||k=='KeyS'){KH.p=k;G_press(540,960,true)}else if(k=='ArrowLeft'||k=='ArrowRight'||k=='KeyA'||k=='KeyD'){const a=k=='ArrowLeft'||k=='KeyA'?-1:1;KH.a=k;if(G.paused){G.paused=false;return}if(G.mode=='play'&&G.game.keys){G.touched=1;G.game.keys(a)}else if(G.mode!='play'||G.game.hint!='drag')G_press(540,960,true)}});
addEventListener('keyup',e=>{if(e.code==KH.a){KH.a=null;if(G.game&&G.game.keys)G.game.keys(0);else G_release()}if(e.code==KH.p){KH.p=null;G_release()}});
function pause(){if(['intro','play','out','wipe'].includes(G.mode)){relAll();G.paused=true;AU.pour(false)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();relAll();if(AU.ctx)AU.ctx.suspend().catch(()=>{})}else{last=0;if(AU.ctx)AU.ctx.resume().catch(()=>{})}});addEventListener('blur',relAll);addEventListener('pagehide',()=>{pause();if(AU.ctx)AU.ctx.suspend().catch(()=>{})});
// ---------- the world ----------
const CX_=540,CY=905;
function world_(g,p,mod){const L=-4200,W_=9500;g.fillStyle=p[0];g.fillRect(L,-4200,W_,9500);g.fillStyle=p[1];g.beginPath();g.arc(CX_,CY,640,0,TAU);g.fill();
 if(mod=='night'||mod=='show'){const r=rng(5);for(let i=0;i<70;i++){g.globalAlpha=.35+r()*.6;dot(g,CX_+(r()-.5)*2600,-250+r()*1500,3+r()*5,'#fff6d2')}g.globalAlpha=1}
 if(mod=='night'){dot(g,930,300,84,'#fff6d2');dot(g,962,278,72,p[0])}
 if(mod=='snow')for(const[x,r]of[[-260,330],[330,240],[900,300],[1420,360],[-900,400],[1900,380]]){g.fillStyle='#ffffff66';g.beginPath();g.ellipse(x,FL+40,r*1.3,r,0,0,TAU);g.fill()}
 if(mod=='party')for(let k=-2;k<3;k++){const x0=k*1080;cv(g,7,`M${x0} 330 Q${x0+540} 620 ${x0+1080} 330`,'#ffffffcc');for(let i=1;i<9;i++){const t=i/9,x=x0+1080*t,y=330+4*t*(1-t)*145;sh(g,pg(x-34,y-4,x+34,y+4,x,y+66),['#ffd23e','#5ec8ff','#3fcf9a','#ff6f61'][i%4],{s:4,w:8})}}
 // the clock is a cat: two ears, a round face, ten hours
 for(const s of[-1,1])at(g,CX_,CY,s,1,0,g=>{sh(g,svgP('M-425 -205 Q-452 -470 -396 -505 Q-300 -478 -165 -424Z'),p[1],{s:14,w:16});g.fillStyle=mx(p[2],'#ff7f9e',.45);g.fill(svgP('M-388 -270 Q-400 -412 -372 -446 Q-312 -430 -240 -396Z'))});
 g.fillStyle=p[2];g.fill(el(CX_,CY,455,455));g.lineWidth=34;g.strokeStyle=INK;g.stroke(el(CX_,CY,455,455));g.lineWidth=16;g.strokeStyle='#fffaf0';g.stroke(el(CX_,CY,455,455));
 for(let i=1;i<=10;i++){const a=i*TAU/10-PI/2;T(g,String(i),CX_+cos(a)*368,CY+sin(a)*368,84,'#fff',{ink:mx(p[0],INK,.42),a:.92})}
 g.fillStyle=p[3];g.fillRect(L,FL-8,W_,4200);g.fillStyle='#ffffff30';for(let x=-4180;x<5300;x+=160)g.fillRect(x,FL-8,70,4200);g.fillStyle='#ffffff55';g.fillRect(L,FL,W_,9);g.fillStyle=INK;g.fillRect(L,FL-15,W_,14)}
const BK=[{k:''},{k:''}];
function bake(i,name,M,mod){const k=[name,mod,M.a.toFixed(3),M.b.toFixed(3),M.e.toFixed(1),M.f.toFixed(1),cvs.width,cvs.height].join(),b=BK[i];if(b.k!=k){if(!b.m)b.m=mk(cvs.width,cvs.height);if(b.m.width!=cvs.width||b.m.height!=cvs.height){b.m.width=cvs.width;b.m.height=cvs.height}b.k=k;const x=b.m.getContext('2d');x.setTransform(M);world_(x,PL[name],mod)}return b.m}
function camera(){const m=new DOMMatrix([V.s,0,0,V.s,V.ox,V.oy]);const c=new DOMMatrix();let still=true;
 if(G.mode=='title'){c.translateSelf(540,1660);c.scaleSelf(.86,.86);c.translateSelf(-540,-1660)}
 const k=G.mk;if(G.mod=='flip'){const a=k<1?bk(k)*180:180;if(k<1)still=false;c.translateSelf(540,960);c.rotateSelf(a);const z=1-.25*sin(k*PI);c.scaleSelf(z*.94,z*.94);c.translateSelf(-540,-960)}
 if(G.mod=='tiny'){const z=lerp(1,.66,k<1?bk(k):1);if(k<1)still=false;c.translateSelf(540,1150);c.scaleSelf(z,z);c.translateSelf(-540,-960)}
 G.cam=c;const sh=G.sh>0?new DOMMatrix([1,0,0,1,sin(G.u*90)*G.sh*V.s*.7,cos(G.u*77)*G.sh*V.s*.7]):null;return{M:m.multiply(c),B:m,sh,still}}
function hand(g){const t=G.mode=='play'||G.mode=='title'?Math.min(10,G.t):G.mode=='out'?(G.game.free?Math.min(10,G.game.at||10):10):G.mode=='intro'?10*(1-ez(G.t/.9))*(G.i>0?1:0):0;if(G.mode=='end')return;const a=t/10*TAU;
 g.save();g.translate(CX_,CY);if(t>.02&&t<9.995){g.fillStyle='#ffffff4d';g.beginPath();g.moveTo(0,0);g.arc(0,0,432,-PI/2,-PI/2+a);g.fill()}
 const s=Math.floor(t+1e-6);if((G.mode=='play'||G.mode=='title')&&s>=1&&s<=10&&t-s<.55&&!(G.game.free&&s>3)){const b=s*TAU/10-PI/2;T(g,String(s),cos(b)*368,sin(b)*368,84,'#ffd23e',{k:1+.75*(1-ez((t-s)/.55))})}
 const fr=t-s,sw=Math.exp(-fr*9)*sin(fr*34)*.05;g.rotate(a+sw);const w=sin(G.u*5)*9;tube(g,`M0 30 C${-22-w} -90 ${30+w} -190 0 -296`,40,SMK.b,8);g.save();g.lineCap='butt';g.setLineDash([16,46]);g.strokeStyle=SMK.s;g.lineWidth=36;g.stroke(svgP(`M0 0 C${-22-w} -90 ${30+w} -190 0 -262`));g.restore();dot(g,0,0,32,INK);dot(g,0,0,20,'#ffd23e');g.restore()}
function modBack(g){const u=G.u,k=G.mk;if(G.mod=='disco'){const n=Math.floor(u/1.25),C_=['#ff5fa2','#ffd23e','#4fe3ff','#7dff9a'];g.save();g.translate(540,-250);for(let i=0;i<7;i++){const a=PI/2+(i-3)*.34+sin(u*.9+i)*.16;g.globalAlpha=.24*k;g.fillStyle=C_[(i+n)%4];g.beginPath();g.moveTo(0,0);g.lineTo(cos(a-.075)*2300,sin(a-.075)*2300);g.lineTo(cos(a+.075)*2300,sin(a+.075)*2300);g.fill()}g.restore()}
 if(G.mod=='gold'){g.save();g.translate(CX_,CY);g.globalAlpha=.3*k;g.fillStyle='#fff3a6';for(let i=0;i<12;i++){const a=i*TAU/12+u*.25;g.beginPath();g.moveTo(cos(a)*450,sin(a)*450);g.lineTo(cos(a-.1)*2400,sin(a-.1)*2400);g.lineTo(cos(a+.1)*2400,sin(a+.1)*2400);g.fill()}g.restore()}}
function modFront(g){const u=G.u,k=G.mk,L=V.SL-60,R=V.SR+60,WD=R-L;
 if(G.mod=='snow'||G.mod=='party'){const sn=G.mod=='snow',n=sn?46:40;for(let i=0;i<n;i++){const v=sn?150+i%5*45:240+i%5*60,y=V.ST-40+((i*197+u*v)%(V.SB-V.ST+80)),x=L+((i*313+sin(u*(1+i%3*.4)+i)*46+WD*3)%WD);if(sn){g.globalAlpha=.85;dot(g,x,y,6+i%4*3,'#fff')}else{g.fillStyle=['#ffd23e','#5ec8ff','#3fcf9a','#ff6f61','#fff'][i%5];g.save();g.translate(x,y);g.rotate(u*3+i);g.scale(1,cos(u*6+i));g.fillRect(-13,-8,26,16);g.restore()}}g.globalAlpha=1}
 if(G.mod=='night')for(let i=0;i<9;i++){const x=540+sin(u*.5+i*2.3)*(430+i*20),y=780+cos(u*.63+i*1.7)*430,a=.5+.5*sin(u*3+i*2);g.globalAlpha=.3*a;dot(g,x,y,24,'#fff08a');g.globalAlpha=.4+.6*a;dot(g,x,y,8,'#fffbd0')}g.globalAlpha=1;
 if(G.mod=='flood'){const y0=lerp(V.SB+60,1090,ez(k)),p=new Path2D(),l=new Path2D();for(let x=L;x<=R+40;x+=40){const y=y0+sin(x*.011+u*2.4)*17+sin(x*.027-u*3)*7;x==L?(p.moveTo(x,y),l.moveTo(x,y)):(p.lineTo(x,y),l.lineTo(x,y))}p.lineTo(R+40,V.SB+80);p.lineTo(L,V.SB+80);p.closePath();g.fillStyle='rgba(20,110,230,.30)';g.fill(p);g.strokeStyle='#ffffffd0';g.lineWidth=13;g.lineJoin='round';g.stroke(l);g.strokeStyle='#ffffffb0';g.lineWidth=5;for(let i=0;i<14;i++){const f=(i*.37+u*(.16+i%4*.05))%1,x=L+((i*271)%WD)+sin(u*3+i)*14,y=lerp(V.SB,y0+30,f);g.beginPath();g.arc(x,y,9+i%4*6,0,TAU);g.stroke()}}}
function giants(g){// tiny world: who is looking in?
 const k=bk(G.mk)*(G.mod=='tiny'?1:0);if(k<=0)return;const u=G.u,f=o=>blink({...FC.cute,...o},u,3.3);hs(g,KIT[3],lerp(-500,40,k)+Math.min(0,V.SL*.3),1745+sin(u*1.7)*16,5.4,5.4,.22,f({lx:.9,ly:-.5}));hs(g,KIT[1],lerp(1580,1040,k)+Math.max(0,(V.SR-1080)*.3),1775+sin(u*1.4+2)*16,5.4,5.4,-.22,f({lx:-.9,ly:-.6}))}
function crowd(g){if(V.SR<1290||G.mod=='tiny')return;let i=0;for(let x=1080+210;x<V.SR+80;x+=250,i++)for(const s of[0,1]){const c=KIT[(i*2+s*3+2)%KIT.length],X_=s?x:1080-x,h=Math.abs(sin(G.u*3.2+i*1.3+s*2))*(G.mode=='out'&&G.won||G.mode=='title'||G.mode=='end'?46:12),m=spr('cr'+c.n,-130,-250,260,270,1.4*V.s,g=>lump(g,0,0,74,150,c,{pz:2.6}));shadow(g,X_,84);g.drawImage(m,X_-130,FL-250-h,260,270);hs(g,c,X_,FL-165-h,1.7,1.7,sin(G.u*2+i)*.06,blink(G.mode=='out'?(G.won?FC.joy:FC.sad):{...FC.cute,lx:s?-1:1},G.u+i*.8+s))}}
// ---------- words ----------
const HINT={hold:'HOLD',tap:'TAP',mash:'TAP TAP TAP!',drag:'MOVE',point:'TAP THE HOLES'};
function hint(g,h,a){if(a<=0)return;const u=G.u,y=1668+(V.SB-1920)*.25;let x=350,k=1,r=0,on=0;if(h=='hold'){const f=(u%1.5)/1.5;on=f>.2&&f<.8;k=on?.84:1;if(on){r=(f-.2)/.6}}else if(h=='drag')x+=sin(u*4.4)*95;else{const f=(u*(h=='mash'?5:1.8))%1;on=f<.4;k=on?.82:1.04}g.save();g.globalAlpha=a;if(on){g.strokeStyle='#fff';g.lineWidth=11;g.lineCap='round';g.beginPath();if(h=='hold')g.arc(x,y,88,-PI/2,-PI/2+r*TAU);else g.arc(x,y,88,0,TAU);g.stroke()}pad(g,x,y,66*k,SMK);T(g,HINT[h],h=='drag'?490:470,y,h=='point'||h=='mash'?74:100,'#fff',{al:'left'});g.restore()}
function lives(g,y,big){const n=G.ten?10:9,u=G.u;for(let i=0;i<n;i++){const x=lifeX(i),a=G.lives[i],cur=i==G.i&&G.mode!='end'&&a===undefined;if(a===false){g.save();g.globalAlpha=.62;hs(g,GHOST,x,y,.62,.62,0,{open:0,m:0,sad:1});g.restore()}else{const nw=a&&i==G.lives.length-1?wob(G.lt,16,4):0,z=(cur?.86+.05*sin(u*7):.62)+nw*.3;if(a){dot(g,x,y+2,50,INK);dot(g,x,y+2,43,'#ffd23e')}else if(cur){dot(g,x,y+2,62,INK);dot(g,x,y+2,54,'#fff')}g.save();if(!a&&!cur&&G.mode!='title')g.globalAlpha=.75;hs(g,i==9?GOLD:GC,x,y-(cur?4:0),z,z,0,a?FC.joy:cur?(G.mode=='play'&&G.t>7?FC.shock:FC.cute):{open:1,m:0});g.restore()}}}
function hud(g){const m=G.mode,gm=G.game,y0=V.ST*.62,u=G.u;if(m=='title'||m=='end'||m=='wipe'&&G.fin)return;
 const it=m=='intro',k=it?bk(G.t/.28)*(1+.32*(1-ez((G.t-.6)/.4))):1,tm=gm.free&&gm.closed>.5;if(!(gm.free&&(m=='out'||tm)))T(g,gm.word,540,128+y0+(it?20*(1-ez((G.t-.6)/.4)):0),132,'#fff',{k,max:it?1000:640,r:it?sin(G.t*30)*.03*(1-Math.min(1,G.t/.5)):0});
 if(!gm.free&&(m!='intro'||G.t>.35)){const y=252+y0;if(gm.meter){const o=gm.meter();hs(g,GC,540,y,.8,.8,0,o?FC.joy:FC.shock)}else if(gm.target>1){const n=gm.target,d=Math.min(70,520/n),sz=Math.min(27,d*.38);for(let i=0;i<n;i++){const x=540+(i-(n-1)/2)*d,on=i<gm.n;dot(g,x,y,sz+8,INK);dot(g,x,y,sz,on?'#ffd23e':'#ffffff55');if(on)dot(g,x-sz*.3,y-sz*.3,sz*.28,'#fffbe0')}if(gm.n>n)T(g,'+'+(gm.n-n),540+(n/2)*d+44,y,66,'#7dff9a')}else T(g,'x'+gm.n,540,y,84,'#ffd23e')}
 T(g,String(G.score),46+V.SL,V.ST+84,78,'#fff',{al:'left',k:1+.22*Math.max(0,1-G.sp/.25)});
 // last three seconds, large
 if(m=='play'&&!gm.free&&G.t>=7){const f=G.t%1,n=10-Math.floor(G.t);T(g,String(n),540,960,420,'#fff',{ink:null,a:.55*(1-f),k:.8+f*.7})}
 lives(g,1812+(V.SB-1920)*.5);
 if((it&&G.t>.25)||(m=='play'&&!G.touched&&G.t<3.2&&!gm.free))hint(g,gm.hint,it?ez((G.t-.25)/.2):1);
 if(m=='play'&&gm.free&&gm.closed>=1&&gm.at===null)hint(g,'tap',1);
 if(m=='out'&&!gm.free){const w=G.won,k2=bk(G.t/.22);g.save();g.translate(540,870);g.rotate(-.07);T(g,w?'LIFE SAVED!':'LIFE LOST',0,0,w?168:160,w?'#ffd23e':'#d9e2ff',{k:k2,max:1000});if(w)T(g,'+50',0,140,96,'#fff',{k:bk((G.t-.2)/.25)});g.restore()}else if(m=='out'&&G.won)T(g,'LIFE SAVED! +50',540,1700,84,'#ffd23e',{k:bk((G.t-.3)/.25)})}
function wipe(g){const t=G.t,k=t<.42?ez(t/.4):1-ez((t-.9)/.35);if(k<=0)return;const u=G.u,top=lerp(V.SB+160,V.ST-260,k),L=V.SL-20,R=V.SR+60,p=new Path2D();for(let x=L;x<=R;x+=60){const y=top+sin(x*.012+u*7)*46+sin(x*.03-u*5)*14;x==L?p.moveTo(x,y):p.lineTo(x,y)}const line=new Path2D(p);p.lineTo(R,V.SB+60);p.lineTo(L,V.SB+60);p.closePath();
 g.fillStyle=GC.b;g.fill(p);g.save();g.clip(p);g.fillStyle=mx(GC.b,furLt(GC),.5);g.beginPath();g.ellipse(540,top+1450,620,560,0,0,TAU);g.fill();for(let i=0;i<9;i++)for(const s of[-1,1])wedge(g,s<0?L-10:R-20,top+260+i*250,s>0?PI+.1:-.1,330,40,GC.s);g.restore();g.strokeStyle=furInk(GC);g.lineWidth=26;g.lineJoin='round';g.stroke(line);
 const y=top-V.ST+260;hs(g,GC,540,960+y,6.2,6.2,sin(u*3)*.03,G.t<.55?FC.up:FC.joy);if(!(G.fin&&G.sw)){T(g,'10 SECONDS LATER',540,430+y,128,'#fff',{max:1000,k:1});if(G.sw&&G.nx)T(g,EVT[G.nx]||'',540,1460+y,150,'#ffe45c',{max:1000,k:bk((t-.45)/.22)})}}
function title(g){const u=G.u,b=1+.02*sin(u*3),y0=V.ST*.55;g.save();g.translate(540,150+y0);g.scale(b,b);T(g,'TEN SECOND',-46,-34,136,'#fff',{r:-.03,max:800});T(g,'CAT',-10,122,236,'#ffd23e',{r:-.03});g.restore();
 const h=G.game.hold;at(g,880,1290,1,1,-.3,g=>{if(h){g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.arc(0,0,98+8*sin(u*20),0,TAU);g.stroke()}pad(g,0,0,h?62:78,SMK)});
 const y=1662+(V.SB-1920)*.35;T(g,'TAP TO PLAY',540,y,132,'#fff',{k:1+.05*sin(u*5),max:1000});T(g,'9 lives. 10 seconds each.',540,y+116,66,'#ffe45c');if(G.best)T(g,'Best '+G.best,540,y+196,54,'#fff')}
function endScreen(g){const t=G.t+(G.mode=='wipe'?0:.35),u=G.u,v=G.tub.v,s=saved(),n=G.plan.length,q={x:540,y:FL-v.lift},j=wob(t,14,3)*.8,good=s>=5;shadow(g,540,380);vB(g,v,q);fill(g,v,q,topOf(v,q,.95),5,u,GC);const m=spr('endb',-420,-460,840,560,1.6*V.s,g=>muffin(g,GC,0,0,v.rim*.95,400,250,{lip:16,pd:150,pz:5.2}));at(g,540,q.y-v.H,1+j*.06,1-j*.09,0,g=>put(g,m));vF(g,v,q);
 hs(g,GC,540,q.y-v.H-250-46+j*30,4.1*(1+j*.05),4.1*(1-j*.07),sin(u*1.4)*.04,good?blink({...FC.joy,m:.35},u):blink(FC.sad,u),G.rec||s>=9?12:s>=5?5:0);
 const y0=V.ST*.6;T(g,RANK(s),540,112+y0,120,'#ffd23e',{k:bk(t/.3),max:770});T(g,`${s} of ${n} lives saved`,540,218+y0,70,'#fff');T(g,String(Math.round(G.score*eo((t-.2)/.7))),540,338+y0,160,'#fff',{k:bk((t-.2)/.3)});T(g,G.rec?'NEW BEST!':'Best '+G.best,540,440+y0,G.rec?72:58,G.rec?'#7dff9a':'#fff',{k:G.rec?1+.06*sin(u*7):1});
 const y=1640+(V.SB-1920)*.25;lives(g,y);if(t>.9)T(g,'TAP TO PLAY AGAIN',540,y+150,100,'#fff',{k:1+.04*sin(u*5),max:980})}
function muteD(g){const[x,y]=MUTE();const m=spr('mu'+AU.mute,-60,-60,120,120,1.2*V.s,g=>{sh(g,el(0,0,50,50),'#fffaf0',{s:6,w:10});g.fillStyle=INK;g.fill(svgP('M-26 -10 L-13 -10 L3 -25 L3 25 L-13 10 L-26 10Z'));if(AU.mute)cv(g,8,'M13 -11 L33 11 M33 -11 L13 11','#ff4f6e');else cv(g,7,'M14 -11 Q22 0 14 11 M24 -20 Q38 0 24 20')});put(g,m,x,y)}
// ---------- one picture ----------
function draw(){const g=X,c=camera(),k=G.mk,u=G.u;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const md=G.mod;
 const wipeK=G.mode=='intro'&&G.i>0?ez((G.t-.1)/.6):1,off=()=>{if(c.sh)g.translate(c.sh.e,c.sh.f)};
 if(wipeK<1){g.drawImage(bake(1,G.pal0,c.B,''),0,0);if(wipeK>0){g.save();g.beginPath();g.arc(V.ox+540*V.s,V.oy+960*V.s,wipeK*Math.hypot(V.w,V.h)*.52,0,TAU);g.clip();if(c.still)g.drawImage(bake(0,G.pal,c.M,md),0,0);else{g.setTransform(c.M);world_(g,PL[G.pal],md)}g.restore()}}
 else if(c.still){if(c.sh){g.fillStyle=PL[G.pal][0];g.fillRect(0,0,V.w,V.h);g.setTransform(1,0,0,1,c.sh.e,c.sh.f)}g.drawImage(bake(0,G.pal,c.M,md),0,0)}else{g.setTransform(c.M);world_(g,PL[G.pal],md)}
 const M=c.sh?c.sh.multiply(c.M):c.M;g.setTransform(M);const S2=[V.SL,V.SR];{const z=md=='tiny'?.66:G.mode=='title'?.84:md=='flip'?.7:1;V.SL=540-(540-V.SL)/z;V.SR=540+(V.SR-540)/z}
 modBack(g);hand(g);crowd(g);if(G.mode=='end'||G.mode=='wipe'&&G.fin&&G.sw)endScreen0(g);else G.game.draw(g,u,G.mode=='play'||G.mode=='title'?G.t:G.mode=='out'||G.mode=='wipe'?10:0);fxDraw(g);[V.SL,V.SR]=S2;
 g.setTransform(c.B);giants(g);modFront(g);if(G.game.curtain&&G.mode!='end'&&!(G.fin&&G.sw))G.game.curtain(g,u);
 g.setTransform(c.B);{const fl=FXS;for(const p of fl)if(p.k=='tx'&&!p.m){p.m=1;const a=G_unmap(p.x,p.y);p.x=clamp(a[0],200,880);p.y=a[1]}}fxText(g);
 if(G.mode=='title')title(g);hud(g);if(G.mode=='end'||G.mode=='wipe'&&G.fin&&G.sw)endScreen(g);if(G.mode=='wipe')wipe(g);
 if(G.paused){g.fillStyle='#1d1240b0';g.fillRect(V.SL-9,V.ST-9,V.SR-V.SL+18,V.SB-V.ST+18);T(g,'PAUSED',540,760,190,'#ffd23e');T(g,'tap to go on',540,930,90,'#fff')}muteD(g)}
const endScreen0=()=>{};
// ---------- the loop ----------
function size(){const w=innerWidth,h=innerHeight;if(!w||!h)return;let k=Math.min(2,window.devicePixelRatio||1);const p=w*h*k*k,MAX=1.5e6;if(p>MAX)k*=Math.sqrt(MAX/p);const cw=Math.max(2,Math.round(w*k)),ch=Math.max(2,Math.round(h*k));if(cw==V.w&&ch==V.h)return;cvs.width=cw;cvs.height=ch;const s=Math.min(cw/1080,ch/1920);V.w=cw;V.h=ch;V.ox=(cw-1080*s)/2;V.oy=(ch-1920*s)/2;V.SL=-V.ox/s;V.SR=1080+V.ox/s;V.ST=-V.oy/s;V.SB=1920+V.oy/s;
 if(Math.abs(s-V.s)>1e-6||!size.on){V.s=s;PR=Math.min(1.1,s*1.08);for(const m of SPR.values())m.width=m.height=1;SPR.clear();for(const v of VS){v.B=v.F=null}TEX=[]}BK[0].k=BK[1].k='';size.on=1}
addEventListener('resize',()=>{size();if(G.game)draw()});
let last=0,acc=0;function loop(now){requestAnimationFrame(loop);if(document.hidden)return;if(!last)last=now;acc+=Math.min(.25,(now-last)/1000);last=now;if(G.paused){acc=0;draw();return}let n=0;while(acc>=DT-.002&&n<16){acc-=DT;step();n++;if(G.paused)break}if(acc<0)acc=0;if(n)draw();else if(G.warm===undefined||G.warm<VS.length){}
 if(G.mode=='title'&&n<3){G.warm=(G.warm||0);if(G.warm<VS.length&&(G.wf=(G.wf||0)+1)%6==0){pics(VS[G.warm]);G.warm++}}}
function boot(){size();G.game=mkPour(0,{first:1});draw();window.READY=true;AU.sl=AU.load('js/snd.js');AU.ml=AU.sl.then(()=>AU.load('js/mus.js'));AU.want='little_puzzle';if(!TEST||!location.hash.includes('manual'))requestAnimationFrame(loop)}
if(TEST)window.TT={G,V,IN,AU,step,draw,startRun,size,SPR,VS,force(f,mod,d=.5,pal){startRun();const r={f:{drop:mkDrop,sort:mkSort,plug:mkPlug,fish:mkFish,squeeze:mkSqueeze,melt:mkMelt,pour:mkPour,ten:mkTen,gold:d=>mkFish(d,{gold:1})}[f],mod,pal:pal||mod||'hit',d};G.plan=[r,r];G.i=-1;nextRound();G.i=0},fast(n){AU.off=1;for(let i=0;i<n;i++)step()}};
let booted=0;const go=()=>{if(!booted){booted=1;boot()}};document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px Baloo'),new Promise(r=>setTimeout(r,1200))]).then(go,go):go();
