/* The figures, in the style of the lecture slides. README.md lists the drawing commands.
   Points are in the units of the exercise; flat() turns 3D points for the current view, px() puts them on a sheet 640 wide. */
const RED='#c4362b',BLUE='#2a4fae',GREEN='#22753f',PURPLE='#84368c',ORANGE='#c0640f',TEAL='#1f7580',GREY='#8d8778',INK='#2f2c27',EDGE='#5f7391',STEEL='#e2e9f1',SPOKE='#c3cfdf',GLASS='#dfeaf4',LINE='#3a3a3a';
const VEC={v:RED,vb:BLUE,vg:GREEN,va:PURPLE,vp:PURPLE,vo:ORANGE,vk:INK};
const RAD=Math.PI/180,r1=v=>Math.round(v*10)/10,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const path=(d,c='none',w=1.6,fill='none',more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${more}/>`;
const line=(p,q,c,w,more)=>path(`M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}`,c,w,'none',more);
const circle=(x,y,r,c,w,fill='none',more='')=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${more}/>`;
const poly=pts=>'M'+pts.map(p=>r1(p[0])+' '+r1(p[1])).join('L');
const DASH='stroke-dasharray="8 6"';

/* ---------- things seen from the side (y = 0 is the ground, they face right) or from above ---------- */
const wheel=(x,r,roll,rim='#cfcfc9')=>`<g transform="translate(${x} ${-r})">${circle(0,0,r,'#222',1.2,'#303030')}${circle(0,0,r*.56,'#777',1,rim)}<g transform="rotate(${r1(roll/r/RAD%360)})">${path(`M0 ${-r*.5}V${r*.5}M${-r*.43} ${-r*.25}L${r*.43} ${r*.25}M${-r*.43} ${r*.25}L${r*.43} ${-r*.25}`,'#666',1.1)}</g></g>`;
const spoked=(x,r,roll)=>`<g transform="translate(${x} ${-r})">${circle(0,0,r,LINE,2.2,'#fff8')}<g transform="rotate(${r1(roll/r/RAD%360)})">${path([0,45,90,135].map(a=>`M${r1(-r*Math.cos(a*RAD))} ${r1(-r*Math.sin(a*RAD))}L${r1(r*Math.cos(a*RAD))} ${r1(r*Math.sin(a*RAD))}`).join(''),'#9a968a',.8)}</g>${circle(0,0,1.8,LINE,1,LINE)}</g>`;
// Two-segment limb from a to b with segments of length l; it bends forwards for s = 1.
const limb=(ax,ay,bx,by,l,s=1)=>{const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,a=Math.sqrt(Math.max(0,l*l-d*d/4));return `M${r1(ax)} ${r1(ay)}L${r1((ax+bx)/2+s*dy/d*a)} ${r1((ay+by)/2-s*dx/d*a)} ${r1(bx)} ${r1(by)}`};
const head=(x,y)=>circle(x,y,5,LINE,1.5,'#f0dcc2')+path(`M${x-4.6} ${y-1.5}Q${x-3} ${y-6.5} ${x+3.5} ${y-3.6}`,LINE,2.6);
const SHIRT=['#5b82b0','#b9833f','#6d9270'],PAINT=['#bccddf','#ead8a6','#d8b9ae'];
const walker=(roll,n)=>{const a=roll/7,leg=(q,c)=>path(limb(0,-21,10*Math.cos(q),-Math.max(0,-Math.sin(q))*6,11.6),c,3.6),arm=(q,c)=>path(limb(1.5,-34,1.5+9*Math.cos(q),-24,7.4,-1),c,3);
  return arm(a,'#4a5a70')+leg(a+Math.PI,'#4a4a4a')+path('M1.500-35 0-21',SHIRT[n%3],8)+leg(a,LINE)+arm(a+Math.PI,LINE)+head(3,-43)};
