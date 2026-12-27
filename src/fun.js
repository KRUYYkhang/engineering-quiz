/* The game side: Quark the duck, encouragements, confetti, ranks and the result card. */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let said;
const pickOne=a=>{const rest=a.filter(x=>x!==said);return said=rest[Math.random()*rest.length|0]}; // never the same one twice in a row
// Quark the duck: round, cheerful, not very bright. What he wears depends on the subject of the exercise (see THEMES).
const HAT=(()=>{
  const ink=(d,w=2.8,fill='none')=>path(d,LINE,w,fill),dome='M27 45C20 0 100 0 93 45L85 42C83 21 37 21 35 42Z';
  const tuft=path('M59 15C55 6 62 1 67 5 71 9 66 13 63 10',LINE,3);
  return {
    rain:'<g transform="translate(0 7)">'+ink('M60 12V-8')+ink('M22 12C24-16 96-16 98 12Q88 4 79 12 69 4 60 12 51 4 41 12 32 4 22 12Z',2.8,'#cf6a5b')+ink('M60-10Q46-4 41 12M60-10Q74-4 79 12',1.8)+'</g>',
    snow:ink('M32 27C31 1 89 1 88 27Z',2.8,'#4f8f86')+ink('M44 20V9M54 17V6M66 17V6M76 20V9',1.8)+ink('M29 23Q60 11 91 23L92 31Q60 20 28 31Z',2.6,'#f4efe4')+circle(60,1,6.5,LINE,2.6,'#f4efe4'),
    space:circle(60,42,40,LINE,2.6,'rgba(160,200,230,.35)')+path('M33 24Q42 12 55 10','#fff',4)+ink('M60 2V-8',2.6)+circle(60,-10,3.4,LINE,2.4,'#cf6a5b'),
    water:ink('M37 19C32 2 44 2 48 5 53-3 67-3 72 5 76 2 88 2 83 19Z',2.8,'#fff')+ink('M34 18Q60 8 86 18L87 26Q60 16 33 26Z',2.8,'#fff')+path('M37 21Q60 13 83 21','#41688f',2.6),
    fly:ink(dome,2.8,'#a9744a')+ink('M30 24Q60 8 90 24',5,'none')+circle(48,16,8,LINE,2.6,'#dfeef7')+circle(72,16,8,LINE,2.6,'#dfeef7')+path('M44 14 48 11M68 14 72 11','#fff',2.4),
    rail:ink('M35 19C33 2 87 2 85 19Z',2.8,'#41688f')+ink('M35 17Q60 8 85 17V24Q60 15 35 24Z',2.6,'#2f4c69')+ink('M40 23Q60 13 80 23 74 30 60 27 46 30 40 23Z',2.4,'#2e2b26')+circle(60,9,3.6,LINE,1.8,'#f3d275'),
    road:ink(dome,2.8,'#c9483c')+path('M52 15V24M60 14V23M68 15V24','#fff',3.6),
    ride:ink('M34 25C34 1 86 1 86 25Q60 13 34 25Z',2.8,'#5d8fb8')+ink('M60 6Q48 9 47 19L60 17 73 19Q72 9 60 6Z',2.2,'#f3d275')+ink('M60 6V-3')+`<g class="spin">${ink('M60-3C48-11 38-9 38-3 38 2 48 3 60-3 72-9 82-8 82-3 82 3 72 5 60-3Z',2.4,'#cf6a5b')}</g>`,
    animal:ink('M76 12Q92 10 92-1',2.2)+ink('M42 13C41 1 56-4 66 0 75 3 78 9 77 14 66 9 52 9 42 13Z',2.6,'#b9b3aa')+circle(52,-3,4.6,LINE,2.4,'#e3b9ad')+circle(47,5,1.5,'none',0,LINE)+path('M41 11h.1','#cf6a5b',4),
    shot:tuft+ink('M31 27Q60 13 89 27L91 20Q60 5 29 20Z',2.6,'#cf6a5b')+path('M34 22Q60 10 86 22','#fff',2)+circle(60,-3,9.5,LINE,2.6,'#fff')+ink('M60-8 65-4 63 1H57L55-4ZM60-8V-12M65-4 69-6M63 1 65 5M57 1 55 5M55-4 51-6',1.8,'#4a463e'),
    machine:ink('M34 23C33-1 87-1 86 23Z',2.8,'#e8873a')+ink('M53 6V18M67 6V18',2.2)+ink('M25 23Q60 10 95 23 95 29 87 27 60 18 33 27 25 29 25 23Z',2.6,'#e8873a'),
    fall:ink('M60 15C48 16 46 3 54 1 57 0 60 2 60 2S63 0 66 1C74 3 72 16 60 15Z',2.6,'#c9483c')+ink('M60 2Q60-4 63-7',2.4)+ink('M61-2Q69-9 73-4 68 1 61-2Z',2,'#7fa35a'),
    maths:ink('M40 12V25Q60 14 80 25V12Z',2.6,'#3d4f73')+ink('M60-6 98 8 60 19 22 8Z',2.8,'#4c628e')+path('M60 7 91 11V24','#e5b93c',2.6)+path('M91 24V30','#e5b93c',5)};
})();
/* Poses. At a question: hi, think, derp, sleep. After a right answer: happy, love, wink, proud (praise), meh, yawn (half-hearted), deny, squint, huff (he will not admit it),
   cool and dance (a series). After a wrong one: oops, cry, dizzy, shock, palm, giggle, faint. At the end: champ. */
