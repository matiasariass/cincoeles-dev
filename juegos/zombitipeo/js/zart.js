// ===================== ZOMBIS CUBO (pixel art, de costado, 16 cuadros de caminata) =====================
// Reemplaza el dibujo de los 14 zombis. Las estadísticas siguen en data.js sin cambios.
const ZNEW = (function(){
const W=48,H=46,S=8;
let seed=1;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toh=a=>'#'+a.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join('');
const L=(h,t)=>toh(hx(h).map(v=>v+(255-v)*t));const D=(h,t)=>toh(hx(h).map(v=>v*(1-t)));
let g;
const p=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// shaded block (side view): light top, darker bottom & back(right)
function block(x,y,w,h,c,o={}){
 r(x,y,w,h,c);r(x,y,w,o.top??2,L(c,.22));r(x,y+(o.top??2),1,h-(o.top??2),L(c,.1));
 r(x+w-(o.back??3),y+(o.top??2),o.back??3,h-(o.top??2),D(c,.2));r(x,y+h-1,w,1,D(c,.32));
 r(x+w-(o.back??3),y,1,o.top??2,L(c,.1));
 if(o.spots!==false)for(let i=0;i<(o.n??10);i++){const sx=x+1+(R()*(w-3)|0),sy=y+3+(R()*(h-4)|0);p(sx,sy,R()<.6?D(c,.15):L(c,.1));if(R()<.4)p(sx+1,sy,D(c,.12));}
}
function outline(ctx,col='#120d0c'){const im=ctx.getImageData(0,0,W,H),d=im.data,o=new Uint8ClampedArray(d);const a=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>0;
 const c=hx(col);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(a(x,y))continue;if(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)){const i=(y*W+x)*4;o[i]=c[0];o[i+1]=c[1];o[i+2]=c[2];o[i+3]=255;}}
 im.data.set(o);ctx.putImageData(im,0,0);}
// hand facing left: palm + 3 fingers
function hand(x,y,c){r(x+3,y,4,4,c);r(x+3,y,4,1,L(c,.2));r(x+6,y+1,1,3,D(c,.2));
 r(x,y,3,1,c);r(x,y+2,3,1,c);r(x+1,y+3,2,1,D(c,.1));r(x+4,y-1,2,1,L(c,.1));p(x,y,'#3a3424');p(x,y+2,'#3a3424');p(x+1,y+3,'#3a3424');}
function foot(x,y,c){r(x,y,7,3,c);r(x,y,7,1,L(c,.2));r(x,y+2,7,1,D(c,.3));r(x,y,1,3,L(c,.08));}
// face on left (front) side
function eye(x,y,o={}){if(o.red){r(x,y,3,3,'#3a0000');r(x,y+1,2,1,'#ff3a1a');p(x,y,'#b01010');p(x+1,y+1,'#ffb090');return}
 r(x-1,y-1,4,1,o.lid||'#2b331f');r(x,y,3,3,'#efe6c4');p(x+2,y+2,'#c8b88a');p(x,y+1,'#3a1008');p(x+1,y+1,'#3a1008');p(x+2,y,'#d07060');}
function mouth(x,y){r(x,y,4,2,'#1d0606');p(x+1,y,'#e2d8b0');p(x+3,y,'#e2d8b0');p(x+2,y+1,'#8f1d18');}
function blood(x,y){p(x,y,'#7a1010');p(x+1,y,'#5a0808');p(x,y+1,'#5a0808');}

function base(z,b){ // b: {x,y,w,h}
 const {x,y,w,h}=b;const sk=z.skin;
 // back hand & back foot first (darker)
 if(!z.noBackHand)hand(x-12,y+h-4,D(z.hand||sk,.25));
 foot(x+w-9,y+h,D(z.shoe||'#3b3633',.25));
 block(x,y,w,h,sk,{n:z.spots??12});
 if(z.body)z.body(b);
 if(!z.noFace){eye(x+2,y+(z.ey??5),{red:z.red,lid:D(sk,.45)});mouth(x,y+h-(z.my??6));
  if(!z.noWound){blood(x+w-8,y+4);r(x+w-10,y+h-8,2,2,'#5a0808');p(x+w-10,y+h-8,'#9a2020');}}
 if(z.face)z.face(b);
 foot(x+1,y+h,z.shoe||'#3b3633');
 if(z.top)z.top(b);
}
function frontHand(z,b){if(z.front)z.front(b);hand(b.x-(z.handOff??11),b.y+Math.floor(b.h*.38),z.hand||z.skin);}

