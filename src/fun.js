/* The game side: Quark the duck, encouragements, confetti, ranks and the result card. */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let said;
const pickOne=a=>{const rest=a.filter(x=>x!==said);return said=rest[Math.random()*rest.length|0]}; // never the same one twice in a row
// Quark the duck: round, cheerful, not very bright. Poses: hi, sleep, happy, cool (a series), dance (a long one), meh (half-hearted), deny (will not admit it), oops, champ (end of an exercise).
function duck(pose,medal='#d9a93a'){
  const FUR='#f7d560',BILL='#f0913e',ink=(d,w=3.2,fill='none')=>path(d,LINE,w,fill);
  const tuft=ink('M59 15C55 6 62 1 67 5 71 9 66 13 63 10',3),limp=ink('M59 15C52 10 44 13 45 19 46 23 51 21 50 18',3);
  const feet=ink('M46 105 39 113Q46 117 54 112L51 105ZM74 105 81 113Q74 117 66 112L69 105Z',2.6,BILL);
  const body=ink('M60 14C80 14 91 27 91 43 91 51 88 57 84 62 95 67 101 76 100 86 98 101 82 108 60 108S22 101 20 86C19 76 25 67 36 62 32 57 29 51 29 43 29 27 40 14 60 14Z',3.4,FUR)+path('M60 74C76 74 84 82 83 90 82 99 72 103 60 103S38 99 37 90C36 82 44 74 60 74Z','none',0,'#fdedb6');
  const blush=path('M35 53h8M77 53h8','#f2a07f',5.5);
  // white eyes with small pupils that do not quite look the same way
  const ball=(x,y,r,px,py)=>circle(x,y,r,LINE,2.4,'#fff')+circle(x+px,y+py,3.6,'none',0,LINE)+circle(x+px+1.2,y+py-1.3,1.2,'none',0,'#fff'),eyes=ball(45,39,9.5,-1.5,1.5)+ball(75,39,9.5,2.5,-1);
  const wide=ball(45,38,10.5,-1,2)+ball(75,38,10.5,1,2),shut=ink('M37 41Q45 32 53 41M67 41Q75 32 83 41',3);
  const nose=path('M56 53h.1M64 53h.1',LINE,2.4),bill=ink('M45 56C47 48 73 48 75 56 76 62 70 63 60 62.500 50 63 44 62 45 56Z',2.8,BILL)+nose;
  const laugh=ink('M47 59Q48 76 60 76T73 59Z',2.8,'#a63f36')+path('M52 71Q60 64 68 71 60 77 52 71Z','none',0,'#f3a39b')+bill,tongue=ink('M62 61V68Q62 73 66.500 73T71 68V60Z',2.3,'#f3a39b')+bill;
  const L=['M25 72Q11 76 10 90 22 93 28 84Z','M27 73Q9 70 6 53 21 52 32 64Z'],R=['M95 72Q109 76 110 90 98 93 92 84Z','M93 73Q111 70 114 53 99 52 88 64Z'],up=(l,r)=>ink(L[l],3.2,FUR)+ink(R[r],3.2,FUR);
  const P={
    hi:()=>tuft+feet+ink(L[0],3.2,FUR)+`<g class="wave">${ink(R[1],3.2,FUR)}</g>`+body+blush+`<g class="blink">${eyes}</g>`+tongue,
    sleep:()=>limp+feet+up(0,0)+body+blush+ink('M37 38Q45 45 53 38M67 38Q75 45 83 38',2.8)+bill+circle(80,63,6.5,'#5d8fb8',1.8,'#dfedf7')+ink('M97 34H106L97 45H106M108 12H119L108 26H119',2.6),
    happy:()=>tuft+feet+up(1,1)+body+blush+shut+laugh,
    cool:()=>tuft+feet+up(0,1)+body+blush+ink('M33 32H56V41Q46 50 35 43ZM64 32H87V43Q74 50 64 41ZM56 35H64',2.2,'#2e2b26')+path('M39 36 36 41M70 36 67 41','#8f897c',2)+laugh,
    dance:()=>`<g class="swing">${tuft+ink('M46 105 34 108Q38 117 47 116L53 108ZM74 105 86 103Q87 113 78 115L69 110Z',2.6,BILL)+up(1,0)+body+blush+eyes+laugh}</g>`+ink('M108 30V14L118 11V25M4 34V20L13 17V29',2.4),
    meh:()=>tuft+feet+up(0,0)+body+blush+ball(45,39,9.5,-1.5,3)+ball(75,39,9.5,2.5,3)+path('M35 39A10 10 0 0 1 55 39ZM65 39A10 10 0 0 1 85 39Z',LINE,2.6,FUR)+bill,
    deny:()=>tuft+feet+up(0,0)+body+path('M33 55h9M78 55h9','#ee8a66',7)+ball(45,39,9.5,-5,-1)+ball(75,39,9.5,-5,-1)+ink('M34 25Q44 25 54 31M66 31Q76 25 86 25',3.2)+ink('M47 57C49 50 70 51 71 57 71 62 67 62 59 62 51 63 46 62 47 57Z',2.8,BILL)+nose+ink('M22 48Q14 44 7 49M21 58Q15 56 10 60',2.4),
    oops:()=>limp+feet+up(1,1)+body+blush+wide+ink('M50 65Q50 75 60 75T70 65Z',2.6,'#a63f36')+bill+path('M97 24Q91 35 97 38 103 35 97 24Z','#5d8fb8',1.6,'#cfe2f1')+ink('M35 24Q41 20 46 23M74 23Q79 20 85 24',2.6),
    champ:()=>ink('M43 18 38 1 50 9 60-5 70 9 82 1 77 18Q60 12 43 18Z',2.8,'#f3d275')+feet+up(1,0)+body+blush+shut+laugh+circle(60,92,8.5,LINE,2.4,medal)+ink('M60 88V96M57 91 60 88 63 91',1.6)+ink('M-4 34H16V42Q16 51 6 51T-4 42ZM6 51V57M0 59H12',2.6,'#f3d275')};
  return Object.assign(h('div.pet.'+pose,{'aria-hidden':'true'}),{innerHTML:`<svg viewBox="0 0 120 118" fill="none" stroke-linecap="round" stroke-linejoin="round">${P[pose]()}</svg>`});
}
const SAY={
  start:['Quack! I am Quark. Paper ready? Pen ready?','Draw it before you calculate it. I will wait.','Quack! Read the statement twice. The second time is free.','I can swim, walk and fly. You can do this exercise.','New exercise. I feel a force of attraction. Or hunger.'],
  next:['Write first, click second.','Which frame are we in? Always ask.','Units are free. Take some.','Symbols first, numbers last.','Say why, not only what.','If a term disappears, somebody must explain it.','Point, frame, basis. In this order.','Arrow on top of every vector, please. Like my hair.'],
  sleep:['Zzz... wake me up when you find it.','Zzz... at rest in the frame of my bed.','Zzz... bread... zzz...'],
  poke:['Hey! That tickles. Contact force!','Not the hair!','Boing. That was an impulse.','Quack quack. That means quack.','Do you have bread? No? Then calculate.'],
  good:['Quack! Correct!','Right sign, right axis, right you.','Clean step. Write it on your paper!','The whole pond approves.','No friction there. Keep sliding!','Straight to the point, like a unit vector.','Beautiful. I want to frame it. A fixed frame.','Newton picked up his apple and clapped.','Yes! I almost laid an egg.'],
  meh:['Fine. Not bad. For a mammal.','Okay, okay. It is correct. Happy now?','Hmm. Acceptable. Barely.','Yes. But I have seen faster eggs.','Correct. I would clap, but I have wings.','Not terrible. Do not let it go to your head.','Good... ish. Next.','Slow clap. Very slow. Velocity tends to zero.'],
  deny:['Tsk tsk. That was luck.','Tsk tsk tsk. You looked at my notes, no?','Wrong! ... Wait. No. Hmph.','I did not see anything. Do it again.','Impossible. Who told you?','The machine says it is right. I say nothing.','Hmph. I was going to say that first.','Right? No comment. Ask my lawyer.','Tsk. Even a stopped clock is right twice a day.','I refuse to be impressed. Look at my face. Not impressed.'],
  row:[n=>`${n} in a row! Uniformly accelerated student.`,n=>`${n} in a row. No friction can stop you.`,n=>`${n} in a row: escape velocity!`,n=>`${n} in a row. Somebody check this rocket.`],
  bad:['Quack?! My little brother is still an egg, and he knew this one.','That answer has zero velocity. And zero direction.','I have seen bread with better arguments.','Your answer is not even wrong. It is in another frame.','Did you calculate that with your feet? I do, and I still get it right.','Bold. Confident. Completely sideways.','That was a guess wearing a tie.','Your sign went for a swim. Go and fetch it.','If wrong answers could fly, you would be a goose.','Newton just fell out of his tree.','Congratulations, you invented new physics. We need the old one.','My feathers fell off when I read that.','Even the friction is laughing, and friction never moves.','That vector is lost. So are you. Follow me.','I asked for physics, not for modern art.','The calculator is not guilty. I checked.','You divided by common sense. It was zero.','Quack. That was duck language for: no.']};
