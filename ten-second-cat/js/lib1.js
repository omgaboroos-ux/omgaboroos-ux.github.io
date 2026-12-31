// Drawing kit, cats and hats of our games + helpers of the films. Made by tools/build_lib.py, do not edit.
// ---------- drawing kit: thick warm ink, plum shadows, cream highlights ----------
var TAU=Math.PI*2,INK='#2d1638',clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,sin=Math.sin,cos=Math.cos;
var rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
var hx=c=>{if(c.length==4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]};
var mixC={};const mix=(a,b,t)=>{const k=a+b+t;if(mixC[k])return mixC[k];const p=hx(a),q=hx(b);return mixC[k]='#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
var dk=(c,t=.26)=>mix(c,'#3a1454',t),lt=(c,t=.4)=>mix(c,'#fff6d2',t);
var mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
var svgP=s=>new Path2D(s);
function rr(x,y,w,h,r=5){const p=new Path2D();const[a,b,c,d]=Array.isArray(r)?r:[r,r,r,r];p.moveTo(x+a,y);p.lineTo(x+w-b,y);p.quadraticCurveTo(x+w,y,x+w,y+b);p.lineTo(x+w,y+h-c);p.quadraticCurveTo(x+w,y+h,x+w-c,y+h);p.lineTo(x+d,y+h);p.quadraticCurveTo(x,y+h,x,y+h-d);p.lineTo(x,y+a);p.quadraticCurveTo(x,y,x+a,y);p.closePath();return p}
// a box with slightly bowed sides, so nothing looks ruler drawn
function wr(x,y,w,h,r=5,k=1.6){const s=v=>{const q=sin(v*12.9898+x*3.1+y*7.7)*43758.5453;return((q-Math.floor(q))*2-1)*k},p=new Path2D();const e=[s(1),s(2),s(3),s(4)];
 p.moveTo(x+r,y);p.quadraticCurveTo(x+w/2,y+e[0],x+w-r,y);p.quadraticCurveTo(x+w,y,x+w,y+r);p.quadraticCurveTo(x+w+e[1],y+h/2,x+w,y+h-r);p.quadraticCurveTo(x+w,y+h,x+w-r,y+h);p.quadraticCurveTo(x+w/2,y+h+e[2],x+r,y+h);p.quadraticCurveTo(x,y+h,x,y+h-r);p.quadraticCurveTo(x+e[3],y+h/2,x,y+r);p.quadraticCurveTo(x,y,x+r,y);p.closePath();return p}
function el(x,y,a,b=a,r=0,s=0,e=TAU){const p=new Path2D();p.ellipse(x,y,a,b,r,s,e);if(e-s>=TAU-.01)p.closePath();return p}
function pg(...v){const p=new Path2D();p.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)p.lineTo(v[i],v[i+1]);p.closePath();return p}
var MOVE=(x,y)=>new DOMMatrix([1,0,0,1,x,y]);
// filled shape with a crescent of shadow on the lower right, a light rim on the upper left, then ink
let LW=1;function sh(g,p,c,o={}){const s=o.s===undefined?6:o.s,w=(o.w===undefined?4.5:o.w)*LW;g.fillStyle=c;g.fill(p);
 if(s||o.in){g.save();g.clip(p);if(s){const q=new Path2D();q.rect(-12e3,-12e3,24e3,24e3);q.addPath(p,MOVE(-s,-s*(o.k===undefined?1:o.k)));g.fillStyle=o.d||dk(c);g.fill(q,'evenodd');
   if(o.l!==0){const h=new Path2D();h.rect(-12e3,-12e3,24e3,24e3);h.addPath(p,MOVE(s*.5,s*.5));g.fillStyle=o.lc||lt(c,.45);g.fill(h,'evenodd')}}
  if(o.in)o.in(g);g.restore()}
 if(w){g.strokeStyle=o.ink||INK;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke(p)}}
function ln(g,w,...v){g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);g.stroke()}
function cv(g,w,s,c=INK){w*=LW;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(typeof s=='string'?svgP(s):s)}
// limb or pipe: ink outside, colour inside
function tube(g,s,w,c,o=3.6){const p=typeof s=='string'?svgP(s):s;g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=w+o*2;g.stroke(p);g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
var dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
var wood=(g,x,y,w,h,c,n=3)=>{g.strokeStyle=dk(c,.3);g.lineWidth=2;g.lineCap='round';for(let i=1;i<n;i++){const yy=y+h*i/n;g.beginPath();g.moveTo(x+4,yy);g.quadraticCurveTo(x+w/2,yy+sin(i*7+x)*2.5,x+w-4,yy);g.stroke()}g.lineWidth=1.6;for(let i=0;i<n*2;i++){const a=x+((i*37+x*x)%97)/97*w*.8+4,b=y+h*((i%n)+.5)/n;g.beginPath();g.moveTo(a,b);g.lineTo(a+14,b+1);g.stroke()}};

// ---------- cats as shapes: collision outlines in world units (y grows downward), shared by the game and the solver ----------
var ngon=(n,r)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*Math.PI*2+Math.PI/2;return[Math.round(Math.cos(a)*r*10)/10,Math.round(Math.sin(a)*r*10)/10]});
var SHAPES={
 loaf:{w:112,h:64,p:[[[-46,32],[46,32],[55,22],[56,2],[48,-20],[34,-31],[-34,-31],[-48,-20],[-56,2],[-55,22]]]},
 ball:{w:86,h:86,p:[ngon(12,44)]},
 long:{w:196,h:50,p:[[[-84,25],[84,25],[97,12],[97,-10],[84,-24],[-84,-24],[-97,-10],[-97,12]]]},
 sit:{w:80,h:104,p:[[[-34,52],[34,52],[40,40],[38,8],[33,-30],[24,-50],[-24,-50],[-33,-30],[-38,8],[-40,40]]]},
 chonk:{w:136,h:112,p:[[[-44,56],[44,56],[64,36],[68,6],[60,-30],[38,-54],[-38,-54],[-60,-30],[-68,6],[-64,36]]]},
 kitten:{w:54,h:46,p:[[[-20,23],[20,23],[27,12],[26,-8],[17,-22],[-17,-22],[-26,-8],[-27,12]]]},
 box:{w:100,h:84,p:[[[-47,42],[47,42],[50,38],[50,-28],[41,-40],[-41,-40],[-50,-28],[-50,38]]]},
 flop:{w:118,h:76,p:[[[-50,38],[50,38],[59,24],[58,4],[48,-7],[-48,-7],[-58,4],[-59,24]],[[-49,-5],[-22,-5],[-25,-35],[-46,-35]],[[49,-5],[22,-5],[25,-35],[46,-35]]]}
};
var TYPES=Object.keys(SHAPES);

// ---------- the cats ----------
var COATS=[
 {n:'Ginger',b:'#ffa94f',s:'#e0742a',m:'#fff0d8',e:'#ffb7a8',y:'#8fd06a',p:'tab'},
 {n:'Shadow',b:'#564f7d',s:'#454068',m:'#6b6496',e:'#f2a0b5',y:'#ffd84a',p:'plain',l:1},
 {n:'Cream',b:'#fff3df',s:'#f3d6ae',m:'#ffffff',e:'#ffb9c0',y:'#69b7e8',p:'cap'},
 {n:'Smoky',b:'#a9b4d2',s:'#7683ab',m:'#eef1fb',e:'#f5aebc',y:'#ffcf4a',p:'tab'},
 {n:'Patches',b:'#fff6e8',s:'#f59a3e',s2:'#5a4a66',m:'#ffffff',e:'#ffb7a8',y:'#8fd06a',p:'patch',c:0},
 {n:'Tuxedo',b:'#4d4a70',s:'#3e3b5e',m:'#ffffff',e:'#f2a0b5',y:'#9be07a',p:'tux',l:1,c:60},
 {n:'Mocha',b:'#f7e4c6',s:'#8a5f52',m:'#a77563',e:'#c98a80',y:'#5fb8f5',p:'mask',c:90},
 {n:'Rosy',b:'#f9b9bd',s:'#e58f9c',m:'#ffdcd9',e:'#ff8fa5',y:'#7fd0d8',p:'wrink',c:120},
 {n:'Spotty',b:'#f8cc62',s:'#a8602c',m:'#fff2cf',e:'#ffb08a',y:'#8fd06a',p:'spots',c:180},
 {n:'Minty',b:'#8fe0c4',s:'#4fb59c',m:'#eafff6',e:'#ffb7c8',y:'#ff9a5a',p:'tab',c:240},
 {n:'Cookie',b:'#fdf8f0',s:'#4a4460',m:'#ffffff',e:'#5a5272',y:'#7a5a48',p:'panda',c:320},
 {n:'Cosmo',b:'#5b3fa8',s:'#ffe27a',m:'#8a6fd6',e:'#ff9ad0',y:'#7ff0ff',p:'stars',l:1,c:420},
 {n:'Goldie',b:'#ffd23e',s:'#ffb01f',m:'#fff6c0',e:'#ff9a6a',y:'#ff7a5a',p:'shine',c:600}];