const Z=[
 {n:'Caminante',skin:'#6f9152'},
 {n:'Bombero',skin:'#6f9152',shoe:'#1b1b1b',ey:6,my:9,
  body:b=>{const {x,y,w,h}=b;block(x,y+h-6,w,6,'#b38a4a',{spots:false});r(x,y+h-4,w,1,'#ffe25a');r(x,y+h-3,w,1,'#cfd3d6');},
  top:b=>{const {x,y,w}=b;r(x-3,y,w+5,2,'#8a1a12');r(x-3,y,w+5,1,'#c9271b');r(x+3,y-5,w-6,5,'#c9271b');r(x+3,y-5,w-6,1,'#ff6a50');r(x+5,y-6,w-10,1,'#c9271b');
   r(x+w-6,y-4,3,4,'#8a1a12');r(x+4,y-4,3,3,'#e9c14a');p(x+5,y-3,'#8a1a12');}},
 {n:'Piloto',skin:'#6f9152',ey:7,
  top:b=>{const {x,y,w}=b;r(x-1,y-3,w+2,8,'#e6e9ee');r(x-1,y-3,w+2,1,'#ffffff');r(x+w-5,y-2,5,7,'#a9afb8');r(x-1,y+1,w+2,2,'#d4141d');r(x+6,y-3,3,8,'#d4141d');
   r(x-2,y+5,8,2,'#2b2350');p(x-1,y+5,'#7a5ab0');p(x,y+5,'#3aa0a0');r(x+w-4,y,2,2,'#111');}},
 {n:'Mutante',skin:'#5aa02a',red:true,spots:18,
  face:b=>{const {x,y,w}=b;for(let i=0;i<4;i++)p(x+8+i*2,y+4+(i%2),'#1d2a10');p(x+10,y+9,'#b6ff60');p(x+14,y+12,'#b6ff60');}},
 {n:'Químico',skin:'#e6c11e',hand:'#202020',shoe:'#1a1a1a',noFace:true,spots:4,
  body:b=>{const {x,y,w,h}=b;r(x,y+h-4,w,2,'#2b2b2b');r(x+w-1,y+3,4,h-6,'#4f5230');r(x+w+1,y+3,1,h-6,'#3a3c22');r(x+w,y,2,4,'#a5a9ad');
   r(x+9,y+h-9,3,3,'#111');p(x+10,y+h-8,'#ffd21a');},
  face:b=>{const {x,y}=b;r(x-1,y+4,8,9,'#1d1d1d');r(x,y+5,4,4,'#3e6a52');r(x+1,y+6,2,2,'#efe6c4');p(x+1,y+6,'#3a1008');p(x,y+5,'#a0d0b0');
   r(x-3,y+10,4,4,'#3a3a3a');r(x-3,y+11,1,2,'#666');r(x-1,y+11,1,2,'#666');}},
 {n:'Juggernaut',skin:'#4b5040',hand:'#2c2e25',shoe:'#17170f',noFace:true,w:22,h:20,spots:6,
  body:jug,face:jugFace},
 {n:'Gordo',skin:'#6f9152',w:24,h:19,my:7,
  body:b=>belly(b,'#6f9152',true)},
 {n:'Crías',custom:true},
 {n:'Rojo',skin:'#b5332a'},
 {n:'Juggernaut escudo',skin:'#4b5040',hand:'#2c2e25',shoe:'#17170f',noFace:true,w:22,h:20,spots:6,body:jug,face:jugFace,
  xoff:5,shieldA:true,noBackHand:true},
 {n:'Doctor',skin:'#7c9a5e',shoe:'#e5e5e5',ey:6,my:9,
  body:b=>{const {x,y,w,h}=b;block(x,y+h-7,w,7,'#ecebe4',{spots:false});r(x,y+h-7,3,7,'#8fb7c9');r(x+w-7,y+h-5,2,2,'#2a5bd8');blood(x+6,y+h-4);
   r(x+2,y+h-8,1,4,'#1b1b1b');p(x+2,y+h-4,'#c0c6cc');},
  top:b=>{const {x,y,w}=b;r(x,y+2,w,1,'#d9d9d9');r(x-2,y,3,3,'#c8d0d8');p(x-1,y+1,'#ffffff');}},
 {n:'Soldado',skin:'#6f9152',shoe:'#2b2416',ey:6,my:9,
  body:b=>{const {x,y,w,h}=b;block(x,y+h-7,w,7,'#4c5530',{spots:false});const cs=['#2f3d22','#6b6a40','#24261a'];for(let i=0;i<22;i++)p(x+(R()*w|0),y+h-6+(R()*6|0),cs[i%3]);
   r(x+1,y+h-8,2,2,'#b9bcc0');},
  top:b=>{const {x,y,w}=b;r(x+1,y-2,w-4,3,'#3e4f2a');r(x-1,y-1,4,2,'#3e4f2a');r(x+2,y-3,w-8,1,'#56693a');p(x+3,y-1,'#c9a63c');
   r(x+w-6,y-9,1,7,'#2a2a2a');p(x+w-6,y-10,'#ff3a2a');p(x+w-7,y-10,'#ff8a70');}},
 {n:'Campesino',skin:'#6f9152',shoe:'#5a3a1e',w:23,h:19,ey:6,my:9,
  body:b=>{const {x,y,w,h}=b;r(x,y+h-7,w,7,'#a8261e');for(let i=0;i<w;i+=3)r(x+i,y+h-7,1,7,'#6a1410');for(let j=0;j<7;j+=3)r(x,y+h-7+j,w,1,'#6a1410');r(x+3,y+h-7,2,7,'#3f5a8a');belly({x,y,w,h:h-1},'#6f9152',false,6);},
  top:b=>{const {x,y,w}=b;r(x-5,y-1,w+9,2,'#c9a04a');r(x-5,y-1,w+9,1,'#f1d68a');r(x+3,y-5,w-8,4,'#e2c06a');r(x+3,y-5,w-8,1,'#f6e2a0');r(x+3,y-2,w-8,1,'#7a2a1a');p(x-5,y+1,'#a57a2c');p(x+w+3,y+1,'#a57a2c');}},
 {n:'Gordo rojo',skin:'#b5332a',w:26,h:21,my:7,body:b=>belly(b,'#b5332a',false)},
];
function belly(b,sk,mov,off=0){const {x,y,w,h}=b;const bx=x-1,by=y+h-9-off;r(bx,by,3,6,L(sk,.08));r(bx-1,by+1,1,4,L(sk,.08));p(bx,by,L(sk,.25));r(bx+2,by+1,1,4,D(sk,.15));p(bx-1,by+3,D(sk,.4));
 if(mov){p(bx-1,by+1,L(sk,.35));p(bx-2,by+2,L(sk,.3));p(bx+1,by+4,L(sk,.35));p(bx-1,by+5,D(sk,.3));}}
