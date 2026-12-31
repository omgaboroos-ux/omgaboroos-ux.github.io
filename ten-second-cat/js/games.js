// The ten lives. Every maker returns one round: {word, hint, target, n, step, press, release, move, draw, bot}
// d = difficulty 0..1. All times are in seconds, step is always 1/60.
'use strict';
let ADD=()=>{};                                  // main.js counts the points
const HIT=(o,x,y,p,w)=>{o.n++;ADD(p);say(w||'+'+p,x,y,w?'#ffd23e':'#fff',w?84:78);love(x,y+20,w?3:1);SFX(o.n==o.target?'bell':'pop',o.n==o.target?1.1:1+Math.min(.6,o.n*.07),o.n==o.target?.8:.7);if(o.n==o.target)ring(x,y,1.5,'#ffd23e')};
const V_=(...a)=>a.map(i=>VS[VI[i]]);
// ---------- 1. pour: hold, let go inside the gold ----------
function mkPour(d,o={}){const pool=V_('fishbowl','jar','boot','bulb','heart','jug','snowman','pumpkin','teapot','milk','sundae','cactus','tube','lantern','flask'),first=o.first,L=first?V_('fishbowl','bulb','jar','boot','jug','snowman'):shuf(pool),A=VS[VI.jug];
 let i=-1,v,T_,b0,b1,g0,h0,h1,st,t=0,e=0,hold=false,run=0,cut=9,old=null,ent=1,j=0,sp=0,arr=0;
 const R={id:'pour',live:1,get hold(){return hold},word:'POUR!',hint:'hold',target:first?2:3,n:0,
  next(){v=L[++i%L.length];pics(v);T_=(first?2.1:lerp(1.95,1.6,d))*clamp(Math.sqrt(v.area/150000),.66,1.12);const w=(first?.21:lerp(.17,.125,d))/T_;g0=i==0&&first?.62:lerp(.5,.8,rnd());b0=g0-w;b1=Math.min(.97,g0+w);h0=v.level(b0);h1=v.level(b1);st='in';t=0;e=0;run=0},
  press(){hold=true;sp=0},release(){hold=false;if(st=='go'&&run>0){cut=0;if(e>=b0&&e<=b1){st='ok';t=0;j=0;const pf=Math.abs(e-g0)<(b1-b0)*.2,x=540,y=FL-v.lift-v.H-150;HIT(R,x,y-90,pf?20:10,pf?'PURRFECT':0);SFX('mrrp',1+rnd()*.3,.8);SFX('boing',.9,.4);ring(540,y+60,1.2)}else if(e>b1)R.over()}run=0},
  over(){st='over';t=0;hold=false;cut=0;splash(540,FL-v.lift-v.H,GC,14,1100);SFX('splash',1,.7);SFX('meow2',1.35,.6);SH(18)},
  step(dt){t+=dt;cut+=dt;if(st=='in'&&t>.34){st='go';t=0;SFX('clack',.9,.35)}else if(st=='go'){if(hold){run+=dt;if(run>.05)e+=dt/T_;if(e>=1)R.over()}}else if(st=='ok'&&t>.5||st=='over'&&t>.55){old={v,e,st,t:0};SFX('whoosh',1.2,.35);R.next()}if(old&&(old.t+=dt)>.4)old=null;AU.pour(st=='go'&&hold);sp=hold?Math.min(1,sp+dt*9):Math.max(0,sp-dt*9)},
  off(){hold=false;AU.pour(false)},
  bot(dt,t0){if(st=='go'){if(!hold&&e<b0){R.err=(rnd()-.5)*(b1-b0)*1.15;hold||G_press()}else if(hold&&e>=g0+R.err)G_release()}},
  band(g,q){const y0=q.y-v.H*h0,y1=q.y-v.H*h1,m=(h0+h1)/2,x=q.x+v.cx(m),w=v.w(m)+46;g.save();g.translate(q.x,q.y);g.clip(v.all);g.translate(-q.x,-q.y);g.globalAlpha=.6;g.fillStyle='#ffd23e';g.fillRect(q.x-600,y1,1200,y0-y1);g.globalAlpha=1;g.strokeStyle='#fff3a6';g.lineWidth=7;g.setLineDash([22,16]);g.beginPath();g.moveTo(q.x-600,y1);g.lineTo(q.x+600,y1);g.moveTo(q.x-600,y0);g.lineTo(q.x+600,y0);g.stroke();g.restore();
   const k=1+.1*sin(R.u*9),yy=(y0+y1)/2;for(const s of[-1,1])at(g,x+s*(w+18*k),yy,s*k,k,0,g=>sh(g,pg(0,0,46,-34,46,34),'#ffd23e',{s:5,w:11}))},
  draw(g,u,t0){R.u=u;const lf=clamp(1-t0/10,0.02,1);// jug above
   const ti=ez(sp),ag=-lerp(38,92+16*(1-lf),ti)*PI/180,wd=Math.min(112,v.rim*1.25),sA=.52,off=RT(ag,A.lip[0]*sA,A.lip[1]*sA),lx=540+wd*.5+4,LY=500,qa={x:lx-off[0]+lerp(30,0,ti),y:LY-off[1]+lerp(16,0,ti)+sin(u*2)*5,a:ag,s:sA};
   if(old){const k=ei(old.t/.4),q={x:540-old.v.rx-k*(700-V.SL),y:FL-old.v.lift,a:-k*.12};shadow(g,q.x+old.v.rx,old.v.w(.1));vB(g,old.v,q);fill(g,old.v,q,topOf(old.v,q,old.e),6,u,GC);vF(g,old.v,q);if(old.st=='ok')popOut(g,old.v,q,GC,1,FC.joy,u)}
   const xi=st=='in'?eo(t/.34):1,q={x:540-v.rx+(1-xi)*(V.SR+100),y:FL-v.lift,a:st=='go'?wob(t,16,7)*.05:0};shadow(g,q.x+v.rx,v.w(.1)+30);
   const lev=v.level(e),sy=topOf(v,q,Math.max(.004,e)),run_=st=='go'&&hold&&run>0;let F=run_?{...FC.up,m:.25+.12*sin(u*22)}:e>0?blink(e>=b0*.86?FC.cute:{...FC.look,ly:-.9},u):FC.cute;
   vB(g,v,q);if(e>.004){fill(g,v,q,sy,run_?9:5,u,GC)}
   if(st=='go'||st=='in')R.band(g,q);
   vB(g,A,qa);if(lf>.03)fill(g,A,qa,surf(A,qa,lf*.9),6,u,GC);
   const y1=e>.004?sy-zIn(v,lev)*20:q.y-40;
   if(run_||cut<.13&&st!='ok'){const q0=loc(qa,A.rx,-A.H*.8),q1=loc(qa,A.rx-A.rim+wd*.42/sA,-A.H*.985),tp=LY+64,k=clamp(run/.07,0,1),ye=run_?lerp(tp,y1+30,k):y1+30,ys=run_?0:lerp(tp,y1,ei(cut/.13)),pts=run_?[q0,q1,[lerp(q1[0],540,.7),q1[1]+22],[540,LY+30],...fallP(540,tp,ye,u,12)]:fallP(540,ys,ye,u,8);g.save();mouth(g,v,q);if(ye-tp>10||!run_)flow(g,pts,wd,GC,u);g.restore()}
   if(st!='ok'&&e>.004){const z=zIn(v,lev);g.save();if(st!='over')mouth(g,v,q);const w=st=='over'?wob(t,20,5):0;hs(g,GC,q.x+v.cx(lev)+sin(u*2)*4,sy-z*20,z*(run_?1.03:1)+w*.2,z*(run_?.97:1)-w*.2,sin(u*2)*.03,st=='over'?FC.shock:F);g.restore()}
   vF(g,v,q);if(st=='ok'){const k=bk(t/.2);popOut(g,v,q,GC,k,FC.joy,u,{j:wob(t,17,4)})}
   vF(g,A,qa);const h=loc(qa,A.cx(.45)+A.w(.45)*.96,-A.H*.45);arm(g,h[0],h[1]);
   if(sp<.4&&lf>.05){const z=1.75*(1-sp*1.6),p=loc(qa,A.rx-30,-A.H-40);hs(g,GC,p[0],p[1],z,z,-.25,blink({...FC.look,lx:-.4},u,3.1))}}};
 R.next();return R}