var KIND={
 loaf:{o:'M-44 32 L44 32 Q57 31 57 14 Q58 -8 48 -21 Q40 -32 25 -32 L-25 -32 Q-40 -32 -48 -21 Q-58 -8 -57 14 Q-57 31 -44 32Z',f:[0,-3,1,0],ears:[[-32,-24,-.32,1],[32,-24,.32,1]],hat:[0,-31,1],tail:[46,20,1],belly:0},
 ball:{o:el(0,0,44.5,44),f:[-7,7,.96,-.16],ears:[[-33,-24,-.62,.95],[12,-39,.22,.95]],hat:[-13,-41,.9,-.2],tail:null},
 long:{o:'M-82 26 L82 26 Q100 25 100 2 Q100 -25 80 -26 L-80 -26 Q-100 -25 -100 2 Q-100 25 -82 26Z',f:[-58,-1,.9,0],ears:[[-84,-20,-.3,.92],[-34,-22,.25,.92]],hat:[-59,-25,.9],tail:[94,8,1.15]},
 sit:{o:'M-32 52 L32 52 Q44 50 42 30 Q41 4 36 -22 Q32 -51 12 -51 L-12 -51 Q-32 -51 -36 -22 Q-41 4 -42 30 Q-44 50 -32 52Z',f:[0,-17,.98,0],ears:[[-23,-43,-.24,1],[23,-43,.24,1]],hat:[0,-50,1],tail:[36,42,1]},
 chonk:{o:'M-40 56 L40 56 Q70 55 70 10 Q70 -54 28 -55 L-28 -55 Q-70 -54 -70 10 Q-70 55 -40 56Z',f:[0,-14,1.3,0],ears:[[-40,-44,-.38,1.2],[40,-44,.38,1.2]],hat:[0,-54,1.25],tail:[62,36,1.2]},
 kitten:{o:'M-19 23 L19 23 Q28 22 28 8 Q28 -22 12 -23 L-12 -23 Q-28 -22 -28 8 Q-28 22 -19 23Z',f:[0,1,.72,0],ears:[[-17,-17,-.36,.78],[17,-17,.36,.78]],hat:[0,-22,.72],tail:[22,14,.62],baby:1},
 box:{o:'M-49 4 Q-54 -41 -26 -41 L26 -41 Q54 -41 49 4Z',f:[0,-15,.92,0],ears:[[-30,-33,-.3,.95],[30,-33,.3,.95]],hat:[0,-40,.95],tail:[44,-6,.8]},
 flop:{o:'M-48 38 L48 38 Q61 36 60 16 Q59 -8 44 -9 L-44 -9 Q-59 -8 -60 16 Q-61 36 -48 38Z',f:[0,11,.92,Math.PI],ears:[],hat:null,tail:[56,24,1]}
};
for(const k in KIND){const q=KIND[k];if(typeof q.o=='string')q.o=svgP(q.o)}
KIND.head={o:svgP('M0 -43 C40 -43 62 -24 62 6 C62 36 38 47 0 47 C-38 47 -62 36 -62 6 C-62 -24 -40 -43 0 -43Z'),f:[0,5,1.32,0],ears:[[-40,-30,-.36,1.3],[40,-30,.36,1.3]],hat:[0,-42,1.3],tail:null};SHAPES.head={w:124,h:90,p:[]};const EAR=svgP('M-15 11 Q-15 -11 -5 -21 Q0 -25 5 -21 Q15 -11 15 11Z'),EARI=svgP('M-8 9 Q-8 -7 -2 -14 Q0 -16 2 -14 Q8 -7 8 9Z');
var wedge=(g,x,y,a,l,w,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,-w);g.quadraticCurveTo(l*.7,-w*.55,l,0);g.quadraticCurveTo(l*.7,w*.55,0,w);g.closePath();g.fill();g.restore()};
var star5=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+cos(a)*q,y+sin(a)*q)}g.closePath();g.fill()};
function ears(g,k,c){for(const[x,y,r,s]of KIND[k].ears){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const dark=c.p=='mask'||c.p=='panda';const col=dark?c.s:c.p=='patch'?(x<0?c.s2:c.s):c.p=='cap'?c.s:c.b;sh(g,EAR,col,{s:4,w:4.5/s});g.fillStyle=c.e;g.fill(EARI);if(k=='kitten'||c.l){g.globalAlpha=.25;g.fillStyle='#fff';g.fill(EARI);g.globalAlpha=1}g.restore()}}
// coat marks, drawn inside the outline
function marks(g,k,c){const q=KIND[k],[fx,fy,fs,fr]=q.f,p=c.p,B=SHAPES[k],w=B.w/2,h=B.h/2;
 const F=f=>{g.save();g.translate(fx,fy);g.rotate(fr);g.scale(fs,fs);f();g.restore()};
 if(p=='tab'||p=='shine'){const s=c.s;F(()=>{for(const[x,a,l]of[[0,0,15],[-11,.16,12],[11,-.16,12]]){g.save();g.translate(x,-31);g.rotate(a);wedge(g,0,0,Math.PI/2,l+3,4.2,s);g.restore()}wedge(g,-41,2,0,13,3.4,s);wedge(g,-40,11,-.12,11,3,s);wedge(g,41,2,Math.PI,13,3.4,s);wedge(g,40,11,Math.PI+.12,11,3,s)});
  if(k=='long')for(let i=0;i<6;i++){wedge(g,-6+i*18,-27,Math.PI/2+.1,17+i%2*5,5,s)}
  if(k=='chonk')for(const y of[18,32]){wedge(g,-71,y,-.1,20,5,s);wedge(g,71,y,Math.PI+.1,20,5,s)}
  if(k=='sit')for(const y of[12,26,39]){wedge(g,-43,y,-.08,15,4,s);wedge(g,43,y,Math.PI+.08,15,4,s)}
  if(k=='ball'){for(let i=0;i<5;i++){const a=-1.15+i*.5;wedge(g,cos(a)*46,sin(a)*46,a+Math.PI,17,4.5,s)}}
  if(k=='flop')for(const x of[-36,-20,20,36])wedge(g,x,39,-Math.PI/2,0,0,s)}
 if(p=='patch'){g.fillStyle=c.s;const E=(x,y,a,b,r,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};E(w*.62,-h*.5,w*.42,h*.62,.4,c.s);E(-w*.72,-h*.62,w*.44,h*.55,-.3,c.s2);if(k!='kitten')E(w*.3,h*.9,w*.34,h*.35,0,c.s2);if(k=='long'){E(30,-14,26,17,.2,c.s2)}}
 if(p=='cap'){F(()=>{g.fillStyle=c.s;g.beginPath();g.moveTo(-34,-40);g.lineTo(34,-40);g.quadraticCurveTo(22,-13,0,-17);g.quadraticCurveTo(-22,-13,-34,-40);g.fill()});if(k=='long'){g.fillStyle=c.s;g.beginPath();g.ellipse(72,-10,40,26,.3,0,TAU);g.fill()}if(k=='ball'||k=='chonk'||k=='sit'){g.fillStyle=c.s;g.beginPath();g.ellipse(w*.95,h*.5,w*.42,h*.5,.2,0,TAU);g.fill()}}
 if(p=='tux'){g.fillStyle=c.m;g.beginPath();if(k=='sit')g.ellipse(0,26,20,30,0,0,TAU);else if(k=='chonk')g.ellipse(0,42,40,34,0,0,TAU);else if(k=='long')g.ellipse(-30,26,56,13,0,0,TAU);else if(k=='flop')g.ellipse(0,-6,36,13,0,0,TAU);else g.ellipse(fx,h,w*.5,h*.5,0,0,TAU);g.fill()}
 if(p=='mask'){F(()=>{const q=g.createRadialGradient(0,6,6,0,6,30);q.addColorStop(0,c.s);q.addColorStop(.62,c.s+'dd');q.addColorStop(1,c.s+'00');g.fillStyle=q;g.beginPath();g.arc(0,6,30,0,TAU);g.fill()});if(k=='long'){const q=g.createLinearGradient(60,0,100,0);q.addColorStop(0,c.s+'00');q.addColorStop(1,c.s);g.fillStyle=q;g.fillRect(60,-30,42,60)}}
 if(p=='wrink')F(()=>{g.strokeStyle=c.s;g.lineWidth=2.6;g.lineCap='round';for(const[y,l]of[[-26,15],[-20,11]]){g.beginPath();g.moveTo(-l,y);g.quadraticCurveTo(-l/2,y-3.5,0,y);g.quadraticCurveTo(l/2,y+3.5,l,y);g.stroke()}});
 if(p=='spots'){const R=rng(k.length*7+3);for(let i=0;i<Math.round(w*h/170);i++){let x=(R()*2-1)*w*.94,y=(R()*2-1)*h*.94;const dx=(x-fx)/fs,dy=(y-fy)/fs;if(dx*dx/(33*33)+(dy-3)*(dy-3)/(17*17)<1)continue;const r=3.6+R()*3;g.fillStyle=c.s;g.beginPath();g.ellipse(x,y,r*1.15,r,R()*3,0,TAU);g.fill();g.fillStyle=mix(c.b,c.s,.35);g.beginPath();g.ellipse(x,y,r*.5,r*.4,0,0,TAU);g.fill()}}
 if(p=='panda')F(()=>{g.fillStyle=c.s;for(const s of[-1,1]){g.beginPath();g.ellipse(s*16,-3,11,13,s*.45,0,TAU);g.fill()}});
 if(p=='stars'){const R=rng(k.length*13+1);const q=g.createLinearGradient(-w,-h,w,h);q.addColorStop(0,'#3d2c8a00');q.addColorStop(1,'#c05ad088');g.fillStyle=q;g.fillRect(-w-9,-h-9,w*2+18,h*2+18);for(let i=0;i<w*h/110;i++){const x=(R()*2-1)*w*.92,y=(R()*2-1)*h*.92,dx=(x-fx)/fs,dy=(y-fy)/fs;if(dx*dx/900+dy*dy/290<1)continue;R()<.3?star5(g,x,y,3+R()*3,c.s):dot(g,x,y,1+R()*1.1,'#fff')}}
 if(p=='shine'){g.globalAlpha=.5;g.fillStyle='#fff';g.save();g.rotate(.45);g.fillRect(w*.2,-90,9,180);g.fillRect(w*.2+15,-90,4,180);g.restore();g.globalAlpha=1}}