const upright=(n,arm='M1-33 9-29 17-32')=>path('M0-20-4-10-5 0M0-20 4-10 5 0',LINE,3.6)+path('M0-34V-21',SHIRT[n%3],8)+path(arm,LINE,3)+head(1,-43);
const shadow=w=>`<ellipse cx="0" cy="0.500" rx="${w}" ry="2.200" fill="#0002"/>`;
const window4=(xs,y,w,h)=>path(xs.map(x=>`M${x} ${y}h${w}v${h}h${-w}z`).join(''),'#5a5a5a',1.1,GLASS);
const ICON={
  car:(r,n)=>shadow(42)+`<g transform="scale(.36)">${path('M-115-24-113-52Q-111-58-72-61L-50-93Q-47-97-42-97H34Q40-97 44-92L68-61 104-55Q113-52 115-24Z',LINE,4,PAINT[n%3])}${path('M-62-62-44-88H-8V-62ZM0-62V-88H33L56-62Z','#5a5a5a',3,GLASS)}${path('M-4-62V-28M-66-60-58-30M60-60 52-30M-24-52H-12M16-52H28','#6b6b6b',2.4)}${path('M100-50 113-47 114-40H104ZM-113-50H-105V-40H-114Z','#8a6a2a',2,'#f7dd8a')}</g>`+wheel(-24.5,8,r)+wheel(24.5,8,r),
  bus:r=>shadow(58)+path('M-56-10V-46Q-56-51-50-51H50Q56-51 56-44V-10Z',LINE,1.6,'#e8cd8d')+window4([-51,-34,-17,0,17],-45,14,14)+path('M36-45H51V-10H36ZM43.500-45V-10','#5a5a5a',1.2,GLASS)+path('M-56-25H36','#b08a3a',2.6)+circle(53.5,-16,1.6,'#8a6a2a',1,'#f7dd8a')+wheel(-32,8,r)+wheel(27,8,r),
  train:r=>shadow(66)+path('M-64-9V-37Q-64-42-59-42H36Q54-42 64-17V-9Z',LINE,1.6,'#c4d2e2')+window4([-57,-38,-19,0],-36,14,12)+path('M20-36H36Q46-34 52-24H20Z','#5a5a5a',1.1,GLASS)+path('M-64-17H62','#41688f',3)+path('M-21-42-15-49-9-42M-18-49H-12',LINE,1.4)+circle(60,-13,1.7,'#8a6a2a',1,'#f7dd8a')+[-48,-33,30,45].map(x=>wheel(x,5.5,r)).join(''),
  bike:(r,n)=>{const q=r/20,pedal=(a,c)=>path(limb(-6,-30,6*Math.cos(a),-13+6*Math.sin(a),12.6),c,3.4);
    return shadow(28)+spoked(-16,11,r)+spoked(17,11,r)+pedal(q+Math.PI,'#4a4a4a')+path('M-16-11-7-26H10L17-11M-7-26 0-13-16-11M0-13 10-26 9-31H13M-10-28H-4',n%2?'#3c6ea5':'#b5423a',2.4)+circle(0,-13,3,LINE,1.2,'#ddd')+pedal(q,LINE)+path('M-6-31 5-45',SHIRT[(n+1)%3],7.5)+path(limb(5,-44,12,-31,8.2,-1),LINE,3)+head(9,-52)},
  moto:r=>shadow(32)+wheel(-20,10,r)+wheel(21,10,r)+path('M-20-10-8-14H6L21-10M21-10 12-30H8',LINE,2.6)+path('M-24-24Q-14-28-4-26L6-32Q14-30 13-24L6-12H-8Q-10-20-24-24Z',LINE,1.6,'#c9675c')+path(limb(-6,-28,4,-10,11),LINE,3.6)+path('M-6-30 3-44','#4a5a70',8)+path(limb(3,-43,12,-31,8,-1),LINE,3)+circle(6,-52,6,LINE,1.5,'#e8c98a')+path('M8-55.500H12.500V-50H9','#5a5a5a',1,GLASS),
  person:walker,
  stand:(r,n)=>upright(n),
  hunter:(r,n)=>upright(n,'M1-33 6-28 15-32')+path('M3-29 27-40','#5a4326',3),
  suitcase:()=>path('M-7-27V-33H7V-27',LINE,2.6)+path('M-20-24Q-20-27-17-27H17Q20-27 20-24V-4Q20-1 17-1H-17Q-20-1-20-4Z',LINE,1.7,'#c08a52')+path('M-11-27V-1M11-27V-1','#7d5630',3)+path('M-20-14H20','#7d5630',1.2)+path('M-3-17H3V-11H-3Z',LINE,1.1,'#e8d08e'),
  signal:()=>path('M0 0V-34',LINE,3)+path('M-7-62H7V-34H-7Z',LINE,1.6,'#4b4f55')+circle(0,-55,4,'none',0,'#d1453a')+circle(0,-42,4,'none',0,'#6f7a70'),
  biketop:(r,n)=>path('M-20 0H-7M8 0H21',LINE,4)+path('M9-8 12 0 9 8',LINE,2)+path('M-3-6 9-8M-3 6 9 8',LINE,2.6)+`<ellipse cx="-3" cy="0" rx="5" ry="8.500" fill="${SHIRT[n%3]}" stroke="${LINE}" stroke-width="1.400"/>`+circle(2,0,4.4,LINE,1.4,'#f0dcc2'),
  bird:(r,n,T)=>path('M-11-2-23 3-20-4Z',LINE,1.2,'#7d6242')+path('M-13-2Q-5-10 6-8 10-13 15-10L21-8 15-6Q13 1 3 2-7 3-13-2Z',LINE,1.3,'#a98a5e')+`<g transform="translate(-1 -5) scale(1 ${r1(Math.cos(T*50)*.8+.1)||.1})">${path('M-7 0Q-8-14 4-21 7-8 6 0Z',LINE,1.3,'#8d6f46')}</g>`+circle(12,-9,.8,LINE,1,LINE),
  dog:r=>{const a=r/8,leg=(x,q,c)=>path(limb(x,-12,x+7*Math.cos(q),-Math.max(0,-Math.sin(q))*4,7,x>0?1:-1),c,2.8);
    return leg(-12,a+2,'#6b5030')+leg(9,a+4,'#6b5030')+path('M-15-17-24-25',LINE,3)+path('M-16-18Q-6-21 7-18L11-26 14-25 17-27 18-23 26-20Q26-16 18-15L13-9H-13Q-18-10-16-18Z',LINE,1.5,'#b08a5c')+leg(-12,a,'#7a5c36')+leg(9,a+Math.PI,'#7a5c36')+circle(18.5,-21.5,.8,LINE,1,LINE)},
  mouse:(r,n,T)=>path(`M-12 0Q-18 ${r1(6*Math.sin(T*60))}-26 ${r1(-3*Math.sin(T*60))}`,'#a78f84',2)+path('M-13 0Q-12-8-2-8 9-7 17 0 9 7-2 8-12 8-13 0Z',LINE,1.4,'#c2bdb3')+circle(6,-6,3.4,LINE,1.2,'#dcc4bc')+circle(6,6,3.4,LINE,1.2,'#dcc4bc')+circle(12,-2,.7,LINE,1,LINE)+circle(12,2,.7,LINE,1,LINE),
  cartop:(r,n)=>path('M-13-11.500h7M-13 11.500h7M8-11.500h7M8 11.500h7','#222',3)+path('M-21-6Q-21-11-16-11H14Q21-10 22 0 21 10 14 11H-16Q-21 11-21 6Z',LINE,1.6,PAINT[n%3])+path('M4-8.500Q11-7 12 0 11 7 4 8.500 6 0 4-8.500ZM-14-7H-9.500V7H-14Z','#5a5a5a',1.1,GLASS)+path('M-8-8.500H2M-8 8.500H2M17-7.500 20-5M17 7.500 20 5','#777',1.2),
  boat:()=>path('M-34-8Q-41 0-34 8M-41-11Q-50 0-41 11','#8fb3cf',1.8)+path('M-26-10H6Q22-8 31 0 22 8 6 10H-26Z',LINE,1.8,'#fbf9f4')+path('M-22-6.500H5Q16-5 22 0 16 5 5 6.500H-22Z','#a9967a',1.2,'#e8d6b8')+path('M-12-5.500H2V5.500H-12Z',LINE,1.3,'#bccddf')+path('M2-5.500 7-4V4L2 5.500Z','#5a5a5a',1.1,GLASS),
  raft:()=>path([-11,-5.5,0,5.5,11].map(y=>`M-19 ${y}H19`).join(''),'#7a5c36',6)+path([-11,-5.5,0,5.5,11].map(y=>`M-19 ${y}H19`).join(''),'#c49e6a',4)+path('M-11-14V14M11-14V14','#6b5030',1.8),
  sail:()=>path('M-20 3Q0-4 22 3 0 9-20 3Z',LINE,1.4,'#fbf9f4')+path('M1 2 4-38 23-7Q10-2 1 2Z',LINE,1.4,'#e2a35e')+path('M3-18 16-16M2-8 21-8','#a86a2a',1)+path('M-3 2-5-9-2-18 4-14',SHIRT[0],3.4)+circle(-2,-22,3.6,LINE,1.3,'#f0dcc2'),
  plane:()=>path('M30 0Q28-4.500 19-4.500H8L-7-28H-13L-6-4.500H-18L-25-12H-29L-26 0-29 12H-25L-18 4.500H-6L-13 28H-7L8 4.500H19Q28 4.500 30 0Z',LINE,1.6,'#d5dfea')+path('M21-3Q26-2.500 27.500 0 26 2.500 21 3Z','#5a5a5a',1,GLASS)+path('M-24 0H17M3-10-10-26M3 10-10 26','#93a4ba',1.1)+path('M-3-15H5M-3 15H5',LINE,4)+path('M-2-15H4M-2 15H4','#aab7c8',2),
  cannon:()=>path('M-2-16H20V-9H-2Z',LINE,1.6,'#6f6f69')+path('M-20-18H2Q5-18 5-15V-5H-20Z',LINE,1.6,'#a3a39b')+wheel(-14,6,0)+wheel(0,6,0),
  target:r=>path('M-15-12H15V-7H-15Z',LINE,1.4,'#d9b98a')+wheel(-9,5,r)+wheel(9,5,r)+path('M0-12V-26',LINE,2.6)+circle(0,-36,13,ORANGE,2.4,'#fbf6ec')+circle(0,-36,7.5,ORANGE,2)+circle(0,-36,3,ORANGE,1,ORANGE),
  gondola:(r,n)=>path('M0 0-7 8M0 0 7 8',LINE,1.4)+path('M-9 8H9L7 21H-7Z',LINE,1.4,PAINT[n%3])+path('M-6 8V14H6V8','#5a5a5a',1,GLASS),
  balloon:()=>path('M0 24V41',LINE,1.2)+path('M-5 41H5V50H-5Z',LINE,1.4,'#d9b98a')+path('M0-24C24-24 27 4 4 22L3 25H-3L-4 22C-27 4-24-24 0-24Z',LINE,1.6,'#e9dfce')+path('M0-24C12-22 12 6 2 23M0-24C-12-22-12 6-2 23','#bfb096',1.2),
  drone:(r,n,T)=>path('M-20-5 20-5M-13 2 13-12',LINE,2.4)+[[-20,-7],[20,-7],[13,-14],[-13,0]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r1(5+6*Math.abs(Math.cos(T*90+i)))}" ry="2.200" fill="#9fb3c999" stroke="${LINE}" stroke-width="1"/>`).join('')+path('M-7-9H7L5-1H-5Z',LINE,1.4,'#bccddf'),
  squirrel:r=>path('M-9-5Q-24-6-20-18-17-27-9-23-16-19-12-13-9-9-7-8Z',LINE,1.4,'#a9683a')+path('M-10-2Q-10-13 1-12L5-18Q12-20 15-13L10-10Q9-2 4 0H-8Z',LINE,1.4,'#c98a55')+path('M6-18 7-23 9-18',LINE,1.3,'#c98a55')+circle(10,-14.5,.8,LINE,1,LINE)+path(`M4-6H${r1(9+Math.sin(r/5)*2)}`,LINE,2)};