// ---------- 2. drop: tap, he falls into what rides by ----------
function mkDrop(d){const P=[['cup',.95],['fishbowl',.72],['hat',.52],['jar',.72],['pumpkin',.75],['sundae',.62],['jug',.72],['bucket',.52]].map(a=>[VS[VI[a[0]]],a[1]]),N=VS[VI.milk],B=FL-46,sp=lerp(300,400,d),gap=lerp(430,470,d),IT=[],BL=[],order=shuf(P);let cool=0,kick=0,dist=0,mx_=0;
 for(let i=0;i<Math.ceil((sp*10)/gap)+4;i++){const p=order[i%order.length];IT.push({v:p[0],s:p[1],x:640+i*gap+(i>1?(rnd()-.5)*90:0),e:0,w:9,F:null});pics(p[0])}
 const R={id:'drop',word:'DROP!',hint:'tap',target:d>.6?5:4,n:0,
  press(){if(cool>0)return;cool=.26;kick=0;BL.push({y:705,vy:760,x:540,c:GC});SFX('drop',1.1,.6);SFX('eep',1.2+rnd()*.3,.35)},release(){},
  step(dt){cool-=dt;kick+=dt;dist+=sp*dt;for(const a of IT){a.x-=sp*dt;a.w+=dt;if(a.e>0&&a.e<.82)a.e=Math.min(.82,a.e+dt*5)}
   for(const b of BL){if(b.dead!==undefined){b.dead+=dt;b.x-=sp*dt;continue}const y0=b.y;b.vy+=3400*dt;b.y+=b.vy*dt;for(const a of IT){const r=a.v.rim*a.s,ty=B-(a.v.lift+a.v.H)*a.s,tx=a.x+a.v.rx*a.s;if(y0-30<ty&&b.y>=ty-30&&Math.abs(tx-b.x)<r+26){if(a.e>0){b.vy=-900;b.bx=1;b.dead=0;b.sp=1;splash(b.x,ty-30,GC,5,600);SFX('boing',1.4,.5);say('FULL',b.x,ty-120,'#fff',60)}else{b.gone=1;a.e=.1;a.w=0;SFX('plop',1+rnd()*.2,.9);SFX('mrrp',1.1+rnd()*.3,.6);splash(tx,ty,GC,5,560);HIT(R,tx,ty-180,Math.abs(tx-b.x)<r*.3?20:10,Math.abs(tx-b.x)<r*.3?'PURRFECT':0)}break}}
    if(!b.gone&&b.dead===undefined&&b.y>B-20){b.dead=0;b.y=B;splash(b.x,B-20,GC,8,700);SFX('splash',1.5,.45);SFX('meow3',1.5,.4)}}
   for(let i=BL.length-1;i>=0;i--)if(BL[i].gone||BL[i].dead>1.6)BL.splice(i,1)},
  bot(){if(cool>0||BL.length)return;for(const a of IT){if(a.e>0)continue;const ty=B-(a.v.lift+a.v.H)*a.s,h=ty-735,T_=(-760+Math.sqrt(760*760+2*3400*h))/3400;if(Math.abs(a.x+a.v.rx*a.s-sp*T_-540)<a.v.rim*a.s*.75&&rnd()<.35){G_press();G_release();return}}},
  draw(g,u){// belt
   g.fillStyle=INK;g.fillRect(V.SL-900,B-12,V.SR-V.SL+1800,84);g.fillStyle='#7a5ce0';g.fillRect(V.SL-900,B,V.SR-V.SL+1800,24);g.fillStyle='#5c42bd';g.fillRect(V.SL-900,B+24,V.SR-V.SL+1800,36);g.fillStyle='#a58cf5';const m=dist%110;for(let x=Math.floor((V.SL-300)/110)*110;x<V.SR+400;x+=110)g.fillRect(x-m,B,46,24);for(let x=Math.floor((V.SL-300)/150)*150;x<V.SR+300;x+=150){dot(g,x+40,B+44,15,INK);dot(g,x+40,B+44,8,'#ffd23e')}
   g.save();g.globalAlpha=.55;g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.setLineDash([2,34]);g.lineDashOffset=-u*60;g.beginPath();g.moveTo(540,760);g.lineTo(540,B-30);g.stroke();g.restore();
   for(const a of IT)if(a.x>V.SL-330&&a.x<V.SR+330){const j=wob(a.w,18,5),q={x:a.x,y:B-a.v.lift*a.s-a.v.H*a.s*0,s:a.s,kx:1+j*.09,ky:1-j*.12},done=a.e>0;vB(g,a.v,q);if(done){fill(g,a.v,q,topOf(a.v,q,a.e),6,u+a.s,GC);vF(g,a.v,q);popOut(g,a.v,q,GC,bk(a.w/.22),{...FC.joy},u+a.x*0,{Z:2.1,j,paws:0})}else{vF(g,a.v,q);const k=1+.1*sin(u*8+a.x*0),yy=q.y-a.v.H*a.s-54;at(g,a.x+a.v.rx*a.s,yy-8*k,k,k,0,g=>sh(g,pg(-26,-26,26,-26,0,14),'#ffd23e',{s:4,w:9}))}}
   for(const b of BL){if(b.dead!==undefined&&!b.sp){const k=eo(b.dead/.12);g.save();g.translate(b.x,B-2);sh(g,svgP('M-120 0 Q-126 -34 -70 -38 Q-30 -62 10 -44 Q70 -60 92 -30 Q130 -24 118 0Z'),GC.b,{s:8,w:10,ink:furInk(GC)});g.restore();hs(g,GC,b.x,B-38,1.5,lerp(1.5,.85,k),0,FC.sq)}else if(b.sp){b.y+=b.vy/60;b.vy+=60;blob(g,GC,b.x+b.dead*260,b.y,1.5,0,FC.shock,b.dead*8)}else blob(g,GC,b.x,b.y,1.6,b.vy,FC.fall)}
   const s=.62,j=wob(kick,20,6),q={x:540,y:300,a:PI,s,kx:1+j*.05,ky:1-j*.08};arm(g,540+76,430);vB(g,N,q);fill(g,N,q,430+clamp(R.t0||0,0,10)*16,5,u,GC);hs(g,GC,540,590+j*20,1.05,1.05*(1+j*.2),0,cool>0?FC.up:blink(FC.look,u));vF(g,N,q);g.save();garm(g,V.SR+130,400,616,430,{by:-40,z:4.6,r:-.2,w:74});g.restore()}};
 return R}