var paw=(g,x,y,a,b,c,r=0)=>{g.save();g.translate(x,y);g.rotate(r);sh(g,el(0,0,a,b),c,{s:2.5,w:3.6});cv(g,2.2,`M${-a*.32} ${b*.25} L${-a*.32} ${b*.72} M${a*.32} ${b*.25} L${a*.32} ${b*.72}`);g.restore()};
var pawC=c=>c.p=='tux'||c.p=='cap'||c.p=='patch'?'#fff':c.p=='mask'||c.p=='panda'?c.s:c.p=='stars'?c.m:mix(c.b,c.m,.35);
function body(g,k,c){const q=KIND[k],pc=pawC(c),o={s:7,in:g=>marks(g,k,c),lc:mix(c.b,'#ffffff',c.l?.28:.6),d:dk(c.b,.22)};
 if(k=='flop'){for(const[x,r]of[[-26,.06],[26,-.06]]){sh(g,rr(x-9,-31,20,34,9),dk(c.b,.2),{s:0,w:4.2})}
  ears(g,k,c);sh(g,q.o,c.b,o);g.save();g.clip(q.o);g.fillStyle=c.m;g.globalAlpha=c.p=='tux'?0:.75;g.beginPath();g.ellipse(0,-9,34,10,0,0,TAU);g.fill();g.restore();
  for(const s of[-1,1]){sh(g,svgP(`M${s*46} 2 Q${s*48} -20 ${s*47} -27 Q${s*45} -38 ${s*35} -37 Q${s*25} -36 ${s*24} -26 Q${s*24} -12 ${s*22} 2`),c.p=='tux'?'#fff':c.p=='mask'||c.p=='panda'?c.s:c.b,{s:4,w:4.5});g.fillStyle=c.b;if(c.p!='mask'&&c.p!='panda'&&c.p!='tux'){g.fillRect(s*34-9,-1,18,6)}g.fillStyle=c.e;g.beginPath();g.ellipse(s*35.5,-22,5,4.2,0,0,TAU);g.fill();for(const a of[-1,0,1])dot(g,s*35.5+a*5.4,-29.5+Math.abs(a)*2,2.1,c.e)}
  for(const s of[-1,1]){g.save();g.translate(s*31,29);g.rotate(Math.PI-s*.5);g.scale(.72,.72);sh(g,EAR,c.p=='mask'||c.p=='panda'?c.s:c.b,{s:3,w:4});g.fillStyle=c.e;g.fill(EARI);g.restore()}return}
 ears(g,k,c);
 if(k=='box'){sh(g,q.o,c.b,o);const B='#d9a066',b2='#c48a50';
  sh(g,svgP('M-50 -4 L50 -4 L50 36 Q50 42 44 42 L-44 42 Q-50 42 -50 36Z'),B,{s:6,in:g=>{g.fillStyle='#eec48d';g.fillRect(-9,-6,18,50);g.fillStyle=b2;g.fillRect(-52,-6,104,5)}});
  for(const s of[-1,1])sh(g,svgP(`M${s*50} -4 L${s*24} -4 L${s*30} 8 L${s*57} 9Z`),'#e6b27a',{s:2,w:4});
  g.save();g.translate(27,25);g.rotate(-.1);g.fillStyle='#8a5a34';g.beginPath();g.ellipse(0,3,6.5,5,0,0,TAU);g.fill();for(const[x,y]of[[-8,-3],[-3,-7],[3,-7],[8,-3]])dot(g,x,y,2.6,'#8a5a34');g.restore();
  paw(g,-19,-1,9.5,7.5,pc,-.05);paw(g,19,-1,9.5,7.5,pc,.05);return}
 if(k=='long'){paw(g,88,22,12,8,pc);paw(g,66,23,12,8,pc)}
 sh(g,q.o,c.b,o);
 if(k=='loaf'){g.save();g.clip(q.o);if(c.p!='tux'){g.fillStyle=mix(c.b,c.m,.6);g.beginPath();g.ellipse(0,33,26,11,0,0,TAU);g.fill()}g.restore();cv(g,3,'M-24 32 Q-25 21 -13 21 Q-1 21 0 32 Q1 21 13 21 Q25 21 24 32',dk(c.b,c.l?.6:.45))}
 if(k=='sit'){if(c.p!='tux'){g.save();g.clip(q.o);g.fillStyle=mix(c.b,c.m,.7);g.beginPath();g.ellipse(0,25,17,22,0,0,TAU);g.fill();g.restore()}cv(g,2.6,'M-17 20 Q-14 34 -16 44 M17 20 Q14 34 16 44',dk(c.b,.5));paw(g,-12,46,12,7.5,pc);paw(g,12,46,12,7.5,pc)}
 if(k=='chonk'){if(c.p!='tux'){g.save();g.clip(q.o);g.fillStyle=mix(c.b,c.m,.7);g.beginPath();g.ellipse(0,44,37,24,0,0,TAU);g.fill();g.restore()}cv(g,2.6,'M-3 34 Q0 37 3 34',dk(c.b,.5));paw(g,-34,50,15,8.5,pc,.08);paw(g,34,50,15,8.5,pc,-.08);paw(g,-46,20,9,12,pc,.5);paw(g,46,20,9,12,pc,-.5)}
 if(k=='kitten'){paw(g,-9,19.5,8,5.6,pc);paw(g,9,19.5,8,5.6,pc)}
 if(k=='long'){paw(g,-90,20,12,8.5,pc);paw(g,-26,22,12,8,pc);cv(g,2.6,'M52 -10 Q44 6 54 22',dk(c.b,.45))}
 if(k=='ball'){const t=svgP('M36 -14 Q40 26 6 34 Q-14 38 -26 30');g.lineCap='round';g.strokeStyle=INK;g.lineWidth=21;g.save();g.clip(q.o);g.stroke(t);g.strokeStyle=c.p=='mask'||c.p=='panda'?c.s:c.p=='stars'?c.m:mix(c.b,c.s,.32);g.lineWidth=13;g.stroke(t);g.strokeStyle=INK;g.restore();cv(g,4.5,q.o);cv(g,2.6,'M2 -36 Q28 -26 27 -4',dk(c.b,.4))}}