function shield3q(x,y,h){const N=11;
 for(let c=0;c<N;c++){const t=Math.round(c*.35),bt=Math.round(c*.25),top=y+t,bot=y+h-bt;
  const base=c==0?'#8c95a3':c==1?'#4a5568':c>=N-2?'#1c222d':'#2f3a4c';r(x+c,top,1,bot-top,base);
  r(x+c,top,1,1,c<2?'#c8d0d8':'#5a6478');r(x+c,bot-1,1,1,'#141820');
  if(c>=2&&c<=N-3){r(x+c,top+3,1,3,c<5?'#9fb4c8':'#6a8098');r(x+c,top+Math.floor((bot-top)*.5),1,2,'#2a63c9');if(c%2==0&&c<N-3)p(x+c,top+Math.floor((bot-top)*.38),'#f2f2f2');}
 }
 // thickness / rim seen at 3/4 on the near (left) side
 r(x-1,y+1,1,h-2,'#5a6478');
 // scratches & blood
 p(x+4,y+h-7,'#7a1010');p(x+5,y+h-6,'#5a0808');p(x+3,y+h-10,'#6b7588');p(x+7,y+h-12,'#6b7588');
 // handle grip seen through
 r(x+N,y+Math.floor(h*.45),2,2,'#1a1a1a');}
function jug(b){const {x,y,w,h}=b;r(x,y+h-7,w,1,'#23251c');r(x,y+5,w,1,'#23251c');r(x,y+6,w,6,'#16170f');p(x+w-2,y+2,'#9a9a86');p(x+w-2,y+h-3,'#9a9a86');p(x+8,y+h-3,'#9a9a86');r(x+9,y+h-5,5,1,'#d8c24a');
 for(let i=0;i<3;i++)r(x+w-3,y+3+i*6,3,1,'#23251c');}
function jugFace(b){const {x,y}=b;r(x,y+8,6,2,'#050505');p(x+1,y+8,'#ffcf5a');p(x+2,y+8,'#ffb02a');p(x+1,y+9,'#a06010');r(x,y+13,3,2,'#111');p(x+1,y+13,'#555');}

function sprite(z,i){seed=500+i*131;const cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');
 if(z.custom){ // babies: three small
  [[30,31,0],[9,33,1],[19,26,2]].forEach(([bx,by,k],j)=>{const zz={skin:'#8fb86d',ey:3,my:4,noWound:true,spots:5,
   body:b=>{r(b.x,b.y+b.h-3,b.w,3,'#eeeadf');r(b.x,b.y+b.h-1,b.w,1,'#c8c0a8');},
   face:b=>{if(k!=2){p(b.x-1,b.y+b.h-5,'#74c2e8');p(b.x-2,b.y+b.h-5,'#f2d14a');}},
   top:b=>{p(b.x+4,b.y-1,'#2a2a1a');p(b.x+5,b.y-2,'#2a2a1a');}};
   const b={x:bx,y:by,w:10,h:9};const sk=zz.skin;
   foot2(b.x+b.w-4,b.y+b.h,D('#3b3633',.25));block(b.x,b.y,b.w,b.h,sk,{n:4,top:1,back:2});zz.body(b);eye(b.x+1,b.y+zz.ey,{lid:D(sk,.45)});r(b.x,b.y+b.h-5,2,1,'#1d0606');zz.face(b);foot2(b.x,b.y+b.h,'#3b3633');zz.top(b);
   r(b.x-6,b.y+3,3,2,sk);p(b.x-7,b.y+3,sk);p(b.x-7,b.y+4,'#3a3424');});
 } else {const w=z.w||20,h=z.h||18;const b={x:Math.floor((W-w)/2)+3+(z.xoff||0),y:H-5-h,w,h};base(z,b);frontHand(z,b);}
 outline(g);return cv;}
function foot2(x,y,c){r(x,y,4,2,c);r(x,y,4,1,L(c,.2));}

// ===== animación de caminar =====
let F=0;const SIN=a=>Math.sin(a);
const DET={ // detalles extra: t = piel rota, brain = cerebro expuesto, bl = gotea sangre
 'Caminante':{t:[[9,9]],bl:1},'Bombero':{t:[[12,3]],bl:1},'Piloto':{t:[[11,12]],bl:1},'Mutante':{brain:1,t:[[12,10]],bl:1},
 'Gordo':{brain:1,t:[[15,5],[7,11]],bl:1},'Rojo':{brain:1,t:[[10,10]],bl:1},'Doctor':{t:[[12,5]],bl:1},'Soldado':{t:[[13,4]],bl:1},
 'Campesino':{t:[[14,4]],bl:1},'Gordo rojo':{brain:1,t:[[17,6],[9,12]],bl:1},'Crías':{bl:1}};
function tear(x,y){r(x,y,4,3,'#5a1414');r(x+1,y+1,2,1,'#8f2a22');p(x+2,y+1,'#e8e0c8');p(x-1,y+1,'#5a1414');p(x+4,y+2,'#5a1414');p(x+1,y-1,'#3a0808');p(x+3,y+3,'#3a0808');p(x+2,y+3,'#7a1010');}
function brain(b,f,sk){const {x,y,w}=b;const bt=f%16,big=bt<2?1:bt==3?1:0,glow=bt<2;
 const bx=x+4-big,bw=w-10+big*2,by=y-3-big;
 // skull rim torn
 r(x+3,y,w-7,2,'#5a1414');for(let i=x+3;i<x+w-4;i+=2)p(i,y+1,D(sk,.4));
 // brain mass
 const c0=glow?'#ff9fb6':'#e47d97',c1=glow?'#c8587a':'#b0506a',c2='#ffd0da';
 r(bx+1,by,bw-2,1,c0);r(bx,by+1,bw,4+big,c0);
 for(let i=0;i<bw;i++){if((i+F)%3==0)p(bx+i,by+2,c1);if(i%3==1)p(bx+i,by+3+big,c1);}
 p(bx+Math.floor(bw/2),by+1,c1);p(bx+Math.floor(bw/2),by+2,c1);p(bx+1,by+1,c2);p(bx+2,by+1,c2);
 r(bx,by+4+big,bw,1,'#7a1830');
 // venitas
 p(bx+bw-2,by+1,'#d0304a');}