// ---------- 3. sort: two cats got mixed. tap turns the ramp ----------
function mkSort(d){const iv=lerp(.78,.62,d),n=Math.floor((9.1-.2)/iv)+1,seq=[],D=VS[VI.fishbowl],s=.78,rx=[238,842],e=[0,0],w=[9,9],mad=[9,9],Q=[];for(let i=0;i<n;i++)seq.push(i%2);let sq=shuf(seq);for(let k=0;k<30;k++){let bad=0,r=1;for(let i=1;i<n;i++){r=sq[i]==sq[i-1]?r+1:1;if(r>3)bad=1}if(!bad)break;sq=shuf(seq)}
 let dir=-1,a=-1,i=0,T0=.15,time=0;pics(D);const RY=B=>FL-D.H*s;
 const R={id:'sort',word:'UNMIX!',hint:'tap',target:Math.max(Math.ceil(n/2)+1,Math.round(n*.64)),n:0,
  press(){dir=-dir;SFX('tick',1.5,.7);SFX('whoosh',1.8,.25)},release(){},
  step(dt){time+=dt;a+=(dir-a)*Math.min(1,dt*26);w[0]+=dt;w[1]+=dt;mad[0]+=dt;mad[1]+=dt;while(i<n&&time>T0+i*iv){Q.push({c:sq[i],t:0,dir:0});i++}
   for(const b of Q){b.t+=dt;if(!b.dir&&b.t>.2){b.dir=dir;SFX('tap',1,.5)}if(b.t>=.72&&!b.done){b.done=1;const k=b.dir<0?0:1,x=rx[k],y=RY();SFX('plop',.95+rnd()*.3,.7);if(k==b.c){e[k]=Math.min(.92,e[k]+1/(n*.56));w[k]=0;splash(x,y,b.c?BLUE:GC,4,500);HIT(R,x,y-150,10)}else{mad[k]=0;splash(x,y,b.c?BLUE:GC,8,800);SFX('meow2',1.4,.5);say('MIXED!',x,y-150,'#ff8f9e',62);SH(8)}}}while(Q.length&&Q[0].done)Q.shift()},
  bot(){const b=Q.find(b=>!b.dir&&b.t>.03);if(b){const want=b.c?1:-1;if(want!=dir&&!b.seen){b.seen=1;if(rnd()<.92){G_press();G_release()}}}},
  draw(g,u){const c=[GC,BLUE];// glass pipe with who is next
   const px=540,pw_=84;g.fillStyle='#ffffff55';g.fill(rr(px-pw_,330,pw_*2,420,30));g.save();g.beginPath();g.rect(px-pw_,330,pw_*2,440);g.clip();for(let k=i+3;k>=i;k--)if(k<n){const u1=clamp((T0+k*iv-time)/iv,0,9),y=700-u1*150;hs(g,c[sq[k]],px+sin(u*6+k)*4,y,1.12,1.12,sin(u*5+k*2)*.12,blink({...FC.look,lx:(k%3)-1},u+k*.7))}g.restore();
   g.lineWidth=15;g.strokeStyle=GLI;const p=svgP(`M${px-pw_} 330 L${px-pw_} 740 M${px+pw_} 330 L${px+pw_} 740`);g.lineCap='round';g.stroke(p);g.lineWidth=6;g.strokeStyle='#e9fbff';g.stroke(p);sh(g,rr(px-pw_-22,722,pw_*2+44,40,18),'#ff8fb4',{s:7,w:12});
   for(const k of[0,1]){const j=wob(w[k],18,5),m=wob(mad[k],30,4),q={x:rx[k]+m*16,y:FL,s,kx:1+j*.07,ky:1-j*.1},E=e[k];shadow(g,rx[k],180);const zc=c[k];if(E>0){vB(g,D,q);fill(g,D,q,topOf(D,q,E),6,u+k,zc);const lev=D.level(E),z=Math.min(2.7,zIn(D,Math.max(.25,lev),s));g.save();mouth(g,D,q);hs(g,zc,q.x,topOf(D,q,E)-z*14,z,z,0,mad[k]<.7?FC.shock:w[k]<.5?FC.joy:blink(k?{...FC.cute,lx:-.6}:{...FC.cute,lx:.6},u));g.restore();vF(g,D,q)}else{vB(g,D,q);g.save();g.globalAlpha=.45;hs(g,zc,q.x,FL-150,2.2,2.2,0,FC.cute);g.restore();vF(g,D,q)}
    sh(g,rr(rx[k]-120,FL-30,240,46,20),k?'#3f86ea':'#ff8a1e',{s:7,w:12})}
   // ramp
   const an=a*-.52;g.save();g.translate(540,960);g.rotate(an);sh(g,rr(-215,-20,430,40,20),'#ffd23e',{s:9,w:13,in:g=>{g.fillStyle='#ff9f3e';for(let x=-200;x<220;x+=86)g.fillRect(x,-20,34,40)}});g.restore();sh(g,el(540,960,30,30),'#ff6f61',{s:6,w:12});
   for(const b of Q){const D_=b.dir||dir;let x=540,y,r=0,F=FC.fall;if(b.t<.2)y=lerp(750,885,ei(b.t/.2)*.6+b.t/.2*.4);else if(b.t<.4){const k=(b.t-.2)/.2;x=540+D_*k*190;y=lerp(885,985,k);r=D_*k*.7;F=FC.up}else{const k=(b.t-.4)/.32;x=lerp(540+D_*190,D_<0?rx[0]:rx[1],k);y=985-sin(k*PI)*60+(RY()-20-985)*k*k;r=D_*(.7+k*2)}hs(g,c[b.c],x,y,1.25,1.25,r,F)}}};
 return R}