// faces. st: sleep, awake, fall, squint, yawn, worry, grumpy, happy, smug
function face(g,st,c,k,look=0){const baby=k=='kitten',ec=INK,eyeY=baby?1:-2,ex=baby?17:15.5,dark=c.p=='mask';
 // muzzle
 const mz=c.p=='mask'?mix(c.s,'#fff2e0',.35):c.p=='plain'?c.m:c.m;g.fillStyle=mz;g.beginPath();g.ellipse(-6.5,11,9.5,7.4,0,0,TAU);g.ellipse(6.5,11,9.5,7.4,0,0,TAU);g.fill();
 g.fillStyle='#ff6f8f';g.globalAlpha=st=='grumpy'?.5:.42;g.beginPath();g.ellipse(-26,9.5,6.4,4.2,0,0,TAU);g.ellipse(26,9.5,6.4,4.2,0,0,TAU);g.fill();g.globalAlpha=1;
 const onDark=c.l||dark||c.p=='panda',line=onDark?'#ffffff':ec;
 const arc=(x,y,w,h,c=line,t=3.6)=>{g.strokeStyle=c;g.lineWidth=t;g.lineCap='round';g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y+h,x+w,y);g.stroke()};
 const eye=(s,r,o={})=>{const x=s*ex,y=eyeY;g.save();g.translate(x,y);g.beginPath();g.ellipse(0,0,r,r*(o.h||1.08),0,0,TAU);g.fillStyle='#fff';g.fill();g.save();g.clip();const px=(o.x||0)*r*.34,py=(o.y||0)*r*.34,ir=r*(o.i||.86);g.fillStyle=c.y;g.beginPath();g.arc(px,py,ir,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(px,py,ir*(o.p||.62),ir*(o.p||.62)*1.12,0,0,TAU);g.fill();dot(g,px-r*.22,py-r*.3,r*.24,'#fff');dot(g,px+r*.24,py+r*.26,r*.11,'#fff');
   if(o.lid){g.fillStyle=c.p=='panda'||dark?c.s:c.b;g.beginPath();g.moveTo(-r-3,-r-6);g.lineTo(r+3,-r-6);g.lineTo(r+3,(s>0?o.lid[0]:o.lid[1])*r);g.lineTo(-r-3,(s>0?o.lid[1]:o.lid[0])*r);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=3.4;g.beginPath();g.moveTo(-r-3,(s>0?o.lid[1]:o.lid[0])*r);g.lineTo(r+3,(s>0?o.lid[0]:o.lid[1])*r);g.stroke()}g.restore();g.beginPath();g.ellipse(0,0,r,r*(o.h||1.08),0,0,TAU);g.strokeStyle=INK;g.lineWidth=3.2;g.stroke();g.restore()};
 const nose=()=>{g.fillStyle='#ff7f95';g.beginPath();g.moveTo(-4.4,4.4);g.quadraticCurveTo(0,2.6,4.4,4.4);g.quadraticCurveTo(3,9,0,9.4);g.quadraticCurveTo(-3,9,-4.4,4.4);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=2.2;g.lineJoin='round';g.stroke()};
 const mouth=(w=6,h=5)=>{g.strokeStyle=INK;g.lineWidth=2.7;g.lineCap='round';g.beginPath();g.moveTo(-w*1.25,11.4);g.quadraticCurveTo(-w*.6,11.4+h*1.3,0,10.6);g.quadraticCurveTo(w*.6,11.4+h*1.3,w*1.25,11.4);g.stroke()};
 g.strokeStyle=onDark?'#ffffffaa':INK+'99';g.lineWidth=1.9;g.lineCap='round';if(!baby)for(const s of[-1,1])for(const[y,d]of[[8,-3],[12.5,1.5]]){g.beginPath();g.moveTo(s*24,y);g.lineTo(s*38,y+d);g.stroke()}
 if(st=='sleep'){for(const s of[-1,1])arc(s*ex,eyeY-1,8.2,7.5);nose();mouth(5.4,4.2)}
 else if(st=='awake'){const l=[-.55,0,.55][look+1];for(const s of[-1,1])eye(s,baby?11:9.8,{x:l,y:.55});nose();mouth()}
 else if(st=='worry'){for(const s of[-1,1]){eye(s,baby?11.5:10.6,{y:.2,p:.4,i:.8});g.strokeStyle=line;g.lineWidth=3;g.beginPath();g.moveTo(s*(ex-7),eyeY-17);g.lineTo(s*(ex+7),eyeY-14);g.stroke()}nose();g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.moveTo(-8,15);g.quadraticCurveTo(-4,11.5,0,14.6);g.quadraticCurveTo(4,17.6,8,14);g.stroke()}
 else if(st=='fall'){for(const s of[-1,1])eye(s,baby?12.5:12,{p:.3,i:.62});nose();g.fillStyle='#8a2246';g.beginPath();g.ellipse(0,17,6.4,7.4,0,0,TAU);g.fill();g.save();g.clip();dot(g,0,23,5.5,'#ff8fa5');g.restore();g.strokeStyle=INK;g.lineWidth=3;g.stroke()}
 else if(st=='squint'){for(const s of[-1,1]){g.strokeStyle=line;g.lineWidth=3.8;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(s*(ex+7),eyeY-7);g.lineTo(s*(ex-6),eyeY-.5);g.lineTo(s*(ex+7),eyeY+6);g.stroke()}nose();g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.moveTo(-7,14);g.quadraticCurveTo(0,10.5,7,14);g.stroke()}
 else if(st=='yawn'){for(const s of[-1,1])arc(s*ex,eyeY+1,8,-7);g.fillStyle='#8a2246';g.beginPath();g.ellipse(0,15.5,10.5,11,0,0,TAU);g.fill();g.save();g.clip();g.fillStyle='#ff8fa5';g.beginPath();g.ellipse(0,24,8.5,8,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-8,5);g.lineTo(-3,5);g.lineTo(-5.500,11);g.moveTo(8,5);g.lineTo(3,5);g.lineTo(5.500,11);g.fill();g.restore();g.beginPath();g.ellipse(0,15.5,10.5,11,0,0,TAU);g.strokeStyle=INK;g.lineWidth=3;g.stroke();g.save();g.translate(0,-3);nose();g.restore()}
 else if(st=='grumpy'){for(const s of[-1,1])eye(s,baby?11:10.6,{y:.3,x:look*.4,p:.42,i:.74,lid:[-.62,.02]});nose();g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-7.5,16.500);g.quadraticCurveTo(0,9.500,7.500,16.500);g.stroke()}
 else if(st=='happy'){for(const s of[-1,1])arc(s*ex,eyeY+3,8,-9.5);nose();g.fillStyle='#8a2246';g.beginPath();g.moveTo(-7,12.500);g.quadraticCurveTo(0,14,7,12.500);g.quadraticCurveTo(6,22,0,22);g.quadraticCurveTo(-6,22,-7,12.500);g.fill();g.strokeStyle=INK;g.lineWidth=2.8;g.lineJoin='round';g.stroke()}
}
// tail: swings slowly while the cat sleeps, puffs up when it falls
function tail(g,k,c,t,st){const a=KIND[k].tail;if(!a)return;const[x,y,s]=a,q=sin(t),puff=st=='fall'?1.5:1;g.save();g.translate(x,y);g.scale(s,s);const p=new Path2D();
 if(k=='long'){p.moveTo(-8,0);p.bezierCurveTo(16,6,26,4+q*3,34,-8+q*7)}else if(k=='box'){p.moveTo(0,6);p.bezierCurveTo(10,-10,2+q*4,-22,12+q*6,-34)}else{p.moveTo(-10,2);p.bezierCurveTo(14,8,22,0+q*2,18+q*2,-12);p.bezierCurveTo(15+q*3,-22,24+q*5,-26,29+q*6,-20)}
 g.lineCap='round';g.strokeStyle=INK;g.lineWidth=11*puff+7;g.stroke(p);g.strokeStyle=c.p=='mask'||c.p=='panda'?c.s:c.p=='patch'?c.s2:c.b;g.lineWidth=11*puff;g.stroke(p);if(c.p=='tab'||c.p=='tux'||c.p=='cap'){g.save();g.setLineDash([9,200]);g.lineDashOffset=-(k=='box'?36:44);g.strokeStyle=c.p=='tux'?'#fff':c.s;g.lineWidth=11*puff;g.lineCap='butt';g.stroke(p);g.restore()}g.restore()}