function aHand(x,y,c){hand(x,y,c);}
function baseA(z,b,f,st){
 const ph=f%8,bob=[0,-1,-1,0,0,-1,-1,0][ph],a=ph/8*Math.PI*2;
 const sk=z.skin,{x,w,h}=b,gy=b.y+h;const det=DET[z.n]||{};
 const ff=ph>=1&&ph<=2,bf=ph>=5&&ph<=6;
 // mano y pie de atrás
 const bh=[Math.round(-Math.cos(a)),Math.round(-SIN(a)*1.4)];
 if(!z.noBackHand)aHand(x-12+bh[0],b.y+h-4+bob+bh[1],D(z.hand||sk,.25));
 foot(x+w-9+(bf?-1:0),gy-(bf?1:0),D(z.shoe||'#3b3633',.25));
 const B={x,y:b.y+bob,w,h};
 block(x,B.y,w,h,sk,{n:z.spots??12});
 if(z.body)z.body(B);
 if(!z.noFace){eye(x+2,B.y+(z.ey??5),{red:z.red,lid:D(sk,.45)});mouth(x,B.y+h-(z.my??6));
  if(!z.noWound){blood(x+w-8,B.y+4);r(x+w-10,B.y+h-8,2,2,'#5a0808');p(x+w-10,B.y+h-8,'#9a2020');}}
 (det.t||[]).forEach(([tx,ty])=>tear(x+Math.min(tx,w-6),B.y+ty));
 if(z.face)z.face(B);
 if(det.brain)brain(B,f,sk);
 foot(x+1+(ff?-1:0),gy-(ff?1:0),z.shoe||'#3b3633');
 if(z.top)z.top(B);
 if(z.front)z.front(B);
 if(z.shieldA){ // el escudo va a su propio ritmo (ciclo de 12) y las dos manos lo sostienen
  const sa=f/16*Math.PI*2,sx=b.x-19+Math.round(Math.cos(sa+1)),sy=b.y-2+Math.round(SIN(sa)*1.5);
  shield3q(sx,sy,h+4);
  aHand(sx+8,sy+Math.floor(h*.3),D(z.hand,.25));aHand(sx+8,sy+Math.floor(h*.62),z.hand);
  st.src=[];st.feet=[[x+8+(ff?-1:0),gy+2,ph==3],[x+w-2+(bf?-1:0),gy+2,ph==7]];return;}
 const fh=[Math.round(Math.cos(a)),Math.round(SIN(a)*1.4)];
 const hx=x-(z.handOff??12)+fh[0],hy=B.y+Math.floor(h*.38)+fh[1];
 aHand(hx,hy,z.hand||sk);
 // fuentes de goteo
 st.src=[[x+w-8,B.y+6],[x+w-10,B.y+h-6],[hx+3,hy+4]];(det.t||[]).forEach(([tx,ty])=>st.src.push([x+Math.min(tx,w-6)+2,B.y+ty+3]));
 if(det.brain)st.src.push([x+5,B.y+1],[x+w-6,B.y+1]);
 st.feet=[[x+8+(ff?-1:0),gy+2,ph==3],[x+w-2+(bf?-1:0),gy+2,ph==7]];
}
function babiesA(f,st){st.src=[];st.feet=[];
 [[30,31,0],[9,33,1],[19,26,2]].forEach(([bx,by,k])=>{const ph=(f+k*3)%8,bob=[0,-1,-1,0,0,-1,-1,0][ph],a=ph/8*Math.PI*2;const sk='#8fb86d';
  const b={x:bx,y:by+bob,w:10,h:9},gy=by+9;
  r(bx-8+Math.round(-Math.cos(a)),b.y+6+Math.round(-SIN(a)),3,2,D(sk,.25));
  foot2(bx+6+(ph>=5&&ph<=6?-1:0),gy-(ph>=5&&ph<=6?1:0),D('#3b3633',.25));
  block(b.x,b.y,b.w,b.h,sk,{n:4,top:1,back:2});r(b.x,b.y+b.h-3,b.w,3,'#eeeadf');r(b.x,b.y+b.h-1,b.w,1,'#c8c0a8');
  eye(b.x+1,b.y+3,{lid:D(sk,.45)});r(b.x,b.y+b.h-5,2,1,'#1d0606');if(k!=2){p(b.x-1,b.y+b.h-5,'#74c2e8');p(b.x-2,b.y+b.h-5,'#f2d14a');}
  if(k==2){p(b.x+6,b.y+2,'#5a1414');p(b.x+7,b.y+2,'#8f2a22');}
  foot2(bx+(ph>=1&&ph<=2?-1:0),gy-(ph>=1&&ph<=2?1:0),'#3b3633');p(b.x+4,b.y-1,'#2a2a1a');p(b.x+5,b.y-2,'#2a2a1a');
  const hx=bx-7+Math.round(Math.cos(a)),hy=b.y+3+Math.round(SIN(a));r(hx,hy,3,2,sk);p(hx-1,hy,sk);p(hx-1,hy+1,'#3a3424');
  st.src.push([b.x+7,b.y+3],[hx+1,hy+2]);st.feet.push([bx+4,gy+2,ph==3],[bx+9,gy+2,ph==7]);});}
// partículas
let PR;const pr=()=>(PR=(PR*48271)%2147483647)/2147483647;
const DUST=['#e2d8bd','#bdb398','#958c76'];
function spawnDust(st,x,y){const k=Math.floor(pr()*5),L=[];
 if(k==0)L.push({k,x,y,t:0,l:8});
 if(k==1)for(let i=0;i<4;i++)L.push({k,x,y:y-1,vx:.4+pr()*.8,vy:-(.6+pr()*.8),t:0,l:7});
 if(k==2)L.push({k,x,y,t:0,l:6});
 if(k==3)L.push({k,x:x+1,y:y-1,t:0,l:7});
 if(k==4)for(let i=0;i<2;i++)L.push({k,x:x+i*2,y:y-1,vx:.5+i*.4,vy:-.8-i*.3,t:0,l:9});
 st.dust.push(...L);}
