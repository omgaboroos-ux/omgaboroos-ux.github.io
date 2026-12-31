// The look of the films (look.js, liq3.js, win.js, w3.js). Made by tools/build_lib.py, do not edit.
// ===================================================================================
// look.js  ABOROOS LOOK 2 (25 Dec 2026). Load AFTER the games' drawings, common.js and k3.js, BEFORE the scene.
// Same names, same calls as before: headOnly, bf, hd, pad, paw, sh, tube, liquid, one, stream, lump, front, back, shad, bgr, heart.
// New: WORLDS + world(g,'lagoon',FL), water(), rimBack(), sparkle(), squash(). Light comes from the UPPER LEFT, always.
// ===================================================================================
var WORLDS={ // sky top, sky bottom, glow, table, cat, prop, word accent
 lagoon:{a:'#0fa9c0',b:'#7fe3dc',g:'#d6fff4',t:'#ff7566',cat:'Ginger',p:'#ffffff',w:'#ffe04a'},
 violet:{a:'#5a3fd6',b:'#a88bff',g:'#e2d6ff',t:'#ffc94a',cat:'Ginger',p:'#7ff0ff',w:'#ffe04a'},
 mint:{a:'#1fb57c',b:'#a4f0c4',g:'#f0ffe2',t:'#7446dc',cat:'Rosy',p:'#ffe04a',w:'#ffffff'},
 rose:{a:'#f2558a',b:'#ffb3c8',g:'#ffeef0',t:'#4038a8',cat:'Smoky',p:'#ffd23e',w:'#ffe04a'},
 night:{a:'#17205e',b:'#4a63d8',g:'#9db4ff',t:'#ff9a4a',cat:'Cream',p:'#ffe27a',w:'#ffe27a'}};
var INKC={},furInk=c=>INKC[c.n]||(INKC[c.n]=c.l?'#1b1030':mix(mix(c.s,'#2a0f26',.78),'#2d1638',.25));
var furSh=c=>c.l?mix(c.b,'#140a34',.42):mix(mix(c.b,c.s,.7),'#c0305a',.1),furLt=c=>c.l?mix(c.b,'#c9b8ff',.42):mix(c.b,'#fff3c4',.62),bel=c=>({Ginger:'#ffe0ae',Smoky:'#eef2ff'})[c.n]||mix(c.b,c.m,.72);
var BIG=()=>{const q=new Path2D();q.rect(-12e3,-12e3,24e3,24e3);return q};
// soft side shade: several thin crescents instead of one hard one. s = depth in local units
function soft(g,p,s,c,al,n=5,dx=-1,dy=-1){g.fillStyle=c;const A=g.globalAlpha;for(let i=n;i>0;i--){const q=BIG(),k=s*Math.pow(i/n,1.25);q.addPath(p,MOVE(dx*k,dy*k));g.globalAlpha=A*al;g.fill(q,'evenodd')}g.globalAlpha=A}
function sh(g,p,c,o={}){const s=o.s===undefined?6:o.s,w=(o.w===undefined?4.5:o.w)*LW;g.fillStyle=c;g.fill(p);
 if(s||o.in){g.save();g.clip(p);if(o.in)o.in(g);if(s){soft(g,p,s*1.7,o.d||dk(c,.42),.2,5,-1,-(o.k===undefined?1:o.k));if(o.l!==0)soft(g,p,s*.75,o.lc||lt(c,.7),.38,2,1,1)}g.restore()}
 if(w){g.strokeStyle=o.ink||INK;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke(p)}}
function tube(g,s,w,c,o=3.6){const p=typeof s=='string'?svgP(s):s;g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=w+o*2;g.stroke(p);g.strokeStyle=c;g.lineWidth=w;g.stroke(p);
 g.save();g.translate(w*.1,w*.1);g.strokeStyle=dk(c,.35);g.globalAlpha*=.28;g.lineWidth=w*.76;g.stroke(p);g.translate(-w*.2,-w*.2);g.globalAlpha=1;g.strokeStyle=c;g.lineWidth=w*.62;g.stroke(p);g.translate(-w*.07,-w*.07);g.strokeStyle=lt(c,.5);g.globalAlpha*=.75;g.lineWidth=w*.2;g.stroke(p);g.restore()}
// ---------- the cat's head ----------
var HEADP=svgP('M0 -44 C38 -45 60 -27 62 -1 C62.500 5 64 10 67 13 C65 15.500 63 16 61 15.500 C60.500 21 61.500 25 63.500 28 C59 30 55 30 52 28.500 C41 43 22 48 0 48 C-22 48 -41 43 -52 28.500 C-55 30 -59 30 -63.500 28 C-61.500 25 -60.500 21 -61 15.500 C-63 16 -65 15.500 -67 13 C-64 10 -62.500 5 -62 -1 C-60 -27 -38 -45 0 -44Z');
var FUR=[[-52,-12,.9,9],[-55,-2,1.2,8],[52,-13,2.2,9],[55,-3,1.9,8],[-46,29,.35,9],[-34,37,.2,9],[46,29,2.8,9],[34,37,2.95,9],[-28,-37,1.0,7],[28,-37,2.1,7],[-13,41,.1,8],[13,41,3.0,8]];
function headOnly(g,c,o={}){const er=o.er||[0,0],dark=c.p=='mask'||c.p=='panda',ik=furInk(c),lw=LW;
 KIND.head.ears.forEach(([x,y,r,s],i)=>{g.save();g.translate(x,y+(o.ed||0));g.rotate(r+er[i]);g.scale(s,s*(o.es||1));const col=dark?c.s:c.p=='patch'?(x<0?c.s2:c.s):c.p=='cap'?c.s:c.b;
  sh(g,EAR,col,{s:i?7:3,w:4.4/s,ink:ik,d:dark?dk(col,.4):furSh(c),lc:mix(col,'#fff3c4',.55)});const q=g.createLinearGradient(0,-16,0,9);q.addColorStop(0,mix(c.e,'#c23a5a',.3));q.addColorStop(1,mix(c.e,'#fff1e0',.35));g.fillStyle=q;g.fill(EARI);
  g.strokeStyle=mix(c.m,col,.15);g.lineWidth=1.9;g.lineCap='round';for(const a of[-5,-1.500,2]){g.beginPath();g.moveTo(a-1,11);g.quadraticCurveTo(a+.5,3,a+3,-2.5+Math.abs(a));g.stroke()}g.restore()});
 g.fillStyle=c.b;g.fill(HEADP);g.save();g.clip(HEADP);
 let q=g.createLinearGradient(-38,-46,30,52);q.addColorStop(0,furLt(c));q.addColorStop(.42,c.b);q.addColorStop(1,mix(c.b,furSh(c),.72));g.fillStyle=q;g.fillRect(-80,-60,160,120);
 marks(g,'head',c);
 for(const[x,y,a,l]of FUR){g.strokeStyle=x<0?furLt(c):furSh(c);g.globalAlpha=.6;g.lineWidth=1.7;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(a)*l,y+sin(a)*l*(y>0?-1:1));g.stroke()}g.globalAlpha=1;
 soft(g,HEADP,15,furSh(c),.2,5,-1,-1);soft(g,HEADP,2.6,'#fffbe6',c.l?.22:.5,2,1,1);
 if(o.rim!==0)soft(g,HEADP,2.3,o.rim||'#ffd9f0',.34,1,-1,-.7);
 g.restore();g.strokeStyle=ik;g.lineWidth=4.5*lw;g.lineJoin='round';g.stroke(HEADP);
 g.save();g.translate(0,5);g.scale(1.32,1.32);bf(g,c,o);g.restore()}
