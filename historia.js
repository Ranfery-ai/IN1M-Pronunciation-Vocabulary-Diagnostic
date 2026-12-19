/* IN1M · Historia para la espera. Solo inglés, una línea por palabra. */
(function(){
  const TITLE='The Blue Bag';
  // [línea, correcta, incorrecta, regla]
  const S=[
    ['Sofia takes the bus ___ seven every morning.','at','in','at + the hour'],
    ['Today there is a blue bag ___ her seat.','on','in','on = touching the top'],
    ['She opens it and ___ a phone and a small cake.','sees','watches','watch = look for a long time, like TV'],
    ['The cake ___ “Happy 80, Grandpa!”','says','tells','say + the words'],
    ['Sofia ___ the driver about the bag.','tells','says','tell + a person'],
    ['“I don’t ___ whose bag it is,” he answers.','know','meet','meet = see a person for the first time'],
    ['Then the phone rings. Sofia ___ a man’s voice.','hears','listens','listen always goes with to'],
    ['“Please help me,” he says. “I ___ my bag!”','lost','missed','lose a thing, miss a bus'],
    ['“My dad’s party is today. I can’t ___ it!”','miss','lose','miss = not be there'],
    ['But Sofia starts ___ in ten minutes.','work','job','start work, but start a job'],
    ['She ___ a decision.','makes','does','make a decision'],
    ['“What is your ___?” she asks.','address','direction','address = street and number'],
    ['“It’s the yellow house, two blocks ___ the park.”','from','of','distance: two blocks from a place'],
    ['Today the bus is slower ___ a turtle.','than','then','than = to compare two things'],
    ['So Sofia gets ___ the bus and runs.','off','down','get on a bus, get off a bus'],
    ['She has been running ___ five minutes.','for','since','for + how much time'],
    ['Her left shoe is too ___. It comes off!','loose','lose','loose = too big, not tight'],
    ['A dog takes the shoe. “Hey! That’s ___!”','mine','my','mine = my shoe'],
    ['The dog puts the shoe on its head. It’s so ___!','funny','fun','funny = it makes you laugh'],
    ['A boy on a bike stops. “How ___ minutes do you have?”','many','much','many + things you can count'],
    ['“Only two! Do you know ___ the yellow house is?”','where','were','where = in what place'],
    ['“Yes! Come with ___.”','me','I','after with: me, him, her, us'],
    ['They ___ to the house just in time.','get','arrive','get to a place, arrive at a place'],
    ['A man opens the door. He is so ___!','excited','exciting','excited = how he feels'],
    ['“Thank you! I was very ___ about the cake.”','worried','worry','worried = how I felt'],
    ['His father looks at Sofia and ___.','smiles','smells','smile = a happy face'],
    ['“I know you,” he says. “I ___ you every morning!”','see','look','look always goes with at'],
    ['It’s the ___ man who sits next to her on the bus!','quiet','quite','quiet = he makes no noise'],
    ['“Sit down and have a ___ of cake,” he says.','piece','peace','piece = a part of something'],
    ['Sofia calls her boss. “I’m late, but I have a great ___.”','story','history','history = the past of a country']
  ];
  const KEY='in1m_story';
  let pos=0,timer=null,waiting=false;
  try{const n=Number(localStorage.getItem(KEY));if(Number.isInteger(n)&&n>=0&&n<=S.length)pos=n}catch{}
  const save=()=>{try{localStorage.setItem(KEY,String(pos))}catch{}};
  const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
  const box=make('section','story');box.hidden=true;box.setAttribute('aria-label','Historia para la espera');
  function line(i,word,cls){
    const p=make('p','story-line'+(cls?' '+cls:'')),part=S[i][0].split('___');
    p.lang='en';p.append(part[0]);
    if(word)p.append(make('strong','',word));
    else{const b=make('span','story-blank');b.setAttribute('role','img');b.setAttribute('aria-label','blank');p.append(b)}
    p.append(part[1]);return p;
  }
  function head(){
    const h=make('div','story-head'),t=make('strong','',TITLE);t.lang='en';
    h.append(t,make('span','',Math.min(pos+1,S.length)+' de '+S.length));return h;
  }
  const foot=()=>make('p','story-foot',waiting?'Completa la historia mientras revisamos tu voz.':'Tu resultado está listo. La historia sigue en la próxima espera.');
  function ask(focus){
    box.replaceChildren(head());
    if(pos>=S.length){
      const end=make('p','story-line','The end.');end.lang='en';
      const again=make('button','','Read it again');again.type='button';again.lang='en';
      again.onclick=()=>{pos=0;save();ask(true)};
      box.append(line(S.length-1,S.at(-1)[1],'past'),end,again,foot());return;
    }
    for(let i=Math.max(0,pos-2);i<pos;i++)box.append(line(i,S[i][1],'past'));
    box.append(line(pos));
    const [,good,bad]=S[pos],row=make('div','story-row');row.lang='en';
    const options='DIIDIDDIIDIDDDIIDIIDDIDIIDDIDI'[pos]==='I'?[good,bad]:[bad,good];
    options.forEach(w=>{const b=make('button','',w);b.type='button';b.onclick=()=>answer(w);row.append(b)});
    box.append(row,foot());
    if(focus)row.firstChild.focus({preventScroll:true});
  }
  function answer(word){
    const i=pos,[,good,,rule]=S[i],ok=word===good;
    pos++;save();
    box.replaceChildren();
    const h=head();h.lastChild.textContent=(i+1)+' de '+S.length;box.append(h);
    for(let k=Math.max(0,i-2);k<i;k++)box.append(line(k,S[k][1],'past'));
    box.append(line(i,good,'solved'));
    const note=make('p','story-note '+(ok?'ok':'no'));note.lang='en';note.setAttribute('role','status');
    note.append(make('strong','',ok?'Yes! ':'It’s “'+good+'.” '),rule+'.');box.append(note);
    const next=make('button','','Next');next.type='button';next.lang='en';next.onclick=()=>ask(true);
    box.append(next,foot());next.hidden=!waiting;
    if(waiting)next.focus({preventScroll:true});
  }
  window.Historia={
    start(anchor){
      clearTimeout(timer);waiting=true;
      timer=setTimeout(()=>{document.getElementById(anchor).after(box);box.hidden=false;ask(false)},700);
    },
    ready(){
      clearTimeout(timer);waiting=false;
      if(box.hidden)return;
      box.querySelector('.story-foot')?.replaceWith(foot());
      const next=box.querySelector('.story-note')&&box.querySelector('button');if(next)next.hidden=true;
    },
    hide(){clearTimeout(timer);waiting=false;box.hidden=true;box.replaceChildren()},
    lines:S
  };
})();