function stepParts(st,f){const GS=.5; // velocidad del piso (px por cuadro)
 const det=DET[st.z.n]||{};
 st.feet.forEach(([x,y,plant])=>{if(plant)spawnDust(st,x,y-1);});
 if(det.bl&&st.src.length){if(f%3==0||pr()<.18){const s=st.src[Math.floor(pr()*st.src.length)];st.drops.push({x:s[0],y:s[1],vy:0,gy:H-3});}}
 st.drops.forEach(d=>{if(d.land==null){d.vy+=.35;d.y+=d.vy;if(d.y>=d.gy){if(st.z.n!=='Crías'){d.dead=1;return;}d.y=d.gy;d.land=0;d.sx=d.x;d.w=1+(pr()<.5?1:0);}}else{d.land++;d.x+=GS;}});
 st.drops=st.drops.filter(d=>!d.dead&&(d.land==null||d.land<40));
 st.dust.forEach(q=>{q.t++;q.x+=GS*.8;if(q.vx!=null){q.x+=q.vx;q.y+=q.vy;q.vy+=.22;if(q.y>H-3){q.y=H-3;q.vy*=-.4;}}if(q.k==0)q.y-=.25;});
 st.dust=st.dust.filter(q=>q.t<q.l);
 st.pebbles.forEach(pb=>{pb.x+=GS;if(pb.x>W)pb.x-=W+4;});}
function drawParts(ctx,st){
 ctx.imageSmoothingEnabled=false;const P=(x,y,c,a=1)=>{ctx.globalAlpha=a;ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),1,1);ctx.globalAlpha=1;};
 // piso
 ctx.fillStyle='#2b2620';ctx.fillRect(0,H-2,W,2);ctx.fillStyle='#3a332a';ctx.fillRect(0,H-2,W,1);
 st.pebbles.forEach(pb=>P(pb.x,H-2+pb.y,pb.c));
 st.drops.forEach(d=>{if(d.land==null){P(d.x,d.y,'#8a1010');P(d.x,d.y-1,'#b01818');}else{const a=Math.max(0,1-d.land/40);P(d.x,d.y,'#6a0c0c',a);if(d.w>1)P(d.x+1,d.y,'#4a0808',a);}});
 st.dust.forEach(q=>{const a=1-q.t/q.l,c=DUST[Math.min(2,Math.floor(q.t/3))];
  if(q.k==0){const rr=1+Math.floor(q.t/2.5);for(let dx=-rr;dx<=rr;dx++)for(let dy=-rr;dy<=0;dy++)if(dx*dx+dy*dy<=rr*rr+1&&((dx+dy+q.t)%2==0||rr<2))P(q.x+dx,q.y+dy,c,a*.9);}
  if(q.k==1){P(q.x,q.y,c,a);if(q.t<3)P(q.x+1,q.y,c,a*.7);}
  if(q.k==2){const L=3+Math.min(3,q.t);for(let i=0;i<L;i++)if(i%2==0||q.t<2)P(q.x+i,q.y,c,a);}
  if(q.k==3){const rr=1+Math.floor(q.t/2);P(q.x-rr,q.y,c,a);P(q.x+rr,q.y,c,a);P(q.x,q.y-rr,c,a);if(rr>1){P(q.x-rr+1,q.y-1,c,a);P(q.x+rr-1,q.y-1,c,a);}}
  if(q.k==4){P(q.x,q.y,c,a);P(q.x+1,q.y,c,a);P(q.x,q.y-1,c,a);P(q.x+1,q.y-1,c,a*.6);}});}


// una sola cría (el CORREDOR PEQUEÑO)
function babyOne(f){const ph=f%8,bob=[0,-1,-1,0,0,-1,-1,0][ph],a=ph/8*Math.PI*2;const sk='#8fb86d';const bx=21,by=H-5-9;
 const b={x:bx,y:by+bob,w:10,h:9},gy=by+9;
 r(bx-8+Math.round(-Math.cos(a)),b.y+6+Math.round(-SIN(a)),3,2,D(sk,.25));
 foot2(bx+6+(ph>=5&&ph<=6?-1:0),gy-(ph>=5&&ph<=6?1:0),D('#3b3633',.25));
 block(b.x,b.y,b.w,b.h,sk,{n:4,top:1,back:2});r(b.x,b.y+b.h-3,b.w,3,'#eeeadf');r(b.x,b.y+b.h-1,b.w,1,'#c8c0a8');
 eye(b.x+1,b.y+3,{lid:D(sk,.45)});r(b.x,b.y+b.h-5,2,1,'#1d0606');p(b.x-1,b.y+b.h-5,'#74c2e8');p(b.x-2,b.y+b.h-5,'#f2d14a');
 foot2(bx+(ph>=1&&ph<=2?-1:0),gy-(ph>=1&&ph<=2?1:0),'#3b3633');p(b.x+4,b.y-1,'#2a2a1a');p(b.x+5,b.y-2,'#2a2a1a');
 const hx=bx-7+Math.round(Math.cos(a)),hy=b.y+3+Math.round(SIN(a));r(hx,hy,3,2,sk);p(hx-1,hy,sk);p(hx-1,hy+1,'#3a3424');
 return {x:bx,y:by,w:10,h:9};}
const NF=16;
function buildSet(z,i,baby){const fr=[],st={};let box=null;
 for(let f=0;f<NF;f++){seed=500+i*131;const c=document.createElement('canvas');c.width=W;c.height=H;g=c.getContext('2d');
  let b;if(baby)b=babyOne(f);else{const w=z.w||20,h=z.h||18;b={x:Math.floor((W-w)/2)+3+(z.xoff||0),y:H-5-h,w,h};baseA(z,b,f,st);}
  outline(g);fr.push({c,b});}
 // recorte común a todos los cuadros
 let x0=W,y0=H,x1=0,y1=0;fr.forEach(({c})=>{const d=c.getContext('2d').getImageData(0,0,W,H).data;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}});
 const cw=x1-x0+1,ch=y1-y0+1,b=fr[0].b;
 const out=fr.map(({c})=>{const o=document.createElement('canvas');o.width=cw;o.height=ch;o.getContext('2d').drawImage(c,-x0,-y0);return o;});
 const det=DET[z.n]||{};
 return {f:out,ax:b.x+b.w/2-x0,ay:H-1-y0,body:{x:b.x-x0,y:b.y-y0,w:b.w,h:b.h},feet:[b.x+4-x0,b.x+b.w-3-x0],bl:!!det.bl,brain:!!det.brain,stain:baby};}