// ---------- the face ----------
function bf(g,c,o={}){const op=o.open===undefined?1:o.open,R=(o.R||11)*1.06,ex=o.ex||17,ey=-3,m=o.m||0,dark=c.p=='mask',on=c.l||dark||c.p=='panda',ik=furInk(c),line=on?'#fff':ik,pale=['Cream','Patches','Cookie'].includes(c.n);
 let q=g.createRadialGradient(-4,8+m*1.500,2,0,13+m*1.500,19);q.addColorStop(0,mix(c.m,'#ffffff',.6));q.addColorStop(.75,c.m);q.addColorStop(1,mix(c.m,c.s,.28));g.fillStyle=q;g.beginPath();g.ellipse(-7.200,11.8+m*1.500,11,8.3,0,0,TAU);g.ellipse(7.200,11.8+m*1.500,11,8.3,0,0,TAU);g.fill();
 for(const s of[-1,1]){q=g.createRadialGradient(s*28.500,10.500,1,s*28.500,10.500,9);q.addColorStop(0,'#ff5d86cc');q.addColorStop(.55,'#ff6f8f66');q.addColorStop(1,'#ff6f8f00');g.fillStyle=q;g.beginPath();g.ellipse(s*28.500,10.500,9,6.6,0,0,TAU);g.fill()}
 g.fillStyle=mix(c.m,c.s,.75);for(const s of[-1,1])for(const[x,y]of[[9,9.500],[12.500,11.500],[9.500,13.500]])if(m<.3){g.beginPath();g.arc(s*x,y,.75,0,TAU);g.fill()}
 for(const s of[-1,1])for(const[y,d,l]of[[7,-4,43],[11.5,.5,46],[16,5,41]]){g.strokeStyle=pale?ik+'99':on?'#ffffffcc':'#fffaf0ee';g.lineWidth=1.500;g.lineCap='round';g.beginPath();g.moveTo(s*24,y);g.quadraticCurveTo(s*34,y+d*.2+(o.wh||0)-1,s*l,y+d+(o.wh||0)*2);g.stroke()}
 for(const s of[-1,1]){const O=Array.isArray(op)?op[s<0?0:1]:op,x=s*ex;g.save();g.translate(x,ey);
  if(o.happy||O<.3&&!o.sq){const u=o.happy?-1:1;g.strokeStyle=line;g.lineWidth=3.3;g.lineCap='round';g.beginPath();g.moveTo(-9.500,u<0?3.500:-1);g.quadraticCurveTo(0,u<0?-10:9,9.500,u<0?3.500:-1);g.stroke();}
  else if(o.sq){g.strokeStyle=line;g.lineWidth=3.5;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(s*8,-7);g.lineTo(-s*7,0);g.lineTo(s*8,7);g.stroke()}
  else{const rr=R*(O>1?O:1),e=new Path2D();e.ellipse(0,0,rr,rr*1.12,0,0,TAU);g.save();g.clip(e);q=g.createLinearGradient(0,-rr,0,rr);q.addColorStop(0,'#cfc6ea');q.addColorStop(.4,'#fff');g.fillStyle=q;g.fillRect(-20,-20,40,40);
   const px=(o.lx||0)*rr*.32,py=(o.ly||0)*rr*.36,ir=rr*(o.i||.9),pu=o.pu||.62;
   g.fillStyle=dk(c.y,.62);g.beginPath();g.arc(px,py,ir,0,TAU);g.fill();q=g.createRadialGradient(px+ir*.12,py+ir*.55,ir*.06,px,py,ir*.95);q.addColorStop(0,lt(c.y,.85));q.addColorStop(.45,c.y);q.addColorStop(1,mix(c.y,'#0d3b52',.55));g.fillStyle=q;g.beginPath();g.arc(px,py,ir*.92,0,TAU);g.fill();
   g.strokeStyle=lt(c.y,.7);g.globalAlpha=.4;g.lineWidth=.8;for(let i=0;i<12;i++){const a=i*TAU/12+.2;g.beginPath();g.moveTo(px+cos(a)*ir*.6,py+sin(a)*ir*.6);g.lineTo(px+cos(a)*ir*.86,py+sin(a)*ir*.86);g.stroke()}g.globalAlpha=1;
   g.fillStyle='#160820';g.beginPath();g.ellipse(px,py,ir*pu*(o.slit||1),ir*pu*1.12,0,0,TAU);g.fill();
   g.fillStyle='#1a0a3a';g.globalAlpha=.24;g.beginPath();g.ellipse(0,-rr*1.12,rr*1.3,rr*.72,0,0,TAU);g.fill();g.globalAlpha=1;
   g.fillStyle='#fff';g.beginPath();g.ellipse(px*.6-rr*.29,py*.6-rr*.38,rr*.3,rr*.25,-.5,0,TAU);g.fill();dot(g,px*.7+rr*.32,py*.7+rr*.34,rr*.13,'#ffffffee');dot(g,px*.7+rr*.04,py*.7+rr*.5,rr*.07,'#ffffffbb');
   if(O<1){const y=-rr*1.2+rr*2.35*(1-O),tl=(o.tilt||0)*s;g.fillStyle=dark||c.p=='panda'?c.s:mix(c.b,furSh(c),.35);g.beginPath();g.moveTo(-20,-24);g.lineTo(20,-24);g.lineTo(20,y+tl*5);g.quadraticCurveTo(0,y+3,-20,y-tl*5);g.fill();g.strokeStyle=ik;g.lineWidth=3.4;g.beginPath();g.moveTo(20,y+tl*5);g.quadraticCurveTo(0,y+3,-20,y-tl*5);g.stroke()}
   g.restore();g.strokeStyle=ik;g.lineWidth=2.1;g.stroke(e);g.lineWidth=3.6;g.lineCap='round';g.beginPath();g.ellipse(0,0,rr,rr*1.12,0,Math.PI*1.12,Math.PI*1.88);g.stroke();}g.restore()}
 if(o.brow){g.strokeStyle=line;g.lineWidth=3;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*(ex-7),ey-R-5-o.brow*3);g.lineTo(s*(ex+6),ey-R-5+o.brow);g.stroke()}}
 if(m>.06){const mw=o.mw||1,p=new Path2D();p.ellipse(0,11.5+m*8,(5+m*6)*mw,2+m*9,0,0,TAU);q=g.createLinearGradient(0,10,0,14+m*17);q.addColorStop(0,'#5a1036');q.addColorStop(1,'#b0305a');g.fillStyle=q;g.fill(p);g.save();g.clip(p);g.fillStyle='#ff8fa5';g.beginPath();g.ellipse(0,14+m*16,(4+m*5)*mw,2+m*6,0,0,TAU);g.fill();g.fillStyle='#ffc2cd';g.beginPath();g.ellipse(-1.500*mw,12.500+m*14,(1.500+m*1.800)*mw,.8+m*1.800,0,0,TAU);g.fill();if(m>.35){g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.moveTo(s*8.5*mw,4);g.lineTo(s*3,4);g.lineTo(s*5.6*mw,8+m*4.5);g.fill()}}g.restore();g.strokeStyle=ik;g.lineWidth=2.3;g.stroke(p)}
 else{g.strokeStyle=ik;g.lineWidth=2.3;g.lineCap='round';const h=o.sad?-3:5.5;g.beginPath();g.moveTo(-8.5,o.sad?15:12);g.quadraticCurveTo(-4,12+h*1.2,0,11);g.quadraticCurveTo(4,12+h*1.2,8.500,o.sad?15:12);g.stroke()}
 q=g.createLinearGradient(-4,2,4,10);q.addColorStop(0,'#ffa3b2');q.addColorStop(1,'#f0567a');g.fillStyle=q;g.beginPath();g.moveTo(-5.400,3.800);g.quadraticCurveTo(0,1.500,5.400,3.800);g.quadraticCurveTo(3.700,9.700,0,10.200);g.quadraticCurveTo(-3.700,9.700,-5.400,3.800);g.closePath();g.fill();g.strokeStyle=ik;g.lineWidth=1.7;g.lineJoin='round';g.stroke();g.fillStyle='#ffffffdd';g.beginPath();g.ellipse(-1.8,4.6,1.7,.9,-.2,0,TAU);g.fill()}