const ABOVE=['cartop','biketop','boat','plane','mouse','raft','bird','balloon','gondola','drone'];

/* ---------- rectangles with a material: (w,h) px, T, a unique id, an angle ---------- */
const fillWith=(id,w,h,size,mark,turn='')=>`<pattern id="${id}" width="${size[0]}" height="${size[1]}" patternUnits="userSpaceOnUse" patternTransform="${turn}">${mark}</pattern><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
const box=(w,h,fill,c=LINE,wd=1.8,r=0)=>`<rect width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${wd}"/>`;
const MATERIAL={
  water:(w,h,T,id,a=0)=>box(w,h,'#d9e7f1','none',0)+fillWith(id,w,h,[70,46],path('M4 12H34M40 35H66','#a4c3db',1.8),`rotate(${-a}) translate(${r1(T*140)})`),
  river:(w,h,T,id,a)=>MATERIAL.water(w,h,T,id,a)+[0,h].map((y,i)=>path(`M0 ${y}H${w}`,LINE,2.4)+path(Array.from({length:w/15|0},(_,k)=>`M${k*15+9} ${y}l${i?-7:7} ${i?8:-8}`).join(''),GREY,1.4)).join(''),
  canal:(w,h,T,id,a)=>MATERIAL.water(w,h,T,id,a)+[0,w].map((x,i)=>path(`M${x} 0V${h}`,LINE,2.4)+path(Array.from({length:h/15|0},(_,k)=>`M${x} ${k*15+9}l${i?8:-8} ${i?-7:7}`).join(''),GREY,1.4)).join(''),
  rock:(w,h,T,id)=>box(w,h,'#e2d3b7','none',0)+fillWith(id,w,h,[46,38],path('M5 9l7-3 6 4M28 24l8 3 5-4M14 30l5-2M34 7l4 1','#bba57e',1.5))+path(`M0 ${h}V0H${w}V${h}`,'#6d5c3f',2.4),
  rain:(w,h,T,id)=>fillWith(id,w,h,[46,58],path('M8 4V20M31 32V48','#8fb0cc',1.8),`translate(0 ${r1(T*580)})`),
  building:(w,h,T,id)=>box(w,h,'#e3ddd0')+fillWith(id,w,h,[w/Math.max(1,Math.round(w/27)),h/Math.max(1,Math.round(h/31))],`<rect x="7" y="9" width="12" height="14" fill="${GLASS}" stroke="#7b7568" stroke-width="1"/>`)+path(`M-4 0H${w+4}`,LINE,3.4),
  wall:(w,h,T,id)=>box(w,h,'#d3a183')+fillWith(id,w,h,[18,12],path('M0 .5H18M0 6.500H18M5 0V6M14 6V12','#9d6c50',1.1)),
  crate:(w,h)=>{const e=Math.min(9,w*.16,h*.16),X=`M${r1(e)} ${r1(e)}L${r1(w-e)} ${r1(h-e)}`,F=`M${r1(e/2)} ${r1(e/2)}H${r1(w-e/2)}V${r1(h-e/2)}H${r1(e/2)}Z`;
    return box(w,h,'url(#g-wood)','#5e4323',2)+path(each(3,i=>`M${r1(w*(i+1)/4)} ${r1(e)}V${r1(h-e)}`),'#9a7340',1.2)+path(X,'#5e4323',e*1.1+2)+path(X,'#dcb985',e*1.1)+path(F,'#5e4323',e+1.6)+path(F,'#e6c795',e)+(w>34?each(4,i=>circle(i&1?w-e/2:e/2,i&2?h-e/2:e/2,1.2,'none',0,'#5e4323')):'')},
  cabin:(w,h)=>path(`M${w/2} -14V-60M${w/2-5} -14V-60`,LINE,1.4)+path(`M${w*.3} 0L${w/2} -14 ${w*.7} 0`,LINE,1.6,'#c9ced6')+box(w,h,'#eaeff4',EDGE,3.4,3)+(h<70?'':[-.36,.01].map(k=>slab(w/2+w*k,16,w*.35,h-30,2,'#f6f8fa','#b9c4d2',1.5)).join('')+slab(w*.34,5,w*.32,6,3,'#fbeeb8','#c9b36a',1.2)+path(`M9 ${h*.62}H${w-9}`,'#8494a6',3.4)+slab(w-15,h*.36,8,20,2,'#8494a6','#5f7391',1)+circle(w-11,h*.36+6,1.8,'none',0,'#fbeeb8')+circle(w-11,h*.36+13,1.8,'none',0,'#cf6f60'))+slab(3,h-9,w-6,7,1,'#aeb8c4','#7f8fa3',1.2),
  screen:(w,h)=>`<g transform="translate(-10 -10)">${box(w+20,h+20,'#5b6470',LINE,1.8,8)}</g>`+path(`M${w/2-26} ${h+10}l-8 18h68l-8-18`,LINE,1.8,'#8d96a3')+box(w,h,'#eef2ea','#3a3f47',1.4),
  walkway:(w,h,T,id)=>box(w,h,'#dedad0')+fillWith(id,w,h,[34,34],path('M8 9l8 8-8 8','#b9b3a4',2.4),`translate(${r1(T*170)})`),
  window:(w,h,T,id)=>box(w,h,'#cfdde8',LINE,1.8,12)+`<g transform="translate(7 7)">${box(w-14,h-14,'#e6eff6','#7b8794',1.4,8)}</g>`+fillWith(id,w-9,h-9,[40,52],path('M30 6l-10 17M12 30l-10 17','#a4c3db',1.8),`translate(${r1(-T*30)} ${r1(T*52)})`),
  tree:(w,h)=>path(`M${w*.4} ${h}L${w*.45} ${h*.2}H${w*.55}L${w*.6} ${h}Z`,'#5e4a2e',1.6,'#a5835a')+[[.2,.3,.3],[.8,.3,.3],[.5,.14,.34],[.5,.4,.36]].map(([x,y,r])=>circle(w*x,h*y,w*r,'none',0,'#a9bf95')).join('')+[[.25,.24],[.7,.36],[.52,.1],[.44,.42],[.8,.24]].map(([x,y])=>path(`M${r1(w*x-6)} ${r1(h*y)}q6-6 12 0`,'#7f9a6b',1.5)).join(''),
  tower:(w,h)=>`<g transform="skewX(-5.600) translate(${r1(h*.098)})">${box(w,h,'#efe6d3')}${Array.from({length:8},(_,k)=>{const y=h*k/8,s=h/8;return path(`M-3 ${r1(y)}H${r1(w+3)}`,LINE,2)+path([0,1,2,3,4].map(i=>`M${r1(w*(i+.22)/5)} ${r1(y+s)}V${r1(y+s*.5)}a${r1(w*.056)} ${r1(w*.056)} 0 0 1 ${r1(w*.112)} 0V${r1(y+s)}`).join(''),'#8d7c5c',1.3,'#d6c6a4')}).join('')}</g>`};

