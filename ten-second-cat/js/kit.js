// TEN SECOND CAT. View, sound, small pictures, and the parts of the cat that all rounds share.
'use strict';
const FL=1500;                                   // height of the table in the 1080 x 1920 stage
const V={s:1,ox:0,oy:0,SL:0,SR:1080,ST:0,SB:1920,w:0,h:0}; // where the stage is on the screen
const rnd=Math.random,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const LS={get(k){try{return localStorage.getItem('tensecondcat_'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('tensecondcat_'+k,v)}catch(e){}}};
// ---------- sound ----------
const AU={ctx:null,buf:{},mute:LS.get('mute')==='1',cur:null,want:null,rate:1,pg:null,
 bin(s){const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer},
 dec(b){return new Promise((y,n)=>{const p=AU.ctx.decodeAudioData(b,y,n);if(p&&p.then)p.then(y,n)})},
 load(f){return new Promise(y=>{const s=document.createElement('script');s.src=f;s.onload=s.onerror=()=>y();document.body.appendChild(s)})},
 async start(){if(AU.ctx){if(AU.ctx.state!='running'&&!document.hidden)AU.ctx.resume().catch(()=>{});return}
  const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{const c=AU.ctx=new K(),m=AU.out=c.createGain(),l=c.createDynamicsCompressor();l.threshold.value=-12;l.ratio.value=10;l.attack.value=.003;l.release.value=.2;m.gain.value=AU.mute?0:.9;m.connect(l);l.connect(c.destination);
   AU.fx=c.createGain();AU.fx.gain.value=.75;AU.fx.connect(m);AU.mu=c.createGain();AU.mu.gain.value=.3;AU.mu.connect(m);c.resume().catch(()=>{});
   await AU.sl;await Promise.all(Object.keys(window.SNDS||{}).map(async k=>{try{AU.buf[k]=await AU.dec(AU.bin(SNDS[k]))}catch(e){}}));
   if(AU.buf.pour){const p=c.createBufferSource(),g=AU.pg=c.createGain();g.gain.value=0;p.buffer=AU.buf.pour;p.loop=true;p.connect(g);g.connect(AU.fx);p.start()}
   await AU.ml;await Promise.all(Object.keys(window.MUS||{}).map(async k=>{try{AU.buf['m_'+k]=await AU.dec(AU.bin(MUS[k][1]));MUS[k][1]=''}catch(e){}}));if(AU.want)AU.music(AU.want,AU.rate)}catch(e){}},
 n:0,play(k,r=1,v=1){const c=AU.ctx,b=AU.buf[k];if(!c||!b||c.state!='running'||AU.n>26||AU.off)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(AU.fx);AU.n++;s.onended=()=>{AU.n--;s.disconnect();g.disconnect()};s.start()},
 pour(on){if(AU.pv===on||!AU.pg)return;AU.pv=on;AU.pg.gain.setTargetAtTime(on?.55:0,AU.ctx.currentTime,on?.03:.05)},
 music(k,rate=1){AU.want=k;AU.rate=rate;const c=AU.ctx;if(!c)return;if(AU.cur&&AU.cur.k==k){AU.cur.s.playbackRate.setTargetAtTime(rate,c.currentTime,.4);return}const t=c.currentTime;if(AU.cur){const o=AU.cur;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.12);try{o.s.stop(t+.9)}catch(e){}AU.cur=null}
  const b=AU.buf['m_'+k];if(!k||!b)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;s.loopStart=.15;s.loopEnd=.15+MUS[k][0];s.playbackRate.value=rate;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.25);s.connect(g);g.connect(AU.mu);s.start(t,.3);AU.cur={k,s,g}},
 setMute(m){AU.mute=m;LS.set('mute',m?'1':'0');if(AU.ctx)AU.out.gain.setTargetAtTime(m?0:.9,AU.ctx.currentTime,.02)}};