// ---------- paws ----------
var PADP=svgP('M-17 6 Q-24 -8 -15 -14 Q-12 -23 -4 -20 Q0 -25 5 -20 Q13 -23 15 -14 Q24 -8 17 6 Q14 20 0 20 Q-14 20 -17 6Z');
function pad(g,x,y,r,c,rot=0,sq=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(r/20*sq,r/20/sq);const col=mix(pawC(c),'#fff3e0',.25),b=c.e=='#5a5272'?'#ff9db0':c.e;sh(g,PADP,col,{s:5,w:3.2,ink:furInk(c),d:furSh(c)});
 const bean=(a,b1,rx,ry,t)=>{const q=g.createRadialGradient(a-rx*.35,b1-ry*.4,.3,a,b1,rx*1.2);q.addColorStop(0,mix(b,'#ffffff',.45));q.addColorStop(1,mix(b,'#e04a72',.42));g.fillStyle=q;g.beginPath();g.ellipse(a,b1,rx,ry,t,0,TAU);g.fill()};
 bean(0,6,9,7.2,0);for(const[a,d]of[[-12,-4],[-5,-11.500],[5,-11.500],[12,-4]])bean(a,d,3.7,4.6,a*.03);g.restore()}
function paw(g,x,y,a,b,c,r=0){g.save();g.translate(x,y);g.rotate(r);sh(g,el(0,0,a,b),mix(c,'#fff6e4',.2),{s:3.6,w:3.4});cv(g,1.9,`M${-a*.32} ${b*.3} L${-a*.32} ${b*.74} M${a*.32} ${b*.3} L${a*.32} ${b*.74}`);g.fillStyle='#ffffff';g.globalAlpha*=.55;g.beginPath();g.ellipse(-a*.35,-b*.42,a*.34,b*.2,-.3,0,TAU);g.fill();g.restore()}
// ---------- the liquid cat ----------
// stripes with a soft point
stripes=(g,c,H0,w,sd,dy=112)=>{for(let y=-60;y>-H0-60;y-=dy)for(const s of sd){wedge(g,s*(w(-y/H0)+26),y+7,s>0?PI+.12:-.12,156,25,mix(c.s,furSh(c),.5));wedge(g,s*(w(-y/H0)+26),y,s>0?PI+.12:-.12,150,21,c.s)}};
one=(c,v)=>g=>{g.fillStyle=c.b;g.fillRect(-900,-1600,1800,3000);const w=v.w(.4);let q=g.createLinearGradient(-w,0,w,0);q.addColorStop(0,mix(c.b,furLt(c),.55));q.addColorStop(.3,c.b);q.addColorStop(1,mix(c.b,furSh(c),.8));g.fillStyle=q;g.fillRect(-900,-1600,1800,3000);
 g.save();g.translate(-w*.05,-v.H*.4);g.scale(w*.62,v.H*.42);q=g.createRadialGradient(-.12,-.1,.1,0,0,1);const bl=bel(c);q.addColorStop(0,mix(bl,'#ffffff',.35));q.addColorStop(.72,bl);q.addColorStop(1,bl+'00');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore();stripes(g,c,v.H,v.w,[-1,1]);
 g.fillStyle=(()=>{const q=g.createLinearGradient(0,-v.H*.25,0,0);q.addColorStop(0,furSh(c)+'00');q.addColorStop(1,furSh(c)+'aa');return q})();g.fillRect(-900,-v.H*.25,1800,v.H*.25+10)};
function liquid(g,v,q,sy,amp,u,fill){g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.clip(v.path);g.rotate(-(q.a||0));g.translate(-q.x,-q.y);const p=new Path2D(),l=new Path2D();p.moveTo(-200,2600);for(let x=-200;x<=1300;x+=40){const y=sy+sin(x*.02+u*9)*amp;p.lineTo(x,y);x<-199?l.moveTo(x,y):l.lineTo(x,y)}p.lineTo(1300,2600);p.closePath();g.save();g.clip(p);g.save();g.translate(q.x,q.y);g.rotate(q.a||0);fill(g);soft(g,v.path,34,'#8a2446',.1,4,-1,-.4);g.restore();
  g.save();g.translate(0,17);g.strokeStyle='#fff6d2';g.globalAlpha=.6;g.lineWidth=11;g.stroke(l);g.restore();g.restore();g.strokeStyle='#4a1a2c';g.lineWidth=11;g.stroke(l);g.restore()}