// ---------- 4. plug: tap the holes, keep him above the line ----------
function mkPlug(d){const v=VS[VI.box],s=1.62,q={x:540,y:FL-14*1.62,s},iv=lerp(.92,.74,d),line=.5,leak=lerp(.05,.06,d);pics(v);let e=.96,H=[],t=0,nx=.25,sad=9,cnt=0;const X_=h=>q.x+h.x,Y_=h=>q.y+h.y;
 const R={id:'plug',word:'PLUG!',hint:'point',target:0,n:0,ok:()=>v.level(e)>=line,meter:()=>v.level(e)>=line,
  press(x,y,key){let b=null,m=key?1e9:165;for(const h of H)if(h.p<0){const k=key?-h.t:Math.hypot(X_(h)-x,Y_(h)-y);if(k<m){m=k;b=h}}if(!b){SFX('tap',.8,.4);return}b.p=0;e=Math.min(.96,e+.012);cnt++;ADD(5);say('+5',X_(b),Y_(b)-70,'#fff',64);SFX('plop',1.25,.9);SFX('pop',1.4,.5);ring(X_(b),Y_(b),.5);AU.pour(H.some(h=>h.p<0))},release(){},off(){AU.pour(false)},
  step(dt){t+=dt;sad+=dt;nx-=dt;if(nx<=0&&t<9.3){nx=iv*(.85+rnd()*.3);let b=null,bm=-1;for(let i=0;i<14;i++){const c={x:(rnd()-.5)*560,y:-120-rnd()*(v.H*s*v.level(e)-250)};const m=Math.min(...H.map(h=>Math.hypot(h.x-c.x,h.y-c.y)),400);if(m>bm){bm=m;b=c}}H.push({...b,y:Math.min(b.y,-110),t:0,p:-1});SFX('pop',.7,.6);SFX('eep',1.3,.35);splash(q.x+b.x,q.y+b.y,GC,4,500)}
   let op=0;for(const h of H){h.t+=dt;if(h.p>=0)h.p+=dt;else if(-h.y<v.H*s*v.level(e))op++}e=Math.max(0,e-op*leak*dt);H=H.filter(h=>h.p<1.7);AU.pour(op>0)},
  bot(){const h=H.find(h=>h.p<0&&h.t>.38);if(h&&rnd()<.2){const p=G_unmap(X_(h)+(rnd()-.5)*90,Y_(h)+(rnd()-.5)*90);G_press(p[0],p[1]);G_release()}},
  draw(g,u){const op=H.filter(h=>h.p<0).length,lev=v.level(e),bad=lev<line,W2=v.w(.5)*s;shadow(g,540,W2);catIn(g,v,q,e,GC,op>1?{...FC.shock,ly:.6}:op?{...FC.worry,ly:.8}:blink(FC.calm,u),u,{amp:op?9:5});
   const y=q.y-v.H*s*line;g.save();g.strokeStyle=INK;g.lineWidth=17;g.setLineDash([34,24]);g.lineCap='round';g.beginPath();g.moveTo(q.x-W2+14,y);g.lineTo(q.x+W2-14,y);g.stroke();g.strokeStyle=bad&&u%.4<.2?'#ff5f6e':'#ffd23e';g.lineWidth=9;g.stroke();g.restore();for(const a of[-1,1])at(g,q.x+a*(W2+16),y,a,1,0,g=>sh(g,pg(0,0,50,-36,50,36),bad?'#ff5f6e':'#ffd23e',{s:5,w:11}));
   for(const h of H)if(h.p<0){const x=X_(h),yy=Y_(h),k=bk(h.t/.15),z=(1+.07*sin(u*16+h.x))*k,full=-h.y<v.H*s*lev;if(full){strand(g,[[x,yy+20],[x+sin(u*9+h.x)*6,lerp(yy,FL+30,.5)],[x,FL+36]],46*k,GC);g.save();g.translate(x,FL+44);g.scale(1+.06*sin(u*12),1);sh(g,el(0,0,84*k,20*k),GC.b,{s:4,w:9,ink:furInk(GC)});g.restore()}else{g.fillStyle=INK;g.fill(el(x,yy,30,30))}if(full)hs(g,GC,x,yy,1.02*z,1.02*z,sin(u*14+h.x)*.1,FC.fall)
     g.save();g.globalAlpha=.5+.5*sin(u*12);g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(x,yy,84+6*sin(u*12),0,TAU);g.stroke();g.restore()}else{const k=h.p<1.4?bk(h.p/.14):1-ei((h.p-1.4)/.3);pad(g,X_(h),Y_(h),58*k+.1,SMK,h.x*.001)}}};
 return R}