const ids=ZOMBIES.map(q=>q.id),out={};
Z.forEach((z,i)=>{const id=ids[i];if(!id)return;out[id]=buildSet(z,i,id==='pequeno');});
const esc=Object.assign({},Z[9]);delete esc.shieldA;esc.noBackHand=false;out.escudo0=buildSet(esc,9,false);
return out;
})();
const zsc = z => { const s = ZSPR[z.id]; return (s && s.k ? s.k : 1) * (1 + ((z.sz||1) - 1)*.4); };
for (const id in ZNEW){ const s = ZNEW[id]; s.k = id === 'pequeno' ? .5 : .36; /* 50% más chicos */ s.w = s.f.map(whiteOf); s.dead = darkOf(s.f[0]); }
for (const z of ZOMBIES) if (ZNEW[z.id]) ZSPR[z.id] = ZNEW[z.id];
ZSPR.escudo0 = ZNEW.escudo0;
// ---------- polvo al pisar y sangre que gotea (partículas del mundo) ----------
const WFX = []; let wfxT = 0;
function walkFx(z, spr, fr, sc){ if (z._fr === fr) return; z._fr = fr; if (z.x > W - 2 || WFX.length > 220) return; const gx = sx => z.x + (sx - spr.ax)*sc, gy = sy => z.y + 1 + (sy - spr.ay)*sc;
  if (fr % 8 === 3 || fr % 8 === 7){ const fx = spr.feet[fr % 8 === 3 ? 0 : 1], k = Math.floor(Math.random()*5), x = gx(fx) + 2*sc, y = z.y;
    if (k === 1 || k === 4) for (let i=0;i<(k===1?4:2);i++) WFX.push({k, g0:y, x:x + i*sc, y:y - sc, vx:(.4 + Math.random()*.8)*sc*14, vy:-(.6 + Math.random()*.8)*sc*14, t:0, l:k===1?.7:.9, u:sc});
    else WFX.push({k, x, y, t:0, l:k===0?.8:.65, u:sc}); }
  if (spr.bl && Math.random() < .35){ const b = spr.body, sx = b.x + 1 + Math.random()*(b.w - 2), sy = spr.brain && Math.random() < .4 ? b.y + 1 : b.y + b.h*(.3 + Math.random()*.6);
    WFX.push({k:9, x:gx(sx), y:gy(sy), vy:0, gy:z.y, t:0, l:3, u:sc, stain:spr.stain}); } }
function drawWalkFx(){ const t = performance.now()/1000, dt = Math.min(.05, wfxT ? t - wfxT : 0); wfxT = t; if (R && R.paused) return;
  const DC = ['#e2d8bd','#bdb398','#958c76'];
  for (const q of WFX){ q.t += dt; const u = q.u, a = Math.max(0, 1 - q.t/q.l), c = DC[Math.min(2, Math.floor(q.t/q.l*3))]; const P = (x, y, col, al=a) => { g.globalAlpha = al; g.fillStyle = col; g.fillRect(x, y, u, u); };
    if (q.k === 9){ q.vy += 260*dt; q.y += q.vy*dt; if (q.y >= q.gy){ q.t = q.l; if (q.stain) stampBlood(q.x, q.gy, .6); continue; } P(q.x, q.y, '#8a1010', 1); P(q.x, q.y - u, '#b01818', 1); continue; }
    if (q.vx != null){ q.x += q.vx*dt; q.y += q.vy*dt; q.vy += 260*dt*u; if (q.y > q.g0){ q.y = q.g0; q.vy *= -.4; q.vx *= .6; } }
    const s = q.t/q.l;
    if (q.k === 0){ const rr = 1 + Math.floor(s*3), yy = q.y - s*2*u; g.globalAlpha = a*.85; g.fillStyle = c; for (let dy=0; dy<=rr; dy++){ const hw = rr - dy; g.fillRect(q.x - hw*u, yy - dy*u, (2*hw + 1)*u, u); } }
    if (q.k === 1) P(q.x, q.y, c);
    if (q.k === 2){ const L = 3 + Math.floor(s*4); for (let i=0;i<L;i+=2) P(q.x + i*u, q.y - u, c); }
    if (q.k === 3){ const rr = 1 + Math.floor(s*4); P(q.x - rr*u, q.y - u, c); P(q.x + rr*u, q.y - u, c); P(q.x, q.y - (rr+1)*u, c); }
    if (q.k === 4){ P(q.x, q.y, c); P(q.x + u, q.y, c); P(q.x, q.y - u, c); } }
  g.globalAlpha = 1; for (let i = WFX.length - 1; i >= 0; i--) if (WFX[i].t >= WFX[i].l) WFX.splice(i, 1); if (WFX.length > 400) WFX.splice(0, WFX.length - 400); }