function stream(g,pt,wd,c,u,dir=1){const p=new Path2D();pt.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=furInk(c);g.lineWidth=wd+24;g.stroke(p);g.strokeStyle=mix(c.b,furSh(c),.55);g.lineWidth=wd;g.stroke(p);
 g.save();g.translate(-wd*.09,0);g.strokeStyle=c.b;g.lineWidth=wd*.8;g.stroke(p);g.translate(-wd*.13,0);g.strokeStyle=mix(c.b,furLt(c),.6);g.lineWidth=wd*.5;g.stroke(p);g.restore();
 g.lineCap='butt';g.setLineDash([22,88]);g.lineDashOffset=-u*1000*dir;g.strokeStyle=c.s;g.lineWidth=wd-2;g.stroke(p);g.setLineDash([]);g.strokeStyle=bel(c);g.lineWidth=wd*.32;g.stroke(p);g.translate(-wd*.33,0);g.globalAlpha=.65;g.lineCap='round';g.strokeStyle='#fffbe6';g.lineWidth=wd*.07;g.stroke(p);g.restore()}
// body lump, foot at y. fluffy chest, soft belly
function lump(g,x,y,w,h,c,o={}){const p=svgP(`M${x-w*.8} ${y} C${x-w*1.25} ${y-10} ${x-w*1.02} ${y-h} ${x} ${y-h} C${x+w*1.02} ${y-h} ${x+w*1.25} ${y-10} ${x+w*.8} ${y}Z`);
 g.fillStyle=c.b;g.fill(p);g.save();g.clip(p);let q=g.createLinearGradient(x-w,y-h,x+w*.7,y);q.addColorStop(0,furLt(c));q.addColorStop(.4,c.b);q.addColorStop(1,mix(c.b,furSh(c),.85));g.fillStyle=q;g.fillRect(x-w*1.4,y-h-40,w*2.8,h+80);
 g.save();g.translate(x-w*.04,y-h*.24);g.scale(w*.56,Math.max(1,h*.56));q=g.createRadialGradient(-.15,-.15,.1,0,0,1);const bl=bel(c);q.addColorStop(0,mix(bl,'#ffffff',.4));q.addColorStop(.74,bl);q.addColorStop(1,bl+'00');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore();
 for(let i=0;i<4;i++)for(const s of[-1,1])wedge(g,x+s*w*1.08,y-h*.16-i*h*.22,s>0?PI+.12:-.12,Math.min(130,w*.45),22,c.s);
 soft(g,p,Math.min(64,h*.22),furSh(c),.17,5);soft(g,p,10,'#fffbe6',.45,2,1,1);soft(g,p,8,'#ffd9f0',.3,1,-1,-.6);g.restore();g.strokeStyle=furInk(c);g.lineWidth=14;g.lineJoin='round';g.stroke(p);
 if(o.paws!==0)for(const s of[-1,1])pw(g,c,x+s*w*(o.pd||.36),y-6,o.pz||5)}
// ---------- glass and water ----------
var GLI='#1c3557';
back=(g,v,q,c)=>{g.save();g.translate(q.x,q.y);g.rotate(q.a||0);const w=v.w(.5),k=g.createLinearGradient(-w,0,w,0);k.addColorStop(0,'#ffffffaa');k.addColorStop(.18,'#ffffff44');k.addColorStop(.72,'#ffffff2c');k.addColorStop(1,'#ffffff88');g.fillStyle=k;g.fill(v.path);
 if(v.rim){g.strokeStyle='#ffffffaa';g.lineWidth=7;g.beginPath();g.ellipse(0,-v.H,v.rim,v.rim*.09,0,PI,TAU);g.stroke()}g.restore()};
function front(g,v,q,w0=17){g.save();g.translate(q.x,q.y);g.rotate(q.a||0);const w=v.w(.5),H=v.H;g.save();g.clip(v.path);g.lineJoin='round';
 g.strokeStyle='#bfe9ff';g.globalAlpha=.3;g.lineWidth=w0*4.4;g.stroke(v.path);g.strokeStyle='#ffffff';g.globalAlpha=.34;g.lineWidth=w0*2.6;g.stroke(v.path);g.globalAlpha=1;
 let k=g.createLinearGradient(0,-H*.95,0,-H*.1);k.addColorStop(0,'#ffffffe0');k.addColorStop(.55,'#ffffff7a');k.addColorStop(1,'#ffffff10');g.fillStyle=k;g.beginPath();g.moveTo(-w*.8,-H*.93);g.quadraticCurveTo(-w*.7,-H*.95,-w*.62,-H*.93);g.lineTo(-w*.56,-H*.14);g.quadraticCurveTo(-w*.63,-H*.1,-w*.7,-H*.14);g.fill();
 g.beginPath();g.moveTo(-w*.5,-H*.9);g.lineTo(-w*.45,-H*.9);g.lineTo(-w*.42,-H*.4);g.lineTo(-w*.45,-H*.4);g.fill();
 k=g.createLinearGradient(0,-H*.75,0,-H*.05);k.addColorStop(0,'#ffffff08');k.addColorStop(1,'#ffffffa0');g.fillStyle=k;g.beginPath();g.moveTo(w*.84,-H*.72);g.lineTo(w*.89,-H*.72);g.lineTo(w*.83,-H*.07);g.lineTo(w*.74,-H*.07);g.fill();g.restore();
 g.lineJoin='round';g.lineCap='round';g.strokeStyle=GLI;g.lineWidth=w0*.86;g.stroke(v.path);g.strokeStyle='#e9fbff';g.lineWidth=w0*.34;g.stroke(v.path);
 if(v.rim){g.strokeStyle=GLI;g.lineWidth=w0*.8;g.beginPath();g.ellipse(0,-H,v.rim,v.rim*.09,0,0,PI);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=w0*.36;g.stroke()}
 g.restore()}