/* ---------- reading the commands ---------- */
const VIEW={yaw:-2.05,pitch:.42};
function flat(p,v){
  if(p.length<3)return [p[0],p[1],0];
  const c=Math.cos(v.yaw),s=Math.sin(v.yaw),x=p[0]-v.o[0],y=p[1]-v.o[1],z=p[2]-v.o[2],d=x*s+y*c;
  return [x*c-y*s,d*Math.sin(v.pitch)+z*Math.cos(v.pitch),z*Math.sin(v.pitch)-d*Math.cos(v.pitch)];
}
// numbers after the points: r, angle... ; a name instead of a point refers to a "p" command
const POINTS={l:2,d:2,b:2,B:2,R:2,n:2,m:2,h:2,t:1,e:1,w:1,c:1,C:1,K:1,A:1,a:1,g:1,f:1,r:1,L:1,x:0},EXTRA={L:1,e:2,c:3,C:1,K:1,A:3,a:3,g:3,f:1,r:2,x:1};
// stage: 0 = question 1 is asked, 1 = it is answered, 2 = question 2 is asked... ; "@2 " = from question 2, "@2+ " = once it is answered, "@2..4 " = until question 4 is answered
const moment=t=>2*parseInt(t)-(t.endsWith('+')?1:2);
function read(src,still,stage=0){
  const pts={},list=[];
  for(let s of src.split(';')){
    const on=s.match(/^@(\d+\+?)(?:\.\.(\d+\+?))? /),from=on?moment(on[1]):0,hide=stage<from||on?.[2]&&stage>moment(on[2]);if(on)s=s.slice(on[0].length);
    if(s[0]==='?'){if(!still)continue;s=s.slice(1)}
    const a=s.split(' ');let k=a.shift();const D=k[0]==='3'?3:2;if(D===3)k=k.slice(1);
    const c={k,D,P:[],n:[],hide,fresh:from>0&&from===stage};list.push(c);
    const nums=n=>a.splice(0,n).map(Number),point=()=>pts[a[0]]?pts[a.shift()]:nums(D);
    const rest=()=>{const t=a.join(' ').split('||');c.t=t[still?0:1]??t[0]};
    if(k==='p'||k==='z'){c.t=a.shift();c.P=[pts[c.t]=nums(D)]}
    else if(k==='o')c.P=[pts[c.t=a[0]]];
    else if(k==='i'){c.t=a.shift();c.P=[nums(D)];c.n=nums(2)}
    else if('sSjy'.includes(k)){if(isNaN(a.at(-1)))c.t=a.pop();while(a.length)c.P.push(nums(D))}
    else if(k==='P'){c.t=a.shift();c.P=[point()];c.n=a.splice(0).map(Number)}
    else if(k==='X'||k==='k'){c.n=nums(k==='X'?2:1);c.P=c.n.map(x=>[x,0]);rest()}
    else if(k==='h'){if(isNaN(a.at(-1)))c.t=a.pop();const [x,y,q]=nums(3);c.P=[[x,y],[q,y]]}
    else if(VEC[k]){const p=point();c.P=[p,nums(D).map((v,i)=>v+p[i])];rest()}
    else if(k==='M'){c.t=a.shift();c.n=a.splice(0).map(Number)}
    else if(D===3&&k==='e'){c.P=[point()];c.n=nums(7);rest()}
    else if(D===3&&(k==='c'||k==='E')){c.P=[point()];c.n=nums(6)}
    else if(D===3&&k==='w'){c.P=[point()];c.n=nums(4);c.cw=a.shift()==='cw';rest()}
    else if(k in POINTS){for(let i=0;i<POINTS[k];i++)c.P.push(point());c.n=nums(EXTRA[k]||0);if(k==='w')c.cw=a.shift()==='cw';if(k==='r'){c.t=a.shift();c.turn=+a[0]||0}else rest()}
    else throw Error('figure command '+s);
  }
  return list;
}
// Points that must fit on the sheet.
function extent({k,D,P,n,t}){
  if(k==='M')return corners(t,n);
  if(k==='P'){const [x,y]=P[0],q=(REACH[t]||(()=>[0,0,0,0]))(...n.slice(1));return [[x+q[0],y+q[1]],[x+q[2],y+q[3]]]}
  if(k==='x')return [[0,0,0],[n[0],0,0],[0,n[0]*1.2,0],[0,0,n[0]]];
  if(k==='r')return [P[0],[P[0][0]+n[0],P[0][1]+n[1]]];
  if(D===2&&'cCKAagf'.includes(k)){const [[x,y]]=P,r=n[0];return [[x-r,y-r],[x+r,y+r]]}
  if(D===3&&k==='c')return ring(P[0],n.slice(1,4),n[0],0,2*Math.PI,12);
  return P;
}
// Points of a 3D circle of centre c, normal n and radius r, from the angle a to b (right-hand rule about n).
function ring(c,n,r,a,b,N=48){
  const l=Math.hypot(...n);n=n.map(v=>v/l);
  let u=Math.abs(n[2])<.9?[-n[1],n[0],0]:[1,0,0];const ul=Math.hypot(...u);u=u.map(v=>v/ul);
  const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
  return Array.from({length:N+1},(_,i)=>{const t=a+(b-a)*i/N;return c.map((q,j)=>q+r*(u[j]*Math.cos(t)+v[j]*Math.sin(t)))});
}