// ---------- hats: drawn from the middle of the brim upwards, about 44 wide ----------
var HATS=[
 {n:'No hat',c:0,d(){}},
 {n:'Nightcap',c:40,d(g){sh(g,svgP('M-22 0 Q-20 -26 2 -30 Q26 -34 38 -12 Q28 -20 18 -14 Q22 -6 22 0Z'),'#7f8cf0',{s:4,w:4,in:g=>{g.fillStyle='#ffffff66';for(const x of[-14,0,14])star5(g,x,-12-Math.abs(x)*.2,4,'#fff3b8')}});sh(g,rr(-25,-5,50,10,5),'#fff',{s:2,w:3.8});sh(g,el(39,-9,6.5,6.5),'#fff',{s:2,w:3.6})}},
 {n:'Fez',c:60,d(g){sh(g,svgP('M-17 0 L-13 -27 L13 -27 L17 0 Q0 4 -17 0Z'),'#d8354a',{s:5,w:4});cv(g,3,'M0 -27 Q16 -32 21 -14',INK);sh(g,rr(17,-15,8,13,2),'#3a2a5a',{s:0,w:2.6})}},
 {n:'Flower',c:60,d(g){for(let i=0;i<6;i++){const a=i*TAU/6;sh(g,el(cos(a)*10,-9+sin(a)*10,7.5,7.5),'#ff8fb8',{s:2,w:3.4})}for(let i=0;i<6;i++){const a=i*TAU/6;dot(g,cos(a)*8,-9+sin(a)*8,6,'#ff8fb8')}sh(g,el(0,-9,6.5,6.5),'#ffd84a',{s:2,w:3})}},
 {n:'Bow',c:80,d(g){for(const s of[-1,1])sh(g,svgP(`M0 -8 Q${s*12} -26 ${s*27} -21 Q${s*24} -8 ${s*27} 5 Q${s*12} 8 0 -8Z`),'#ff5a7a',{s:4,w:3.8});sh(g,rr(-7,-15,14,14,5),'#ff8aa0',{s:2,w:3.6})}},
 {n:'Party hat',c:100,d(g){sh(g,pg(-19,0,0,-40,19,0),'#4fc3c0',{s:4,w:4,in:g=>{g.strokeStyle='#ffd84a';g.lineWidth=6;ln(g,6,-24,-2,14,-20);ln(g,6,-20,-20,10,-34);ln(g,6,-4,2,24,-8)}});sh(g,el(0,-41,6.5,6.5),'#ff7a9a',{s:2,w:3.4})}},
 {n:'Chef',c:120,d(g){sh(g,svgP('M-16 -10 Q-30 -20 -20 -30 Q-14 -38 -6 -32 Q0 -42 8 -33 Q18 -38 22 -28 Q28 -18 16 -10Z'),'#fff',{s:5,w:4});sh(g,rr(-17,-12,34,14,3),'#f3eefc',{s:3,w:4})}},
 {n:'Teapot',c:150,d(g){cv(g,8,'M18 -12 Q32 -12 30 -26',INK);cv(g,3.4,'M18 -12 Q32 -12 30 -26','#5aa0e8');cv(g,7,'M-18 -20 Q-34 -22 -28 -8 Q-24 0 -16 -4',INK);cv(g,2.8,'M-18 -20 Q-34 -22 -28 -8 Q-24 0 -16 -4','#5aa0e8');sh(g,svgP('M-20 0 Q-28 -28 0 -30 Q28 -28 20 0Z'),'#5aa0e8',{s:5,w:4,in:g=>{g.fillStyle='#fff';for(const x of[-10,0,10])star5(g,x,-13,4.5,'#fff')}});sh(g,el(0,-31,5.5,5),'#ffd84a',{s:1,w:3.2})}},
 {n:'Melon',c:200,d(g){sh(g,svgP('M-27 4 Q-28 -32 0 -33 Q28 -32 27 4 Q14 -4 0 -4 Q-14 -4 -27 4Z'),'#4fb35c',{s:5,w:4,in:g=>{g.strokeStyle='#2f7f42';for(const x of[-20,-7,7,20]){g.lineWidth=5;g.beginPath();g.moveTo(x*.3,-36);g.quadraticCurveTo(x*1.2,-20,x*1.05,6);g.stroke()}}});cv(g,4.5,'M0 -33 Q1 -40 7 -41',INK)}},
 {n:'Croissant',c:240,d(g){sh(g,svgP('M-32 2 Q-30 -20 0 -23 Q30 -20 32 2 Q20 -6 0 -5 Q-20 -6 -32 2Z'),'#eaa64a',{s:4,w:4,in:g=>{g.strokeStyle='#b8692c';g.lineWidth=2.8;for(const x of[-19,-7,7,19])ln(g,2.8,x*.8,-26,x*1.1,2)}})}},
 {n:'Propeller',c:300,d(g){sh(g,svgP('M-22 1 Q-22 -23 0 -23 Q22 -23 22 1Z'),'#ffb52e',{s:4,w:4,in:g=>{g.fillStyle='#e8453c';g.beginPath();g.moveTo(0,-24);g.lineTo(-10,4);g.lineTo(10,4);g.fill()}});cv(g,4,'M0 -23 L0 -30');for(const s of[-1,1])sh(g,el(s*13,-32,12,4.4,s*-.12),'#62b8f0',{s:1,w:3.2});dot(g,0,-32,4,INK)}},
 {n:'Lantern',c:380,d(g){g.globalAlpha=.35;dot(g,0,-22,27,'#ffd56b');g.globalAlpha=1;cv(g,3,el(0,-46,5,5));sh(g,pg(-10,-34,0,-43,10,-34),'#c9812b',{s:2,w:3.4});sh(g,svgP('M-12 -34 L12 -34 L16 -10 L9 -2 L-9 -2 L-16 -10Z'),'#ffe07a',{s:3,w:3.8});cv(g,2.6,'M0 -34 L0 -2 M-8 -34 L-9 -2 M8 -34 L9 -2','#c9812b');sh(g,rr(-11,-4,22,6,2),'#c9812b',{s:1,w:3.2})}},
 {n:'Crown',c:500,d(g){sh(g,svgP('M-22 2 L-25 -24 L-11 -13 L0 -31 L11 -13 L25 -24 L22 2 Q0 6 -22 2Z'),'#ffd23e',{s:5,w:4});for(const[x,y,c]of[[-25,-25,'#ff6f8f'],[0,-32,'#6fd0ff'],[25,-25,'#ff6f8f']])sh(g,el(x,y,4.6,4.6),c,{s:1,w:3});for(const[x,c]of[[-11,'#6fd0ff'],[0,'#ff6f8f'],[11,'#6fd0ff']])dot(g,x,-4,3,c)}}];

