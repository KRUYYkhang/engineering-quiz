/* Solid machines for the 3D figures: "3M name numbers" in a figure draws MODEL[name](numbers).
   A model is a list of parts (faces, grids, lines) in the units of the exercise. They are shaded, sorted from far to near and drawn together. */
const V3={add:(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit:a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},mean:P=>[0,1,2].map(i=>P.reduce((s,p)=>s+p[i],0)/P.length)};
const SUN=V3.unit([-.45,.75,.6]); // the light, seen by the reader: right, up, towards us
const YELLOW='#e9b93c',DARK='#565b63',IRON='#8f9aa8',PALE='#c9d2dc',PANE='#bcd6e6',WOOD='#d9b27c',CONCRETE='#c4bfb3',BLUEMETAL='#6d9cbb',BRASS='#d1a04a',GREENMETAL='#7fa38b',REDPAINT='#c85a4a';
const tint=(memo=>(c,l)=>{l=Math.round(l*30);return memo[c+l]??=(n=>'#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(l<=30?v*l/30:v+(255-v)*(l/30-1)).toString(16).padStart(2,'0')).join(''))(parseInt(c.slice(1),16))})({});

let parts; // the list that is being filled
// o + a X + b Y + c Z
const place=(o,X,Y,Z)=>Object.assign((a,b,c)=>[0,1,2].map(i=>o[i]+a*X[i]+b*Y[i]+c*Z[i]),{X,Y,Z});
// a flat face; out points to the outside of the solid. two: seen from both sides
const face=(P,c,out,more)=>parts.push({P,c,out,...more});
const rodLine=(p,q,w,c)=>parts.push({P:[p,q],c,w});
function block(at,[a0,a1],[b0,b1],[c0,c1],c,more){
  const p=(i,j,k)=>at(i?a1:a0,j?b1:b0,k?c1:c0),neg=v=>v.map(x=>-x);
  for(const s of [0,1]){
    face([p(s,0,0),p(s,1,0),p(s,1,1),p(s,0,1)],c,s?at.X:neg(at.X),more);
    face([p(0,s,0),p(1,s,0),p(1,s,1),p(0,s,1)],c,s?at.Y:neg(at.Y),more);
    face([p(0,0,s),p(1,0,s),p(1,1,s),p(0,1,s)],c,s?at.Z:neg(at.Z),more)}
}
// a polygon of the plane (a, c), given anticlockwise, with the thickness b0 to b1
function prism(at,poly,b0,b1,c,more){
  face(poly.map(([a,z])=>at(a,b0,z)),c,at.Y.map(v=>-v),more);face(poly.map(([a,z])=>at(a,b1,z)),c,at.Y,more);
  poly.forEach(([a,z],i)=>{const [e,f]=poly[(i+1)%poly.length];face([at(a,b0,z),at(e,b0,f),at(e,b1,f),at(a,b1,z)],c,V3.add(at.X.map(v=>v*(f-z)),at.Z,a-e),more)});
}
// rings of points joined together: tubes, cones, fuselages. c can be a function of the ring and of the side
const loft=(G,c,more)=>parts.push({G,c,...more});
const cap=(R,c,out,more)=>face(R.slice(0,-1),c,out,more);
function tube(p,q,r,c,{r2=r,N=14,ends=true,...more}={}){
  const n=V3.unit(V3.sub(q,p)),A=ring(p,n,r,0,2*Math.PI,N),B=ring(q,n,r2,0,2*Math.PI,N);loft([A,B],c,more);
  if(ends){cap(A,c,n.map(v=>-v),more);cap(B,c,n,more)}
}
function ball(o,r,c,N=12){loft(Array.from({length:N/2+1},(_,i)=>{const t=Math.PI*(i/(N/2)-.5);return ring([o[0],o[1],o[2]+r*Math.sin(t)],[0,0,1],Math.max(1e-3,r*Math.cos(t)),0,2*Math.PI,N)}),c)}
const torus=(o,n,R,r,c,N=20)=>{n=V3.unit(n);const C=ring(o,n,R,0,2*Math.PI,N);loft(C.map(p=>{const e=V3.unit(V3.sub(p,o));return Array.from({length:9},(_,j)=>{const t=j*Math.PI/4;return V3.add(V3.add(p,e,r*Math.cos(t)),n,-r*Math.sin(t))})}),c)};
// lattice beam from p to q: four chords and their braces. up: a direction across the beam
function truss(p,q,w,up,c,{w2=w,n=8,t=.07}={}){
  const u=V3.unit(V3.sub(q,p)),s=V3.unit(V3.cross(u,up)),v=V3.cross(s,u),at=(k,i)=>{const o=p.map((x,j)=>x+(q[j]-x)*k),h=(w+(w2-w)*k)/2,[a,b]=[[1,1],[-1,1],[-1,-1],[1,-1]][i&3];return V3.add(V3.add(o,s,a*h),v,b*h)};
  for(let i=0;i<4;i++)for(let k=0;k<n;k++){rodLine(at(k/n,i),at((k+1)/n,i),t,c);rodLine(at(k/n,i+(k&1)),at((k+1)/n,i+1-(k&1)),t*.55,c);rodLine(at((k+1)/n,i),at((k+1)/n,i+1),t*.55,c)}
}
const cable=(p,q,w=.035)=>rodLine(p,q,w,'#4b4b4b');
// hydraulic cylinder: a barrel and its bright rod
const ram=(p,q,r,c=DARK)=>{const m=V3.add(p,V3.sub(q,p),.58);tube(p,m,r,c);tube(m,q,r*.55,'#dfe4ea')};
const shade=(x,y,z,a,b)=>parts.push({P:Array.from({length:24},(_,i)=>[x+a*Math.cos(i*Math.PI/12),y+b*Math.sin(i*Math.PI/12),z]),flat:'#0000001c'});
const UP=[0,0,1],heading=g=>[Math.sin(g*RAD),Math.cos(g*RAD),0],facing=(f,o=[0,0,0])=>place(o,f,[-f[1],f[0],0],UP);
// frame of a beam: X along it, Y horizontal across, Z above it
const beam=(o,X)=>{X=V3.unit(X);const Y=V3.unit(V3.cross(UP,X));return place(o,X,Y,V3.cross(X,Y))};
const pinAt=(at,a,c,h,r,col=DARK)=>tube(at(a,-h,c),at(a,h,c),r,col,{N:12});

const MODEL={
  // tower crane: heading g, elevation a of the boom; O at the centre of the cab, B at 1.2 in front of it, boom of length 6
  crane(g,a){
    const f=heading(g),at=facing(f),B=at(1.2,0,0),u=V3.add(f.map(v=>v*Math.cos(a*RAD)),UP,Math.sin(a*RAD)),A=V3.add(B,u,6),top=at(-.7,0,2.3);
    shade(0,0,-3.9,2,2);block(facing([1,0,0]),[-1.15,1.15],[-1.15,1.15],[-3.9,-3.5],CONCRETE);truss([0,0,-3.5],[0,0,-1.05],1,[1,0,0],YELLOW,{n:5,t:.1});
    block(facing([1,0,0]),[-.6,.6],[-.6,.6],[-1.08,-.96],YELLOW);tube([0,0,-.96],[0,0,-.76],.72,DARK,{N:20});
    block(at,[-2.7,1.3],[-.56,.56],[-.76,-.5],YELLOW);block(at,[-2.85,-2.2],[-.62,.62],[-1.25,-.1],CONCRETE);block(at,[-2.15,-.9],[-.5,.5],[-.5,.3],YELLOW);
    for(let i=0;i<5;i++)for(const s of [-.505,.505])rodLine(at(-2+i*.22,s,-.35),at(-2+i*.22,s,.15),.04,'#a97f1e');
    block(at,[.15,1.25],[.6,1.3],[-.76,.62],YELLOW);const pane=(P,out)=>face(P,PANE,out,{over:.02});
    pane([at(1.255,.68,-.3),at(1.255,1.22,-.3),at(1.255,1.22,.5),at(1.255,.68,.5)],f);pane([at(.25,1.305,-.3),at(1.15,1.305,-.3),at(1.15,1.305,.5),at(.25,1.305,.5)],at.Y);pane([at(.25,.595,-.05),at(1.15,.595,-.05),at(1.15,.595,.5),at(.25,.595,.5)],at.Y.map(v=>-v));
    for(const s of [-.36,.36]){tube(at(-.1,s,-.5),V3.add(top,at.Y,s*.6),.06,YELLOW);tube(at(-2,s,.3),V3.add(top,at.Y,s*.6),.045,YELLOW)}
    tube(V3.add(top,at.Y,-.26),V3.add(top,at.Y,.26),.1,DARK);prism(place(at(1.2,0,0),f,at.Y,UP),[[-.3,-.52],[.3,-.52],[.13,.14],[-.13,.14]],-.34,-.26,YELLOW);prism(place(at(1.2,0,0),f,at.Y,UP),[[-.3,-.52],[.3,-.52],[.13,.14],[-.13,.14]],.26,.34,YELLOW);
    truss(B,A,.46,V3.cross(at.Y,u),YELLOW,{w2:.26,n:11,t:.075});pinAt(at,1.2,0,.4,.1);cable(top,V3.add(B,u,5.9));cable(top,V3.add(B,u,3.4));
    const h=V3.add(A,UP,-1.6),k=facing(f,h);tube(V3.add(A,at.Y,-.16),V3.add(A,at.Y,.16),.17,DARK);cable(A,h,.045);block(k,[-.16,.16],[-.09,.09],[-.12,.2],REDPAINT);torus(V3.add(h,UP,-.26),at.Y,.12,.04,DARK,12)},

  // excavator: heading g of the cab, elevation a of the boom OB = 5, stick BC = 4 at a right angle; tracks along y
  excavator(a,g){
    const f=heading(g),at=facing(f),c=Math.cos(a*RAD),s=Math.sin(a*RAD),u=V3.add(f.map(v=>v*c),UP,s),w=V3.add(f.map(v=>v*s),UP,-c),B=u.map(v=>v*5),boom=beam([0,0,0],u),stick=place(B,w,at.Y,V3.cross(w,at.Y)),lie=place([0,0,-1.62],[0,1,0],[-1,0,0],UP);
    shade(0,0,-2.12,2.4,3.1);
    for(const x of [-1.3,1.3]){const P=[];for(const k of [1,-1]){for(let i=0;i<=8;i++)P.push([k*(1.95+.48*Math.sin(i*Math.PI/8)),-k*.48*Math.cos(i*Math.PI/8)]);for(let i=1;i<8;i++)P.push([k*(1.95-i*.4875),k*.48])}
      prism(lie,P,x-.34,x+.34,'#5a5e65');P.forEach(([y,z])=>rodLine(lie(y*1.01,x-.35,z*1.03),lie(y*1.01,x+.35,z*1.03),.06,'#2f3237'));
      const e=Math.sign(x),disc=(y,z,R,c,k)=>face(ring(lie(y,-x-e*.345,z),[e,0,0],R,0,2*Math.PI,16).slice(0,-1),c,[e,0,0],{over:3+k});
      for(const y of [-1.95,1.95]){disc(y,0,.36,YELLOW,0);disc(y,0,.13,DARK,.1)}for(const y of [-1.2,-.4,.4,1.2]){disc(y,-.2,.2,IRON,0);disc(y,-.2,.07,DARK,.1)}for(const y of [-.8,.8])disc(y,.28,.11,IRON,0)}
    block(lie,[-1,1],[-.96,.96],[-.1,.36],DARK);tube([0,0,-1.26],[0,0,-1.06],.85,IRON,{N:20});
    block(at,[-2.2,.95],[-1.2,1.2],[-1.06,-.78],YELLOW);block(at,[-2.1,-.55],[-1.15,1.15],[-.78,.2],YELLOW);prism(at,[[-2.62,-.95],[-2.2,-1.06],[-2.1,.2],[-2.45,.12]],-1.15,1.15,DARK);
    for(const e of [-1.155,1.155])for(let i=0;i<5;i++)rodLine(at(-1.9+i*.2,e,-.55),at(-1.9+i*.2,e,-.05),.05,'#a97f1e');tube(at(-1.3,-.7,.2),at(-1.3,-.7,.62),.08,DARK);
    prism(at,[[-.45,-.78],[.92,-.78],[.92,-.1],[.62,1.05],[-.45,1.05]],.42,1.2,YELLOW);const pane=(P,out)=>face(P,PANE,out,{over:.02});
    for(const [b,o] of [[1.206,1],[.414,-1]])pane([at(-.32,b,-.1),at(.82,b,-.1),at(.55,b,.93),at(-.32,b,.93)],at.Y.map(v=>v*o));pane([at(.925,.5,-.1),at(.925,1.12,-.1),at(.63,1.12,1),at(.63,.5,1)],at.X);
    prism(boom,[[-.25,-.24],[2.4,.2],[5.12,-.2],[5.2,.16],[2.7,.86],[2.1,.9],[-.2,.3]],-.25,.25,YELLOW);
    prism(stick,[[-.95,.2],[-.75,.02],[0,-.26],[3.9,-.13],[4.05,.13],[.5,.36],[-.8,.42]],-.19,.19,YELLOW);
    prism(place(stick(4,0,0),w,at.Y,stick.Z),[[-.18,.2],[-.1,-.2],[.35,-.62],[.95,-.72],[1.1,-.6],[.72,-.42],[.62,0],[.3,.3]],-.42,.42,DARK);
    for(const b of [-.36,-.12,.12,.36])rodLine(V3.add(V3.add(stick(4,b,0),w,1.02),stick.Z,-.66),V3.add(V3.add(stick(4,b,0),w,1.24),stick.Z,-.56),.07,PALE);
    for(const b of [-.34,.34])ram(at(.82,b,-.75),boom(2.35,b,.38),.11);ram(boom(1.5,0,.95),stick(-.8,0,.3),.12);ram(stick(.6,0,.5),stick(3.75,0,.28),.1);
    pinAt(at,0,0,.32,.12);pinAt(boom,5,0,.3,.13);pinAt(stick,4,0,.24,.1)},

  // helicopter that flies towards -y: height u, angles of the main rotor and of the tail blade; tail hub at (.34, 5, u)
  helicopter(u,p,t){
    const at=place([0,0,u],[1,0,0],[0,1,0],UP),S=[[-3.35,-.55,.06,.05],[-3.2,-.54,.34,.26],[-2.85,-.5,.62,.5],[-2.3,-.42,.84,.74],[-1.6,-.36,.95,.88],[-.7,-.34,.97,.92],[.2,-.32,.95,.9],[1,-.26,.8,.76],[1.7,-.16,.52,.52],[2.4,-.08,.31,.33],[3.5,-.03,.23,.25],[4.6,0,.17,.19],[5.15,.02,.1,.12]],N=20;
    loft(S.map(([y,z,w,h])=>Array.from({length:N+1},(_,j)=>{const e=j*2*Math.PI/N;return at(-w*Math.cos(e),y,z+h*Math.sin(e))})),
      (i,j)=>i>=1&&i<=3&&j>=1&&j<=8?'#a9cbe0':(i===4||i===5)&&(j===1||j===8)?'#a9cbe0':j>=11&&j<=18?'#dfe5ea':j===9||j===0||j===19||j===10?'#c85a4a':'#6f94b2');
    const skin=(i,j)=>{const [y,z,w,h]=S[i],e=j*2*Math.PI/N;return at(-1.01*w*Math.cos(e),y,z+1.01*h*Math.sin(e))};for(const [i,l] of [[1,[1,9]],[2,[1,9]],[4,[1,9]]])for(let j=l[0];j<l[1];j++)rodLine(skin(i,j),skin(i,j+1),.035,'#3f5468');for(const j of [1,3,5,7,9])for(let i=1;i<4;i++)rodLine(skin(i,j),skin(i+1,j),.035,'#3f5468');for(const j of [1,2,8,9])for(const i of [4,5])rodLine(skin(i,j),skin(i+1,j),.03,'#3f5468');for(const i of [5,6])for(const j of [1,8])rodLine(skin(i,j),skin(i,j+1),.03,'#3f5468');for(const j of [12,17])for(let i=4;i<6;i++)rodLine(skin(i,j),skin(i+1,j),.02,'#7f8a95');
    loft([[-1.5,.42,.1,.1],[-1.2,.5,.42,.3],[-.2,.55,.5,.36],[.8,.45,.4,.3],[1.4,.25,.12,.1]].map(([y,z,w,h])=>Array.from({length:13},(_,j)=>{const e=j*Math.PI/6;return at(-w*Math.cos(e),y,z+h*Math.sin(e))})),'#5d809d');
    for(const x of [-.5,.5])tube(at(x,-.95,.55),at(x,-.6,.55),.15,DARK,{N:10});
    prism(place([0,0,u],[0,1,0],[-1,0,0],UP),[[4.35,.05],[5.02,-.05],[5.75,1.25],[5.35,1.3]],-.05,.05,'#c85a4a');block(at,[-1,1],[3.95,4.35],[0,.05],'#6f94b2');for(const x of [-1,1])prism(place([x,0,u],[0,1,0],[-1,0,0],UP),[[3.9,-.18],[4.35,-.18],[4.42,.3],[4.1,.3]],-.03,.03,'#c85a4a');
    for(const x of [-1,1]){tube(at(x,-2.2,-1.75),at(x,1.1,-1.75),.06,DARK,{N:8});tube(at(x,-2.2,-1.75),at(x,-2.5,-1.6),.06,DARK,{N:8});for(const y of [-1.5,.4])tube(at(x,y,-1.75),at(x*.55,y,-1.05),.05,DARK,{N:8})}
    tube(at(0,0,.8),at(0,0,1.02),.11,DARK);tube(at(0,0,.95),at(0,0,1.1),.24,IRON);
    const blade=(o,d,n,l,w,c)=>{const e=V3.unit(V3.cross(n,d)),q=(a,b)=>V3.add(V3.add(o,d,a),e,b);rodLine(o,q(l*.16,0),.1,DARK);face([q(l*.14,-w*.7),q(l,-w),q(l,w*.7),q(l*.14,w*.7)],c,n,{two:1})};
    for(let i=0;i<4;i++)blade(at(0,0,1.05),[Math.cos((p+90*i)*RAD),Math.sin((p+90*i)*RAD),0],UP,3.4,.13,'#4f545c');
    const X=[1,0,0],hub=at(.34,5,0);tube(at(0,5,0),at(.4,5,0),.1,IRON,{N:10});for(const k of [1,-1])blade(hub,[0,k*Math.sin(t*RAD),k*Math.cos(t*RAD)],X,1.2,.11,'#4f545c')},

  // jointed robot: heading g, the boom BC = 4.6 is a degrees below the horizontal; B at the height 4
  robot(g,a){
    const f=[Math.cos(g*RAD),Math.sin(g*RAD),0],at=facing(f),u=V3.add(f.map(v=>v*Math.cos(a*RAD)),UP,-Math.sin(a*RAD)),B=[0,0,4],arm=place(B,u,at.Y,V3.cross(u,at.Y)),C=arm(4.6,0,0);
    shade(0,0,-.02,2.1,2.1);tube([0,0,0],[0,0,.28],1.75,IRON,{N:26});for(let i=0;i<8;i++){const e=[1.5*Math.cos(i*Math.PI/4+.2),1.5*Math.sin(i*Math.PI/4+.2)];tube([...e,.28],[...e,.38],.1,DARK,{N:8})}
    tube([0,0,.28],[0,0,.95],1.2,BLUEMETAL,{r2:1.02,N:24});tube([0,0,.95],[0,0,1.1],1.06,DARK,{N:24});
    prism(at,[[-.75,1.1],[.75,1.1],[.42,3.2],[.5,4],[.3,4.42],[-.3,4.42],[-.5,4],[-.55,3.2]],-.42,.42,BLUEMETAL);for(const b of [-.425,.425])face([at(-.35,b,1.5),at(.35,b,1.5),at(.18,b,3),at(-.2,b,3)],'#86b1cc',at.Y.map(v=>v*Math.sign(b)),{over:.02});
    pinAt(at,0,4,.62,.42);pinAt(at,0,4,.68,.2,PALE);tube(at(-.75,0,3.7),at(-.75,0,4.3),.26,DARK);
    prism(arm,[[-.75,-.34],[.4,-.42],[3.5,-.22],[3.5,.22],[.4,.42],[-.75,.34]],-.3,.3,BLUEMETAL);for(const b of [-.305,.305])face([arm(.8,b,-.2),arm(3.2,b,-.12),arm(3.2,b,.12),arm(.8,b,.2)],'#86b1cc',at.Y.map(v=>v*Math.sign(b)),{over:.02});
    pinAt(arm,3.55,0,.36,.26);tube(arm(3.6,0,0),arm(4,0,0),.2,IRON);block(arm,[4,4.12],[-.34,.34],[-.14,.14],DARK);for(const b of [-1,1])block(arm,[4.12,4.85],b>0?[.2,.3]:[-.3,-.2],[-.09,.09],IRON);block(place(C,u,at.Y,arm.Z),[-.2,.2],[-.2,.2],[-.2,.2],REDPAINT)},

  // shaft on a stand with a spinning disc of radius 1.4 at its end: heading g (0 = along y), angle a of the disc
  gyro(g,a){
    const d=[-Math.sin(g*RAD),Math.cos(g*RAD),0],e=[Math.cos(g*RAD),Math.sin(g*RAD),0],at=place([0,0,0],d,e.map(v=>-v),UP),A=d.map(v=>5*v);
    shade(0,0,-2.02,1.9,1.9);block(facing([1,0,0]),[-1.1,1.1],[-1.1,1.1],[-2,-1.78],GREENMETAL);for(const x of [-.85,.85])for(const y of [-.85,.85])tube([x,y,-1.78],[x,y,-1.68],.1,DARK,{N:8});tube([0,0,-1.78],[0,0,-.75],.34,GREENMETAL,{r2:.26});tube([0,0,-.75],[0,0,-.58],.36,DARK);
    block(at,[-.28,.28],[-.42,.42],[-.58,-.42],GREENMETAL);for(const b of [-.42,.3])block(at,[-.24,.24],[b,b+.12],[-.42,.3],GREENMETAL);pinAt(at,0,0,.5,.13);
    // shaft along d, fork, then the disc: its axle is along e, across the shaft
    tube(at(-.7,0,0),at(3.6,0,0),.13,PALE);tube(at(-.75,0,0),at(-.35,0,0),.24,DARK);block(at,[3.55,3.82],[-.46,.46],[-.18,.18],GREENMETAL);for(const b of [-.46,.3])block(at,[3.82,5.24],[b,b+.16],[-.16,.16],GREENMETAL,{over:b>0?.02:0});tube(at(5,-.58,0),at(5,.58,0),.11,DARK);
    tube(V3.add(A,e,-.14),V3.add(A,e,.14),1,'#a8c4b4',{N:36});
    for(const k of [-1,1]){const o=V3.add(A,e,.145*k),out=e.map(v=>v*k);for(let i=0;i<5;i++){const b=(a+72*i+36)*RAD,c=V3.add(V3.add(o,d,-.62*Math.sin(b)),UP,.62*Math.cos(b));face(ring(c,out,.18,0,2*Math.PI,12).slice(0,-1),'#7d9c8b',out,{over:.01})}}},

  // motor on a turntable, shaft OA = 3 along y, rod AB turned by a, collar C at the distance s from A
  motor(a,s){
    const at=facing([0,1,0]),w=[-Math.sin(a*RAD),0,-Math.cos(a*RAD)],A=[0,3,0],on=k=>V3.add(A,w,k);
    shade(0,0,-2.32,1.6,1.6);tube([0,0,-2.3],[0,0,-1.2],.32,IRON);tube([0,0,-2.32],[0,0,-2.15],.95,DARK,{N:20});tube([0,0,-1.2],[0,0,-1],1.75,CONCRETE,{N:28});block(at,[-.95,1],[-.75,.75],[-1,-.82],DARK);
    tube([0,-1.15,0],[0,1.15,0],.82,GREENMETAL,{N:24});for(let i=0;i<7;i++)tube([0,-.95+i*.3,0],[0,-.86+i*.3,0],.9,'#6b8f78',{N:24});tube([0,-1.45,0],[0,-1.15,0],.55,DARK,{N:20});tube([0,1.15,0],[0,1.4,0],.5,'#6b8f78',{N:20});block(at,[-.35,.35],[-.3,.3],[.78,1.05],DARK);
    tube([0,1.4,0],[0,2.7,0],.13,PALE);tube([0,2.62,0],[0,3.38,0],.3,BLUEMETAL);tube(A,on(5.2),.13,PALE);tube(on(5.05),on(5.25),.22,DARK);tube(on(s-.32),on(s+.32),.3,BRASS,{N:16});for(const k of [-.32,.26])tube(on(s+k),on(s+k+.06),.36,'#b5852f',{N:16})},

  // tube on a pivot: elevation a, heading g, ball at the distance r
  blowpipe(a,g,r){
    const f=heading(g),at=facing(f),u=V3.add(f.map(v=>v*Math.cos(a*RAD)),UP,Math.sin(a*RAD)),on=k=>u.map(v=>v*k);
    shade(0,0,-1.42,1.7,1.7);tube([0,0,-1.42],[0,0,-1.22],1.35,IRON,{N:26});tube([0,0,-1.22],[0,0,-.7],.62,BLUEMETAL,{N:20});block(at,[-.5,.5],[-.55,.55],[-.7,-.55],BLUEMETAL);for(const b of [-.55,.4])prism(at,[[-.45,-.55],[.45,-.55],[.22,.3],[-.22,.3]],b,b+.15,BLUEMETAL);
    pinAt(at,0,0,.62,.16);tube(on(-.55),on(.45),.36,DARK);ball(on(r),.25,REDPAINT,14);tube(on(.45),on(5.2),.32,'#b9d3e4',{alpha:.5,N:18,ends:false});for(const k of [.45,1.9,3.5,5.1])tube(on(k),on(k+.1),.36,BRASS,{N:18,ends:false})},

  // turning plate of radius R and its bearing. kind 0: wood, 1: steel
  plate(R,ang,kind=0){
    const c=kind?['#d5dee7','#c4d0dc','#9fb0c2']:['#ecd5b3','#e2c69d','#bb946a'],N=24,T=ring([0,0,0],UP,R,ang*RAD,ang*RAD+2*Math.PI,N),B=T.map(p=>[p[0],p[1],-.42]);
    shade(0,0,-1.62,R*.72,R*.72);tube([0,0,-1.6],[0,0,-1.35],R*.36,DARK,{N:24});tube([0,0,-1.35],[0,0,-.42],R*.13,IRON);loft([B,T],(i,j)=>j&1?c[2]:tint(c[2],1.12));
    for(let i=0;i<N;i++)face([[0,0,0],T[i],T[i+1]],c[(i>>1)&1],UP,{edge:'none'});parts.push({P:T,c:'#6b5238',ringLine:1.8});parts.push({P:ring([0,0,0],UP,R*.93,0,2*Math.PI,36),c:c[2],ringLine:1.4});cap(ring([0,0,.01],UP,R*.07,0,2*Math.PI,12),IRON,UP,{over:.1})},

  // merry-go-round of radius 4.4 turned by g, with a raised seat at the distance 3
  carousel(g){
    const N=24,R=4.4,T=ring([0,0,0],UP,R,g*RAD,g*RAD+2*Math.PI,N),B=T.map(p=>[p[0],p[1],-.45]),c=['#f3e3c6','#d98f78'];
    shade(0,0,-.62,5,5);loft([B,T],(i,j)=>j&1?'#b5533f':'#e8c98a');for(let i=0;i<N;i++)face([[0,0,0],T[i],T[i+1]],c[(i>>1)&1],UP,{edge:'none'});parts.push({P:T,c:'#6b5238',ringLine:1.8});
    const M=[0,.9,1.6,2.3,3].map((z,i)=>ring([0,0,z],UP,i?.36:.5,g*RAD,g*RAD+2*Math.PI,12));loft(M,(i,j)=>i+j&1?'#b5533f':'#f7ecd6');ball([0,0,3.15],.3,BRASS)},
  seat(x,y){const at=place([x,y,0],[1,0,0],[0,1,0],UP);tube(at(0,0,0),at(0,0,1.02),.13,DARK);tube(at(0,0,0),at(0,0,.08),.45,IRON);tube(at(0,0,1),at(0,0,1.2),.5,'#4c628e',{N:18})},
  fence(R,n){for(let i=0;i<n;i++){const [p,q]=[i,i+1].map(k=>[R*Math.cos(k*2*Math.PI/n),R*Math.sin(k*2*Math.PI/n)]);tube([...p,-.6],[...p,.25],.07,'#efe8d8',{N:6});rodLine([...p,.12],[...q,.12],.07,'#d9cfb8')}},

  // six small planes on arms: angle a of the first one
  ride(a){
    shade(0,0,-.02,3.4,3.4);tube([0,0,0],[0,0,.3],1.6,'#b5533f',{N:26});tube([0,0,.3],[0,0,.55],1.2,'#e8c98a',{N:26});tube([0,0,.55],[0,0,2.2],.42,'#f3e3c6',{r2:.26,N:16});tube([0,0,2.2],[0,0,2.62],.5,'#b5533f',{N:16});ball([0,0,2.75],.26,BRASS);
    for(let i=0;i<6;i++){const b=(a+60*i)*RAD,o=[4*Math.cos(b),4*Math.sin(b),1.6+.9*Math.cos(b)],e=[-Math.sin(b),Math.cos(b),0],r=[Math.cos(b),Math.sin(b),0],at=place(o,e,r.map(v=>-v),UP),c=['#c85a4a','#6f94b2','#e0b04a'][i%3];
      tube([.45*r[0],.45*r[1],2.4],[o[0]-.12*r[0],o[1]-.12*r[1],o[2]],.08,IRON,{N:8});loft([[-.75,.02],[-.6,.1],[-.1,.2],[.3,.2],[.55,.13],[.62,.03]].map(([x,q])=>ring(at(x,0,0),e,q,0,2*Math.PI,10)),c);
      block(at,[-.02,.26],[-.62,.62],[-.05,0],c);block(at,[-.74,-.58],[-.26,.26],[0,.04],c);prism(at,[[-.76,0],[-.52,.05],[-.68,.3],[-.78,.3]],-.02,.02,c);tube(at(.62,0,0),at(.7,0,0),.05,DARK,{N:6})}},

  // helical chute from the height z0: inner and outer radius, drop per radian, t1 radians, and the box at the angle t; kind 1: ramp of a car park with a car
  chute(ra,rb,z0,k,t1,t,kind=0){
    const n=Math.round(t1*5),W=kind?.32:.34,P=(r,e,h=0)=>[r*Math.cos(e),r*Math.sin(e),z0-k*e+h],c=kind?'#c9c5bb':'#a9bccd',end=z0-k*t1;
    shade(0,0,end-.35,rb*1.12,rb*1.12);tube([0,0,end-.35],[0,0,z0+.5],kind?.28:.15,kind?CONCRETE:IRON);tube([0,0,end-.35],[0,0,end-.15],ra*.75,DARK,{N:18});
    for(let i=0;i<n;i++){const a=i*t1/n,b=(i+1)*t1/n;face([P(ra,a),P(rb,a),P(rb,b),P(ra,b)],c,UP,{two:1,edge:'soft'});face([P(rb,a),P(rb,b),P(rb,b,W),P(rb,a,W)],kind?'#d9d4c8':'#8fa6ba',[Math.cos(a),Math.sin(a),0],{two:1,edge:'soft'});rodLine(P(rb,a,W),P(rb,b,W),.05,DARK);if(i%8===0&&i)rodLine([0,0,z0-k*a-.05],P(ra,a),.07,DARK)}
    const e=t,o=P((ra+rb)/2,e,.02),r=[Math.cos(e),Math.sin(e),0],d=V3.unit([-r[1],r[0],-k/((ra+rb)/2)]),at=place(o,d,r.map(v=>-v),V3.cross(d,r.map(v=>-v)));
    if(kind){const q=.62;block(at,[-q,q],[-.3,.3],[.1,.32],'#c85a4a');prism(at,[[-.42,.32],[.34,.32],[.14,.55],[-.26,.55]],-.26,.26,'#a9cbe0');for(const x of [-.38,.38])for(const y of [-.3,.3])tube(at(x,y-.04,.11),at(x,y+.04,.11),.12,'#303030',{N:10})}
    else{block(at,[-.24,.24],[-.2,.2],[0,.36],WOOD);for(const b of [-.205,.205])rodLine(at(-.24,b,.02),at(.24,b,.34),.04,'#a87c46')}},

  // pole that holds a cord from O to (3, 4, 7) and a washer at the fraction k of the way down
  washer(k){
    const A=[3,4,7],u=V3.unit(A),p=A.map(v=>v*(1-k));shade(3,4,-.02,.9,.9);tube([3,4,0],[3,4,.2],.7,CONCRETE,{N:18});tube([3,4,.2],[3,4,7.4],.14,IRON);torus([3,4,7],[0,1,0],.2,.05,DARK,12);
    tube([0,0,0],[0,0,.16],.45,IRON,{N:16});rodLine([0,0,.1],A,.05,'#8a6f45');tube(V3.add(p,u,-.07),V3.add(p,u,.07),.34,BRASS,{N:20})},

  // giant swing: mast, horizontal and inclined cables of a seat at the angle a, distance 4, height 1.2
  swing(a){
    const r=[Math.cos(a*RAD),Math.sin(a*RAD),0],o=[4*r[0],4*r[1],1.2],at=place(o,[-r[1],r[0],0],r.map(v=>-v),UP);
    shade(0,0,-.02,1.8,1.8);tube([0,0,0],[0,0,.3],1.3,CONCRETE,{N:24});tube([0,0,.3],[0,0,5.8],.34,'#e8c98a',{r2:.2});for(const z of [1.6,2.9,4.2])tube([0,0,z],[0,0,z+.45],.345-.026*(z-.3),'#b5533f',{ends:false});tube([0,0,5.8],[0,0,6.05],.55,DARK,{N:18});tube([0,0,6.05],[0,0,6.6],.5,'#b5533f',{r2:.05,N:18});
    tube([0,0,1.1],[0,0,1.3],.42,DARK,{N:16});cable([0,0,5.97],o,.05);cable([0,0,1.2],o,.05);
    block(at,[-.28,.28],[-.26,.26],[-.42,-.34],'#4c628e');block(at,[-.32,-.24],[-.26,.26],[-.42,.3],'#4c628e');for(const y of [-.24,.24])rodLine(at(0,0,0),at(-.05,y,-.36),.04,DARK);
    tube(at(-.1,0,-.3),at(-.12,0,.22),.13,'#5b82b0',{N:10});ball(at(-.12,0,.4),.15,'#f0dcc2');for(const y of [-.09,.09]){tube(at(-.05,y,-.28),at(.3,y,-.28),.07,LINE,{N:8});tube(at(.3,y,-.28),at(.34,y,-.72),.06,LINE,{N:8})}},

  // arm on a turntable that turns by g, gets longer and rises: end of the arm at (r, z)
  loader(g,r,z){
    const f=[Math.cos(g*RAD),Math.sin(g*RAD),0],at=facing(f),A=at(r,0,z),u=V3.unit(A),l=Math.hypot(...A),arm=beam([0,0,0],u);
    shade(0,0,-1.22,1.7,1.7);tube([0,0,-1.2],[0,0,-1],1.45,DARK,{N:26});tube([0,0,-1],[0,0,-.55],1.05,BLUEMETAL,{N:24});for(const b of [-.42,.3])prism(at,[[-.6,-.55],[.55,-.55],[.2,.24],[-.2,.24]],b,b+.12,BLUEMETAL);
    block(arm,[-.5,1.5],[-.26,.26],[-.24,.24],BLUEMETAL);block(arm,[1.5,l-.45],[-.15,.15],[-.14,.14],PALE);block(arm,[l-.45,l-.3],[-.32,.32],[-.12,.12],DARK);for(const b of [-.3,.2])block(arm,[l-.3,l+.25],[b,b+.1],[-.08,.08],IRON);pinAt(at,0,0,.5,.15)},

  globe:R=>parts.push({P:[[0,0,0]],globe:R}),
};
const UNDER={plate:1.1,carousel:1.1,globe:.8}; // drawn under the points and grooves on them

function model(name,n){parts=[];if(!MODEL[name])throw Error('3D model '+name);MODEL[name](...n);return parts}
const corners=(name,n)=>model(name,n).flatMap(f=>f.globe?[[f.globe,0,0],[-f.globe,0,0],[0,f.globe,0],[0,-f.globe,0],[0,0,f.globe],[0,0,-f.globe]]:f.G?f.G.flat():f.P);
// px: point -> sheet; v: view; s: scale
function solid(list,px,v,s){
  const c=Math.cos(v.yaw),e=Math.sin(v.yaw),sp=Math.sin(v.pitch),cp=Math.cos(v.pitch),turn=n=>{const d=n[0]*e+n[1]*c;return [n[0]*c-n[1]*e,d*sp+n[2]*cp,n[2]*sp-d*cp]};
  const out=[],light=n=>.7+.42*Math.max(0,V3.dot(n,SUN))-.1*Math.max(0,-n[1]),depth=q=>q.reduce((m,p)=>m+p[2],0)/q.length,add=(z,svg)=>out.push([z,svg]);
  for(const f of list){
    if(f.globe){const p=px(f.P[0]);add(-1e9,`<radialGradient id="globe" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f7fafc"/><stop offset=".6" stop-color="#cfdfeb"/><stop offset="1" stop-color="#8fabc2"/></radialGradient>`+circle(p[0],p[1],f.globe*s,EDGE,1.8,'url(#globe)','fill-opacity=".7"'));continue}
    if(f.flat){add(-1e9,path(poly(f.P.map(px))+'Z','none',0,f.flat));continue}
    if(f.ringLine){add(depth(f.P.map(px))+.05,path(poly(f.P.map(px)),f.c,f.ringLine));continue}
    if(f.w){const q=f.P.map(px),w=Math.max(1.1,f.w*s);add(depth(q)+.02,line(q[0],q[1],tint(f.c,.45),w+1.3)+line(q[0],q[1],tint(f.c,1.05),w));continue}
    if(f.G){ // grid: its outline is drawn where the front and the back of the surface meet
      const Q=f.G.map(r=>r.map(px)),I=Q.length-1,J=Q[0].length-1,front=[];
      for(let i=0;i<I;i++)for(let j=0;j<J;j++){
        const G=f.G,n=turn(V3.unit(V3.cross(V3.sub(G[i][j+1],G[i+1][j]),V3.sub(G[i+1][j+1],G[i][j])))),a=[Q[i][j],Q[i][j+1],Q[i+1][j+1],Q[i+1][j]],z=depth(a);front[i*J+j]=n[2]>0;
        if(n[2]>0||f.alpha){const col=tint(typeof f.c==='function'?f.c(i,j):f.c,light(n[2]>0?n:n.map(x=>-x)));add(z,path(poly(a)+'Z',f.alpha?'none':col,.8,col,f.alpha?`fill-opacity="${f.alpha*(n[2]>0?1:.6)}"`:''))}}
      const dark=typeof f.c==='function'?'#3b4450':tint(f.c,.42),edge=(a,b)=>add((a[2]+b[2])/2+.03,line(a,b,dark,1.2));
      for(let i=0;i<I;i++)for(let j=0;j<J;j++){const k=front[i*J+j];if(k!==front[i*J+(j+1)%J])edge(Q[i][j+1],Q[i+1][j+1]);if(i+1<I?k!==front[(i+1)*J+j]:k)edge(Q[i+1][j],Q[i+1][j+1]);if(!i&&k)edge(Q[0][j],Q[0][j+1])}
      continue}
    let n=turn(V3.unit(f.out));if(f.two){if(f.P.length>2){n=turn(V3.unit(V3.cross(V3.sub(f.P[1],f.P[0]),V3.sub(f.P[2],f.P[0]))));if(n[2]<0)n=n.map(x=>-x)}}else if(n[2]<=.001)continue;
    const q=f.P.map(px),col=tint(f.c,light(n));add(depth(q)+(f.over||0),path(poly(q)+'Z',f.edge==='none'?col:tint(f.c,f.edge==='soft'?.72:.42),f.edge?.8:1.2,col,f.alpha?`fill-opacity="${f.alpha}"`:''));
  }
  return out.sort((a,b)=>a[0]-b[0]).map(o=>o[1]).join('');
}