/* ---------- drawing one instant ---------- */
const W=640,MX=66,MY=56;
const fitScale=b=>Math.min((W-2*MX)/(b[2]-b[0]||1),(430-2*MY)/(b[3]-b[1]||1));
const fitHeight=b=>Math.round(Math.max(310,(b[3]-b[1]||1)*fitScale(b)+2*MY));
const see=(b,p)=>{b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1])};
const arrowHead=(x,y,a,c,h)=>path(`M${r1(x)} ${r1(y)}L${r1(x-h*Math.cos(a)+h*.36*Math.sin(a))} ${r1(y-h*Math.sin(a)-h*.36*Math.cos(a))}L${r1(x-h*Math.cos(a)-h*.36*Math.sin(a))} ${r1(y-h*Math.sin(a)+h*.36*Math.cos(a))}Z`,'none',0,c);
const turned=(p,a,svg)=>`<g transform="translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(a)})">${svg}</g>`;
const nice=t=>{t=t.trim();if(!t.includes('$'))t=t.replace(/-(?=\d)/g,'−');return t.replace(/^([A-Za-z])('?)$/,(_,a,q)=>`$${a}${q}$`)};
const guess=t=>t.replace(/\\[a-z]+|[${}^_\\~,]/gi,'').length*9.5+8;

function drawing(list,{T,still,b,H,view,id,fade}){
  const s=fitScale(b),ox=W/2-(b[0]+b[2])/2*s,oy=H/2+5+(b[1]+b[3])/2*s;
  const px=p=>{const q=flat(p,view);return [ox+q[0]*s,oy-q[1]*s,q[2]]};
  const items=[],tags=[],walls=[],blocks=[],count={},solids={};
  // kind of ground, from what stands on it
  const has=(k,...l)=>list.some(c=>c.k===k&&l.includes(c.t)),outside=has('r','cabin')||list.some(c=>c.k==='h'&&c.P[1][0]<c.P[0][0])?'':has('i','train')?'rail':has('i','car','bus','moto','bike','signal')?'road':has('i','person','stand','hunter','cannon','target','balloon')||has('r','building','tower','tree','rock')?'grass':'';
  count.view=0;
  // roads seen from above lie in a meadow
  if(has('i','cartop','biketop'))items.push([-2,0,`<rect x="10" y="10" width="${W-20}" height="${H-20}" rx="14" fill="#ecebc9"/>`+path(each(H/34-1|0,j=>each(15,i=>`M${i*41+(j&1?44:26)} ${j*34+40}q-1-6-4-8m4 8q0-7 1-10m-1 10q2-5 5-7`)),'#d3d5a3',1.4)]);
  // arrows that start together carry their names at their tips, unless the tip belongs to a triangle of vectors
  const shafts=list.filter(c=>VEC[c.k]&&!c.hide).map(c=>c.P.map(px)).filter(([p,q])=>Math.hypot(q[0]-p[0],q[1]-p[1])>6),close=(a,b,d)=>Math.hypot(a[0]-b[0],a[1]-b[1])<d;
  const atTip=(p,q)=>{let same=0,used=0;for(const [a,b] of shafts){if(close(a,p,1)&&close(b,q,1))continue;same||=close(a,p,8);used||=close(a,q,9)||close(b,q,9)}return same&&!used};
  let links=list.some(c=>c.k==='B')?1:0; // links take the next colour; the slotted one is steel
  let dim=1; // opacity of what has just appeared
  const put=(z,near,svg)=>items.push([z,near,dim<1?`<g opacity="${dim}">${svg}</g>`:svg]);
  const wall=(p,q,w)=>walls.push([p[0],p[1],q[0],q[1],w]);
  const tag=(x,y,t,c=INK)=>{if(t&&t.trim())tags.push({x,y,t:nice(t),c,dim})};
  // beside a segment, at its middle; "~" at the start of the text moves it to the other side
  const beside=(p,q,t,c,gap=0)=>{
    if(!t||!t.replace('~','').trim())return;
    const a=Math.atan2(q[1]-p[1],q[0]-p[0]);let nx=Math.sin(a),ny=-Math.cos(a);
    if(ny>.01||(Math.abs(ny)<=.01&&nx<0)){nx=-nx;ny=-ny}
    if(t[0]==='~'){t=t.slice(1);nx=-nx;ny=-ny}
    tag((p[0]+q[0])/2+nx*(11+gap+guess(t)/2),(p[1]+q[1])/2+ny*(17+gap),t,c)};
  const arrow=(p,q,c,w)=>{const a=Math.atan2(q[1]-p[1],q[0]-p[0]),l=Math.hypot(q[0]-p[0],q[1]-p[1]),h=Math.min(10+2*w,l*.7);return line(p,[q[0]-h*.8*Math.cos(a),q[1]-h*.8*Math.sin(a)],c,w,'stroke-linecap="butt"')+arrowHead(q[0],q[1],a,c,h)};
  const arcPts=(x,y,r,a,e,N=30)=>Array.from({length:N+1},(_,i)=>{const u=(a+(e-a)*i/N)*RAD;return [x+r*Math.cos(u),y-r*Math.sin(u)]});
  const along=(pts,w)=>{for(let i=3;i<pts.length;i+=3)wall(pts[i-3],pts[i],w)};
  const pins=new Set(list.filter(c=>c.k==='b'||c.k==='B').flatMap(c=>c.P.map(String))),pivots=new Set(list.filter(c=>c.k==='o').map(c=>c.t));
  const road=(d,w=38)=>{put(.5,0,path(d,'#d7d2c5',w,'none','stroke-linecap="butt"'));put(.6,0,path(d,'#fcefe1',1.8,'none','stroke-dasharray="11 9"'))};
  for(const c of list){
    if(c.hide)continue;
    dim=c.fresh?r1(fade):1;
    const {k,D,n,t,cw}=c,Q=c.P.map(px),[p,q]=Q,z3=D===3,near=z3&&p?Q.reduce((m,v)=>m+v[2],0)/Q.length:0,solid=z=>z3?3:z;
    if(k==='M'){const m=model(t,n);(solids[UNDER[t]||3.1]??=[]).push(...m);for(const f of m)if(f.G&&f.G.length===2){const [e,g]=f.G.map(q=>px(V3.mean(q.slice(1))));wall(e,g,.8)}}
    else if(k==='r'){const w=n[0]*s,h=n[1]*s,a=c.turn;put(0,0,`<g transform="translate(${r1(p[0])} ${r1(p[1]-h)})">${MATERIAL[t](r1(w),r1(h),T,`${id}m${items.length}`,a)}</g>`)}
    else if(k==='P')put(PROP_LAYER[t]??2.2,0,turned(p,-(n[0]||0),PROP[t](s,n.slice(1),p[0],T)));
    else if(k==='l'){put(solid(3),near,line(p,q,z3?EDGE:INK,2.4));wall(p,q,.6)}
    else if(k==='d'){put(solid(3),near,line(p,q,GREY,2,DASH));wall(p,q,.35)}
    else if(k==='R')road(poly(Q));
    else if(k==='A')road(poly(arcPts(p[0],p[1],n[0]*s,n[1],n[2],50)));
    else if(k==='K')road(poly(arcPts(p[0],p[1],n[0]*s,0,360,72))+'Z');
    else if(k==='b'||k==='B'){
      const w=k==='B'?21:z3?12:13,cap=k==='B'?'square':'round';wall(p,q,1.2);
      if(z3&&k==='B')put(1.9,0,line(p,q,'#6b4b30',10,'stroke-linecap="butt"')+line(p,q,'#a5815c',5.5,'stroke-linecap="butt"'));
      else if(z3)put(4,near+.01,line(p,q,'#56657d',w,`stroke-linecap="${cap}"`)+line(p,q,'#a9b7ca',w-3.4,`stroke-linecap="${cap}"`)+line([p[0],p[1]-1.6],[q[0],q[1]-1.6],'#d3dce8',2.2));
      else{const m=t||(pivots.size?['steel','bronze','green'][k==='B'?0:links++%3]:'steel');put(k==='B'?3.9:4,0,turned(p,Math.atan2(q[1]-p[1],q[0]-p[0])/RAD,PART[k==='B'?'slot':BEAMS.includes(t)?t:'bar'](Math.hypot(q[0]-p[0],q[1]-p[1]),m)))}}
    else if(k==='h'){const g=Math.sign(q[0]-p[0]),x0=Math.min(p[0],q[0]),w=Math.abs(q[0]-p[0]),y=p[1],N=w/15|0;let d='';for(let i=0;i<N;i++)d+=`M${r1(x0+i*15+11)} ${r1(y)}l${-8*g} ${9*g}`;
      const G=g>0&&(t||outside)in GROUND&&(t||outside);
      if(G){if(!count.view++)put(-1,0,G in {floor:1,ice:1}?'':scenery(G,x0,x0+w,y));put(1,0,GROUND[G](x0,y,w))}
      else put(1,0,`<rect x="${r1(x0)}" y="${r1(g>0?y:y-9)}" width="${r1(w)}" height="9" fill="#e6dcc6"/>`+path(d,GREY,1.5)+path(`M${r1(x0)} ${r1(y)}h${r1(w)}`,LINE,2.6));wall(p,q,.6)}
    else if(k==='c'&&z3){
      const [r,ax,ay,az,ang=0,thick=0]=n,N=[ax,ay,az],level=Math.abs(az)>.95,wood=level&&thick,edge=wood?'#7a5a3f':EDGE;
      const d=C=>poly(ring(C,N,r,0,2*Math.PI).map(px))+'Z',low=c.P[0].map((v,i)=>v-N[i]*thick);
      put(level?1+c.P[0][2]*1e-3:3,near,(thick?path(d(low),wood?'#8a6b4f':EDGE,1.6,wood?'#c9a98a':'#c3cfdf'):'')+path(d(c.P[0]),edge,2.2,wood?'#ead7bf':STEEL,'fill-opacity=".93"')+(ang===-1?'':path([0,1,2,3,4,5,6,7].map(i=>{const e=px(ring(c.P[0],N,r,ang*RAD+i*Math.PI/4,0,1)[0]);return `M${r1(p[0])} ${r1(p[1])}L${r1(e[0])} ${r1(e[1])}`}).join(''),wood?'#d3b594':SPOKE,1.5)));
      along(ring(c.P[0],N,r,0,2*Math.PI,24).map(px),.3)}
    else if(k==='E'){ // solid of revolution shaped like an egg: its outline is an ellipse in every view
      const [L,r,...ax]=n,l=Math.hypot(...ax),e=px(c.P[0].map((v,i)=>v+ax[i]/l)),u=[(e[0]-p[0])/s,(e[1]-p[1])/s],R=Math.sqrt(r*r+(L*L-r*r)*(u[0]**2+u[1]**2))*s,rot=`transform="rotate(${r1(Math.atan2(u[1],u[0])/RAD)} ${r1(p[0])} ${r1(p[1])})"`;
      put(3,near,`<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(R)}" ry="${r1(r*s)}" fill="${L<1?GLASS:'#c4d2e2'}" stroke="${LINE}" stroke-width="1.800" ${rot}/>`)}
    else if('cCgf'.includes(k)&&!z3){
      const r=n[0]*s,[x,y]=p,a=n[1]||0,teeth=n[2]||0,rim=arcPts(x,y,r,0,360,36);along(rim,.35);
      if(k==='C')put(2,0,circle(x,y,r,GREY,2,'none',DASH));
      else if(k==='f')put(2,0,path(Array.from({length:60},(_,i)=>{const u=i*6*RAD;return `M${r1(x+r*Math.cos(u))} ${r1(y+r*Math.sin(u))}L${r1(x+(r+7)*Math.cos(u+.03))} ${r1(y+(r+7)*Math.sin(u+.03))}`}).join(''),'#8c9ab0',1.6)+circle(x,y,r+5,'#8494a6',12)+circle(x,y,r,'#4d5766',2,'#f3f1ea')+circle(x,y,r+11,'#4d5766',1.8));
      else put(2,0,turned(p,-a,k==='g'?PART.gear(r,teeth):PART[t||'disc'](r,teeth===1)))}
    else if(k==='a')put(3,0,path(poly(arcPts(p[0],p[1],n[0]*s,n[1],n[2],50)),INK,2.6));
    else if(k==='s'||k==='S'){put(solid(3),near,path(poly(Q),k==='S'?EDGE:'#3d6aa8',2.8,k==='S'?STEEL:'none'));along(Q,.5)}
    else if(k==='y'){const low=Math.max(...Q.map(v=>v[1])),[fill,edge,top]=SOIL[t||'earth'],d=poly([...Q,[Q.at(-1)[0],low],[p[0],low]])+'Z',i2=`${id}y${items.length}`;
      put(.2,0,`<clipPath id="${i2}"><path d="${d}"/></clipPath>`+path(d,'none',0,fill)+`<g clip-path="url(#${i2})">${path(poly(Q),top,t?26:18)}${t&&t!=='road'?'':path(Array.from({length:Math.max(0,(low-Math.min(...Q.map(v=>v[1])))/26|0)*24},(_,i)=>`M${r1(p[0]+(i%24)*27+(i/24&1)*13)} ${r1(low-8-(i/24|0)*26)}q4-4 8 0`).join(''),'#cbb288',1.6)}</g>`+path(poly(Q),edge,2.8));along(Q,.5)}
    else if(k==='L'){put(4.5,0,turned(p,-n[0],PART.collar()));blocks.push([p[0]-15,p[1]-12,p[0]+15,p[1]+12])}
    else if(k==='j'){const m=T*(Q.length-1),i=Math.min(m|0,Q.length-2),w=m-i,e=[Q[i][0]+(Q[i+1][0]-Q[i][0])*w,Q[i][1]+(Q[i+1][1]-Q[i][1])*w];
      put(solid(3.2),near,path(poly(Q),'#d99f98',2,'none',DASH)+path(poly([...Q.slice(0,i+1),e]),RED,3));along(Q,.45)}
    else if(k==='X'){const [x0,x1]=n;put(1,0,arrow(p,[q[0]+14,q[1]],INK,2.2));wall(p,q,.5);tag(q[0]+6,q[1]-18,t==='-'?'$x$':'$x$ (m)',INK);
      if(t!=='-'){const st=nearStep((x1-x0)/9);let d='';for(let v=Math.ceil(x0/st)*st;v<x1-st*.3;v+=st){const g=px([v,0]);d+=`M${r1(g[0])} ${r1(g[1]-5)}v10`;tag(g[0],g[1]+19,String(+v.toFixed(6)),GREY)}put(1,0,path(d,INK,1.6))}}
    else if(k==='k'){put(7,0,path(`M${r1(p[0])} ${r1(p[1]-10)}v20`,TEAL,3));tag(p[0],p[1]+42,t,TEAL)}
    else if(k==='x'){const L=n[0];const axes=(t||'$x$,$y$,$z$').split(',');[[L,0,0],[0,L*1.2,0],[0,0,L]].forEach(([x,y,z],i)=>{const name=axes[i];const o=px([0,0,0]),e=px([x,y,z]),u=Math.hypot(e[0]-o[0],e[1]-o[1])||1;put(z?3:1.5,(o[2]+e[2])/2,arrow(o,e,INK,2));wall(o,e,.5);if(u>25)tag(e[0]+15*(e[0]-o[0])/u,e[1]+15*(e[1]-o[1])/u,name)})}
    else if(k==='m'){const a=Math.atan2(q[1]-p[1],q[0]-p[0]),e=v=>`M${r1(v[0]+7*Math.sin(a))} ${r1(v[1]-7*Math.cos(a))}L${r1(v[0]-7*Math.sin(a))} ${r1(v[1]+7*Math.cos(a))}`;
      put(6,0,line(p,q,TEAL,2)+path(e(p)+e(q),TEAL,2)+(Math.hypot(q[0]-p[0],q[1]-p[1])>44?arrowHead(p[0],p[1],a+Math.PI,TEAL,9)+arrowHead(q[0],q[1],a,TEAL,9):''));wall(p,q,.7);beside(p,q,t,TEAL)}
    else if(k==='n')beside(p,q,t,TEAL,5);
    else if(k==='t')tag(p[0],p[1],t,'#5b5548');
    else if(k==='i'){const up=ABOVE.includes(t),flip=n[1]===-1,i=count[t]=(count[t]??-1)+1,S=z3?1:1.12,ang=n[0]||0;
      put(solid(5),near+.02,`<g transform="translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(-ang)}) scale(${flip?-S:S} ${S})">${ICON[t](p[0]*(flip?-1:1)/S,i,T)}</g>`);
      const w={car:42,bus:58,train:66}[t]||(up?15:14),h={bus:52,train:46,car:36}[t]||(up?14:46);blocks.push(up?[p[0]-w,p[1]-h,p[0]+w,p[1]+h]:[p[0]-w,p[1]-h,p[0]+w,p[1]])}
    else if(k==='e'){
      let arc;if(z3){const [r,...uv]=n,u=uv.slice(0,3),v=uv.slice(3),lu=Math.hypot(...u),lv=Math.hypot(...v),g=Math.acos(clamp((u[0]*v[0]+u[1]*v[1]+u[2]*v[2])/lu/lv,-1,1))||.01;arc=Array.from({length:17},(_,i)=>{const w=i/16;return px(c.P[0].map((o,j)=>o+r*(Math.sin((1-w)*g)*u[j]/lu+Math.sin(w*g)*v[j]/lv)/Math.sin(g)))})}
      else arc=arcPts(p[0],p[1],36,n[0],n[1]);
      put(2.5,0,path(poly([p,...arc])+'Z','none',0,TEAL,'fill-opacity=".13"'));put(6,0,path(poly(arc),TEAL,2.4));
      const m=arc[arc.length>>1],l=Math.hypot(m[0]-p[0],m[1]-p[1])||1,g=l+12+Math.min(guess(t)/3,14);tag(p[0]+(m[0]-p[0])/l*g,p[1]+(m[1]-p[1])/l*g,t,TEAL);along(arc,.6)}
    else if(k==='w'){
      const pts=z3?ring(c.P[0],cw?n.slice(1).map(v=>-v):n.slice(1),n[0],.5,5.2,36).map(px):arcPts(p[0],p[1],33,cw?160:20,cw?20:160);
      const e=pts.at(-1),f=pts.at(-4),a=Math.atan2(e[1]-f[1],e[0]-f[0]);put(z3?6:6.5,near,path(poly(pts.slice(0,-2)),GREEN,3.2)+arrowHead(e[0]+4*Math.cos(a),e[1]+4*Math.sin(a),a,GREEN,15));along(pts,.8);
      if(z3){const x=Math.max(...pts.map(v=>v[0]));tag(x+8+guess(t)/2,p[1]-4,t,GREEN)}else tag(p[0],p[1]-48,t,GREEN)}
    else if(k==='o')put(3.5,0,turned(p,0,PART.bracket())),blocks.push([p[0]-33,p[1]+18,p[0]+33,p[1]+40],[p[0]-18,p[1]-12,p[0]+18,p[1]+18]);
    else if(k==='p'){const pin=pins.has(String(c.P[0]))||pivots.has(t);
      put(9,near,pin?circle(p[0],p[1],6,LINE,2,'#fdfaf3')+(pivots.has(t)?circle(p[0],p[1],1.8,'none',0,LINE):''):t==='•'?circle(p[0],p[1],6.4,'#7d1c15',1.2,'url(#b-red2)'):circle(p[0],p[1],5.6,'none',0,INK));
      blocks.push([p[0]-6,p[1]-6,p[0]+6,p[1]+6]);if(t!=='•')tag(p[0]-(t.length>2?0:17),p[1]+18,t.length<3?`$${t}$`:t)}
    else if(k==='z'){put(2.9,near,circle(p[0],p[1],7,LINE,2,'#fdf3e4')+circle(p[0],p[1],2.6,'none',0,LINE));blocks.push([p[0]-7,p[1]-7,p[0]+7,p[1]+7]);tag(p[0]-(t.length>2?0:18),p[1]+19,t.length<3?`$${t}$`:t)}
    else if(VEC[k]&&Math.hypot(q[0]-p[0],q[1]-p[1])>6){const col=VEC[k],a=Math.atan2(q[1]-p[1],q[0]-p[0]);put(8,near,arrow(p,q,col,k==='vo'||k==='vk'?2.8:4));wall(p,q,1.4);
      if(k==='vo'||k==='vk'||z3||atTip(p,q))tag(q[0]+(13+guess(t.replace('~',''))/3*Math.abs(Math.cos(a)))*Math.cos(a),q[1]+17*Math.sin(a),t.replace('~',''),col);else beside(p,q,t,col)}
  }
  for(const z in solids)items.push([+z,0,solid(solids[z],px,view,s)]);
  return {svg:items.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(i=>i[2]),tags,walls,blocks,H};
}
const BEAMS=['lattice','ram','arm','boom','spring'],PROP_LAYER={rocket:-.5,sky:-1.5,face:.5,town:.1,field:.1,poolside:.1,igloo:.4,watch:1.5,board:1.2,tank:1.5,trestle:3,gripper:4.2,nail:1.3,turret:4.5,strap:3.2,hook:3.2,stone:4.4,weight:3.5,ruler:.6,plate:.6,cylinder:1.5};
const nearStep=v=>{const e=10**Math.floor(Math.log10(v)),m=v/e;return (m<=1?1:m<=2?2:m<=5?5:10)*e};

// Graph: "g x,y;x,y... | x name | y name" (G: smooth curve). Positive areas are blue, negative ones red.
function graph(src,T,still,id){
  const H=430,[p,xl,yl]=src.slice(2).split(' | '),P=p.split(';').map(q=>q.split(',').map(Number)),b=[0,0,0,0],items=[],tags=[],walls=[];P.forEach(q=>see(b,q));
  const X=x=>62+(x-b[0])*(W-140)/(b[2]-b[0]),Y=y=>H-46-(y-b[1])*(H-104)/(b[3]-b[1]),x0=X(0),y0=Y(0),Q=P.map(q=>[X(q[0]),Y(q[1])]),area=poly(Q)+`L${r1(Q.at(-1)[0])} ${r1(y0)}L${r1(x0)} ${r1(y0)}Z`;
  const tag=(x,y,t,c=INK)=>tags.push({x,y,t:nice(t),c});let grid='';
  const sx=nearStep((b[2]-b[0])/8),sy=nearStep((b[3]-b[1])/7);
  for(let v=0;v<=b[2]+1e-9;v+=sx){grid+=`M${r1(X(v))} 34V${H-30}`;if(v)tag(X(v),y0+15,String(+v.toFixed(6)),GREY)}
  for(let v=Math.ceil(b[1]/sy)*sy;v<=b[3]+1e-9;v+=sy){grid+=`M${x0} ${r1(Y(v))}H${W-60}`;tag(x0-20,Y(v),String(+v.toFixed(6)),GREY)}
  items.push(path(grid,'#e4dcc9',1.2),`<clipPath id="${id}u"><path d="M0 0H${W}V${y0}H0Z"/></clipPath><clipPath id="${id}d"><path d="M0 ${y0}H${W}V${H}H0Z"/></clipPath>`+(!/^\$[va]/.test(yl)?'':path(area,'none',0,BLUE,`fill-opacity=".13" clip-path="url(#${id}u)"`)+path(area,'none',0,RED,`fill-opacity=".13" clip-path="url(#${id}d)"`)),  // the area means something under v(t) and a(t) only
    path(`M${x0-10} ${r1(y0)}H${W-48}M${x0} ${H-24}V26`,INK,2.2)+arrowHead(W-38,y0,0,INK,14)+arrowHead(x0,16,-Math.PI/2,INK,14),path(poly(Q),'#2f5f9e',3.8));
  for(let i=1;i<Q.length;i++)walls.push([...Q[i-1],...Q[i],1]);
  if(src[0]==='g')P.forEach((q,i)=>{items.push(circle(Q[i][0],Q[i][1],5.5,'#fdfaf3',1.5,'#2f5f9e'));tag(Q[i][0]+(i?0:44),Q[i][1]+(q[1]>=0?-20:20),`(${q[0]}, ${q[1]})`)});
  if(!still){const u=b[0]+(b[2]-b[0])*T,i=Math.max(1,P.findIndex(q=>q[0]>=u)),[a,c]=[P[i-1],P[i]],v=a[1]+(c[1]-a[1])*(u-a[0])/(c[0]-a[0]||1);items.push(path(`M${r1(X(u))} ${r1(y0)}V${r1(Y(v))}H${x0}`,RED,1.8,'none',DASH)+circle(X(u),Y(v),7,'#fdfaf3',2,RED))}
  tag(W-44,y0-20,xl,INK);tag(x0+(yl.length>13?66:44),18,yl,INK);
  return {svg:items,tags,walls,blocks:[],H};
}

/* ---------- labels: each takes the free place nearest to its own ---------- */
const TRY=[[0,0]];for(const r of [9,18,28,40,54])for(let i=0;i<8;i++)TRY.push([r1(r*Math.cos(i*Math.PI/4)),r1(r*Math.sin(i*Math.PI/4))]);
// length of the segment inside the rectangle
function inside([x1,y1,x2,y2],l,t,r,b){
  if(Math.max(x1,x2)<l||Math.min(x1,x2)>r||Math.max(y1,y2)<t||Math.min(y1,y2)>b)return 0;
  let a=0,e=1;const dx=x2-x1,dy=y2-y1;
  for(const [p,q] of [[-dx,x1-l],[dx,r-x1],[-dy,y1-t],[dy,b-y1]]){if(!p){if(q<0)return 0}else{const u=q/p;p<0?a=Math.max(a,u):e=Math.min(e,u)}}
  return e>a?(e-a)*Math.hypot(dx,dy):0;
}
const overlap=(a,l,t,r,b)=>Math.max(0,Math.min(a[2],r)-Math.max(a[0],l))*Math.max(0,Math.min(a[3],b)-Math.max(a[1],t));
function settle(tags,{walls,blocks,H},smooth){
  const done=[];
  tags.forEach(g=>{
    const w=g.w/2+2,h=g.h/2+1,x0=clamp(g.x,w,W-w),y0=clamp(g.y,h+2,H-h-2);let best=1/0,at;
    for(const [dx,dy] of TRY){
      const x=clamp(x0+dx,w,W-w),y=clamp(y0+dy,h+2,H-h-2),l=x-w,t=y-h,r=x+w,b=y+h;
      let cost=.55*Math.hypot(x-x0,y-y0)+(smooth&&g.old?.5*Math.hypot(x-x0-g.old[0],y-y0-g.old[1]):0);
      for(const a of done)cost+=.35*overlap(a,l,t,r,b);
      for(const a of blocks)if(cost<best)cost+=.25*overlap(a,l,t,r,b);
      for(const a of walls){if(cost>=best)break;cost+=a[4]*inside(a,l,t,r,b)}
      if(cost<best){best=cost;at=[x-x0,y-y0]}
      if(!cost)break;
    }
    if(smooth&&g.old)at=[0,1].map(i=>g.old[i]+clamp(at[i]-g.old[i],-3,3));
    g.old=at;g.x=x0+at[0];g.y=y0+at[1];done.push([g.x-w,g.y-h,g.x+w,g.y+h]);
  });
}

/* ---------- a figure in the page ---------- */
let figures=0;
// draw(T, still): still = the original figure of the statement, with its given lengths and angles.
function figure(ex){
  const id='f'+figures++,f=h('div.fig',{role:'img','aria-label':'Sketch of the situation in the statement'}),isGraph=/^g /i.test(ex.f),is3=/(^|;)\??3/.test(ex.f);
  const at=T=>{const N=(ex.k[0]?.length??2)-1,u=T*N,i=Math.min(u|0,N-1),w=u-i;return ex.f.replace(/#(\d+)/g,(_,k)=>{const a=ex.k[k],d=a[i+1]-a[i];return a[i]+d*(w<1&&Math.abs(d)>170?0:w)})};
  const [from,mode]=ex.o.split(' '),view={...VIEW,o:[0,0,0]},home={...view};
  const empty=()=>[1/0,1/0,-1/0,-1/0],wide=empty();let near=wide,H=430,now=[+from,true],els=[],gs=[],stage=0,fade=1;
  if(!isGraph){
    const all=Array.from({length:ex.k.length?25:1},(_,i)=>read(at(i/24),true).flatMap(extent)),mine=read(at(+from),true).flatMap(extent);
    if(is3){const lo=[1/0,1/0,1/0],hi=[-1/0,-1/0,-1/0];all.flat().forEach(p=>p.forEach((v,i)=>{lo[i]=Math.min(lo[i],v);hi[i]=Math.max(hi[i],v)}));home.o=view.o=lo.map((v,i)=>(v+hi[i])/2)}
    all.flat().concat(mine).forEach(p=>see(wide,flat(p,view)));
    // "near": the original figure gets its own, larger scale (for mechanisms that sweep a wide area)
    if(mode==='near'){near=empty();mine.forEach(p=>see(near,flat(p,view)))}
    H=Math.max(fitHeight(wide),fitHeight(near));
  }
  f.innerHTML='<svg aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"></svg>';
  const svg=f.firstChild;svg.setAttribute('viewBox',`0 0 640 ${H}`);f.style.aspectRatio=`640/${H}`;
  function draw(T,still,smooth){
    now=[T,still];
    const d=isGraph?graph(ex.f,T,still,id):drawing(read(at(T),still,stage),{T,still,b:still?near:wide,H,view,id,fade}),unit=W/(f.clientWidth||W);
    d.svg.forEach((s,i)=>{let g=gs[i];if(!g){g=gs[i]={n:document.createElementNS('http://www.w3.org/2000/svg','g')};svg.append(g.n)}if(g.s!==s)g.n.innerHTML=g.s=s});
    gs.splice(d.svg.length).forEach(g=>g.n.remove());
    d.tags.forEach((g,i)=>{let e=els[i];
      if(!e||e.t!==g.t){const b=h('b',{},g.t);e?e.b.replaceWith(b):f.append(b);e=els[i]={t:g.t,b}}
      if(!e.w||e.u!==unit){e.w=e.b.offsetWidth*unit;e.h=e.b.offsetHeight*unit;e.u=unit}
      g.w=e.w||guess(g.t);g.h=e.h||20;g.old=e.old});
    els.splice(d.tags.length).forEach(e=>e.b.remove());
    settle(d.tags,d,smooth);
    d.tags.forEach((g,i)=>{const e=els[i];e.old=g.old;e.b.style.cssText=`left:${r1(g.x)/6.4}%;top:${r1(g.y)/H*100}%;color:${g.c};opacity:${g.dim??1}`});
  }
  const original=()=>{Object.assign(view,home);draw(+from,true)};
  // Shows the figure as it is at a stage of the solution; what is new fades in.
  function show(s){
    if(s===stage)return;
    stage=s;const t0=show.t0=performance.now();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){draw(...now);return}
    (function grow(){if(show.t0!==t0)return;fade=clamp((performance.now()-t0)/500,.05,1);draw(...now);if(fade<1)requestAnimationFrame(grow)})();
  }
  original();
  return {el:f,draw,original,show,is3,from:+from,dur:ex.d||(isGraph?6:0),refresh:()=>draw(...now),
    turn(dx,dy){view.yaw-=dx*.009;view.pitch=clamp(view.pitch+dy*.007,.06,1.45);draw(...now)}};
}