// water below the level sy (world y). o.c = [light, deep]
function water(g,v,q,sy,amp,u,o={}){const[c0,c1]=o.c||['#7fe4ff','#1673e0'],f=o.f||(x=>sy+sin(x*.017+u*7)*amp+sin(x*.041-u*5)*amp*.4),bot=q.y;g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.clip(v.path);g.rotate(-(q.a||0));g.translate(-q.x,-q.y);
 const p=new Path2D(),l=new Path2D();p.moveTo(-100,bot+60);for(let x=-100;x<=1180;x+=30){const y=f(x);p.lineTo(x,y);x<-99?l.moveTo(x,y):l.lineTo(x,y)}p.lineTo(1180,bot+60);p.closePath();const k=g.createLinearGradient(0,sy,0,bot);k.addColorStop(0,c0+'e6');k.addColorStop(.35,mix(c0,c1,.45)+'ee');k.addColorStop(1,c1);g.fillStyle=k;g.fill(p);g.save();g.clip(p);
 g.globalAlpha=.13;g.fillStyle='#eaffff';for(let i=0;i<3;i++){const x=q.x-v.w(.5)*.7+i*v.w(.5)*.5+sin(u*1.05+i)*26;g.beginPath();g.moveTo(x,sy);g.lineTo(x+70,sy);g.lineTo(x+170,bot);g.lineTo(x+20,bot);g.fill()}g.globalAlpha=1;
 for(let i=0;i<(o.n===undefined?12:o.n);i++){const s=(i*.37+u*(.22+i%4*.06)*(o.bs||1))%1,y=bot-20-s*(bot-sy-30),x=q.x+(((i*167)%100)/50-1)*v.w(.4)*.78+sin(u*4+i)*9,r=5+i%4*4;g.strokeStyle='#f2feff';g.globalAlpha=.75*Math.min(1,s*6)*Math.min(1,(1-s)*8);g.lineWidth=3.500;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();dot(g,x-r*.3,y-r*.3,r*.3,'#fff')}g.globalAlpha=1;
 g.save();g.translate(0,15);g.strokeStyle='#f0ffff';g.globalAlpha=.85;g.lineWidth=13;g.stroke(l);g.restore();g.restore();g.strokeStyle='#12539c';g.lineWidth=9;g.stroke(l);g.restore()}
// ---------- ground, sky, shadow ----------
shad=(g,x,y,w,c)=>{g.save();g.translate(x+w*.1,y+4);g.scale(w*1.25,w*.15);const q=g.createRadialGradient(0,0,.1,0,0,1);q.addColorStop(0,'#2a0a48aa');q.addColorStop(.55,'#2a0a4866');q.addColorStop(1,'#2a0a4800');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()};
var BGC={},deep=c=>{const p=hx(c),k=[.88,.68,.74];return'#'+p.map((v,i)=>Math.round(v*k[i]).toString(16).padStart(2,'0')).join('')};
bgr=(g,a,b,c,tb,FL,st)=>{const k=[a,b,c,tb,FL].join();let m=BGC[k];if(!m){if(Object.keys(BGC).length>30)BGC={};m=BGC[k]=mk(W,H);const x=m.getContext('2d');let q=x.createLinearGradient(0,0,0,FL||H);q.addColorStop(0,a);q.addColorStop(.3,a);q.addColorStop(1,b);x.fillStyle=q;x.fillRect(0,0,W,H);
  q=x.createRadialGradient(500,860,60,540,900,760);q.addColorStop(0,c);q.addColorStop(.45,mix(b,c,.55)+'aa');q.addColorStop(1,b+'00');x.fillStyle=q;x.fillRect(0,0,W,H);
  if(tb){q=x.createLinearGradient(0,FL,0,H);q.addColorStop(0,lt(tb,.22));q.addColorStop(.2,tb);q.addColorStop(1,deep(tb));x.fillStyle=q;x.fillRect(0,FL,W,H-FL);x.save();x.translate(500,FL+130);x.scale(640,120);q=x.createRadialGradient(0,0,.05,0,0,1);q.addColorStop(0,lt(tb,.75)+'cc');q.addColorStop(1,lt(tb,.4)+'00');x.fillStyle=q;x.beginPath();x.arc(0,0,1,0,TAU);x.fill();x.restore();
   x.fillStyle=dk(tb,.5);x.globalAlpha=.55;x.fillRect(0,FL-5,W,6);x.globalAlpha=1;x.fillStyle=lt(tb,.7);x.fillRect(0,FL+1,W,7)}
  const d=x.getImageData(0,0,W,H),z=d.data,R=rng(7);for(let i=0;i<z.length;i+=4){const n=(R()-.5)*3.4;z[i]+=n;z[i+1]+=n;z[i+2]+=n}x.putImageData(d,0,0)}
 g.drawImage(m,0,0)};
var world=(g,n,FL)=>{const w=WORLDS[n];bgr(g,w.a,w.b,w.g,w.t,FL)};
heart=(g,x,y,r,c='#ff4f7e')=>{g.save();g.translate(x,y);g.scale(r/12,r/12);sh(g,svgP('M0 10 S-12 2 -12 -5 A6.200 6.200 0 010 -8 A6.200 6.200 0 0112 -5 C12 2 0 10 0 10Z'),c,{s:3,w:2.4,ink:'#7a1238'});g.fillStyle='#ffffffcc';g.beginPath();g.ellipse(-5.500,-6,2.600,1.700,-.6,0,TAU);g.fill();g.restore()};
// small four-point glint. k 0..1
var sparkle=(g,x,y,r,k)=>{const s=Math.sin(clamp(k,0,1)*Math.PI);if(s<=0)return;g.save();g.translate(x,y);g.rotate(.2);g.scale(s,s);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.2:r;g.lineTo(cos(a)*q,sin(a)*q)}g.fill();g.restore()};
// squash and stretch that keeps the volume: k>0 flat, k<0 long. at most 0.15
var squash=(g,x,y,k,f)=>{k=clamp(k,-.15,.15);g.save();g.translate(x,y);g.scale(1+k,1-k);g.translate(-x,-y);f(g);g.restore()};