// ---------- 5. fish: move, eat, get fat. clocks wake him up ----------
function mkFish(d,o={}){const gold=o.gold,v=VS[VI.bucket],s=.62,L=[],iv=gold?.3:lerp(.5,.42,d);pics(v);let x=540,tx=540,key=0,vx=0,eat=0,stun=9,t=0,nx=.1,lx=540,j=9,near=0,k_=0;const base=()=>FL-v.H*s,bodyH=()=>lerp(60,190,Math.min(1,eat/14)),bodyW=()=>lerp(170,285,Math.min(1,eat/14)),HY=()=>base()-bodyH()-3.1*20;
 const R={id:'fish',word:gold?'FEAST!':'EAT!',hint:'drag',target:gold?1:9,n:0,
  press(px,py,k){if(k){key=key==1?-1:key==-1?1:x>540?-1:1}else{key=0;tx=px}},release(){},move(px){key=0;tx=px},keys(a){if(a){key=0;tx=x+a*260;k_=a}else if(k_){tx=x;k_=0}},
  step(dt){t+=dt;stun+=dt;j+=dt;nx-=dt;if(k_)tx=x+k_*260;if(key){tx=x+key*200;if(x>V_R-10&&key>0)key=-1;if(x<V_L+10&&key<0)key=1}const m=stun<.55?0:key||k_?1080:2700,dx=clamp(tx,V_L,V_R)-x,mv=clamp(dx*14*dt,-m*dt,m*dt);x+=mv;vx=lerp(vx,mv/dt,.25);
   if(nx<=0&&t<9.35){nx=iv*(.9+rnd()*.2);const bad=!gold&&L.n>2&&rnd()<.3&&!R.lb;R.lb=bad;lx=clamp(lx+(rnd()<.5?-1:1)*(120+rnd()*(bad?330:300)),130,950);if(lx<=130||lx>=950)lx=clamp(1080-lx+(rnd()-.5)*300,150,930);L.push({x:lx,y:330,vy:lerp(560,680,d)+rnd()*90,b:bad,c:gold?4:ri(0,3),r:rnd()*6,vr:(rnd()-.5)*5,g:!bad&&!gold&&rnd()<.12});L.n=(L.n||0)+1}
   near=0;const hy=HY();for(const f of L){f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.dead)continue;const dy=f.y-hy;if(!f.b&&Math.abs(f.x-x)<230&&dy>-330&&dy<40)near=Math.max(near,1-Math.abs(dy+60)/330);if(dy>-62&&dy<110&&Math.abs(f.x-x)<134+bodyW()*.09){f.dead=1;if(f.b){if(stun>.55){stun=0;SFX('bell',.8,.9);SFX('meow1',1.4,.7);say('RING!',x,hy-150,'#ff8f9e',84);SH(16);splash(x,hy,GC,6,700)}}else{eat++;j=0;SFX('gulp',1+rnd()*.4,.9);const p=gold||f.g?20:10;HIT(R,x,hy-170,p,f.g?'GOLD FISH':0)}}else if(f.y>FL-10){f.dead=1;f.miss=1;if(!f.b)SFX('tap',.7,.4);splash(f.x,FL,f.b?GHOST:BLUE,3,300)}}for(let i=L.length-1;i>=0;i--)if(L[i].dead)L.splice(i,1)},
  bot(){const hy=HY();let b=null,m=1e9;for(const f of L){if(f.b||f.y>hy)continue;const T_=(hy-f.y)/f.vy;if(Math.abs(f.x-x)/2300<T_+.05&&T_<m){m=T_;b=f}}if(b){const c=L.find(f=>f.b&&Math.abs(f.x-b.x)<170&&f.y>hy-420&&f.y<hy+110);tx=c?(c.x>540?c.x-330:c.x+330):b.x+(rnd()-.5)*40}},
  draw(g,u){const w=wob(j,18,4.5),lean=clamp(vx/2600,-.3,.3)*.5,q={x,y:FL,s,a:0},bh=bodyH()*(1-w*.14),bw=bodyW()*(1+w*.1),hy=base()-bh-3.1*20+w*14;for(const f of L){g.save();g.globalAlpha=.2;g.fillStyle='#2a0a48';g.beginPath();g.ellipse(f.x,FL+14,lerp(20,62,seg(f.y,300,FL)),12,0,0,TAU);g.fill();g.restore()}
   shadow(g,x,190);vB(g,v,q);fill(g,v,q,topOf(v,q,.9),4,u,GC);vF(g,v,q);muffin(g,GC,x,base(),v.rim*s*.95,bw,bh,{lip:22,pd:lerp(80,120,eat/14),pz:4,py:-4});
   const F=stun<.55?FC.shock:near>.05?{open:1.15,pu:.75,ly:-.9,m:.2+near*.75}:j<.35?FC.joy:blink({...FC.cute,ly:-.8,lx:clamp(vx/900,-1,1)},u);hs(g,GC,x+lean*180+(stun<.5?sin(u*70)*9:0),hy,3.1*(1+w*.08),3.1*(1-w*.1),lean,F);
   for(const f of L)f.b?aclock(g,f.x+sin(u*50)*3,f.y,1.25,sin(u*40)*.12):fish(g,f.g?4:f.c,f.x,f.y,1.25,Math.sin(f.r)*.5-.9)}};
 const V_L=150,V_R=930;return R}