function duck(pose,medal='#d9a93a'){
  const FUR='#f7d560',BILL='#f0913e',ink=(d,w=3.2,fill='none')=>path(d,LINE,w,fill),hat=pose==='champ'?'':HAT[theme.key];
  const tuft=hat?'':ink('M59 15C55 6 62 1 67 5 71 9 66 13 63 10',3),limp=hat?'':ink('M59 15C52 10 44 13 45 19 46 23 51 21 50 18',3);
  const feet=ink('M46 105 39 113Q46 117 54 112L51 105ZM74 105 81 113Q74 117 66 112L69 105Z',2.6,BILL);
  const body=ink('M60 14C80 14 91 27 91 43 91 51 88 57 84 62 95 67 101 76 100 86 98 101 82 108 60 108S22 101 20 86C19 76 25 67 36 62 32 57 29 51 29 43 29 27 40 14 60 14Z',3.4,FUR)+path('M60 74C76 74 84 82 83 90 82 99 72 103 60 103S38 99 37 90C36 82 44 74 60 74Z','none',0,'#fdedb6')+hat;
  const blush=path('M35 53h8M77 53h8','#f2a07f',5.5),flush=path('M33 55h9M78 55h9','#ee8a66',7);
  // white eyes with small pupils that do not quite look the same way
  const ball=(x,y,r,px,py)=>circle(x,y,r,LINE,2.4,'#fff')+circle(x+px,y+py,3.6,'none',0,LINE)+circle(x+px+1.2,y+py-1.3,1.2,'none',0,'#fff'),eyes=ball(45,39,9.5,-1.5,1.5)+ball(75,39,9.5,2.5,-1);
  const wide=ball(45,38,10.5,-1,2)+ball(75,38,10.5,1,2),shut=ink('M37 41Q45 32 53 41M67 41Q75 32 83 41',3),down=ink('M37 38Q45 45 53 38M67 38Q75 45 83 38',2.8);
  const nose=path('M56 53h.1M64 53h.1',LINE,2.4),bill=ink('M45 56C47 48 73 48 75 56 76 62 70 63 60 62.500 50 63 44 62 45 56Z',2.8,BILL)+nose,wave=ink('M47 57C49 50 70 51 71 57 71 62 67 62 59 62 51 63 46 62 47 57Z',2.8,BILL)+nose;
  const laugh=ink('M47 59Q48 76 60 76T73 59Z',2.8,'#a63f36')+path('M52 71Q60 64 68 71 60 77 52 71Z','none',0,'#f3a39b')+bill,tongue=ink('M62 61V68Q62 73 66.500 73T71 68V60Z',2.3,'#f3a39b')+bill,open=ink('M50 65Q50 75 60 75T70 65Z',2.6,'#a63f36')+bill;
  const L=['M25 72Q11 76 10 90 22 93 28 84Z','M27 73Q9 70 6 53 21 52 32 64Z'],R=['M95 72Q109 76 110 90 98 93 92 84Z','M93 73Q111 70 114 53 99 52 88 64Z'],up=(l,r)=>ink(L[l],3.2,FUR)+ink(R[r],3.2,FUR);
  const drop=(x,y)=>path(`M${x} ${y}Q${x-6} ${y+11} ${x} ${y+14} ${x+6} ${y+11} ${x} ${y}Z`,'#5d8fb8',1.6,'#cfe2f1'),heart=(x,y,k)=>path(`M${x} ${y+8*k}C${x-14*k} ${y-2*k} ${x-7*k} ${y-11*k} ${x} ${y-4*k}C${x+7*k} ${y-11*k} ${x+14*k} ${y-2*k} ${x} ${y+8*k}Z`,LINE,2.2,'#df5f55');
  const star=(x,y,k)=>path(`M${x} ${y-7*k}L${x+2*k} ${y-2*k} ${x+7*k} ${y} ${x+2*k} ${y+2*k} ${x} ${y+7*k} ${x-2*k} ${y+2*k} ${x-7*k} ${y} ${x-2*k} ${y-2*k}Z`,LINE,1.6,'#f3d275'),lid=ink('M34 39A11 11 0 0 1 56 39ZM64 39A11 11 0 0 1 86 39Z',2.6,FUR);
  const swirl=(x,y)=>circle(x,y,10,LINE,2.4,'#fff')+ink(`M${x} ${y}C${x+4} ${y-3} ${x+5} ${y+4} ${x} ${y+4}S${x-7} ${y-3} ${x-1} ${y-6} ${x+8} ${y-2} ${x+7} ${y+3}`,2);
  const P={
    hi:()=>tuft+feet+ink(L[0],3.2,FUR)+`<g class="wave">${ink(R[1],3.2,FUR)}</g>`+body+blush+`<g class="blink">${eyes}</g>`+tongue,
    think:()=>tuft+feet+ink(L[0],3.2,FUR)+body+blush+`<g class="blink">${ball(45,39,9.5,2,-4.5)+ball(75,39,9.5,2,-4.5)}</g>`+wave+ink('M92 80Q92 66 72 66 64 67 66 73 78 74 79 86Z',3.2,FUR)+ink('M104 14C104 5 117 5 116 14 115 20 110 19 110 26M110 32h.1',3.4),
    derp:()=>limp+feet+up(0,0)+body+blush+`<g class="blink">${ball(45,40,10.5,-5,3)+ball(76,37,8.5,4,-3)}</g>`+ink('M49 60V70Q49 77 55 77T61 70V61Z',2.3,'#f3a39b')+bill,
    sleep:()=>limp+feet+up(0,0)+body+blush+down+bill+circle(80,63,6.5,'#5d8fb8',1.8,'#dfedf7')+ink('M103 34H112L103 45H112M114 12H125L114 26H125',2.6),
    happy:()=>tuft+feet+up(1,1)+body+blush+shut+laugh,
    love:()=>tuft+feet+up(1,1)+body+flush+heart(45,39,1.05)+heart(75,39,1.05)+laugh+heart(110,24,.6)+heart(5,30,.5),
    wink:()=>tuft+feet+up(0,1)+body+blush+ball(45,39,9.5,1.5,0)+ink('M67 41Q75 33 84 40',3)+tongue+star(112,30,1),
    proud:()=>tuft+feet+ink('M27 72Q-6 80 24 97M93 72Q126 80 96 97',3.4,FUR)+body+blush+shut+ink('M46 57C50 49 70 49 74 57Q60 67 46 57Z',2.8,BILL)+nose+star(8,46,1.1)+star(113,42,.9)+star(104,20,.7),
    cool:()=>tuft+feet+up(0,1)+body+blush+ink('M33 32H56V41Q46 50 35 43ZM64 32H87V43Q74 50 64 41ZM56 35H64',2.2,'#2e2b26')+path('M39 36 36 41M70 36 67 41','#8f897c',2)+laugh,
    dance:()=>`<g class="swing">${tuft+ink('M46 105 34 108Q38 117 47 116L53 108ZM74 105 86 103Q87 113 78 115L69 110Z',2.6,BILL)+up(1,0)+body+blush+eyes+laugh}</g>`+ink('M108 30V14L118 11V25M4 34V20L13 17V29',2.4),
    meh:()=>tuft+feet+up(0,0)+body+blush+ball(45,39,9.5,-1.5,3)+ball(75,39,9.5,2.5,3)+lid+bill,
    yawn:()=>limp+feet+up(0,0)+body+blush+down+ink('M50 58Q48 79 60 79T70 58Z',2.6,'#a63f36')+path('M54 74Q60 69 66 74 60 79 54 74Z','none',0,'#f3a39b')+ink('M46 55C48 47 72 47 74 55 70 59 50 59 46 55Z',2.8,BILL)+nose+drop(88,38),
    deny:()=>tuft+feet+up(0,0)+body+flush+ball(45,39,9.5,-5,-1)+ball(75,39,9.5,-5,-1)+ink('M34 25Q44 25 54 31M66 31Q76 25 86 25',3.2)+wave+ink('M22 48Q14 44 7 49M21 58Q15 56 10 60',2.4),
    squint:()=>tuft+feet+ink(L[0],3.2,FUR)+body+blush+ball(45,39,9.5,3,1)+path('M34 38A11 11 0 0 1 56 38ZM35 41A10 10 0 0 0 55 41Z',LINE,2.4,FUR)+wave+ink('M89 53 101 76',5)+circle(77,38,14,LINE,3.4,'#eaf4fa')+circle(77,38,8.5,LINE,2.4,'#fff')+circle(76,39,4.6,'none',0,LINE)+circle(78,37,1.5,'none',0,'#fff')+ink('M95 80Q92 68 103 68 110 74 104 86Z',3.2,FUR),
    huff:()=>tuft+feet+ink('M27 72Q-6 80 24 97M93 72Q126 80 96 97',3.4,FUR)+body+circle(35,58,9,LINE,2.6,'#f3a37f')+circle(85,58,9,LINE,2.6,'#f3a37f')+ball(45,40,8.5,3,2)+ball(75,40,8.5,-3,2)+ink('M34 27 54 34M86 27 66 34',3.8)+ink('M51 57C53 51 67 51 69 57 67 62 53 62 51 57Z',2.8,BILL)+nose+ink('M10 38C2 38 2 28 9 28 9 20 20 21 20 28 26 30 24 37 18 38ZM102 38C96 37 94 30 100 28 100 21 111 20 111 28 118 28 118 38 110 38Z',2.2,'#fff'),
    oops:()=>limp+feet+up(1,1)+body+blush+wide+open+drop(99,24)+ink('M35 24Q41 20 46 23M74 23Q79 20 85 24',2.6),
    cry:()=>limp+feet+up(0,0)+body+blush+path('M39 45Q34 70 38 88M81 45Q86 70 82 88','#5d8fb8',8.5)+path('M39 45Q34 70 38 88M81 45Q86 70 82 88','#cfe2f1',5.5)+ink('M37 38Q45 45 53 38M67 38Q75 45 83 38',3)+ink('M35 29 50 25M85 29 70 25',2.8)+ink('M49 67Q50 78 60 78T71 67Q60 62 49 67Z',2.6,'#a63f36')+bill,
    dizzy:()=>limp+feet+up(0,1)+body+blush+swirl(45,39)+swirl(75,39)+ink('M48 58Q53 53 58 58T68 58 73 57',0,'none')+wave+`<g class="orbit">${star(24,10,.9)+star(98,8,.9)+star(60,-14,.8)}</g>`,
    shock:()=>limp+ink('M46 105 39 113Q46 117 54 112L51 105ZM74 105 81 113Q74 117 66 112L69 105Z',2.6,BILL)+up(1,1)+body+circle(45,36,11.5,LINE,2.4,'#fff')+circle(75,36,11.5,LINE,2.4,'#fff')+circle(45,36,1.9,'none',0,LINE)+circle(75,36,1.9,'none',0,LINE)+ink('M48 58V84Q60 94 72 84V58Z',2.6,'#a63f36')+path('M53 82Q60 74 67 82 60 88 53 82Z','none',0,'#f3a39b')+bill+ink('M46 84Q60 96 74 84',3.4)+ink('M10 22 18 28M4 38H13M110 22 102 28M116 38H107',2.8),
    palm:()=>limp+feet+ink(L[0],3.2,FUR)+body+blush+ball(45,39,9.5,0,4)+path('M35 39A10 10 0 0 1 55 39Z',LINE,2.6,FUR)+wave+ink('M96 82Q104 58 88 38 78 25 66 30 60 36 67 42 62 48 70 51 68 58 78 60 82 72 84 86Z',3.2,FUR)+ink('M67 42 76 43M70 51 78 51',2.4),
    giggle:()=>tuft+feet+ink(L[0],3.2,FUR)+body+flush+ink('M37 34 51 40 37 45M83 34 69 40 83 45',3)+laugh+drop(27,38)+drop(94,38)+ink('M93 73Q108 68 122 72 120 80 108 80 98 84 90 84Z',3.2,FUR)+ink('M6 20 9 30M14 14 16 24M106 16 103 26M114 22 109 31',2.4),
    faint:()=>`<g transform="translate(-4 -12) rotate(-82 60 80)">${limp+feet+up(1,1)+body+blush+ink('M39 33 51 45M51 33 39 45M69 33 81 45M81 33 69 45',3.2)+ink('M62 61V70Q62 76 66.500 76T71 70V60Z',2.3,'#f3a39b')+bill}</g>`,
    champ:()=>ink('M43 18 38 1 50 9 60-5 70 9 82 1 77 18Q60 12 43 18Z',2.8,'#f3d275')+feet+up(1,0)+body+blush+shut+laugh+circle(60,92,8.5,LINE,2.4,medal)+ink('M60 88V96M57 91 60 88 63 91',1.6)+ink('M-4 34H16V42Q16 51 6 51T-4 42ZM6 51V57M0 59H12',2.6,'#f3d275')};
  return Object.assign(h('div.pet.'+pose,{'aria-hidden':'true'}),{innerHTML:`<svg viewBox="0 0 120 118" fill="none" stroke-linecap="round" stroke-linejoin="round">${P[pose]()}</svg>`});
}
const FACES={start:['hi','hi','derp'],next:['hi','think','think','derp'],good:['happy','love','wink','proud'],meh:['meh','yawn'],deny:['deny','squint','huff'],bad:['oops','cry','dizzy','shock','palm','giggle','faint'],sink:['faint','cry','palm']};
const SAY={
  start:['Quack! I am Quark. Paper ready? Pen ready?','Draw it before you calculate it. I will wait.','Quack! Read the statement twice. The second time is free.','I can swim, walk and fly. You can do this exercise.','New exercise. I feel a force of attraction. Or hunger.','I read the statement. I understood the word "the".','Deep breath. Small drawing. Big brain. Go.','I dressed up for this one. You are welcome.','I will help you. I do not know how, but I will.','Is it bread time? No? Then physics time.'],
  next:['Write first, click second.','Which frame are we in? Always ask.','Units are free. Take some.','Symbols first, numbers last.','Say why, not only what.','If a term disappears, somebody must explain it.','Point, frame, basis. In this order.','Arrow on top of every vector, please.','I am thinking. It hurts a little.','My brain is loading... 3%...','Look at the figure. Something new appeared!','A small check now saves a big quack later.','I know the answer! It is... no, that is my phone number.','If you are lost, go back to the drawing. If I am lost, throw bread.'],
  sleep:['Zzz... wake me up when you find it.','Zzz... at rest in the frame of my bed.','Zzz... bread... zzz...','Zzz... velocity zero... acceleration zero... perfect...','Zzz... five more minutes, professor...','Zzz... I am not sleeping. I integrate slowly.'],
  poke:['Hey! That tickles. Contact force!','Not the hair!','Boing. That was an impulse.','Quack quack. That means quack.','Do you have bread? No? Then calculate.','Third law: if you poke me, I poke you back.','I am a duck, not a button. Well... I am also a button.','Stop! My normal force is not infinite.','Again! Again! ... I mean: how rude.','You click me more than you click the answers.'],
  good:['Quack! Correct!','Right sign, right axis, right you.','Clean step. Write it on your paper!','The whole pond approves.','No friction there. Keep sliding!','Straight to the point, like a unit vector.','Beautiful. I want to frame it. A fixed frame.','Newton picked up his apple and clapped.','Yes! I almost laid an egg.','Your brain and the answer: in contact. I felt it.','That was so clean I can see my face in it.','I told my mother about you.','Perfect. I am putting this one on the fridge.','Quack quack quack! That is a standing ovation.','You make it look easy. Teach me. Slowly.','Marry me. I mean: next step.'],
  meh:['Fine. Not bad. For a mammal.','Okay, okay. It is correct. Happy now?','Hmm. Acceptable. Barely.','Yes. But I have seen faster eggs.','Correct. I would clap, but I have wings.','Not terrible. Do not let it go to your head.','Good... ish. Next.','Slow clap. Very slow. Velocity tends to zero.','Right. My grandmother finds it in her sleep, but right.','Correct. Do you want a medal? They are at the end. Walk.','Yawn. Yes. True. Whatever.','It works. Like my left foot: nobody knows why.','One point for you. I had seven. Yesterday.'],
  deny:['Tsk tsk. That was luck.','Tsk tsk tsk. You looked at my notes, no?','Wrong! ... Wait. No. Hmph.','I did not see anything. Do it again.','Impossible. Who told you?','The machine says it is right. I say nothing.','Hmph. I was going to say that first.','Right? No comment. Ask my lawyer.','Tsk. Even a stopped clock is right twice a day.','I refuse to be impressed. Look at my face. Not impressed.','Suspicious. Very suspicious. Show me your paper.','Tsk tsk. One chance in four, and you call it talent.','I demand a recount.','You? Correct? Let me clean my glasses.','I am not angry. I am just loudly silent.','Fine, it is green. My screen is broken.'],
  row:[n=>`${n} in a row! Uniformly accelerated student.`,n=>`${n} in a row. No friction can stop you.`,n=>`${n} in a row: escape velocity!`,n=>`${n} in a row. Somebody check this rocket.`,n=>`${n} in a row. I am scared and proud.`,n=>`${n} in a row. The ponds of the world talk about you.`,n=>`${n} in a row. Leave some for the others.`],
  sink:[n=>`${n} wrong in a row. A new law of physics: yours.`,n=>`${n} in a row. A random duck does better. I am a random duck.`,n=>`${n} wrong in a row. Free fall, no parachute.`,n=>`${n} in a row! Even my bread is worried. Read the explanation, slowly.`,n=>`${n} wrong in a row. Impressive. The other answers feel ignored.`,n=>`${n} in a row. Stop digging, we can see the other side of the Earth.`],
  bad:['Quack?! My little brother is still an egg, and he knew this one.','That answer has zero velocity. And zero direction.','I have seen bread with better arguments.','Your answer is not even wrong. It is in another frame.','Did you calculate that with your feet? I do, and I still get it right.','Bold. Confident. Completely sideways.','That was a guess wearing a tie.','Your sign went for a swim. Go and fetch it.','If wrong answers could fly, you would be a goose.','Newton just fell out of his tree.','Congratulations, you invented new physics. We need the old one.','My feathers fell off when I read that.','Even the friction is laughing, and friction never moves.','That vector is lost. So are you. Follow me.','I asked for physics, not for modern art.','The calculator is not guilty. I checked.','You divided by common sense. It was zero.','Quack. That was duck language for: no.',
    'I closed my eyes and I still saw that mistake.','Your pen wants to work for somebody else.','That answer needs an ambulance.','Four buttons, and you fell in love with that one?','I have a brain the size of a pea. The pea said no.','You were so close! To another subject.','Somewhere a physics teacher just dropped his coffee.','Do not delete it. We will need it for the museum.','That was brave. Wrong, but brave. Mostly wrong.','I would roast you, but that answer is already burnt.','The dimension of this answer is: metres per nonsense.','I showed it to the fish. The fish left.','Error 404: reasoning not found.','You and the right answer: relative velocity, very large.','Your intuition is on holiday. Without you.','Even my bread knows that, and it is toast.','Did the cat walk on your screen? Please say yes.','Plot twist: no.','This is why I sit on the eggs and not on the committee.','You clicked that with your whole chest. Wow.']};