// ---------- hats: drawn from the middle of the brim upwards, about 44 wide ----------
var HATS=[
 {n:'No hat',c:0,d(){}},
 {n:'Nightcap',c:40,d(g){sh(g,svgP('M-22 0 Q-20 -26 2 -30 Q26 -34 38 -12 Q28 -20 18 -14 Q22 -6 22 0Z'),'#7f8cf0',{s:4,w:4,in:g=>{g.fillStyle='#ffffff66';for(const x of[-14,0,14])star5(g,x,-12-Math.abs(x)*.2,4,'#fff3b8')}});sh(g,rr(-25,-5,50,10,5),'#fff',{s:2,w:3.8});sh(g,el(39,-9,6.5,6.5),'#fff',{s:2,w:3.6})}},
 {n:'Fez',c:60,d(g){sh(g,svgP('M-17 0 L-13 -27 L13 -27 L17 0 Q0 4 -17 0Z'),'#d8354a',{s:5,w:4});cv(g,3,'M0 -27 Q16 -32 21 -14',INK);sh(g,rr(17,-15,8,13,2),'#3a2a5a',{s:0,w:2.6})}},
 {n:'Flower',c:60,d(g){for(let i=0;i<6;i++){const a=i*TAU/6;sh(g,el(cos(a)*10,-9+sin(a)*10,7.5,7.5),'#ff8fb8',{s:2,w:3.4})}for(let i=0;i<6;i++){const a=i*TAU/6;dot(g,cos(a)*8,-9+sin(a)*8,6,'#ff8fb8')}sh(g,el(0,-9,6.5,6.5),'#ffd84a',{s:2,w:3})}},
 {n:'Bow',c:80,d(g){for(const s of[-1,1])sh(g,svgP(`M0 -8 Q${s*12} -26 ${s*27} -21 Q${s*24} -8 ${s*27} 5 Q${s*12} 8 0 -8Z`),'#ff5a7a',{s:4,w:3.8});sh(g,rr(-7,-15,14,14,5),'#ff8aa0',{s:2,w:3.6})}},
 {n:'Party hat',c:100,d(g){sh(g,pg(-19,0,0,-40,19,0),'#4fc3c0',{s:4,w:4,in:g=>{g.strokeStyle='#ffd84a';g.lineWidth=6;ln(g,6,-24,-2,14,-20);ln(g,6,-20,-20,10,-34);ln(g,6,-4,2,24,-8)}});sh(g,el(0,-41,6.5,6.5),'#ff7a9a',{s:2,w:3.4})}},
 {n:'Chef',c:120,d(g){sh(g,svgP('M-16 -10 Q-30 -20 -20 -30 Q-14 -38 -6 -32 Q0 -42 8 -33 Q18 -38 22 -28 Q28 -18 16 -10Z'),'#fff',{s:5,w:4});sh(g,rr(-17,-12,34,14,3),'#f3eefc',{s:3,w:4})}},
 {n:'Teapot',c:150,d(g){cv(g,8,'M18 -12 Q32 -12 30 -26',INK);cv(g,3.4,'M18 -12 Q32 -12 30 -26','#5aa0e8');cv(g,7,'M-18 -20 Q-34 -22 -28 -8 Q-24 0 -16 -4',INK);cv(g,2.8,'M-18 -20 Q-34 -22 -28 -8 Q-24 0 -16 -4','#5aa0e8');sh(g,svgP('M-20 0 Q-28 -28 0 -30 Q28 -28 20 0Z'),'#5aa0e8',{s:5,w:4,in:g=>{g.fillStyle='#fff';for(const x of[-10,0,10])star5(g,x,-13,4.5,'#fff')}});sh(g,el(0,-31,5.5,5),'#ffd84a',{s:1,w:3.2})}},
 {n:'Melon',c:200,d(g){sh(g,svgP('M-27 4 Q-28 -32 0 -33 Q28 -32 27 4 Q14 -4 0 -4 Q-14 -4 -27 4Z'),'#4fb35c',{s:5,w:4,in:g=>{g.strokeStyle='#2f7f42';for(const x of[-20,-7,7,20]){g.lineWidth=5;g.beginPath();g.moveTo(x*.3,-36);g.quadraticCurveTo(x*1.2,-20,x*1.05,6);g.stroke()}}});cv(g,4.5,'M0 -33 Q1 -40 7 -41',INK)}},
 {n:'Croissant',c:240,d(g){sh(g,svgP('M-32 2 Q-30 -20 0 -23 Q30 -20 32 2 Q20 -6 0 -5 Q-20 -6 -32 2Z'),'#eaa64a',{s:4,w:4,in:g=>{g.strokeStyle='#b8692c';g.lineWidth=2.8;for(const x of[-19,-7,7,19])ln(g,2.8,x*.8,-26,x*1.1,2)}})}},
 {n:'Propeller',c:300,d(g){sh(g,svgP('M-22 1 Q-22 -23 0 -23 Q22 -23 22 1Z'),'#ffb52e',{s:4,w:4,in:g=>{g.fillStyle='#e8453c';g.beginPath();g.moveTo(0,-24);g.lineTo(-10,4);g.lineTo(10,4);g.fill()}});cv(g,4,'M0 -23 L0 -30');for(const s of[-1,1])sh(g,el(s*13,-32,12,4.4,s*-.12),'#62b8f0',{s:1,w:3.2});dot(g,0,-32,4,INK)}},
 {n:'Lantern',c:380,d(g){g.globalAlpha=.35;dot(g,0,-22,27,'#ffd56b');g.globalAlpha=1;cv(g,3,el(0,-46,5,5));sh(g,pg(-10,-34,0,-43,10,-34),'#c9812b',{s:2,w:3.4});sh(g,svgP('M-12 -34 L12 -34 L16 -10 L9 -2 L-9 -2 L-16 -10Z'),'#ffe07a',{s:3,w:3.8});cv(g,2.6,'M0 -34 L0 -2 M-8 -34 L-9 -2 M8 -34 L9 -2','#c9812b');sh(g,rr(-11,-4,22,6,2),'#c9812b',{s:1,w:3.2})}},
 {n:'Crown',c:500,d(g){sh(g,svgP('M-22 2 L-25 -24 L-11 -13 L0 -31 L11 -13 L25 -24 L22 2 Q0 6 -22 2Z'),'#ffd23e',{s:5,w:4});for(const[x,y,c]of[[-25,-25,'#ff6f8f'],[0,-32,'#6fd0ff'],[25,-25,'#ff6f8f']])sh(g,el(x,y,4.6,4.6),c,{s:1,w:3});for(const[x,c]of[[-11,'#6fd0ff'],[0,'#ff6f8f'],[11,'#6fd0ff']])dot(g,x,-4,3,c)}}];