const SFX=(k,r,v)=>AU.play(k,r,v);
// ---------- pictures that are drawn once ----------
const SPR=new Map();let SPM=70;
function spr(key,x,y,w,h,q,f){let m=SPR.get(key);if(m){SPR.delete(key);SPR.set(key,m);return m}m=mk(w*q,h*q);m.x=x;m.y=y;m.lw=w;m.lh=h;const g=m.getContext('2d');g.scale(q,q);g.translate(-x,-y);f(g);SPR.set(key,m);if(SPR.size>SPM){const k=SPR.keys().next().value,o=SPR.get(k);SPR.delete(k);o.width=o.height=1}return m}
const put=(g,m,x=0,y=0)=>g.drawImage(m,x+m.x,y+m.y,m.lw,m.lh);
// the head, kept as a picture for every face he makes
let HG=0; // everybody wears this hat (party)
function hs(g,c,x,y,sx,sy,r,f,hat){hat=hat||(c===GC?HG:0);const o=f.open===undefined?1:f.open,R=(v,n)=>Math.round((v||0)*n)/n,F={...f,open:R(o,10),m:R(f.m,7),lx:R(f.lx,2),ly:R(f.ly,2)};
 const k='h'+[c.n,F.open,F.m,F.lx,F.ly,f.happy|0,f.sq|0,f.sad|0,f.pu||0,f.tilt||0,f.er?f.er[0]:0,hat|0].join('|'),mz=Math.max(Math.abs(sx),Math.abs(sy)),big=mz>5?2:mz>2.2?1:0,q=[2.1,3.7,6.5][big]*V.s;
 const m=spr(k+big,-84,-98,168,162,q,g=>{LW=.88;if(hat){g.save();headOnly(g,c,F);g.translate(0,-41);g.scale(1.42,1.42);LW=.8;HATS[hat].d(g);g.restore()}else headOnly(g,c,F);LW=1});
 g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);g.drawImage(m,-84,-98,168,162);g.restore()}
// text, kept as pictures too
function T(g,s,x,y,z,c='#fff',o={}){const ink=o.ink===undefined?INK:o.ink,k='t'+s+'|'+z+c+ink,B=z*.3;let w=T.w.get(s);if(w===undefined){g.save();g.font='800 100px Baloo';w=g.measureText(s).width/100;g.restore();T.w.set(s,w);if(T.w.size>400)T.w.clear(),T.w.set(s,w)}w*=z;
 const m=spr(k,-w/2-B,-z*.75,w+B*2,z*1.5,V.s*1.1,g=>{g.font=`800 ${z}px Baloo`;g.textAlign='center';g.textBaseline='middle';if(ink){g.lineJoin='round';g.lineWidth=z*(o.lw||.24);g.strokeStyle=ink;g.strokeText(s,0,z*.05)}g.fillStyle=c;g.fillText(s,0,z*.05)});
 let q=o.k===undefined?1:o.k;if(o.max&&w*q>o.max)q=o.max/w;if(q<=.01)return;g.save();if(o.a!==undefined)g.globalAlpha*=clamp(o.a,0,1);g.translate(x,y);if(o.r)g.rotate(o.r);g.scale(q,q);if(o.al=='left')g.translate(w/2,0);put(g,m);g.restore()}T.w=new Map();