// ---------- 6. squeeze: tap fast ----------
function mkSqueeze(d){const L=shuf(V_('milk','bulb','tube','heart','snowman','flask','cactus')),nd=lerp(8,9.5,d);let i=-1,v,p=0,st,t=0,j=9,side=1,ps=0,fly=null;
 const R={id:'squeeze',live:1,word:'SQUEEZE!',hint:'mash',target:3,n:0,
  next(){v=L[++i%L.length];pics(v);p=0;ps=0;st='in';t=0;j=9},
  press(){if(st!='go'){return}p+=1/nd;j=0;side=-side;SFX('creak',1.3+p*.9,.35);SFX('gulp',.8+p*.7,.6);splash(540,FL-v.lift-v.H,GC,1,500);if(p>=1){st='pop';t=0;fly={t:0};const y=FL-v.lift-v.H;SFX('pop',.7,1);SFX('boing',.8,.7);SFX('meow1',1.35,.6);SH(20);splash(540,y,GC,12,1200);ring(540,y-120,1.4);HIT(R,540,y-260,15)}},release(){},
  step(dt){t+=dt;j+=dt;ps+=(p-ps)*Math.min(1,dt*18);if(st=='in'&&t>.3){st='go';t=0}else if(st=='go')p=Math.max(0,p-dt*.1);else if(st=='pop'&&t>.42)R.next();if(fly&&(fly.t+=dt)>.8)fly=null},
  bot(){if(rnd()<.105){G_press();G_release()}},
  draw(g,u){const w=st=='go'?Math.exp(-j*9):0,xi=st=='in'?eo(t/.3):1,q={x:540-v.rx+(1-xi)*(V.SR+100),y:FL-v.lift,kx:1-w*.13,ky:1+w*.05},o=st=='pop',mw=v.w(.38)*(1-w*.13)+v.cx(.38);q.x+=v.rx*w*.13;shadow(g,q.x+v.rx,v.w(.1)+30);const Y=q.y-v.H*q.ky;
   if(!o){catIn(g,v,q,lerp(.93,.5,ps),GC,FC.sq,u,{head:0});for(const s of[-1,1]){const lv=.36;pad(g,q.x+v.cx(lv)+s*v.w(lv)*.42,q.y-v.H*lv,Math.min(50,v.w(lv)*.3),GC,s*.25)}
    const Z=lerp(1.25,3.5,ps),k=ps,rx=q.x+v.rx;if(k>.02)muffin(g,GC,rx,Y,v.rim*.95,lerp(v.rim*.95,240,k),lerp(20,210,k)*(1-w*.12),{lip:lerp(4,34,k),pd:lerp(50,110,k),pz:lerp(1.8,4.6,k),py:-6});hs(g,GC,rx+sin(u*50)*w*10,Y-lerp(10,205,k)-Z*16-w*22,Z*(1+w*.05),Z*(1-w*.06),sin(u*3)*.03,w>.25?FC.sq:p>.65?FC.shock:p>.05?FC.worry:blink({...FC.sad},u))}
   else{vB(g,v,q);vF(g,v,q)}
   if(st=='go'){const x0=q.x+v.cx(.38)-v.w(.38)*q.kx,x1=q.x+v.cx(.38)+v.w(.38)*q.kx,y=q.y-v.H*.38,out=70*(1-w);armL(g,x0-20-out,y);arm(g,x1+20+out,y);
    // how far he is out
    const by=FL+92,bw=520;g.fillStyle=INK;g.fill(rr(540-bw/2-12,by-34,bw+24,68,34));g.fillStyle='#ffffff33';g.fill(rr(540-bw/2,by-22,bw,44,22));if(ps>.04){g.fillStyle=p>.7?'#ff7a4a':'#ffd23e';g.fill(rr(540-bw/2,by-22,Math.max(44,bw*Math.min(1,ps)),44,22))}}
   if(fly){const k=fly.t/.8,y0=FL-700,hy=y0-ei(k*1.3)*1900-60,by=k<.3?y0+300:lerp(y0+300,-900,ei((k-.3)/.6));if(by>V.ST-200)flow(g,fallP(540,Math.max(hy,V.ST-300),Math.max(by,hy+40),u,16),150,GC,-u,900);hs(g,GC,540,hy,3.6,4,sin(u*20)*.05,FC.joy)}}};
 R.next();return R}