var ducky=(g,x=0,y=0,s=1)=>at(g,x,y,s,s,0,g=>{for(const q of[-6,5])cv(g,3.600,`M${q} 14 l0 8 l5 0`,'#f08a2e');sh(g,svgP('M-24 0 Q-14 -4 -4 -4 Q-6 -24 8 -24 Q21 -24 20 -10 Q20 -4 16 0 Q22 16 0 17 Q-20 17 -24 0Z'),'#ffd84a',{s:4,w:3.800});dot(g,11,-14,2.600,INK);sh(g,svgP('M19 -14 L30 -10 L19 -6Z'),'#ff8a3e',{s:0,w:3});cv(g,2.800,'M-12 4 Q-4 12 6 5','#d9a02a')});
// ---------- shared drawing for the hook Shorts ----------
var cvs=document.getElementById('c'),X=cvs.getContext('2d',{alpha:false}),W=1080,H=1920;window.EV=[];const ev=(f,s,r=1,v=1)=>EV.push([Math.max(0,Math.round(f)),s,r,v]);
var ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},ei=u=>{u=clamp(u,0,1);return u*u},eo=u=>1-Math.pow(1-clamp(u,0,1),3),seg=(t,a,b)=>clamp((t-a)/(b-a),0,1),wob=(t,f=16,d=5)=>t<0?0:Math.exp(-t*d)*sin(t*f);
var C=n=>COATS.find(c=>c.n==n);
var at=(g,x,y,sx,sy,r,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);f(g);g.restore()};
function txt(g,s,x,y,z,c='#fff',o={}){g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(o.k||1,o.k||1);g.font=`800 ${z}px Baloo`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.24;g.strokeStyle=o.ink||INK;g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()}
// big face with free eyes and mouth, same style as the game's faces. units: eyes at +-16
function bf(g,c,o={}){const op=o.open===undefined?1:o.open,R=o.R||11,ex=o.ex||16.5,ey=-3,m=o.m||0,dark=c.p=='mask',on=c.l||dark||c.p=='panda',line=on?'#fff':INK;
 g.fillStyle=c.m;g.beginPath();g.ellipse(-7,11.5+m*1.5,10.5,8,0,0,TAU);g.ellipse(7,11.5+m*1.5,10.5,8,0,0,TAU);g.fill();
 g.fillStyle='#ff6f8f';g.globalAlpha=.42;g.beginPath();g.ellipse(-28,10,7,4.6,0,0,TAU);g.ellipse(28,10,7,4.6,0,0,TAU);g.fill();g.globalAlpha=1;
 for(const s of[-1,1])for(const[y,d,l]of[[7,-4,41],[11.5,.5,43],[16,5,39]]){g.strokeStyle=on?'#ffffffbb':INK+'aa';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(s*24,y);g.quadraticCurveTo(s*33,y+d*.2+(o.wh||0),s*l,y+d+(o.wh||0)*2);g.stroke()}
 for(const s of[-1,1]){const O=Array.isArray(op)?op[s<0?0:1]:op,x=s*ex;g.save();g.translate(x,ey);
  if(o.happy||O<.3&&!o.sq){const u=o.happy?-1:1;g.strokeStyle=line;g.lineWidth=2.9;g.lineCap='round';g.beginPath();g.moveTo(-9,u<0?3:-1);g.quadraticCurveTo(0,u<0?-9:8.5,9,u<0?3:-1);g.stroke()}
  else if(o.sq){g.strokeStyle=line;g.lineWidth=3.2;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(s*8,-7);g.lineTo(-s*7,0);g.lineTo(s*8,7);g.stroke()}
  else{const rr=R*(O>1?O:1),e=new Path2D();e.ellipse(0,0,rr,rr*1.1,0,0,TAU);g.save();g.clip(e);g.fillStyle='#fff';g.fillRect(-20,-20,40,40);const px=(o.lx||0)*rr*.32,py=(o.ly||0)*rr*.36,ir=rr*(o.i||.88),pu=o.pu||.62;
   const q=g.createRadialGradient(px,py+ir*.4,ir*.1,px,py,ir);q.addColorStop(0,lt(c.y,.55));q.addColorStop(.75,c.y);q.addColorStop(1,dk(c.y,.4));g.fillStyle=q;g.beginPath();g.arc(px,py,ir,0,TAU);g.fill();
   g.fillStyle='#1d0c26';g.beginPath();g.ellipse(px,py,ir*pu*(o.slit||1),ir*pu*1.12,0,0,TAU);g.fill();dot(g,px-rr*.26,py-rr*.36,rr*.25,'#fff');dot(g,px+rr*.28,py+rr*.3,rr*.12,'#ffffffcc');
   if(O<1){const y=-rr*1.2+rr*2.35*(1-O),tl=(o.tilt||0)*s;g.fillStyle=dark||c.p=='panda'?c.s:dk(c.b,.08);g.beginPath();g.moveTo(-20,-24);g.lineTo(20,-24);g.lineTo(20,y+tl*5);g.quadraticCurveTo(0,y+3,-20,y-tl*5);g.fill();g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.moveTo(20,y+tl*5);g.quadraticCurveTo(0,y+3,-20,y-tl*5);g.stroke()}
   g.restore();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke(e)}g.restore()}
 if(o.brow){g.strokeStyle=line;g.lineWidth=2.6;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*(ex-7),ey-R-5-o.brow*3);g.lineTo(s*(ex+6),ey-R-5+o.brow);g.stroke()}}
 if(m>.06){const mw=o.mw||1,p=new Path2D();p.ellipse(0,11.5+m*8,(5+m*6)*mw,2+m*9,0,0,TAU);g.fillStyle='#8a2246';g.fill(p);g.save();g.clip(p);g.fillStyle='#ff8fa5';g.beginPath();g.ellipse(0,14+m*16,(4+m*5)*mw,2+m*6,0,0,TAU);g.fill();if(m>.5){g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.moveTo(s*8.5*mw,4);g.lineTo(s*3,4);g.lineTo(s*5.6*mw,8+m*4.5);g.fill()}}g.restore();g.strokeStyle=INK;g.lineWidth=2.3;g.stroke(p)}
 else{g.strokeStyle=INK;g.lineWidth=2.1;g.lineCap='round';const h=o.sad?-3:5.5;g.beginPath();g.moveTo(-8.5,o.sad?15:12);g.quadraticCurveTo(-4,12+h*1.2,0,11);g.quadraticCurveTo(4,12+h*1.2,8.500,o.sad?15:12);g.stroke()}
 g.fillStyle='#ff7f95';g.beginPath();g.moveTo(-5,4);g.quadraticCurveTo(0,1.8,5,4);g.quadraticCurveTo(3.4,9.6,0,10);g.quadraticCurveTo(-3.400,9.600,-5,4);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=1.7;g.lineJoin='round';g.stroke();g.fillStyle='#ffffffaa';g.beginPath();g.ellipse(-1.6,4.6,1.5,.8,-.2,0,TAU);g.fill()}
// head with ears that can move. o.er=[left,right] extra turn
function headOnly(g,c,o={}){const k='head',q=KIND[k],E=q.ears,er=o.er||[0,0],dark=c.p=='mask'||c.p=='panda';E.forEach(([x,y,r,s],i)=>{g.save();g.translate(x,y+(o.ed||0));g.rotate(r+er[i]);g.scale(s,s*(o.es||1));const col=dark?c.s:c.p=='patch'?(x<0?c.s2:c.s):c.p=='cap'?c.s:c.b;sh(g,EAR,col,{s:4,w:4.5/s});g.fillStyle=c.e;g.fill(EARI);g.restore()});
 sh(g,q.o,c.b,{s:5,in:g=>marks(g,k,c),lc:mix(c.b,'#ffffff',c.l?.28:.6),d:dk(c.b,.2)});g.save();g.translate(q.f[0],q.f[1]);g.scale(q.f[2],q.f[2]);bf(g,c,o);g.restore()}
