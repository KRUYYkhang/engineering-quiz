/* The game side: Quark the duck, encouragements, confetti, ranks and the result card. */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let said;
const pickOne=a=>{const rest=a.filter(x=>x!==said);return said=rest[Math.random()*rest.length|0]}; // never the same one twice in a row
// Quark the duck. Poses: hi, sleep, happy, cool (a series), dance (a long one), meh (half-hearted), deny (will not admit it), oops, champ (end of an exercise).
function duck(pose,medal='#d9a93a'){
  const FUR='#f3cb58',BILL='#e8873a',ink=(d,w=3.2,fill='none')=>path(d,LINE,w,fill);
  const tuft=ink('M58 31Q55 18 44 20M60 30Q58 14 64 8M62 31Q68 19 78 23',3.6),feet=ink('M48 104V110L36 115H53L50 109M72 104V110L67 115H84L72 109',2.8,BILL);
  const body=ink('M60 29C83 29 86 48 86 62 93 88 81 107 60 107S27 88 34 62C34 48 37 29 60 29Z',3.4,FUR)+path('M60 92C74 92 76 98 72 102 66 105 54 105 48 102 44 98 46 92 60 92Z','none',0,'#fae7ab');
  const krama=path('M33 76Q60 90 87 76L89 85Q60 101 31 85ZM74 88 86 103 77 107 67 91Z',LINE,2.6,'#f7f1e4')+path('M38 79 37 88M46 82 45 92M54 84V94M63 84 64 94M72 82 74 91M80 79 83 87M32 81Q60 96 88 81M73 95 80 92M77 101 83 98','#b5453a',2.3);
  const ball=(x,y,r,px,py)=>circle(x,y,r,LINE,2.4,'#fff')+circle(x+px,y+py,2.7,'none',0,LINE),eyes=ball(48,48,9.5,2,1.5)+ball(71,47,7,-1.5,-1),shades=ink('M37 41H57V49Q48 58 39 51ZM61 41H81V49Q72 57 63 51ZM57 44H61',2.2,'#2e2b26');
  const bill=ink('M41 63Q60 53 79 63 82 71 60 72 38 71 41 63Z',2.8,BILL)+path('M56 62.500h.1M64 62.500h.1',LINE,2.6),laugh=ink('M45 69Q60 92 75 69 60 74 45 69Z',2.8,'#a63f36')+path('M53 80Q60 76 67 80 60 86 53 80Z','none',0,'#ec9d92')+bill;
  const up=(l,r)=>(l?ink('M35 70Q17 64 14 43 29 47 38 59Z',3.2,FUR):ink('M33 68Q18 82 24 97 35 93 38 80Z',3.2,FUR))+(r?ink('M85 70Q103 64 106 43 91 47 82 59Z',3.2,FUR):ink('M87 68Q102 82 96 97 85 93 82 80Z',3.2,FUR));
  const P={
    hi:()=>tuft+feet+up(0,0)+`<g class="wave">${ink('M85 72Q103 66 106 45 91 49 82 61Z',3.2,FUR)}</g>`+body+krama+`<g class="blink">${eyes}</g>`+bill,
    sleep:()=>tuft+feet+up(0,0)+body+krama+ink('M39 48Q48 55 57 48M64 47Q71 53 78 47',2.8)+bill+circle(82,72,6,'#5d8fb8',1.8,'#dfedf7')+ink('M92 34H101L92 45H101M105 13H117L105 27H117',2.6),
    happy:()=>tuft+feet+up(1,1)+body+krama+eyes+laugh,
    cool:()=>tuft+feet+up(0,1)+body+krama+shades+bill,
    dance:()=>`<g class="swing">${tuft+ink('M46 104 34 106 28 114H44L48 108M72 104 86 102 95 108 80 113 72 109',2.8,BILL)+up(1,0)+body+krama+shades+laugh}</g>`+ink('M104 24V10L114 7V20M8 32V19L17 16V28',2.4),
    meh:()=>tuft+feet+up(0,0)+body+krama+eyes+path('M37 47A11 10.500 0 0 1 59 47ZM62.500 46A8.500 8 0 0 1 79.500 46Z',LINE,2.6,FUR)+bill+ink('M52 77Q60 74 68 77',2.4),
    deny:()=>tuft+feet+up(0,0)+body+krama+ball(48,48,9.5,-5,1)+ball(71,47,7,-3.5,1)+ink('M36 36 57 43M64 42 82 33',4.4)+ink('M41 66Q52 55 79 61 81 69 62 71 40 74 41 66Z',2.8,BILL)+path('M56 62.500h.1M64 62h.1',LINE,2.6)+ink('M92 24Q100 18 108 25M95 36Q104 31 112 38',2.4),
    oops:()=>ink('M58 31Q50 24 40 30M60 30Q60 20 52 12M62 31Q74 26 82 34',3.6)+feet+up(1,0)+body+krama+circle(48,48,9.500,LINE,2.4,'#fff')+circle(71,47,7,LINE,2.4,'#fff')+ink('M48 48q3-2 3 1-1 4-5 2-4-4 1-7 7-1 7 5M71 47q2-1 2 1-1 3-4 1-2-3 1-5 5 0 4 4',1.7)+bill+ink('M55 71Q54 84 60 84 66 83 64 71Z',2.4,'#ec9d92')+path('M98 34Q92 44 98 47 104 44 98 34Z','#5d8fb8',1.6,'#cfe2f1'),
    champ:()=>ink('M43 33 38 13 50 22 60 6 70 22 82 13 77 33Q60 26 43 33Z',2.8,'#f0cf73')+feet+up(1,0)+body+krama+ink('M39 50Q48 40 57 50M64 49Q71 41 78 49',2.8)+laugh+circle(60,100,8,LINE,2.4,medal)+ink('M60 96V104M57 99 60 96 63 99',1.6)+ink('M3 22H23V30Q23 39 13 39T3 30ZM13 39V45M7 47H19',2.6,'#f0cf73')};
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