// ---------- helpers of the four loops of up18/loops3 ----------
const HEAR=KIND.head.ears.map(e=>e[3]);
// head with free size of each ear: o.e2=[left,right]
const hd2=(g,c,x,y,sx,sy,r,f)=>{const k=f.e2||[1,1];KIND.head.ears.forEach((e,i)=>e[3]=Math.max(.02,HEAR[i]*k[i]));hd(g,c,x,y,sx,sy,r,f);KIND.head.ears.forEach((e,i)=>e[3]=HEAR[i])};
// value that runs through [time,value] points, soft between them
const keys=(u,K,e=ez)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0])return lerp(K[i-1][1],K[i][1],e(seg(u,K[i-1][0],K[i][0])));return K[K.length-1][1]};
// closed soft outline through points
const smooth=a=>{const p=new Path2D(),n=a.length,m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];p.moveTo(...m(a[n-1],a[0]));for(let i=0;i<n;i++){const e=m(a[i],a[(i+1)%n]);p.quadraticCurveTo(a[i][0],a[i][1],e[0],e[1])}p.closePath();return p};
// any closed shape becomes cat. x middle, y foot, w half width, h height. o.st=[[x,y,turn,length,half width]] stripes, o.b=[x,y,rx,ry] belly
function fur(g,p,x,y,w,h,c,o={}){g.fillStyle=c.b;g.fill(p);g.save();g.clip(p);let q=g.createLinearGradient(x-w,y-h,x+w*.75,y);q.addColorStop(0,furLt(c));q.addColorStop(.4,c.b);q.addColorStop(1,mix(c.b,furSh(c),.85));g.fillStyle=q;g.fillRect(x-w*2,y-h*1.6,w*4,h*2.6);
 if(o.b){const[bx,by,rx,ry]=o.b;g.save();g.translate(bx,by);g.scale(Math.max(1,rx),Math.max(1,ry));q=g.createRadialGradient(-.12,-.12,.1,0,0,1);const bl=bel(c);q.addColorStop(0,mix(bl,'#ffffff',.38));q.addColorStop(.74,bl);q.addColorStop(1,bl+'00');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()}
 for(const[a,b,r,l,wd]of o.st||[]){wedge(g,a,b+wd*.35,r,l*1.04,wd*1.12,mix(c.s,furSh(c),.5));wedge(g,a,b,r,l,wd,c.s)}
 const d=o.d||Math.min(60,h*.2);soft(g,p,d,furSh(c),.17,5);soft(g,p,Math.min(10,d*.3),'#fffbe6',.45,2,1,1);soft(g,p,Math.min(8,d*.25),'#ffd9f0',.3,1,-1,-.6);g.restore();
 if(o.w!==0){g.strokeStyle=furInk(c);g.lineWidth=o.w||14;g.lineJoin='round';g.stroke(p)}}
// a thin string of cat
const strand=(g,a,w,c)=>{if(w<2)return;const p=new Path2D();a.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=furInk(c);g.lineWidth=w+15;g.stroke(p);g.strokeStyle=mix(c.b,furSh(c),.5);g.lineWidth=w;g.stroke(p);g.translate(-w*.12,0);g.strokeStyle=c.b;g.lineWidth=w*.74;g.stroke(p);g.translate(-w*.14,0);g.strokeStyle=furLt(c);g.lineWidth=w*.3;g.stroke(p);g.restore()};
// flat ground that can move: sky and ground of a world as two pictures
const WL={};const sky=(g,n)=>{const w=WORLDS[n];bgr(g,w.a,w.b,w.g,null,0)};
const ground=(g,n,FL,dy)=>{if(dy>H-FL)return;const k=n+FL;let m=WL[k];if(!m){m=WL[k]=mk(W,H-FL+6);const t=mk(W,H);world(t.getContext('2d'),n,FL);m.getContext('2d').drawImage(t,0,-FL+6)}g.drawImage(m,0,FL-6+dy);if(dy<0){g.fillStyle=deep(WORLDS[n].t);g.fillRect(0,H+dy,W,-dy)}};
const pal=(a,u)=>a[Math.floor(u)%a.length];

// ---------- helpers of the ten films of up18/winners: the hit's flat picture, the lit cat ----------
var GC=C('Ginger'),FLR=1440;
// flat sky with two circles and a striped table, as in the hit. pal: [sky, circle 1, circle 2, table]
var PALS={hit:['#39c5d8','#5ad4e3','#7fe2ec','#ff7d6b'],sun:['#ffc65c','#ffd47f','#ffe2a6','#3f8fd6'],lilac:['#a892f0','#b9a6f5','#cdbffa','#ffc04d'],mint:['#4fcfa0','#73dcb5','#9ae8cb','#ff8a73'],pink:['#ff9fb4','#ffb4c4','#ffcad5','#5a6fd0']};
var FBG={},CAMZ=1;var flat=(g,n='hit',FL=FLR,x0)=>{if(CAMZ>1.01){flat0(g,n,FL,x0);return}const k=n+FL+(x0||'');let m=FBG[k];if(!m){m=FBG[k]=mk(W,H);flat0(m.getContext('2d'),n,FL,x0)}g.drawImage(m,0,0)};
var flat0=(x,n,FL,x0)=>{const p=PALS[n];x.fillStyle=p[0];x.fillRect(-900,-900,2900,3800);x.fillStyle=p[1];x.beginPath();x.arc(540,900,620,0,TAU);x.fill();x.fillStyle=p[2];x.beginPath();x.arc(540,900,430,0,TAU);x.fill();
  x.save();const t=rr(-60,FL-8,(x0||1140)+60,900,30);x.fillStyle=p[3];x.fill(t);x.clip(t);x.fillStyle='#ffffff38';for(let i=0;i<8;i++)x.fillRect(i*160-20,FL-20,70,900);x.fillStyle='#ffffff55';x.fillRect(-60,FL,1300,9);x.restore();x.strokeStyle=INK;x.lineWidth=14;x.lineJoin='round';x.stroke(t)};