// a paw pressed on glass, seen from below
function pad(g,x,y,r,c,rot=0,sq=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(r/20*sq,r/20/sq);const col=pawC(c);sh(g,svgP('M-17 6 Q-24 -8 -15 -14 Q-12 -23 -4 -20 Q0 -25 5 -20 Q13 -23 15 -14 Q24 -8 17 6 Q14 20 0 20 Q-14 20 -17 6Z'),col,{s:2.5,w:3.4});g.fillStyle=c.e=='#5a5272'?'#ff9db0':c.e;g.beginPath();g.moveTo(-9,8);g.quadraticCurveTo(-8,-2,0,-2);g.quadraticCurveTo(8,-2,9,8);g.quadraticCurveTo(6,14,0,11.500);g.quadraticCurveTo(-6,14,-9,8);g.fill();for(const[a,b]of[[-12,-4],[-5,-11.500],[5,-11.500],[12,-4]]){g.beginPath();g.ellipse(a,b,3.5,4.4,a*.03,0,TAU);g.fill()}g.restore()}
// a whole cat of the game with any face
function cat(g,k,c,o={}){tail(g,k,c,o.tt||0,o.st||'');body(g,k,c);const f=KIND[k].f;g.save();g.translate(f[0],f[1]);g.rotate(f[3]);g.scale(f[2],f[2]);if(o.f)bf(g,c,o.f);else face(g,o.st||'sleep',c,k,o.look||0);g.restore();if(o.hat){const h=KIND[k].hat;if(h){g.save();g.translate(h[0],h[1]);g.rotate(h[3]||0);g.scale(h[2],h[2]);HATS[o.hat].d(g);g.restore()}}}
var heart=(g,x,y,r,c='#ff5f86')=>{g.save();g.translate(x,y);g.scale(r/12,r/12);sh(g,svgP('M0 10 S-12 2 -12 -5 A6.200 6.200 0 010 -8 A6.200 6.200 0 0112 -5 C12 2 0 10 0 10Z'),c,{s:2,w:2.6});g.restore()};
function burst(g,x,y,r0,r1,n,w,c,rot=0){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';for(let i=0;i<n;i++){const a=rot+i*TAU/n;g.beginPath();g.moveTo(x+cos(a)*r0,y+sin(a)*r0);g.lineTo(x+cos(a)*r1,y+sin(a)*r1);g.stroke()}}
var grad=(g,a,b,...cs)=>{const q=g.createLinearGradient(0,a,0,b);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q};
window.update=()=>{};

// ---------- liquid cat helpers, taken from up14/liquid/work l2..l4 ----------
var PI=Math.PI,BELL={Ginger:'#ffd9a0',Smoky:'#e3e9fa'},bel=c=>BELL[c.n]||mix(c.b,c.m,.65),RT=(a,x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
var bk=u=>{u=clamp(u,0,1);return 1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2)};
var hd=(g,c,x,y,sx,sy,r,f)=>at(g,x,y,sx,sy===undefined?sx:sy,r||0,g=>{LW=.8*Math.min(1,4/Math.max(sx,2.4))+.1;headOnly(g,c,f||{});LW=1});
var pw=(g,c,x,y,z,r=0)=>at(g,x,y,z,z,0,g=>{LW=.7;paw(g,0,0,13,9,pawC(c),r);LW=1});
var bgr=(g,a,b,c,tb,FL,st='#ffffff38')=>{g.fillStyle=a;g.fillRect(-60,-60,W+120,H+120);g.fillStyle=b;g.beginPath();g.arc(540,900,620,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.arc(540,900,430,0,TAU);g.fill();if(tb)sh(g,rr(-60,FL-8,1200,700,30),tb,{s:18,w:16,in:g=>{g.fillStyle=st;for(let i=0;i<8;i++)g.fillRect(i*160-20,FL+10,70,700)}})};
var shad=(g,x,y,w,c='#1d3f7a44')=>{g.fillStyle=c;g.beginPath();g.ellipse(x+14,y,w,22,0,0,TAU);g.fill()};
var back=(g,v,q,c='#ffffff77')=>{g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.fillStyle=c;g.fill(v.path);g.restore()};
function front(g,v,q,w0=17){g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.save();g.clip(v.path);g.fillStyle='#ffffff70';const w=v.w(.5);g.beginPath();g.moveTo(-w*.78,-v.H*.9);g.lineTo(-w*.6,-v.H*.9);g.lineTo(-w*.54,-v.H*.16);g.lineTo(-w*.7,-v.H*.16);g.fill();g.restore();g.strokeStyle=INK;g.lineWidth=w0;g.lineJoin='round';g.stroke(v.path);g.strokeStyle='#f2fdff';g.lineWidth=w0*.3;g.stroke(v.path);g.restore()}
// cat in a glass: colours below the level surface sy (world y)
function liquid(g,v,q,sy,amp,u,fill){g.save();g.translate(q.x,q.y);g.rotate(q.a||0);g.clip(v.path);g.rotate(-(q.a||0));g.translate(-q.x,-q.y);const p=new Path2D(),l=new Path2D();p.moveTo(-200,2600);for(let x=-200;x<=1300;x+=50){const y=sy+sin(x*.02+u*9)*amp;p.lineTo(x,y);x<-199?l.moveTo(x,y):l.lineTo(x,y)}p.lineTo(1300,2600);p.closePath();g.save();g.clip(p);g.translate(q.x,q.y);g.rotate(q.a||0);fill(g);g.save();const m=new Path2D();m.rect(-1500,-1500,3000,3000);m.addPath(v.path,MOVE(-28,-14));g.fillStyle='#8a3a1a44';g.fill(m,'evenodd');g.restore();g.restore();g.strokeStyle=INK;g.lineWidth=13;g.stroke(l);g.restore()}
var stripes=(g,c,H0,w,sd,dy=112)=>{for(let y=-60;y>-H0-60;y-=dy)for(const s of sd)wedge(g,s*(w(-y/H0)+26),y,s>0?PI+.12:-.12,150,24,c.s)};
var one=(c,v)=>g=>{g.fillStyle=c.b;g.fillRect(-900,-1600,1800,3000);g.fillStyle=bel(c);g.beginPath();g.ellipse(0,-v.H*.4,v.w(.4)*.55,v.H*.36,0,0,TAU);g.fill();stripes(g,c,v.H,v.w,[-1,1])};
function stream(g,pt,wd,c,u,dir=1){const p=new Path2D();pt.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=wd+26;g.stroke(p);g.strokeStyle=c.b;g.lineWidth=wd;g.stroke(p);g.save();g.lineCap='butt';g.strokeStyle=c.s;g.lineWidth=wd-2;g.setLineDash([24,86]);g.lineDashOffset=-u*1000*dir;g.stroke(p);g.setLineDash([]);g.strokeStyle=bel(c);g.lineWidth=wd*.36;g.stroke(p);g.restore()}
var drop=(x,y0,y1,u,am=18,n=22)=>{const a=[];for(let i=0;i<=n;i++){const v=i/n;a.push([x+sin(v*7-u*15)*am*Math.min(1,v*3)*Math.min(1,(1-v)*4),lerp(y0,y1,v)])}return a};
var tl=(g,e,c,u,s=1,up=1)=>tube(g,`M${e[0]} ${e[1]+30*up} C${e[0]-20*s} ${e[1]-90*up} ${e[0]+s*(90+sin(u*20)*30)} ${e[1]-120*up} ${e[0]+s*(50+sin(u*20)*50)} ${e[1]-230*up}`,50,c.s,11);
// a soft lump of cat: foot at y, w half width, h height
function lump(g,x,y,w,h,c,o={}){const p=svgP(`M${x-w*.8} ${y} C${x-w*1.25} ${y-10} ${x-w*1.02} ${y-h} ${x} ${y-h} C${x+w*1.02} ${y-h} ${x+w*1.25} ${y-10} ${x+w*.8} ${y}Z`);sh(g,p,c.b,{s:24,w:14,in:g=>{g.fillStyle=bel(c);g.beginPath();g.ellipse(x,y-h*.2,w*.5,h*.5,0,0,TAU);g.fill();for(let i=0;i<4;i++)for(const s of[-1,1])wedge(g,x+s*w*1.08,y-h*.16-i*h*.22,s>0?PI+.12:-.12,Math.min(130,w*.45),22,c.s)}});if(o.paws!==0)for(const s of[-1,1])pw(g,c,x+s*w*(o.pd||.36),y-6,o.pz||5)}
var ringB=(g,x,y,k,r=1)=>{if(k<=0||k>=1)return;g.globalAlpha=1-k;burst(g,x,y,(360+k*120)*r,(430+k*220)*r,14,16*(1-k)+3,'#fff',.1);g.globalAlpha=1};
var hearts=(g,u,t0,x,y,n=4,dx=290)=>{for(let i=0;i<n;i++){const q=(u-t0-i*.17)/.8;if(q>0&&q<1){g.globalAlpha=1-ei(q);heart(g,x+(i%2?1:-1)*(dx-i*20)+sin(q*7)*20,y-q*190,36+i%3*6);g.globalAlpha=1}}};
var lab=(g,u,L,y=190)=>{const T=L.filter(a=>u>=a[0]).pop();if(T&&T[1])txt(g,T[1],540,y,T[3]||140,T[2]||'#fff',{k:1+.35*Math.exp(-(u-T[0])*11)*(T[0]?1:0)})};
var snd=L=>{for(const[t,s,r,v]of L)ev(((t*30)+window.N)%window.N,s,r,v)};