// ---------- the cat, taken from the live show ----------
const KC=(n,b,s,m,e,y)=>({...GC,n,b,s,m,e,y:y||GC.y}),BLUE=KC('Blue','#74b8ff','#2f6fd6','#eef7ff','#c4defc','#ffd84a'),PINK=KC('Pink','#ff9ccd','#e2559f','#fff0f7','#ffd0e6'),GOLD=C('Goldie'),KIT=['Cream','Smoky','Patches','Rosy','Minty','Shadow','Spotty','Tuxedo','Cookie'].map(n=>C(n));
const fallP=(x,y0,y1,u,am)=>{const a=[],n=18;for(let i=0;i<=n;i++){const v=i/n;a.push([x+sin(v*5-u*3.2)*am*Math.min(1,v*3)*Math.min(1,(1-v)*4),lerp(y0,y1,v)])}return a};
function flow(g,pt,wd,c,u,sp=520){const p=lineP(pt),ik=furInk(c);g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=ik;g.lineWidth=wd+24;g.stroke(p);g.strokeStyle=mx(c.b,furSh(c),.55);g.lineWidth=wd;g.stroke(p);
 g.save();g.translate(-wd*.09,0);g.strokeStyle=c.b;g.lineWidth=wd*.8;g.stroke(p);g.translate(-wd*.13,0);g.strokeStyle=mx(c.b,furLt(c),.6);g.lineWidth=wd*.5;g.stroke(p);g.restore();
 g.lineCap='butt';g.setLineDash([22,88]);g.lineDashOffset=-u*sp;g.strokeStyle=c.s;g.lineWidth=wd-2;g.stroke(p);g.setLineDash([]);g.strokeStyle=bel(c);g.lineWidth=wd*.32;g.stroke(p);g.restore()}
const inQ=(g,q)=>{g.translate(q.x,q.y);if(q.a)g.rotate(q.a);g.scale((q.s||1)*(q.kx||1),(q.s||1)*(q.ky||1))},loc=(q,x,y)=>{const s=q.s||1,r=RT(q.a||0,x*s,y*s);return[q.x+r[0],q.y+r[1]]};
const vB=(g,v,q)=>{pics(v);g.save();inQ(g,q);g.drawImage(v.B,v.bx[0],v.bx[1],v.B.lw,v.B.lh);g.restore()},vF=(g,v,q)=>{pics(v);g.save();inQ(g,q);g.drawImage(v.F,v.bx[0],v.bx[1],v.F.lw,v.F.lh);g.restore()};
function fill(g,v,q,sy,amp,u,c){const M=g.getTransform(),l=new Path2D(),p=new Path2D(),r=700*(q.s||1),x0=q.x-r,x1=q.x+r;p.moveTo(x0,2900);for(let x=x0;x<=x1;x+=50){const y=sy+sin(x*.02+u*4)*amp;p.lineTo(x,y);x==x0?l.moveTo(x,y):l.lineTo(x,y)}p.lineTo(x1,2900);p.closePath();
 const t=texOf(v,c);g.save();inQ(g,q);g.clip(v.all);const N=g.getTransform();g.setTransform(M);g.save();g.clip(p);g.setTransform(N);g.drawImage(t,v.bx[0],v.bx[1],t.lw,t.lh);g.setTransform(M);g.translate(0,16);g.strokeStyle='#fff6d2';g.globalAlpha=.6;g.lineWidth=11;g.stroke(l);g.restore();g.strokeStyle='#4a1a2c';g.lineWidth=11;g.stroke(l);g.restore()}