/* The subject of an exercise is read in its title, then in its statement. It gives Quark his hat, some of his lines, and what runs over the answer.
   [key, words that show the subject, drawings, lines at a question, after a right answer, after a wrong one] */
const THEMES=[
  ['rain',/\brain/i,['car','train'],['I brought my umbrella hat. Ducks do not need it. It is fashion.','Rain! For you a problem. For me a free shower.'],['Dry and correct. A miracle.','Not one drop on your paper. Beautiful.'],['That answer leaks everywhere.','You are wet, the answer is wet, everything is wet.','You held the umbrella upside down.','The rain fell on your reasoning, and it had no roof.']],
  ['snow',/\b(ice|igloo|sled|skater|snow|frozen|hockey|ski)/i,['squirrel','person'],['Brrr. No friction, no shoes, no plan.','I put on a hat. My feet are still naked.'],['Ice cold. Zero friction. Well done!','That one slid straight in.'],['You slipped before the start.','This answer is on thin ice. It was.','Frictionless ground, frictionless brain: nothing stays.','Even the penguin is embarrassed, and he falls all day.']],
  ['space',/spacecraft|rocket|satellite|\bplanet\b|Planck|spaceship|orbit\b|\bthe Moon\b/i,['balloon'],['Houston, we have a duck.','In space nobody can hear you quack.'],['One small step for you, one giant quack for duckkind.','Orbit reached. Snacks open.'],['Houston, we have a problem. It is you.','You missed the planet. The whole planet.','That answer is lost in space, and nobody is looking for it.','Your rocket went down. Through the floor.']],
  ['water',/\b(boats?|river|swim\w*|raft|canoe|windsurfer|rower|ship|lake)\b/i,['boat','raft','sail'],['Water! My office.','Captain Quark on board. Where is the front?','Which way does the current go? Ask the river. It never answers.'],['Ship ahoy! You reached the right bank.','You swim like a duck. This is the highest praise I have.'],['You forgot the current. The current did not forget you.','Man overboard! It is your answer.','You landed in another country.','I am a duck, and even I am embarrassed in this water.','Your boat has a hole. The hole is your sign.']],
  ['fly',/airplane|airliner|aircraft|\bplane (flies|files)|helicopter|balloon|parachut|\bpilot|\bwind\b/i,['plane','balloon','drone'],['Captain Quark speaking. I also have no licence.','Wings on. Brain optional.'],['Perfect landing. The passengers clap.','You fly like a duck. I am jealous of myself.'],['Mayday, mayday. The answer is going down.','Your plane left with the wind. Your luggage too.','We land in the wrong city. Again.','I have real wings, and I felt ashamed of them.']],
  ['ride',/merry-go-round|carnival|roller coaster|turntable|amusement|giant swing|rotating (disc|platform)|manège/i,['person','gondola'],['Wheee! My hat turns, the disc turns, my lunch turns.','Careful: the basis turns too. And my stomach.'],['You held on. Correct!','No dizziness at all. How?'],['You fell off the ride. The ride did not notice.','Everything turns, but not in that direction.','You forgot that the floor moves. The floor is hurt.','I turned ten times, and I still saw the mistake.']],
  ['rail',/\btrains?\b|\bbolt\b|\belevator|\blift\b|walkway/i,['train'],['Tickets, please! And your reference frame.','Mind the gap between the frames.'],['On time and on the right track.','First class answer. Here is your seat.'],['You took the wrong train. It went to Nowhere.','That answer is delayed. For ever.','End of the line. Everybody out.','Your reasoning left the rails, and it was a straight line.']],
  ['animal',/\b(mouse|mice|dogs?|birds?|squirrel|cat|duck|rabbit|hunter)\b/i,['dog','squirrel','mouse'],['There is a mouse on my head. Act normal.','I called the animals. They have questions too.'],['Even the mouse clapped. Tiny claps.','The animals vote yes.'],['The mouse on my head just shook its head.','You ran after the wrong animal.','A dog would find it. With its nose. Asleep.','Even the squirrel hid that answer and forgot it.']],
  ['road',/\b(cars?|truck|motorcycl\w*|race|driver|bicycle|cyclists?|bus|road|highway|braking|traffic|Corvette)\b/i,['car','moto','bike','bus'],['Helmet on. I drive with my feet. I can only drive with my feet.','Engine ready. Brain... starting...'],['Pole position! The crowd goes quack.','Smooth driving. No fine today.'],['You drove into the lake. I live there.','Wrong way! It is a one-way vector.','You forgot the brakes. And the road. And the car.','Your answer failed the driving test.','Please leave the keys. We will walk.']],
  ['shot',/projectile|(?<!wrecking )\bballs?\b|cannon|football|basketball|trebuchet|marksman|\bbullet|\bthrow|\bthrown|javelin|\btarget|marble|launch/i,['cannon','target','person'],['I can hold a ball on my head. This is my whole talent.','Aim with the drawing, not with hope.'],['Goal! Right in the corner.','Bullseye. I saw it from here.'],['You aimed at the target and hit the referee.','Missed. The target asked if you are fine.','Own goal. Beautiful own goal.','The ball went up. It is still up. It does not want to come back to you.','Even the ball rolled its eyes.']],
  ['machine',/\b(gears?|rods?|links?|slot\w*|collar|crane|excavator|impeller|pump|robot\w*|pulley\w*|hoist|cables?|wrecking|Atwood|telescopic|shaft|mechanism|hammer|dumpster|sleds|ropes?|peg|disc|engine|clamp)\b/i,['drone','person'],['Safety first. I am wearing the hat. The hat is wearing me.','I pressed a button. Something turns. Good luck.'],['Every part turns, and nobody screams. Excellent work.','You can keep the hard hat.'],['Something broke. It was not the machine.','I heard a noise in the gears. It was your sign.','Please step away from the machine.','You put the screw in the wrong hole. There was one hole.','The boss wants to see you. The boss is a duck. Me.']],
  ['fall',/free fall|\bfalls?\b|falling|dropped|\bdrops?\b|diving|\bcliff|parachute|gravity|\bjump|Superman|thrown up/i,['person'],['An apple fell on my head. I had an idea. I forgot it.','Up is up, down is down. So far I follow.'],['Gravity approves. The apple too.','You landed on your feet. I landed on mine. Same thing.'],['The apple fell. So did your grade.','You fell for it. At 9.8 m/s².','Down. That answer goes straight down.','Newton wants his apple back.']],
  ['maths',/./,['squirrel','dog','bike'],['I bought this hat. I did not pass the exam.','Professor Quark is here. Ask me anything. Except questions.','x, y, z... I know all the letters. Three of them.'],['Diploma for you! I drew it myself.','The professor in me is crying. Happy tears.'],['I take your diploma back. The hat too.','Professor Quark needs to sit down.','The Greek letters asked to leave your paper.','That derivative has never seen a function.','Your integral forgot its constant. Your constant forgot you.']]
].map(([key,re,run,ask,good,bad])=>({key,re,run,ask,good,bad}));
const themeOf=ex=>THEMES.find(t=>t.key!=='maths'&&t.re.test(ex.title))||THEMES.find(t=>t.re.test(ex.s));
let theme=THEMES.at(-1);
// A line for a mood. One time in two it is about the subject of the exercise.
const phrase=mood=>{const own=theme[{start:'ask',next:'ask'}[mood]||mood];return pickOne(own&&Math.random()<(mood==='next'?.3:.5)?own:SAY[mood])};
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
  const name=pickOne(theme.run.length>1?theme.run:[...theme.run,'dog']);
  return Object.assign(h('div.runner',{'aria-hidden':'true'}),{innerHTML:`<svg viewBox="-60 -64 120 68" fill="none" stroke-linecap="round" stroke-linejoin="round">${ICON[name](4,Math.random()*3|0,0)}</svg>`});
}
// The encouragement at the top of an answer.
let misses=0;
function cheer(ok,streak){
  // Every third right answer in a row gets the series line, and every third wrong one too. Otherwise Quark praises, half-heartedly agrees or refuses to admit it; a wrong answer is roasted.
  misses=ok?0:misses+1;
  const row=ok&&streak>=3&&streak%3===0,sink=misses&&misses%3===0,mood=sink?'sink':!ok?'bad':row?'row':['good','good','meh','deny'][Math.random()*4|0],line=phrase(mood);
  return h('div.cheer',{},duck(row?(streak>=6?'dance':'cool'):pickOne(FACES[mood])),h('p',{},row||sink?line(row?streak:misses):line),row&&runner());
}
// Quark next to a question. He falls asleep after a while, and he does not like to be poked.
let nap;
function host(mood){
  const line=h('p.quip'),him=h('button.poke',{'aria-label':'Quark the duck',onclick:()=>show(pickOne(['happy','shock','huff','giggle','wink','squint']),pickOne(SAY.poke))}),show=(pose,t)=>{him.replaceChildren(duck(pose));line.textContent=t;rest()};
  const rest=()=>{clearTimeout(nap);nap=setTimeout(()=>{him.replaceChildren(duck('sleep'));line.textContent=pickOne(SAY.sleep)},60000)};
  show(pickOne(FACES[mood]),phrase(mood));return h('div.host',{},him,line);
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