const RANKS=[[0,'Brave beginner'],[20,'Vector tamer'],[60,'Free-fall survivor'],[120,'Frame jumper'],[220,'Curve rider'],[350,'Coriolis wrestler'],[520,'Master of rotating frames'],[750,'Legend of mechanics']];
const right=()=>ALL.reduce((s,e)=>s+(store.done[e.id]||0),0);
const rank=n=>{const i=RANKS.findLastIndex(r=>n>=r[0]);return {i,name:RANKS[i][1],from:RANKS[i][0],next:RANKS[i+1]}};
const MEDAL=(good,all)=>good===all?['#e5b93c','Gold: every step right']:good>=.7*all?['#c3c9d1','Silver: strong work']:['#c98f5a','Bronze: you went to the end'];

// Small arrows falling over the page.
function confetti(){
  if(calm())return;
  const box=h('div.confetti',{'aria-hidden':'true'}),colours=['#a3493f','#41688f','#b98a2c','#75507f','#2f6e45'];
  box.innerHTML=Array.from({length:46},(_,i)=>`<svg viewBox="0 0 24 24" style="left:${Math.random()*100}%;animation-delay:${Math.random()*.5}s;animation-duration:${1.6+Math.random()*1.3}s;--r:${Math.random()*720-360|0}deg"><path d="M4 20 19 5M9 5H19V15" stroke="${colours[i%5]}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join('');
  document.body.append(box);setTimeout(()=>box.remove(),3600);
}
// Something from the exercises runs over the answer box when a series goes on.
function runner(){
  if(calm())return null;
  const name=pickOne(['dog','bike','car','moto','bus','squirrel','person']);
  return Object.assign(h('div.runner',{'aria-hidden':'true'}),{innerHTML:`<svg viewBox="-60 -64 120 68" fill="none" stroke-linecap="round" stroke-linejoin="round">${ICON[name](4,Math.random()*3|0,0)}</svg>`});
}
// The encouragement at the top of an answer.
function cheer(ok,streak){
  // Every third right answer in a row gets the series line. Otherwise Quark praises, or half-heartedly agrees, or refuses to admit it.
  const row=ok&&streak>=3&&streak%3===0,mood=!ok?'bad':row?'row':['good','good','meh','deny'][Math.random()*4|0],line=pickOne(SAY[mood]);
  return h('div.cheer',{},duck(row?(streak>=6?'dance':'cool'):{good:'happy',bad:'oops'}[mood]||mood),h('p',{},row?line(streak):line),row&&runner());
}
// Quark next to a question. He falls asleep after a while, and he does not like to be poked.
let nap;
function host(say){
  const line=h('p.quip',{},say),him=h('button.poke',{'aria-label':'Quark the duck',onclick:()=>show('happy',pickOne(SAY.poke))}),show=(pose,t)=>{him.replaceChildren(duck(pose));line.textContent=t;rest()};
  const rest=()=>{clearTimeout(nap);nap=setTimeout(()=>{him.replaceChildren(duck('sleep'));line.textContent=pickOne(SAY.sleep)},60000)};
  show('hi',say);return h('div.host',{},him,line);
}
// The result card, made to be captured and shown.
function resultCard(){
  const done=ALL.filter(isDone),good=right(),all=done.reduce((s,e)=>s+e.q.length,0),r=rank(good),share=all?Math.round(100*good/all):0;
  const bar=(name,a,b)=>h('div.bar',{},h('span',{},name),h('i',{},h('u',{style:`width:${b?100*a/b:0}%`})),h('span',{},`${a} / ${b}`)),stat=(v,t)=>h('div',{},h('b',{},String(v)),h('span',{},t));
  return h('div.card',{},
    h('div.top',{},duck('champ',MEDAL(good,all||1)[0]),h('div',{},h('input',{value:store.name||'',placeholder:'Your name',maxLength:28,'aria-label':'Your name on the card',oninput:e=>{store.name=e.target.value;save()}}),h('p.rank',{},r.name),h('p.small',{},r.next?`Next rank, ${r.next[1]}: ${r.next[0]-good} more steps`:'The highest rank'))),
    h('div.up',{},h('u',{style:`width:${r.next?100*(good-r.from)/(r.next[0]-r.from):100}%`})),
    h('div.stats',{},stat(share+'%','right'),stat(good,'steps right'),stat(store.best||0,'best series'),stat(store.pts,'points')),
    DATA.map((c,i)=>[c.short,ALL.filter(e=>e.ch===i)]).map(([n,l])=>bar(n,l.filter(isDone).length,l.length)),
    h('p.foot',{},h('span',{},'STJ Physics Quiz · ITC'),h('span',{},new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}))));
}
function openCard(){
  const d=h('dialog.show',{'aria-label':'My result card'},h('div',{tabIndex:-1,autofocus:true},resultCard()),h('div.ends',{},h('p.hint',{},'Write your name, take a screenshot, show it to your friends.'),h('button.next',{onclick:()=>d.close()},'Close')));
  d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d)d.close()};document.body.append(d);d.showModal();confetti();
}