// ===================== ÍCONOS DEL MERCADO =====================
// Ventajas: pixel art de 16x16, uno por ventaja.
const PERK_ICO = {};
function perkIcon(id){ if (PERK_ICO[id]) return PERK_ICO[id]; const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'), r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const D = {
    carga:() => { r(6,4,4,9,'#c8a04a'); r(6,4,4,1,'#f0d890'); r(7,1,2,3,'#b87333'); r(6,13,4,2,'#8a6a2a'); r(3,9,2,2,'#ff6a1a'); r(11,7,2,2,'#ff6a1a'); r(2,6,1,2,'#ffb547'); r(13,10,1,2,'#ffb547'); },
    manos:() => { r(5,6,7,6,'#e0b090'); r(5,6,7,1,'#f8d0b0'); r(12,7,2,4,'#e0b090'); r(6,3,1,3,'#e0b090'); r(8,2,1,4,'#e0b090'); r(10,3,1,3,'#e0b090'); r(1,6,3,1,'#9ad8ff'); r(0,9,3,1,'#9ad8ff'); r(1,12,3,1,'#9ad8ff'); },
    cierre:() => { r(2,6,12,4,'#8a8e96'); r(2,6,12,1,'#c8ccd2'); r(4,7,3,2,'#2a2c30'); r(9,4,2,2,'#5a5e66'); r(12,2,1,1,'#ffffff'); r(11,3,3,1,'#bfe8ff'); r(12,1,1,3,'#bfe8ff'); r(3,10,2,3,'#5a5e66'); },
    ojo:() => { r(2,7,12,2,'#e8e2d0'); r(4,5,8,6,'#e8e2d0'); r(6,6,4,4,'#3a8a3a'); r(7,7,2,2,'#101010'); r(7,0,2,4,'#e83a2a'); r(7,12,2,4,'#e83a2a'); r(0,7,2,2,'#e83a2a'); r(14,7,2,2,'#e83a2a'); },
    verdugo:() => { r(4,3,8,7,'#e8e2d0'); r(5,10,6,3,'#e8e2d0'); r(5,6,2,2,'#101010'); r(9,6,2,2,'#101010'); r(7,9,2,1,'#101010'); r(6,12,1,1,'#101010'); r(9,12,1,1,'#101010'); r(1,1,14,1,'#e83a2a'); r(1,1,1,4,'#e83a2a'); r(14,1,1,4,'#e83a2a'); },
    entrenado:() => { r(1,6,3,4,'#5a5e66'); r(12,6,3,4,'#5a5e66'); r(4,7,8,2,'#c8ccd2'); r(0,5,1,6,'#3a3e44'); r(15,5,1,6,'#3a3e44'); r(6,2,4,3,'#7bd36a'); r(7,1,2,1,'#7bd36a'); r(7,12,2,3,'#7bd36a'); },
    mechal:() => { r(2,9,5,5,'#2a2c30'); r(3,10,3,3,'#5a5e66'); for (let i=0;i<8;i++) r(6 + i, 9 - Math.round(Math.sin(i*.8)*2) - i*.5, 1, 1, '#c8a46a'); r(13,3,2,2,'#ffb547'); r(14,2,1,1,'#fff2b0'); },
    pesado:() => { r(5,2,6,11,'#5a6a3a'); r(5,2,6,1,'#7a8a4a'); r(6,0,4,2,'#3a4a28'); r(4,12,8,2,'#3a4a28'); r(5,6,6,1,'#e8c040'); r(7,8,2,2,'#e83a2a'); },
    municion:() => { for (let k=0;k<3;k++){ r(2 + k*4,5,3,8,'#c8a04a'); r(2 + k*4,5,3,1,'#f0d890'); r(3 + k*4,3,1,2,'#b87333'); } r(12,1,3,3,'#fff2b0'); r(13,0,1,5,'#fff2b0'); r(11,2,5,1,'#fff2b0'); },
    acelerante:() => { r(3,4,10,10,'#c83a2a'); r(3,4,10,1,'#e86a4a'); r(5,2,4,2,'#8a8e96'); r(10,1,2,3,'#5a5e66'); r(6,7,4,4,'#ffb547'); r(7,6,2,2,'#ffe27a'); r(7,9,2,2,'#ff6a1a'); },
    muro:() => { for (let y=0;y<4;y++) for (let k=0;k<3;k++) r(1 + k*5 - (y%2)*2, 3 + y*3, 4, 2, y%2 ? '#a8452a' : '#c0583a'); r(0,15,16,1,'#5a2a1a'); r(7,0,2,3,'#7bd36a'); r(6,1,4,1,'#7bd36a'); },
    ingeniero:() => { r(3,10,2,5,'#8a8e96'); r(4,9,2,2,'#8a8e96'); r(6,7,2,2,'#8a8e96'); r(8,5,2,2,'#8a8e96'); r(9,2,4,4,'#c8ccd2'); r(10,3,2,2,'#2a2c30'); r(12,1,2,2,'#c8ccd2'); r(2,2,3,1,'#e8c547'); r(3,1,1,3,'#e8c547'); },
    armero:() => { r(4,9,8,5,'#5a5e66'); r(4,9,8,1,'#8a8e96'); r(6,6,4,3,'#3a3e44'); r(9,7,6,2,'#2a2c30'); r(6,14,1,2,'#3a3e44'); r(9,14,1,2,'#3a3e44'); r(15,6,1,1,'#ffb547'); r(14,5,1,1,'#ffe27a'); r(1,11,2,1,'#e8c547'); },
    medico:() => { r(2,4,12,10,'#e8e2d0'); r(2,4,12,1,'#ffffff'); r(6,2,4,2,'#8a8e96'); r(7,6,2,6,'#e83a2a'); r(5,8,6,2,'#e83a2a'); r(2,13,12,1,'#a8a49a'); },
    carronero:() => { r(4,5,8,9,'#a8805a'); r(5,4,6,2,'#8a6a4a'); r(7,3,2,1,'#5a3a1a'); r(6,8,4,4,'#e8c547'); r(7,9,2,2,'#c8a030'); r(11,1,3,3,'#e8c547'); r(12,2,1,1,'#fff2b0'); r(1,10,2,2,'#e8c547'); },
    bolsillos:() => { r(2,4,12,9,'#5a3a22'); r(2,4,12,2,'#7a5232'); r(9,6,5,4,'#3a2414'); r(11,7,2,2,'#e8c547'); r(4,2,8,3,'#5aa04a'); r(5,3,6,1,'#9ad88a'); } };
  (D[id] || D.carga)(); return PERK_ICO[id] = c.toDataURL(); }