// ---------- 7. melt: hold = puddle under the door, let go = tall for the fish ----------
function mkMelt(d){const sp=lerp(560,680,d),CX=330,IT=[],top=1120;let hold=false,m=0,x=780,last='',dist=0,bonk=9,eat=9,k=0;while(x<sp*10+600){const w=last=='f'||last==''?'w':(rnd()<.62?'f':'w');const T_=k==0?'f':k==1?'w':w;IT.push({k:T_,x:x,c:ri(0,3),f:9});last=T_;x+=T_=='w'?lerp(470,500,d):lerp(440,470,d);k++}
 const nf=IT.filter(a=>a.k=='f'&&a.x<CX+sp*9.8).length;
 const R={id:'melt',word:'MELT!',hint:'hold',target:Math.max(4,Math.round(nf*.62)),n:0,
  press(){hold=true;SFX('splash',1.7,.3);SFX('mrrp',.8,.4)},release(){if(hold)SFX('boing',1.3,.4);hold=false},off(){},
  step(dt){bonk+=dt;eat+=dt;dist+=sp*dt;const to=hold||bonk<.4?1:0;m=clamp(m+(to>m?1:-1)*dt/(to>m?.09:.13),0,1);if(Math.abs(to-m)<.02)m=to;for(const a of IT){a.x-=sp*dt;a.f+=dt;if(a.done)continue;if(a.k=='f'){if(Math.abs(a.x-CX)<92&&m<.4){a.done=1;eat=0;SFX('gulp',1.1+rnd()*.3,.9);HIT(R,CX+30,FL-640,10)}else if(a.x<CX-110)a.done=2}else if(a.x-60<CX+90){a.done=1;a.f=0;if(m<.55){bonk=0;a.bonk=1;SFX('clack',.6,1);SFX('meow2',1.3,.7);SH(24);splash(CX+80,FL-380,GC,10,900);if(R.n>0){R.n--;a.lost=0;say('OUCH! -1',CX+120,FL-700,'#ff8f9e',74)}else say('OUCH!',CX+120,FL-700,'#ff8f9e',74)}else{SFX('whoosh',1.5,.35);ADD(5);say('+5',CX+40,FL-300,'#fff',60)}}}},
  bot(){let want=false;for(const a of IT)if(a.k=='w'&&a.x-60<CX+90+sp*.17&&a.x+60>CX-110)want=true;if(want&&!hold)G_press();else if(!want&&hold)G_release()},
  draw(g,u){// floor marks, so that he runs
   g.fillStyle='#ffffff40';for(let i=Math.floor((V.SL-300)/300);i<(V.SR+600)/300;i++)g.fillRect(i*300-dist%300,FL+44,130,18);
   const wall=(a,front)=>{const x=a.x+(a.bonk?wob(a.f,40,6)*14:0);if(x<V.SL-300||x>V.SR+300)return;const op=clamp((CX+230-a.x)/200,0,1)*clamp((a.x-CX+330)/160,0,1);if(!front){g.fillStyle='#1c0f33';g.fillRect(x-60,FL-215,120,215)}else{const p=rr(x-68,top-760,136,FL-215-top+760,16);sh(g,p,'#e2935a',{s:12,w:14,in:g=>{g.fillStyle='#c97543';for(let y=top-700;y<FL-240;y+=150){g.fillRect(x-68,y,136,12);g.fillRect(x+(y/150%2<1?-14:26),y,12,150)}}});for(const s of[-1,1])sh(g,rr(x+s*62-16,FL-232,32,240,10),'#ffd23e',{s:5,w:11});sh(g,rr(x-92,FL-250,184,44,16),'#ffd23e',{s:7,w:12});
      g.save();g.translate(x,FL-206);g.transform(1,0,-op*.9,1-op*.62,0,0);sh(g,rr(-44,0,88,176,14),'#ff6f61',{s:6,w:10});g.translate(0,84);g.scale(1.9,1.9);g.fillStyle='#fff6e4';g.beginPath();g.ellipse(0,8,11,9,0,0,TAU);g.fill();for(const[a1,b]of[[-13,-3],[-5,-10],[5,-10],[13,-3]]){g.beginPath();g.arc(a1,b,4.4,0,TAU);g.fill()}g.restore()}};
   for(const a of IT)if(a.k=='w')wall(a,0);
   // him: tall or a puddle
   const run=sin(u*22),k=ez(m),w=lerp(150,250,k),h=lerp(400,96,k)*(1+(1-k)*.025*run),z=lerp(3.2,2.05,k),e=wob(eat,18,5),b=bonk<.5;shadow(g,CX,lerp(170,300,k));
   if(k<.96)tl(g,[CX-w*.55,FL-60],GC,u*.6,-1,lerp(1,.1,k));lump(g,CX,FL+6,w*(1+e*.1),h*(1-e*.06),GC,{paws:0});if(k<.6)for(const s of[-1,1])pw(g,GC,CX+s*62+run*s*26,FL-4-Math.max(0,run*s)*22,4.6);
   hs(g,GC,CX+lerp(20,50,k)+(b?sin(u*60)*8:0),FL-lerp(h+20,74,k)+(b?20:0),z*(1+e*.07),z*lerp(1,.8,k)*(1-e*.08),run*.025,b?FC.sq:k>.5?{happy:1,m:.1}:eat<.3?FC.joy:{open:1.15,pu:.7,lx:.9,ly:-.1,m:.35});
   for(const a of IT)if(a.k=='w')wall(a,1);else if(!a.done||a.done==2)if(a.x<V.SR+200&&a.x>V.SL-200)fish(g,a.c,a.x,FL-430+sin(u*5+a.x*0)*10,1.35,sin(u*7)*.12)}};
 return R}