var word=(g,s,k=1,c='#ffd23e',z=140,y=215)=>{if(k>.02)txt(g,s,540,y,z,c,{k})};
var cam=(g,z,x,y,f)=>{CAMZ=z;g.save();g.translate(540,960);g.scale(z,z);g.translate(-x,-y);f();g.restore();CAMZ=1}; // looks at x,y with zoom z
// a glass from its numbers: H height, rim and base half width
var glassV=(H,rim,base,r=36)=>({H,rim,path:svgP(`M${-(base-r)} 0 Q${-base} 0 ${-base-(rim-base)*r/H} ${-r} L${-rim} ${-H} L${rim} ${-H} L${base+(rim-base)*r/H} ${-r} Q${base} 0 ${base-r} 0Z`),w:h=>lerp(base,rim,h)});
var scaleV=(v,s)=>({H:v.H*s,rim:v.rim*s,path:(()=>{const p=new Path2D();p.addPath(v.path,new DOMMatrix([s,0,0,s,0,0]));return p})(),w:h=>v.w(h)*s});
// mug handle on the right, for a mug of height H
var ear=(g,q,s=1,rim=215,H=520)=>{g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.scale(s,s);const p=`M${rim*.93} ${-H*.8} C${rim*1.95} ${-H*.86} ${rim*1.85} ${-H*.2} ${rim*.82} ${-H*.26}`;cv(g,56,p,GLI);cv(g,30,p,'#d8f3fb');cv(g,9,p,'#ffffff');g.restore()};
var inV=(g,v,q,f)=>{g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.clip(v.path);g.rotate(-(q.a||0));g.translate(-q.x,-q.y);f();g.restore()};
// clip: everything above the rim, plus the inside
var mouthClip=(g,v,q)=>{const p=new Path2D();p.rect(-500,-3000,2100,3000+q.y-v.H);p.addPath(v.path,MOVE(q.x,q.y));g.clip(p)};
var FA={fall:{open:1.27,pu:.28,m:.75,er:[-.3,.3]},up:{open:1.08,pu:.5,ly:-.8,m:.3},joy:{happy:1,m:.45},calm:{open:1.1,pu:.7,m:.05},cute:{open:1.18,pu:.8,m:0},worry:{open:1.25,pu:.3,m:.3,er:[-.3,.3]},sq:{sq:1,m:.15,er:[-.4,.4]},smug:{open:.62,pu:.6,m:0,tilt:.1},down:{open:1.25,pu:.32,ly:1,m:.12},shock:{open:1.34,pu:.2,m:.6,er:[-.35,.35]}};
var blinkAt=(f,u,...t)=>{for(const b of t)if(Math.abs(u-b)<.055&&!f.happy&&!f.sq)return{...f,open:0};return f};
// body over a small rim, like a muffin. y = height of the rim, rm half width of the rim, w,h size of the bulge
function muffin(g,c,x,y,rm,w,h,o={}){const k=clamp((w-rm)/160,0,1),lip=o.lip===undefined?lerp(8,46,k):o.lip,a=Math.max(rm*.86,Math.min(rm+10,w*.62));const p=svgP(`M${x-a} ${y+lip} C${x-w*1.22} ${y+lip*.8} ${x-w*1.13} ${y-h} ${x} ${y-h} C${x+w*1.13} ${y-h} ${x+w*1.22} ${y+lip*.8} ${x+a} ${y+lip} Q${x} ${y+lip*.35} ${x-a} ${y+lip}Z`);const st=[];for(let i=0;i<4;i++)for(const s of[-1,1])st.push([x+s*w*1.05,y-h*.1-i*Math.max(58,h*.23),s>0?PI+.12:-.12,Math.min(150,w*.45),23]);
 fur(g,p,x,y+lip,w,h+lip,c,{b:h>90?[x-6,y-h*.3,w*.5,h*.5]:0,st,d:Math.min(56,h*.22)});if(o.paws!==0&&w>60){const z=(o.pz||4.8)*Math.min(1,w/220),d=o.pd===undefined?Math.max(rm*.62,w*.36):o.pd;for(const s of[-1,1])pw(g,c,x+s*d,y+lip*.55+(o.py||0),z,s*-.1)}}
// a cat comes from above into a glass. t time (may be below 0), t0 splash, t1 full. Draws glass, stream, head. o.z size in the air, o.V speed, o.y0 where the stream starts, o.f0/f1 faces
function pourIn(g,c,v,q,t,t0,t1,o={}){const z=o.z||3.9,V=o.V||2500,y0=o.y0===undefined?-90:o.y0,x0=o.x0===undefined?q.x:o.x0,wd=o.wd||Math.min(150,v.rim*1.1),fit=h=>Math.min(z,(Math.min(v.w(h),v.rim)*2-26)/132);
 if(o.back!==0)back(g,v,q);
 if(t<t0){const yS=q.y-v.H*.1-fit(.1)*24,y=yS-(t0-t)*V,k=ez(seg(y,q.y-v.H-190,q.y-v.H+40)),sx=lerp(z,Math.min(z,fit(.55)),k),sy=lerp(z*1.05,Math.min(z,fit(.55))*1.14,k);g.save();mouthClip(g,v,q);if(y>y0-300){const p=drop(q.x,Math.min(y0,y),y+10,t,16);p.forEach((a,i)=>a[0]+=(x0-q.x)*(1-i/22));stream(g,p,wd,c,t);hd2(g,c,q.x,y,sx,sy,sin(t*9)*.03,o.f0||FA.fall)}g.restore();front(g,v,q);return{y,lev:0}}
 const e=Math.pow(seg(t,t0,t1),.88),lev=lerp(.07,o.top||.95,e),sy=q.y-v.H*lev,s0=ei(seg(t,t1-.42,t1+.02)),w=fit(lev),wb=Math.exp(-(t-t0)*7)*cos((t-t0)*24),hy=sy-w*22;
 liquid(g,v,q,sy,lerp(12,6,e),t,one(c,v));const pk=eo(seg(t,lerp(t0,t1,.55),lerp(t0,t1,.8)));if(pk>0&&o.pads!==0&&v.w(.5)>90)for(const s of[-1,1])pad(g,q.x+s*v.w(.45)*.55,Math.min(q.y-62,Math.max(q.y-v.H*.42,sy+w*52)),Math.min(56,v.w(.5)*.3)*pk,c,s*.25);
 g.save();mouthClip(g,v,q);if(s0<1){const ys=lerp(y0,hy,s0),p=drop(q.x,ys,hy+16,t,16);p.forEach((a,i)=>a[0]+=(x0-q.x)*(1-i/22)*(1-s0));if(s0>.01||o.tail){if(hy-ys>30)tl(g,p[0],c,t)}stream(g,p,wd,c,t)}hd2(g,c,q.x+sin(t*26)*5,hy,w,w*(1+.22*wb),0,o.f1||{...FA.up,lx:sin(t*9)*.4,m:.25+.15*sin(t*24)});g.restore();front(g,v,q);return{y:hy,lev,fit:w}}
// glass full of cat, big head on top. k 0..1 how far the head has popped out
function fullCat(g,c,v,q,t,k,z,f,o={}){const lev=o.lev===undefined?.95:o.lev;if(o.back!==0)back(g,v,q);liquid(g,v,q,q.a?q.y-v.H*lev*cos(q.a)-(o.over||0):q.y-v.H*lev-(o.over||0),3,t,one(c,v));
 if(o.pads!==0){g.save();g.translate(q.x,q.y);g.rotate(q.a||0);for(const s of[-1,1])pad(g,s*v.w(.45)*.55,-v.H*.42,Math.min(56,v.w(.5)*.3),c,s*.25);g.restore()}
 front(g,v,q);const w=o.wob||0,fit=Math.min(z,(v.rim*2-26)/132),s=lerp(fit,z,k),hy=lerp(v.H*lev+fit*22,v.H+z*27,k)+(o.up||0),p=RT(q.a||0,o.dx||0,-hy);hd2(g,c,q.x+p[0],q.y+p[1]+w*20,s*(1+w*.09),s*(1-w*.12),(q.a||0)+(o.r||0),f);return[q.x+p[0],q.y+p[1]]}