// Kits iniciales: estilo distinto, insignia redonda vectorial con el color del rango y un dibujo propio por kit.
const KIT_ICO = {}, TIERC = {varado:['#5a5048','#c8b8a0'], explorador:['#2e5a3a','#9ad88a'], mensajero:['#2a4a6a','#9ad0ff'], defensor:['#5a3a2a','#f0a060'], superviviente:['#4a2a5a','#d8a0f0'], leyenda:['#6a5010','#ffd860']};
function kitIcon2(id){ if (KIT_ICO[id]) return KIT_ICO[id]; const S = 64, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = KIT[id], [bg, fg] = TIERC[k.tier] || TIERC.varado;
  const gr = x.createRadialGradient(26, 22, 4, 32, 32, 32); gr.addColorStop(0, fg + '55'); gr.addColorStop(1, bg); x.fillStyle = gr; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = fg; x.stroke(); x.lineWidth = 1; x.strokeStyle = '#0008'; x.beginPath(); x.arc(32, 32, 26, 0, 7); x.stroke();
  x.fillStyle = fg; x.strokeStyle = fg; x.lineWidth = 3.2; x.lineCap = 'round'; x.lineJoin = 'round';
  const P = (pts, fill) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); if (fill){ x.closePath(); x.fill(); } else x.stroke(); }, C = (a, b, r, fill) => { x.beginPath(); x.arc(a, b, r, 0, 7); fill ? x.fill() : x.stroke(); }, T = (s, sz) => { x.font = `bold ${sz}px monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 32, 33); };
  const D = {
    engrasado:() => { P([[32,14],[42,30],[42,40],[32,48],[22,40],[22,30]], true); x.fillStyle = bg; C(29, 36, 4, true); },
    alimentacion:() => { for (let i=0;i<4;i++){ x.fillRect(18 + i*8, 22, 5, 20); P([[18 + i*8, 22],[20.5 + i*8, 16],[23 + i*8, 22]], true); } },
    k_ingeniero:() => { P([[20,44],[38,26]]); C(41, 23, 7); P([[18,22],[30,34]]); P([[14,18],[22,26]]); },
    k_medico:() => { x.fillRect(28, 16, 8, 32); x.fillRect(16, 28, 32, 8); },
    vendaje:() => { for (let i=0;i<4;i++) P([[16, 20 + i*8],[48, 16 + i*8]]); },
    reserva:() => { P([[16,26],[32,18],[48,26],[48,44],[16,44]], true); x.fillStyle = bg; x.fillRect(27, 30, 10, 14); },
    demolicion:() => { C(28, 38, 11, true); P([[34,28],[40,20],[46,16]]); x.fillStyle = '#ffd860'; C(46, 15, 3, true); },
    artillero:() => { P([[18,44],[46,18]]); P([[24,46],[46,24]]); C(46, 18, 4, true); C(46, 26, 4, true); },
    celula:() => { x.strokeRect(20, 18, 24, 30); x.fillRect(28, 13, 8, 5); x.fillRect(24, 34, 16, 10); },
    notas:() => { x.strokeRect(18, 16, 28, 34); for (let i=0;i<3;i++) P([[23, 26 + i*7],[41, 26 + i*7]]); },
    senales:() => { C(32, 40, 4, true); x.beginPath(); x.arc(32, 40, 12, -2.4, -.7); x.stroke(); x.beginPath(); x.arc(32, 40, 20, -2.4, -.7); x.stroke(); },
    k_carronero:() => { P([[20,20],[20,36],[32,46],[44,36],[44,20]]); x.fillRect(16, 16, 8, 6); x.fillRect(40, 16, 8, 6); },
    placa:() => { P([[32,14],[46,20],[44,38],[32,48],[20,38],[18,20]], true); x.fillStyle = bg; C(32, 30, 4, true); },
    contacto:() => { C(26, 32, 9); P([[34,32],[48,32],[48,38]]); P([[42,32],[42,37]]); },
    fortificacion:() => { for (let r=0;r<3;r++) for (let k=0;k<3 - r;k++){ x.beginPath(); x.ellipse(22 + k*10 + r*5, 44 - r*9, 5, 4, 0, 0, 7); x.fill(); } },
    estuche:() => { x.strokeRect(16, 22, 32, 22); x.fillRect(26, 16, 12, 6); P([[16,32],[48,32]]); },
    doctrina:() => { P([[16,46],[46,16]]); P([[18,16],[46,46]]); C(32, 31, 6); },
    requisicion:() => { x.strokeRect(18, 24, 28, 22); P([[18,24],[32,16],[46,24]]); P([[26,34],[30,38],[38,30]]); },
    llave:() => { C(24, 26, 8); P([[30,32],[46,48]]); P([[40,42],[44,38]]); P([[44,46],[48,42]]); },
    k_armero:() => { P([[16,40],[30,40],[30,34],[46,34],[46,28],[24,28],[20,34],[16,34]], true); },
    radios:() => { x.strokeRect(16, 22, 10, 24); x.strokeRect(38, 22, 10, 24); P([[21,22],[21,14]]); P([[43,22],[43,14]]); P([[28,30],[36,30]]); P([[28,36],[36,36]]); },
    asedio:() => { x.fillRect(18, 34, 28, 12); x.fillRect(24, 24, 14, 10); P([[36,28],[50,24]]); },
    archivo:() => { x.strokeRect(16, 18, 32, 12); x.strokeRect(16, 32, 32, 12); P([[28,24],[36,24]]); P([[28,38],[36,38]]); },
    prototipo:() => { P([[32,12],[38,26],[52,28],[40,38],[44,52],[32,44],[20,52],[24,38],[12,28],[26,26]], true); },
    ultima:() => { P([[24,14],[24,50]]); P([[24,16],[46,22],[24,30]], true); },
    carpeta:() => { P([[16,20],[28,20],[32,24],[48,24],[48,46],[16,46]], true); x.fillStyle = bg; T('✶', 14); } };
  (D[id] || D.reserva)(); return KIT_ICO[id] = c.toDataURL(); }