const surf=(v,q,e)=>{const P2=v.poly.map(p=>loc(q,p[0],p[1])),A=v.area*(q.s||1)**2;let a=1e9,b=-1e9;for(const p of P2){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let i=0;i<11;i++){const m=(a+b)/2;if(areaBelow(P2,m)>A*e)a=m;else b=m}return(a+b)/2};
const mouth=(g,v,q)=>{const s=q.s||1,p=new Path2D();p.rect(q.x-1500,-3000,3000,3000+q.y-v.H*s);p.addPath(v.path,new DOMMatrix([s*(q.kx||1),0,0,s*(q.ky||1),q.x,q.y]));g.clip(p)};
const zIn=(v,lev,s=1)=>Math.max(.5,Math.min(3.7,(v.w(lev)*2*s-26*s)/138,(v.w(Math.min(1,lev+.16))*2*s+24*s)/132));
const shadow=(g,x,w,k=1,y=FL)=>{g.save();g.translate(x+w*.1,y+12);g.scale(w*1.15,w*.12+10);g.globalAlpha*=k;let q=shadow.q;if(!q){q=shadow.q=g.createRadialGradient(0,0,.1,0,0,1);q.addColorStop(0,'#2a0a48aa');q.addColorStop(.55,'#2a0a4866');q.addColorStop(1,'#2a0a4800')}g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()};
const topOf=(v,q,e)=>q.y-v.H*(q.s||1)*(q.ky||1)*v.level(e);
// a vessel with him inside: glass, fur, face on the surface
function catIn(g,v,q,e,c,F,u,o={}){const s=q.s||1;vB(g,v,q);if(e>.012){const lev=v.level(e),sy=topOf(v,q,e);fill(g,v,q,sy,o.amp===undefined?6:o.amp,u,c);if(o.head!==0){const z=zIn(v,lev,s),x=q.x+v.cx(lev)*s*(q.kx||1)+sin(u*2.1)*4,y=sy-z*20+sin(u*2.6)*3;g.save();mouth(g,v,q);hs(g,c,x,y,z*(o.sx||1),z*(o.sy||1),sin(u*1.7)*.03,F);g.restore()}}if(o.mid)o.mid();vF(g,v,q)}
// the big head that pops out of the opening. k 0..1
function popOut(g,v,q,c,k,F,u,o={}){const s=q.s||1,rim=v.rim*s,X_=q.x+v.rx*s,Y=q.y-v.H*s*(q.ky||1),Z=o.Z||3.6,fit=Math.min(Z,(rim*2-20)/132),j=o.j||0,z=lerp(fit,Z,k),y=Y-lerp(-10,Z*25,k)+j*16+sin(u*1.9)*4;hs(g,c,X_,y,z*(1+j*.1),z*(1-j*.12),sin(u*1.2)*.04+(o.r||0),F,o.hat);if(k>.3&&o.paws!==0)for(const a of[-1,1])pw(g,c,X_+a*Math.max(rim*.62,Z*20),Y+4,Z*1.15*k);return[X_,y,z]}
// one drop of cat with a face
function blob(g,c,x,y,z,vy,F,r=0){const L=clamp(Math.abs(vy)*.085,0,130);if(L>14)strand(g,[[x,y-L*Math.sign(vy)-z*10],[x+sin(y*.03)*5,y-L*.5*Math.sign(vy)],[x,y]],z*34,c);hs(g,c,x,y,z*(1-L*.0009),z*(1+L*.0014),r,F)}
// arm of the grey helper cat from the right side
const arm=(g,x,y,k=1)=>{if(k>0){const X0=V.SR+130;garm(g,X0,y-90,lerp(X0,x,k),y,{by:-50,z:5.2,r:-.2,w:80})}},armL=(g,x,y,k=1)=>{if(k>0){const X0=V.SL-130;garm(g,X0,y-90,lerp(X0,x,k),y,{by:-50,z:5.2,r:.2,w:80})}};
const FC={...FA,sad:{open:1.12,pu:.72,ly:.3,m:0,sad:1,er:[-.35,.35]},sleep:{open:0,m:.08},look:{open:1.2,pu:.75,ly:.8,m:0}};
const blink=(f,u,p=2.7)=>(!f.happy&&!f.sq&&(u%p)<.11)?{...f,open:0}:f;
// ---------- small things ----------
const FISHC=['#ff6f91','#5ec8ff','#8b6cff','#3fcf9a','#ffd23e'];
const fish=(g,i,x,y,z,r)=>{const m=spr('fish'+i,-62,-42,128,84,2*V.s,g=>{const c=FISHC[i];sh(g,svgP('M26 0 Q44 -26 58 -26 Q50 0 58 26 Q44 24 26 0Z'),dk(c,.12),{s:4,w:6});sh(g,svgP('M-54 2 Q-30 -34 6 -30 Q30 -24 38 0 Q26 28 0 30 Q-34 30 -54 2Z'),c,{s:7,w:6.5});for(let k=0;k<2;k++)cv(g,3.4,`M${2+k*13} -13 Q${10+k*13} 0 ${2+k*13} 13`,lt(c,.55));dot(g,-29,-5,9,'#fff');dot(g,-31,-4,5.4,INK);dot(g,-33,-7,2,'#fff');cv(g,3.4,'M-48 9 Q-42 13 -37 9')});g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(z,z);put(g,m);g.restore()};
const aclock=(g,x,y,z,r)=>{const m=spr('aclk',-60,-66,120,126,2*V.s,g=>{for(const s of[-1,1]){sh(g,svgP(`M${s*12} -44 Q${s*18} -64 ${s*40} -56 Q${s*54} -46 ${s*46} -28Z`),'#ffb02e',{s:3,w:5.5});cv(g,9,`M${s*24} 36 L${s*32} 52`,INK)}sh(g,el(0,0,46,46),'#e8344e',{s:8,w:6.5});g.fillStyle='#fff';g.fill(el(0,1,33,33));g.lineWidth=4;g.strokeStyle=INK;g.stroke(el(0,1,33,33));for(const s of[-1,1]){cv(g,5,`M${s*20} -14 L${s*6} -7`);dot(g,s*11,1,5,INK)}cv(g,5,'M-13 19 Q0 8 13 19')});g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(z,z);put(g,m);g.restore()};
const ghost=(g,x,y,z,a)=>{g.save();g.globalAlpha*=a;hs(g,GHOST,x,y,z,z,0,{open:0,m:0,sad:1});g.restore();g.save();g.globalAlpha*=a;g.strokeStyle='#ffe27a';g.lineWidth=5*z;g.beginPath();g.ellipse(x,y-60*z,24*z,8*z,0,0,TAU);g.stroke();g.restore()};
const GHOST=KC('Ghost','#e6ecfb','#c3cdeb','#ffffff','#f3dbe8','#9fb0dc');
// ---------- sparks, drops, words that fly off ----------
let FXS=[];const fx=(k,x,y,o={})=>{if(FXS.length>90)FXS.shift();FXS.push({k,x,y,t:0,d:o.d||.7,...o})};
const splash=(x,y,c=GC,n=10,v=900)=>{for(let i=0;i<n;i++){const a=-PI/2+(rnd()-.5)*2.4,w=v*(.45+rnd()*.6);fx('dr',x,y,{vx:cos(a)*w,vy:sin(a)*w,r:12+rnd()*18,c,d:.75})}};
const say=(s,x,y,c='#ffd23e',z=78)=>fx('tx',x,y,{s,c,z,d:.95}),ring=(x,y,r=1,c='#fff')=>fx('rg',x,y,{r,c,d:.45}),love=(x,y,n=3)=>{for(let i=0;i<n;i++)fx('ht',x+(i-(n-1)/2)*120,y-rnd()*60,{d:.9+i*.1})};
function fxStep(dt){for(const p of FXS){p.t+=dt;if(p.k=='dr'){p.vy+=2600*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}FXS=FXS.filter(p=>p.t<p.d)}
function fxDraw(g){for(const p of FXS){const k=p.t/p.d;if(p.k=='dr'){const r=p.r*(1-k*.55);g.beginPath();g.arc(p.x,p.y,r+5,0,TAU);g.fillStyle=furInk(p.c);g.fill();g.beginPath();g.arc(p.x,p.y,r,0,TAU);g.fillStyle=p.c.b;g.fill()}
 else if(p.k=='rg'){g.save();g.globalAlpha=1-k;burst(g,p.x,p.y,(120+k*150)*p.r,(170+k*230)*p.r,12,15*(1-k)+3,p.c,.1);g.restore()}else if(p.k=='ht'){g.save();g.globalAlpha=1-ei(k);heart(g,p.x+sin(k*7)*18,p.y-k*170,34);g.restore()}
 else if(p.k=='gh')ghost(g,p.x+sin(p.t*4)*26,p.y-ez(k)*620,p.z||1.6,Math.min(1,(1-k)*2.2))}}
function fxText(g){for(const p of FXS)if(p.k=='tx'){const k=p.t/p.d;T(g,p.s,p.x,p.y-eo(k)*110,p.z,p.c,{k:bk(Math.min(1,p.t/.18)),a:(1-k)*3,max:900})}}