// ---------- 9. stop at ten: the clock hides, he runs through the glass, you feel the time ----------
const HGH=430,hgp=[[0,26],[.06,34],[.2,110],[.42,205],[.66,236],[.88,232],[1,214]];
addV({id:'hgu',n:'UPPER',H:HGH,rim:214,path:sym(HGH,214,hgp),belly:.6});addV({id:'hgl',n:'LOWER',H:HGH,rim:26,path:sym(HGH,26,hgp.map(a=>[1-a[0],a[1]]).reverse()),belly:.35});
function mkTen(){const U=VS[VI.hgu],D=VS[VI.hgl];pics(U);pics(D);let t=0,at_=null,cl=0,op=0;const K=shuf(KIT).slice(0,5),W=shuf(['8!','3?','10!','12?','7!','6?']);
 const R={id:'ten',word:'STOP AT 10!',hint:'tap',target:0,n:0,free:1,get at(){return at_},get closed(){return cl},
  ok:()=>at_!==null&&Math.abs(at_-10)<=1,finished:()=>at_!==null,
  press(){if(at_!==null||t<3.4)return;at_=Math.round(t*100)/100;R.res()},release(){},
  res(){const er=Math.abs(at_-10),p=Math.max(0,Math.round(100-er*60));ADD(p);if(er<=1){SFX('bell',1.2,1);SFX('mrrp',1.1,.8);love(540,700,5)}else{SFX('meow2',.9,.8)}SFX('whoosh',.8,.6);if(er<=.15){ring(540,900,2.2,'#ffd23e')}},
  step(dt){t+=dt;if(at_===null){if(t>2.7&&cl==0)SFX('whoosh',.7,.7);if(t>2.7)cl=Math.min(1,cl+dt/.6);if(t>=13){at_=13;R.res()}for(let i=0;i<5;i++)if(Math.abs(t-(4+i*1.15))<dt*.5)SFX('meow3',1.5+i*.08,.4)}else{op+=dt;cl=1-eo(op/.5)}},
  bot(){if(R.bt===undefined)R.bt=10+(rnd()-.5)*1.7;if(at_===null&&t>=R.bt){G_press();G_release()}},
  draw(g,u){const T_=Math.min(10,at_===null?t:Math.min(at_,10)),e=1-T_/10,yl=FL-60,qd={x:540,y:yl},qu={x:540,y:yl-HGH},c=GC;shadow(g,540,300);
   for(const s of[-1,1]){sh(g,rr(540+s*292-19,yl-HGH*2-10,38,HGH*2+20,14),'#e29a5c',{s:8,w:12})}sh(g,rr(196,yl-6,688,62,24),'#ff6f61',{s:12,w:14});sh(g,rr(196,yl-HGH*2-56,688,62,24),'#ff6f61',{s:12,w:14});
   vB(g,D,qd);if(e<1){fill(g,D,qd,topOf(D,qd,1-e),5,u,c)}vB(g,U,qu);if(e>.01)fill(g,U,qu,topOf(U,qu,e*.93),5,u,c);const ly=topOf(D,qd,1-e);if(at_===null||at_<10)if(e>.01)flow(g,fallP(540,qu.y-34,Math.max(ly,qu.y+40),u,3),32,c,u);
   const lu=U.level(e*.93),zu=zIn(U,lu),ld=D.level(1-e),fh=Math.min(ld,.44),zd=Math.min(2.9,zIn(D,fh));if(e>.14){g.save();mouth(g,U,qu);hs(g,c,540,topOf(U,qu,e*.93)-zu*16,zu,zu,sin(u*2)*.03,at_!==null?(R.ok()?FC.joy:FC.sad):T_<1?FC.shock:blink({...FC.look},u));g.restore()}
   if(1-e>.2){g.save();mouth(g,D,qd);g.save();g.translate(0,0);hs(g,c,540,yl-HGH*fh+zd*8,zd*.9,zd*.9,0,at_!==null?(R.ok()?FC.joy:FC.sad):{open:0,m:.05});g.restore();g.restore()}vF(g,D,qd);vF(g,U,qu)},
  curtain(g,u){// curtain, drawn over the world
   if(cl>0){const m=spr('curtain',0,0,760,2700,V.s,g=>{const n=9,w=760/n;for(let i=0;i<n;i++){const q=g.createLinearGradient(i*w,0,i*w+w,0);q.addColorStop(0,'#a81f4c');q.addColorStop(.35,'#f0486e');q.addColorStop(.65,'#e23a63');q.addColorStop(1,'#8f1a46');g.fillStyle=q;g.fillRect(i*w,0,w+1,2700)}g.fillStyle='#ffd23e';g.fillRect(724,0,24,2700);g.fillStyle=INK;g.fillRect(748,0,12,2700);g.fillRect(714,0,10,2700)});const k=ez(cl),half=540-V.SL,y=V.ST-60;for(const s of[-1,1]){g.save();g.translate(540,0);g.scale(s,1);const x=14-(half+40)*(1-k),h=V.SB-V.ST+120,f=m.width/760;for(let a=0,x1=x;x1>-half-20;a++){const w=a?714:760;g.drawImage(m,0,0,w*f,m.height,x1-w,y,w+1,h);x1-=w}g.restore()}
    if(at_===null&&cl>=1){for(let i=0;i<5;i++){const a=t-(4+i*1.15),p=bk(a/.25)*(1-ei((a-1.5)/.3));if(p>.03&&a<1.9){const s=i%2?1:-1,x=540+s*[250,300,180,270,220][i],y=[1230,1290,1350,1200,1340][i];hs(g,K[i],x,y+(1-p)*50,2.1*p,2.1*p,s*-.12+sin(t*7)*.06,{...FC.joy,m:.6});g.save();g.translate(x-s*20,y-205*p);g.rotate(sin(t*6+i)*.08);g.scale(p,p);sh(g,rr(-88,-62,176,124,30),'#fffaf0',{s:8,w:11});T(g,W[i],0,2,92,'#ff6f61',{ink:null});g.restore()}}
     const b=1+.05*sin(t*5);T(g,'STOP AT',540,640,110,'#fff',{max:900});T(g,'10.00',540,830,250,'#ffd23e',{k:b,max:960})}}
   if(at_!==null){const k=bk(op/.25);T(g,at_>=13?'ZZZ':at_.toFixed(2),540,430,270,R.ok()?'#ffd23e':'#ff9aa8',{k,max:980});const er=Math.abs(at_-10);T(g,er<=.15?'PURRFECT!':er<=1?'SO CLOSE!':at_>=13?'HE FELL ASLEEP':at_<10?'TOO EARLY':'TOO LATE',540,620,96,'#fff',{k:bk((op-.15)/.25),max:900})}}};
 return R}