var drops=(g,x,y,k,c,n=7,r=1)=>{if(k<=0||k>=1)return;for(let i=0;i<n;i++){const a=-PI/2+(i-(n-1)/2)*.33,R=(130+i%3*50)*r*eo(k);const X_=x+cos(a)*R*1.5,Y_=y+sin(a)*R*1.5+k*k*230*r;g.save();g.globalAlpha=1-ei(k);g.fillStyle=c.b;g.strokeStyle=furInk(c);g.lineWidth=7;g.beginPath();g.arc(X_,Y_,(15+i%3*6)*r*(1-k*.5),0,TAU);g.stroke();g.fill();g.restore()}};

// ---------- helpers of the ten films of up18/winners3 ----------
var SMK=C('Smoky'),FY=FLR-10,sp1=(a)=>smooth(a);
// path without closing, from points
var lineP=a=>{const p=new Path2D();a.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));return p};
// the whole cat sits on something small: x, ry = height of the rim, rm = half width of the rim
// o: W,H bulge, Z head, j wobble, a sway, pd,pz,py paws, sx,sy head stretch, hx,hy head shift, lip
function sit(g,c,x,ry,rm,F,o={}){const W=o.W||318,Hm=o.H||430,Z=o.Z||4.5,j=o.j||0,w=Math.max(rm,W)*(1+j*.09),h=Hm*(1-j*.12),sx=Z*(o.sx||1)*(1+j*.07),sy=Z*(o.sy||1)*(1-j*.1);
 g.save();g.translate(x,ry);g.rotate(o.a||0);g.translate(-x,-ry);muffin(g,c,x,ry,rm,w,h,{lip:o.lip===undefined?16:o.lip,pd:o.pd||118,pz:o.pz||4.5,py:o.py===undefined?-26:o.py,paws:o.paws});
 const hy=ry-h-sy*25+(o.hy||0),hx=x+(o.hx||0);hd2(g,c,hx,hy,sx,sy,o.hr||0,F);g.restore();const p=RT(o.a||0,hx-x,hy-ry);return[x+p[0],ry+p[1]]}
// he falls from above on to something small. t0 = touch, t1 = pop. Later: use sit
function onto(g,c,x,ry,rm,t,t0,t1,o={}){const W=o.W||318,Hm=o.H||430,Z=o.Z||4.5,wd=o.wd||130,V=o.V||2400,y0=o.y0===undefined?-90:o.y0;
 if(t<t0){const y=ry-100-(t0-t)*V;if(y>-420){stream(g,drop(x,Math.min(y0,y-40),y,t,14),wd,c,t);hd2(g,c,x,y,3.7,3.9,sin(t*9)*.03,FA.fall)}return[x,y]}
 const e=Math.pow(seg(t,t0,t1),.78),s0=ei(seg(t,t1-.5,t1)),w=lerp(Math.max(80,rm),W,e),h=lerp(8,Hm*.97,e),z=lerp(3.4,Z*.94,e),wb=Math.exp(-(t-t0)*7)*cos((t-t0)*24)*.2,hy=ry-h-z*23,ys=lerp(y0,hy-40,s0);
 if(hy-ys>40){if(s0>.01)tl(g,[x,ys],c,t);stream(g,drop(x,ys,hy,t,14),lerp(wd,wd*.9,e),c,t)}
 muffin(g,c,x,ry,rm,w,h,{lip:lerp(6,o.lip===undefined?16:o.lip,e),pd:lerp(60,o.pd||118,e),pz:lerp(2.2,o.pz||4.5,e),py:o.py===undefined?-26:o.py,paws:o.paws});
 hd2(g,c,x,hy,z*(1-wb*.4),z*(1+wb),0,{...FA.up,lx:sin(t*9)*.4,m:.25+.15*sin(t*24)});return[x,hy]}
// he shoots up out of the picture. y = start of the head, b = place where the stream leaves the vessel
function launch(g,c,x,y,b,t,t0,o={}){const u=t-t0,k=seg(u,0,.25),d=o.d||.42,hy=y-ei(seg(u,0,d))*2600,b0=b-(o.cap?lerp(o.wa||240,130,ez(k))*.5-14:0),by=u<d*.8?b0:lerp(b0,-420,ei(seg(u,d*.8,d*.8+.42)));if(by>-300){stream(g,drop(x,Math.max(hy,-140),by,t,8*k),lerp(o.wa||240,130,ez(k)),c,t,-1);if(u>d*.8)tl(g,[x,by],c,t,1,-.7)}if(hy>-420)hd2(g,c,x,hy,lerp(o.z||4.3,3.7,k),lerp(o.z||4.3,4.9,k),0,o.F||FA.fall)}
// grey arm from (x0,y0) to the paw at (x,y). bend = how far the middle hangs aside
function garm(g,x0,y0,x,y,o={}){const wd=o.w||92,mx=(x0+x)/2+(o.bx||0),my=(y0+y)/2+(o.by||0),p=svgP(`M${x0} ${y0} Q${mx} ${my} ${x} ${y}`);tube(g,p,wd,SMK.b,10);g.save();g.lineCap='butt';g.setLineDash([20,86]);g.strokeStyle=SMK.s;g.lineWidth=wd-6;g.globalAlpha=.8;g.stroke(p);g.restore();if(o.paw!==0)pw(g,SMK,x,y,o.z||5.8,o.r||0)}
// touch lines
var lines=(g,x,y,k,r=120,n=8,cl='#fff')=>{if(k<=0||k>=1)return;g.save();g.globalAlpha=1-k;burst(g,x,y,r*(.7+k*.5),r*(1+k*.9),n,12*(1-k)+3,cl,.2);g.restore()};
// a band of cat with free width along points. wf(u) = half width at u 0..1
function band(g,pt,wf,c,u,o={}){const n=pt.length,L=[],R=[];for(let i=0;i<n;i++){const a=pt[Math.max(0,i-1)],b=pt[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,w=wf(i/(n-1));L.push([pt[i][0]+nx*w,pt[i][1]+ny*w]);R.push([pt[i][0]-nx*w,pt[i][1]-ny*w])}
 const mid=lineP(pt),p=lineP([...L,...R.reverse()]);p.closePath();g.save();g.lineJoin='round';g.strokeStyle=furInk(c);g.lineWidth=24;g.stroke(p);g.fillStyle=c.b;g.fill(p);g.clip(p);const mw=Math.max(...pt.map((q,i)=>wf(i/(n-1))));
 g.lineJoin='round';g.lineCap='butt';g.strokeStyle=mix(c.b,furLt(c),.55);g.lineWidth=mw*1.3;g.stroke(mid);g.setLineDash([22,88]);g.lineDashOffset=-u*1000*(o.dir||1);g.strokeStyle=c.s;g.lineWidth=mw*2.4;g.stroke(mid);g.setLineDash([]);g.strokeStyle=bel(c);g.lineWidth=mw*.66;g.stroke(mid);g.restore()}

