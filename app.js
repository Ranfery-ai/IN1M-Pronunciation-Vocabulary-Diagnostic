window.Historia ??= {start(){},ready(){},hide(){}};
const BACKEND_URL = "https://in1m-pronunciation-api.onrender.com";

const DEFAULT_WORDS = [
  {word:"the", ipa:"ðə"}, {word:"be", ipa:"biː"}, {word:"to", ipa:"tuː"},
  {word:"of", ipa:"ʌv"}, {word:"and", ipa:"ænd"}, {word:"a", ipa:"ə"},
  {word:"in", ipa:"ɪn"}, {word:"that", ipa:"ðæt"}, {word:"have", ipa:"hæv"},
  {word:"I", ipa:"aɪ"}, {word:"it", ipa:"ɪt"}, {word:"for", ipa:"fɔr"},
  {word:"not", ipa:"nɑt"}, {word:"on", ipa:"ɑn"}, {word:"with", ipa:"wɪð"},
  {word:"he", ipa:"hiː"}, {word:"as", ipa:"æz"}, {word:"you", ipa:"juː"},
  {word:"do", ipa:"duː"}, {word:"at", ipa:"æt"}, {word:"work", ipa:"wɝk"},
  {word:"different", ipa:"ˈdɪfrənt"}, {word:"information", ipa:"ˌɪnfɚˈmeɪʃən"},
  {word:"possible", ipa:"ˈpɑsəbəl"}, {word:"important", ipa:"ɪmˈpɔrtənt"},
  {word:"think", ipa:"θɪŋk"}, {word:"this", ipa:"ðɪs"},
  {word:"ship", ipa:"ʃɪp"}, {word:"sheep", ipa:"ʃiːp"}, {word:"hope", ipa:"hoʊp"}
];

const el = id => document.getElementById(id);

let words = loadWords();
const basic = [
  ['choose','tʃuz'],['bring','brɪŋ'],['spend','spɛnd'],['forget','fɚˈɡɛt'],['wait','weɪt'],
  ['lend','lɛnd'],['owe','oʊ'],['save','seɪv'],['need','nid'],['enough','ɪˈnʌf'],
  ['usually','ˈjuʒuəli'],['already','ɔlˈrɛdi'],['before','bɪˈfɔr'],['between','bɪˈtwin'],['without','wɪˈðaʊt'],
  ['busy','ˈbɪzi'],['hungry','ˈhʌŋɡri'],['ready','ˈrɛdi'],['early','ˈɝli'],['cheap','tʃip'],
  ['neighbor','ˈneɪbɚ'],['weather','ˈwɛðɚ'],['change','tʃeɪndʒ'],['ticket','ˈtɪkɪt'],['mistake','mɪˈsteɪk'],
  ['leave','liv'],['find','faɪnd'],['carry','ˈkæri'],['remember','rɪˈmɛmbɚ'],['explain','ɪkˈspleɪn']
].map(([word,ipa]) => ({word,ipa}));

const intermediate = [
  ['afford','əˈfɔrd'],['despite','dɪˈspaɪt'],['borrow','ˈbɑroʊ'],['avoid','əˈvɔɪd'],
  ['unless','ənˈlɛs'],['worth','wɝθ'],['likely','ˈlaɪkli'],['although','ɔlˈðoʊ'],
  ['struggle','ˈstrʌɡəl'],['otherwise','ˈʌðɚwaɪz'],['overlook','ˌoʊvɚˈlʊk'],['reluctant','rɪˈlʌktənt'],
  ['shortage','ˈʃɔrtɪdʒ'],['withdraw','wɪðˈdrɔ'],['reliable','rɪˈlaɪəbəl'],['outcome','ˈaʊtkʌm'],
  ['misleading','ˌmɪsˈlidɪŋ'],['drawback','ˈdrɔbæk'],['underestimate','ˌʌndɚˈɛstəmeɪt'],['nevertheless','ˌnɛvɚðəˈlɛs']
].map(([word,ipa]) => ({word,ipa}));
const intermediate2 = [
 ['acknowledge','əkˈnɑlɪdʒ'],['overcome','ˌoʊvɚˈkʌm'],['withstand','wɪðˈstænd'],['reconsider','ˌriːkənˈsɪdɚ'],['postpone','poʊstˈpoʊn'],
 ['regardless','rɪˈɡɑrdləs'],['whereas','wɛrˈæz'],['meanwhile','ˌmiːnˈwaɪl'],['eventually','ɪˈvɛntʃuəli'],['initially','ɪˈnɪʃəli'],
 ['assume','əˈsuːm'],['hesitate','ˈhɛzɪteɪt'],['persuade','pɚˈsweɪd'],['deserve','dɪˈzɝv'],['maintain','meɪnˈteɪn'],
 ['approach','əˈproʊtʃ'],['concern','kənˈsɝn'],['deadline','ˈdɛdlaɪn'],['evidence','ˈɛvɪdəns'],['priority','praɪˈɔrəti'],
 ['accurate','ˈækjərət'],['aware','əˈwɛr'],['capable','ˈkeɪpəbəl'],['reasonable','ˈriːzənəbəl'],['unexpected','ˌʌnɪkˈspɛktɪd'],
 ['prevent','prɪˈvɛnt'],['require','rɪˈkwaɪr'],['succeed','səkˈsiːd'],['threaten','ˈθrɛtən'],['willing','ˈwɪlɪŋ']
].map(([word,ipa])=>({word,ipa}));
const advanced = [
 ['undermine','ˌʌndɚˈmaɪn','Describe a small decision that could weaken trust in a team. Explain why.'],
 ['compelling','kəmˈpɛlɪŋ','Pitch a four-day workweek to your boss. Give one reason that might change their mind.'],
 ['inadvertently','ˌɪnədˈvɝtəntli','You spoiled a surprise by accident. Explain what you did and how you made up for it.'],
 ['feasible','ˈfiːzəbəl','Your team has a week to launch a product. Say what you can deliver and what must wait.'],
 ['mitigate','ˈmɪtəɡeɪt','A heat wave is coming. Propose a low-cost action and say whose risk it reduces.'],
 ['ambiguous','æmˈbɪɡjuəs','A manager says “Finish it soon.” Give two possible interpretations of that deadline.'],
 ['scrutinize','ˈskruːtənaɪz','A used car looks too cheap. Tell a friend what to examine closely and why.'],
 ['reluctance','rɪˈlʌktəns','Explain a colleague’s hesitation about speaking in public and suggest one way to help.'],
 ['inevitable','ɪnˈɛvətəbəl','Describe a change you think cannot be avoided and how you would prepare for it.'],
 ['justify','ˈdʒʌstəfaɪ','Defend buying a more expensive tool. Explain what it saves over time.'],
 ['prioritize','praɪˈɔrətaɪz','Two customers need help at once. Explain who comes first and why.'],
 ['discrepancy','dɪˈskrɛpənsi','Your receipt shows $80 but your bank shows $95. Explain the problem and request a solution.'],
 ['convey','kənˈveɪ','A friend’s text sounded angry. Explain the intended tone and how to express it more clearly.'],
 ['plausible','ˈplɔzəbəl','Suggest a believable reason for a sudden drop in sales and say how to test it.'],
 ['detrimental','ˌdɛtrəˈmɛntəl','Describe a study habit that hurts learning and recommend a replacement.'],
 ['sustainable','səˈsteɪnəbəl','Propose an exercise routine for a busy parent and explain why it could last.'],
 ['outweigh','ˌaʊtˈweɪ','Compare one benefit and one cost of moving abroad. Say which matters more.'],
 ['unprecedented','ʌnˈprɛsɪdɛntɪd','Your shop broke every sales record. Describe the scale of demand and how staff responded.'],
 ['allocate','ˈæləkeɪt','Split a $1,000 budget between training and equipment. Defend your split.'],
 ['contradict','ˌkɑntrəˈdɪkt','A sign says open but the door is locked. Explain the conflicting signals and what you would check.'],
 ['resilient','rɪˈzɪliənt','Describe a business that survived a crisis and the change that helped it recover.'],
 ['tentative','ˈtɛntətɪv','Suggest a meeting date and explain what still needs confirmation.'],
 ['subtle','ˈsʌtəl','Describe a tiny change in someone’s voice and what it suggested to you.'],
 ['concede','kənˈsiːd','Accept one point against remote work while defending your overall position.'],
 ['reinforce','ˌriːɪnˈfɔrs','A student learned a new phrase. Suggest an activity for tomorrow and explain its purpose.'],
 ['arbitrary','ˈɑrbəˌtrɛri','Challenge a rule that seems to have no clear basis. Suggest a fairer standard.'],
 ['overwhelming','ˌoʊvɚˈwɛlmɪŋ','Describe your first day in a new city and what helped you cope.'],
 ['implications','ˌɪmpləˈkeɪʃənz','Your city may ban cars downtown. Predict one effect on shops and one on residents.'],
 ['counterproductive','ˌkaʊntɚprəˈdʌktɪv','Explain how adding more meetings could slow a team down. Offer an alternative.'],
 ['reconcile','ˈrɛkənsaɪl','Your team wants lower prices and higher wages. Propose a way to balance both goals.']
].map(([word,ipa,prompt])=>({word,ipa,prompt}));
const label = document.createElement('label');
label.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 18px;font-weight:700;flex-wrap:wrap';
label.textContent = 'Nivel de ambos laboratorios';
const level = document.createElement('select');
level.id = 'vocabLevel';
level.style.cssText = 'font:inherit;padding:10px 14px;border-radius:12px;border:1px solid #94a3b8;background:white;color:#111827;width:auto';
level.add(new Option('Basic','basic'));
level.add(new Option('Intermediate 1','intermediate'));
level.add(new Option('Intermediate 2','intermediate2'));
level.add(new Option('Advanced · Challenge','advanced'));
label.append(level);
el('vocabPanel').before(label);
let custom = JSON.stringify(words) !== JSON.stringify(DEFAULT_WORDS);
if (custom) level.add(new Option('CSV','csv'));
const preferred = localStorage.getItem('in1m_level');
level.value = Array.from(level.options).some(o=>o.value===preferred) ? preferred : custom ? 'csv' : 'basic';
const prefix = () => level.value === 'csv' ? 'in1m_v3_vocab_' : 'in1m_' + level.value + '_';
let vocabWords, vocabIndex, vocabResults;
function loadLevel() {
  vocabWords = level.value==='advanced'?advanced:level.value==='intermediate2'?intermediate2:level.value === 'intermediate' ? intermediate : level.value === 'csv' ? words : basic;
  vocabIndex = Number(localStorage.getItem(prefix()+'index') || 0);
  if (!Number.isInteger(vocabIndex) || vocabIndex < 0 || vocabIndex >= vocabWords.length) vocabIndex = 0;
  vocabResults = JSON.parse(localStorage.getItem(prefix()+'results') || '{}');
  localStorage.setItem('in1m_level',level.value);
}
let pronResults, pronBlockIndex;
function loadPronLevel(){
  const size=el('blockSizeSelect');
  const options=[10,20,30,50].filter(n=>n<=vocabWords.length);
  if(!options.length) options.push(vocabWords.length);
  size.replaceChildren(...options.map(n=>new Option(n+' palabras',String(n))));
  const stored=localStorage.getItem(prefix()+'pron_size');
  size.value=options.includes(Number(stored))?stored:String(options.at(-1));
  pronResults=JSON.parse(localStorage.getItem(prefix()+'pron_results')||'{}');
  pronBlockIndex=Number(localStorage.getItem(prefix()+'pron_block')||0);
}
function switchLevel(){loadLevel();loadPronLevel();renderVocab();renderPronBlock()}
loadLevel();loadPronLevel();
level.addEventListener('change',switchLevel);




function saveAll() {
  localStorage.setItem("in1m_v3_words", JSON.stringify(words));
  localStorage.setItem(prefix()+'index', String(vocabIndex));
  localStorage.setItem(prefix()+'results', JSON.stringify(vocabResults));
  localStorage.setItem(prefix()+'pron_results', JSON.stringify(pronResults));
  localStorage.setItem(prefix()+'pron_size',String(blockSize()));
  localStorage.setItem(prefix()+'pron_block', String(pronBlockIndex));
}

function loadWords() {
  try {
    const saved = JSON.parse(localStorage.getItem("in1m_v3_words") || "null");
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return DEFAULT_WORDS;
}

const listenControl=el('listenBlockBtn');
const listenLabel=listenControl.textContent;
const playbackNote=document.createElement('p');
playbackNote.setAttribute('role','status');
playbackNote.style.cssText='text-align:center;font-weight:650;line-height:1.5';
listenControl.parentElement.after(playbackNote);
const singleNote=playbackNote.cloneNode(false);
el('vocabListenBtn').parentElement.after(singleNote);
let speaking=null;
function stopSpeech(message=''){
  const run=speaking;
  speaking=null;
  if(run){
    clearTimeout(run.timer);
    if(run.chip)run.chip.style.outline='';
    try{window.speechSynthesis?.cancel()}catch{}
    run.note.textContent=message;
  }else{singleNote.textContent='';playbackNote.textContent=''}
  listenControl.textContent=listenLabel;
}
function speakText(text,rate=.76){
  const block=Array.isArray(text);
  if(block && speaking?.block){stopSpeech('Reproducción detenida.');return}
  stopSpeech();
  const list=block?text:[text];
  const note=el('pronPanel').classList.contains('hidden')?singleNote:playbackNote;
  const run=speaking={block,note,timer:null,index:0};
  if(block)listenControl.textContent='■ DETENER AUDIO';
  const fail=()=>{if(speaking===run)stopSpeech('No se pudo reproducir la voz en inglés. Verifica que tengas una voz en inglés instalada o prueba otro navegador con síntesis de voz.')};
  const synth=window.speechSynthesis;
  if(!synth || !window.SpeechSynthesisUtterance || !list.length)return fail();
  function next(){
    if(speaking!==run)return;
    try{
      const i=run.index;
      if(i>=list.length){stopSpeech('Reproducción terminada.');return}
      const u=run.utterance=new SpeechSynthesisUtterance(list[i]);
      const voices=synth.getVoices();
      const voice=voices.find(v=>/^en[-_]US/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang));
      if(voice)u.voice=voice;
      u.lang=voice?.lang||'en-US';u.rate=rate;u.volume=1;
      note.textContent='Preparando audio… '+list[i];
      run.timer=setTimeout(fail,6000);
      u.onstart=()=>{
        if(speaking!==run)return;
        note.textContent=(block?(i+1)+' de '+list.length+' · ':'')+list[i];
        if(block){run.chip=el('pronWordGrid').children[i];if(run.chip)run.chip.style.outline='3px solid #0d9488'}
      };
      u.onerror=fail;
      u.onend=()=>{
        if(speaking!==run)return;
        clearTimeout(run.timer);
        if(run.chip)run.chip.style.outline='';
        run.index++;
        run.timer=setTimeout(next,block?420:0);
      };
      if(synth.paused)synth.resume();
      synth.speak(u);
    }catch{fail()}
  }
  function ready(){
    if(speaking!==run)return;
    if(synth.getVoices().length || Date.now()>=deadline)next();
    else run.timer=setTimeout(ready,100);
  }
  const deadline=Date.now()+1300;
  note.textContent='Buscando una voz en inglés…';
  ready();
}
window.addEventListener('pagehide',()=>stopSpeech());

function showMode(mode) {
  stopSpeech();
  const vocab = mode === "vocab";
  el("vocabPanel").classList.toggle("hidden", !vocab);
  el("pronPanel").classList.toggle("hidden", vocab);
  el("vocabModeBtn").classList.toggle("active", vocab);
  el("pronModeBtn").classList.toggle("active", !vocab);
}

el("vocabModeBtn").addEventListener("click", () => showMode("vocab"));
el("pronModeBtn").addEventListener("click", () => {
  showMode("pron");
  renderPronBlock();
});

/* ---------------- VOCABULARY ---------------- */

function vocabKey(i = vocabIndex) {
  return `${i}:${vocabWords[i]?.word || ""}`;
}

function vocabResult(i = vocabIndex) {
  const key = vocabKey(i);
  if (!vocabResults[key]) vocabResults[key] = {attempts:[], status:""};
  return vocabResults[key];
}

function checkUsage(word,result){
  const phrase=String(result.transcript||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const target=word.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if (!target || !(' '+phrase+' ').includes(' '+target+' ')) return 'No se escuchó la palabra exacta. Intenta usar “'+word+'”.';
  if (!result.pass) return 'Usa la palabra en una oración de al menos tres palabras.';
  if (phrase.split(' ').every(t=>t===target)) return 'Dale contexto a la palabra en vez de repetirla.';
  if (['the word is ','my word is ','the word ','i said ','please repeat ','how do you spell ','how do you pronounce '].some(p=>phrase===p+target) || phrase==='what does '+target+' mean') return 'Usa la palabra para expresar una idea propia.';
  const checks = [
    ['borrow',/\bborrow (me|him|her|us|them) (a|an|some|your|the|my)\b/,'¿Quién recibe el objeto? “Can you lend me a pen?” o “Can I borrow your pen?”'],
    ['lend',/\blend (a|an|your|some|the) [a-z]+ from (you|me|him|her|them)\b/,'Si recibes algo prestado, usa borrow. Prueba “Can you lend me your pen?”'],
    ['despite',/\bdespite of\b/,'Después de despite se omite of. Ejemplo “We went out despite the rain.”'],
    ['avoid',/\bavoid to (go|eat|do|pay|drive|talk|use|see|make|buy|work|be)\b/,'Después de avoid, usa el verbo con -ing. Ejemplo “I avoid driving at night.”'],
    ['worth',/\bworth to (go|see|watch|buy|do|visit|read|try|pay)\b/,'Prueba worth + verbo con -ing. Ejemplo “It’s worth watching.”'],
    ['afford',/\bafford (buy|go|pay|hire)\b/,'Antes del siguiente verbo usa to. Ejemplo “I can afford to travel.”'],
    ['explain',/\bexplain (me|him|her|us|them) (the|this|that|a|how|why)\b/,'Prueba “Can you explain this to me?”'],
    ['wait',/\bwait (me|us|him|them)$/,'Para esperar a alguien usa for. Ejemplo “Please wait for me.”'],
    ['enough',/\benough (tall|old|fast|strong|big|smart) (to|for)\b/,'Coloca enough después del adjetivo. Ejemplo “I’m old enough to drive.”'],
    ['hungry',/^(i have|she has|he has|we have|they have) hungry$/,'Para expresar hambre usa be. Ejemplo “I am hungry.”'],
    ['mistake',/\b(do|did|does|doing) a mistake$/,'La expresión habitual es make a mistake. Ejemplo “I made a mistake.”']
  ];
  const match=checks.find(([w,re])=>w===target && re.test(phrase));
  return match ? match[2] : '';
}
const mission=document.createElement('div');
mission.style.cssText='max-width:650px;margin:12px auto;padding:14px;border-radius:14px;background:#e0f2fe;color:#0c4a6e;line-height:1.5;font-size:1.08rem';
el('vocabIpa').after(mission);
const review=document.createElement('div');
review.innerHTML='<p>Autoevaluación · ¿Usaste la palabra con sentido y respondiste las dos partes del reto?</p><button type="button" class="primary">Sí, completé el reto</button> <button type="button">Necesito practicar</button>';
review.hidden=true;
el('vocabStatusBox').after(review);
const goal=document.createElement('div');
goal.style.cssText='margin-top:14px;line-height:1.5;font-weight:650';
goal.setAttribute('aria-live','polite');
el('vocabProgressBar').parentElement.after(goal);
const goNext=document.createElement('button');
goNext.type='button';goNext.className='primary';goNext.hidden=true;goal.after(goNext);
const ladder=['basic','intermediate','intermediate2','advanced'];
goNext.onclick=()=>{level.value=ladder[ladder.indexOf(level.value)+1];switchLevel()};
function assessChallenge(ok){
  const r=vocabResult(), last=r.attempts.at(-1);
  if(busy || !last?.pending || level.value!=='advanced')return;
  last.pending=false;last.pass=ok;last.selfAssessment=ok;
  if(!ok)last.feedback='Inténtalo otra vez. Responde ambas partes del reto.';
  r.status=ok?'active':'practice';renderVocab();
}
review.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>assessChallenge(i===0));
function showGoal(active,done){
  const n=vocabWords.length, target=Math.ceil(n*0.9), idx=ladder.indexOf(level.value);
  const complete=done===n, won=complete && active>=target;
  const advice=!complete?'Faltan '+(n-done)+' por evaluar u omitir.':won?(idx===3?'¡Reto avanzado superado!':idx<0?'¡Meta alcanzada!':'¡Nivel superado! Te recomendamos avanzar.'):active/n>=0.7?'Practica las omitidas y las que te faltan aprobar.':'Refuerza este nivel antes de avanzar.';
  goal.textContent='Meta del 90% · '+active+' de '+n+' aprobadas · Necesitas '+target+'. '+advice;
  goNext.hidden=!(won && idx>=0 && idx<3);
  if(!goNext.hidden) goNext.textContent='Continuar a '+level.options[idx+1].text;
}
function showAttempt(last){
  review.hidden=!last.pending;
  const heard='Se escuchó: “'+(last.transcript||'—')+'”';
  if(last.pending){setVocabStatus('warn','PALABRA DETECTADA · REVISA TU RESPUESTA',heard);return;}
  if(last.pass) setVocabStatus('good','✓ PALABRA APROBADA',heard);
  else setVocabStatus('warn','POR PRACTICAR',(last.feedback||'Vuelve a intentarlo.')+' '+heard);
}
function renderVocab() {
  stopSpeech();
  Historia.hide();
  clearRetry();
  const item = vocabWords[vocabIndex];
  const r = vocabResult();

  review.hidden=true;
  mission.hidden=!item.prompt;
  mission.textContent=item.prompt?'Challenge · 25 s · Mínimo 8 palabras. '+item.prompt:'';
  el('sentenceBtn').textContent=item.prompt?'RESPONDER AL RETO · 25 s':level.value==='intermediate2'?'USAR EN UNA ORACIÓN · 12 s':'USAR EN UNA ORACIÓN · 7 s';
  el('vocabWord').style.fontSize=item.prompt||level.value==='intermediate2'?'clamp(1.45rem, 6.8vw, 4rem)':'';
  el('vocabWord').textContent = item.word;
  el("vocabIpa").textContent = item.ipa ? `/${item.ipa}/` : "";
  el("vocabIpa").classList.add("hidden");

  el("vocabProgressText").textContent = `Palabra ${vocabIndex + 1} de ${vocabWords.length}`;
  el("vocabProgressBar").style.width = `${((vocabIndex + 1) / vocabWords.length) * 100}%`;

  if (r.status === 'passed') {
    setVocabStatus('warn','OMITIDA','Puedes volver a intentar esta palabra.');
  } else if(r.attempts.length){
    showAttempt(r.attempts[r.attempts.length-1]);
  } else {
    setVocabStatus("neutral", "Listo.", "Di una oración real que incluya la palabra.");
  }

  updateVocabSummary();
  saveAll();
}

function setVocabStatus(kind, title, detail) {
  el("vocabStatusBox").className = `status ${kind}`;
  el("vocabStatusTitle").textContent = title;
  el("vocabHeardText").textContent = detail;
}


const micCard = document.createElement('section');
micCard.className = 'card';
micCard.style.marginBottom = '16px';
micCard.innerHTML = '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button id="testMic" type="button">Probar micrófono · 5 s</button><div style="flex:1;min-width:125px"><strong id="micState" role="status">Prueba local sin envío</strong><progress id="signal" aria-label="Nivel de voz" max="100" value="0" style="display:block;width:100%;height:14px;accent-color:#059669"></progress></div></div><p class="fineprint" id="micHint">Habla cuando aparezca GRABANDO. La prueba no se envía ni se califica.</p><div id="reviewClip" hidden><strong id="clipName"></strong><audio id="clip" controls playsinline style="width:100%;display:block;margin-top:8px"></audio></div>';
el('vocabPanel').before(micCard);
let stopCapture, clipUrl, busy = false;
async function exclusive(task) {
  if (busy) return;
  busy = true;
  const buttons = [...document.querySelectorAll('button,select,input')].filter(c=>!c.disabled && c.id!=='themeBtn');
  buttons.forEach(c=>c.disabled=true);
  try { await task(); } finally {
    buttons.forEach(c=>c.disabled=false);
    el('stopBatchBtn').disabled=true;
    busy=false;
  }
}
function micError(e) {
  return ({NotAllowedError:'Permite el micrófono en los ajustes del sitio y del teléfono.',NotFoundError:'No se encontró un micrófono. Conecta uno y vuelve a probar.',NotReadableError:'Cierra otras aplicaciones que estén usando el micrófono.',NotSupportedError:'Este navegador no permite grabar. Prueba Chrome o Safari.'})[e.name] || e.message || 'No se pudo grabar.';
}
async function capture(seconds, name, status) {
  stopSpeech();
  const state=el('micState'), hint=el('micHint'), meter=el('signal'), player=el('clip');
  let stream, context, frame, timer, tick, peak=0, analyser, recorder;
  clearRetry(); player.pause(); el('reviewClip').hidden=true;
  state.textContent='Preparando micrófono…';
  hint.textContent='Acepta el permiso si se solicita. Espera para hablar.';
  if(status) status('warn', state.textContent, hint.textContent);
  try {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new DOMException('Grabación no disponible','NotSupportedError');
    try { context=new (window.AudioContext || window.webkitAudioContext)(); context.resume().catch(()=>{}); } catch {}
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    try {
      analyser=context.createAnalyser(); analyser.fftSize=1024;
      context.createMediaStreamSource(stream).connect(analyser);
      const data=new Uint8Array(analyser.fftSize);
      function draw(){
        analyser.getByteTimeDomainData(data);
        let sum=0; for(const n of data) sum+=(n-128)**2;
        const strength=Math.sqrt(sum/data.length);
        peak=Math.max(peak,strength); meter.value=Math.min(100,strength*6);
        frame=requestAnimationFrame(draw);
      }
      draw();
    } catch { analyser=null; }
    const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported?.(t));
    recorder=new MediaRecorder(stream,type?{mimeType:type}:{});
    const chunks=[];
    await new Promise((resolve,reject)=>{
      recorder.ondataavailable=e=>{if(e.data?.size) chunks.push(e.data)};
      recorder.onerror=()=>reject(new Error('Se interrumpió la grabación. Vuelve a probar.'));
      recorder.onstop=resolve;
      stream.getAudioTracks()[0].onended=()=>reject(new Error('Se desconectó el micrófono.'));
      recorder.onstart=()=>{
        const start=performance.now();
        stopCapture=()=>{if(recorder.state==='recording') recorder.stop()};
        const update=()=>{
          const elapsed=Math.floor((performance.now()-start)/1000);
          state.textContent='● GRABANDO · '+(seconds?Math.max(0,seconds-elapsed):elapsed)+' s';
          hint.textContent=seconds?'Habla ahora. '+name:'Lee en orden y pulsa Detener y analizar.';
          if(status) status('warn',state.textContent,hint.textContent);
        };
        update(); tick=setInterval(update,250);
        if(seconds){
          timer=setTimeout(stopCapture,seconds*1000);
          if(status){finishClip.disabled=false;el('vocabStatusBox').after(finishClip);finishClip.focus({preventScroll:true})}
        } else el('stopBatchBtn').disabled=false;
      };
      recorder.start(1000);
    });
    if (!chunks.length) throw new Error('El micrófono no produjo audio. Vuelve a probar.');
    const blob=new Blob(chunks,{type:recorder.mimeType||chunks[0].type});
    if(clipUrl) URL.revokeObjectURL(clipUrl);
    player.src=clipUrl=URL.createObjectURL(blob);
    el('clipName').textContent='Escucha tu grabación · '+name;
    el('reviewClip').hidden=false;
    state.textContent='Grabación terminada';
    hint.textContent=analyser && peak<1?'Señal muy baja. Escucha el audio y revisa el micrófono.':'Pulsa reproducir para verificar que se escucha tu voz.';
    return blob;
  } catch(e) {
    state.textContent='Problema de micrófono'; hint.textContent=micError(e);
    throw new Error(hint.textContent);
  } finally {
    clearTimeout(timer); clearInterval(tick); cancelAnimationFrame(frame); meter.value=0;
    finishClip.remove();
    stopCapture=null; el('stopBatchBtn').disabled=true;
    stream?.getTracks().forEach(t=>t.stop()); context?.close().catch(()=>{});
  }
}
el('testMic').onclick=()=>exclusive(async()=>{try{await capture(5,'Prueba local');}catch{}});
function audioName(base,blob){return base+(blob.type.includes('mp4')?'.m4a':blob.type.includes('ogg')?'.ogg':'.webm')}
const finishClip=document.createElement('button');
finishClip.type='button';
finishClip.textContent='■ YA TERMINÉ';
finishClip.className='primary finish';
finishClip.onclick=()=>{finishClip.disabled=true;setTimeout(()=>stopCapture?.(),250)};
const retryClip=document.createElement('button');
retryClip.type='button';
retryClip.textContent='Reenviar esta grabación';
retryClip.className='primary';
function clearRetry(){retryClip.remove();retryClip.onclick=null;}
function offerRetry(box, action){
  retryClip.onclick=action;
  el(box).after(retryClip);
}
const AWAKE_MS=10*60*1000;
let lastReply=0;
async function wakeService(){
  if(document.hidden || Date.now()-lastReply<AWAKE_MS-60000)return;
  try{const reply=await fetch(BACKEND_URL+'/',{cache:'no-store'});if(reply.ok)lastReply=Date.now()}catch{}
}
wakeService();
setInterval(wakeService,60000);
document.addEventListener('visibilitychange',wakeService);
async function waitForService(status){
  if(Date.now()-lastReply<AWAKE_MS)return;
  const deadline=Date.now()+100000;
  status('warn','CONECTANDO…','Tu grabación está lista. El servidor puede tardar en iniciar.');
  while(Date.now()<deadline){
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),10000);
    try {
      const reply=await fetch(BACKEND_URL+'/',{signal:ctrl.signal,cache:'no-store'});
      if(reply.ok && (await reply.json()).status==='ok'){
        lastReply=Date.now();
        status('warn','ANALIZANDO…','Servidor conectado. Estamos evaluando tu grabación.');
        return;
      }
    } catch {} finally {clearTimeout(timer)}
    status('warn','ESPERANDO AL SERVIDOR…','La grabación sigue en este dispositivo. Reintentando la conexión.');
    await new Promise(done=>setTimeout(done,5000));
  }
  throw Object.assign(new Error('No pudimos conectar con el servidor. Reenvía el audio sin volver a grabar. Tu puntuación no cambió.'),{service:true});
}
async function analyze(path,form){
  await waitForService(path==='/evaluate-batch'?setPronStatus:setVocabStatus);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),120000);
  try {
    const response=await fetch(BACKEND_URL+path,{method:'POST',body:form,signal:controller.signal});
    if(!response.ok) throw new Error('El servidor respondió HTTP '+response.status+'.');
    const data=await response.json();
    lastReply=Date.now();
    if(path==='/evaluate-batch'?!Array.isArray(data?.results):typeof data?.pass!=='boolean') throw new Error('Respuesta de evaluación incompleta.');
    return data;
  } catch(e){
    lastReply=0;
    const reason=e.name==='AbortError'?'El servidor tardó más de 120 segundos.':e.name==='TypeError'?'Revisa tu conexión o inténtalo más tarde.':e.name==='SyntaxError'?'Respuesta del servidor no válida.':e.message;
    throw Object.assign(new Error(reason+' Tu grabación está disponible para escuchar. No se modificó tu puntuación.'),{service:true});
  } finally {clearTimeout(timeout)}
}
async function evaluateSentence(word,blob){
  const form=new FormData();
  form.append('audio',blob,audioName('sentence',blob));
  form.append('target_word',word);
  return analyze('/evaluate-sentence',form);
}
function doSentenceAttempt(){return exclusive(scoreSentence)}
async function scoreSentence(saved) {
  clearRetry();
  Historia.hide();
  let blob=saved;
  const item = vocabWords[vocabIndex];
  const r = vocabResult();

  try {
    blob=blob||await capture(item.prompt?25:level.value==='intermediate2'?12:7,'Usa “'+item.word+'” en una oración.',setVocabStatus);

    setVocabStatus("warn", "ANALIZANDO…", "Estamos revisando tu oración.");
    Historia.start('vocabStatusBox');
    const result = await evaluateSentence(item.word, blob);

    let feedback=checkUsage(item.word,result);
    if(item.prompt && !feedback && result.word_count<8) feedback='Usa al menos ocho palabras para desarrollar tu respuesta.';
    const pending=Boolean(item.prompt && !feedback);
    r.attempts.push({
      feedback,
      timestamp:new Date().toISOString(),
      transcript:result.transcript || "",
      pending, pass:!feedback && !pending,
      word_found:Boolean(result.word_found),
      word_count:Number(result.word_count || 0)
    });

    r.status=pending?'pending':feedback?'practice':'active';
    showAttempt(r.attempts[r.attempts.length-1]);
    updateVocabSummary();
    saveAll();

  } catch (err) {
    if(err.service) offerRetry('vocabStatusBox',()=>exclusive(()=>scoreSentence(blob)));
    setVocabStatus("bad", err.service?'SERVICIO DE EVALUACIÓN NO DISPONIBLE':'NO SE PUDO GRABAR', err.message || "Intenta de nuevo.");
  } finally {Historia.ready()}
}

function passVocab() {
  const r = vocabResult();
  if(r.status!=='active') r.status='passed';
  saveAll();
  renderVocab();
  if (vocabIndex < vocabWords.length - 1) {
    vocabIndex++;
    renderVocab();
  }
}

function updateVocabSummary() {
  let active=0, skipped=0, practice=0;
  vocabWords.forEach((word,i)=>{
    const r=vocabResults[vocabKey(i)];
    if(r?.status==='active') active++;
    else if(r?.status==='passed') skipped++;
    else if(r?.status!=='pending' && r?.attempts?.length) practice++;
  });
  const attempted=active+practice, done=attempted+skipped;
  showGoal(active,done);
  el('activeCount').textContent=active;
  el('passedCount').textContent=skipped;
  el('attemptedCount').textContent=attempted;
  el('vocabScoreText').textContent='Aprobadas: '+active;
  el('vocabProgressBar').style.width=(100*done/vocabWords.length)+'%';
  if(el('practiceCount')){
    el('practiceCount').textContent=practice;
    el('accuracyCount').textContent=attempted?Math.round(100*active/attempted)+'%':'—';
    el('doneCount').textContent=done+' de '+vocabWords.length;
  }
}

el("sentenceBtn").addEventListener("click", doSentenceAttempt);
el("vocabRetryBtn").addEventListener("click", doSentenceAttempt);
el("passBtn").addEventListener("click", passVocab);
el("vocabListenBtn").addEventListener("click", () => speakText(vocabWords[vocabIndex].word, .7));
el("vocabNextBtn").addEventListener("click", () => {
  if (vocabIndex < vocabWords.length - 1) vocabIndex++;
  renderVocab();
});
el("vocabPrevBtn").addEventListener("click", () => {
  if (vocabIndex > 0) vocabIndex--;
  renderVocab();
});

/* ---------------- PRONUNCIATION BATCH ---------------- */

function blockSize() {
  return Number(el("blockSizeSelect").value);
}

function totalBlocks() {
  return Math.max(1, Math.ceil(vocabWords.length / blockSize()));
}

function currentBlockWords() {
  const size = blockSize();
  const start = pronBlockIndex * size;
  return vocabWords.slice(start, start + size).map((x, j) => ({
    ...x,
    globalIndex:start + j
  }));
}

function renderPronBlock() {
  stopSpeech();
  Historia.hide();
  clearRetry();
  if (pronBlockIndex >= totalBlocks()) pronBlockIndex = totalBlocks() - 1;
  const block = currentBlockWords();
  setPronStatus('neutral','Listo.', 'Lee las '+block.length+' palabras en orden.');
  el("pronBlockLabel").textContent = `Bloque ${pronBlockIndex + 1} de ${totalBlocks()} · ${block.length} palabras`;
  el("pronWordGrid").innerHTML = block.map((w, i) =>
    `<div class="word-chip"><span class="rank">${w.globalIndex + 1}</span>${escapeHtml(w.word)}</div>`
  ).join("");

  const key = blockKey();
  if (pronResults[key]) renderPronResults(pronResults[key]);
  else el("pronResultsCard").classList.add("hidden");

  saveAll();
}

function blockKey() {
  return `${blockSize()}:${pronBlockIndex}`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function startBatchRecording(saved){
  let blob=saved instanceof Blob?saved:null;
  clearRetry();
  Historia.hide();
  return exclusive(async()=>{
    try {
      const block=currentBlockWords();
      blob=blob||await capture(0,'Pronunciación',setPronStatus);
      setPronStatus('warn','ANALIZANDO…','Estamos revisando el bloque.');
      Historia.start('pronStatusBox');
      const form=new FormData();
      form.append('audio',blob,audioName('block',blob));
      form.append('expected_words',JSON.stringify(block.map(x=>x.word)));
      const result=await analyze('/evaluate-batch',form);
      pronResults[blockKey()]=result;
      saveAll(); renderPronResults(result);
      const recognized=result.results.filter(x=>x.pass).length;
      setPronStatus('good','✓ ANÁLISIS TERMINADO',recognized+' de '+result.results.length+' palabras fueron reconocidas.');
    } catch(e){if(e.service) offerRetry('pronStatusBox',()=>startBatchRecording(blob));setPronStatus('bad',e.service?'SERVICIO DE EVALUACIÓN NO DISPONIBLE':'NO SE PUDO COMPLETAR EL BLOQUE',e.message)}
    finally {Historia.ready()}
  });
}
function stopBatchRecording(){el('stopBatchBtn').disabled=true;stopCapture?.()}

function setPronStatus(kind, title, detail) {
  el("pronStatusBox").className = `status ${kind}`;
  el("pronStatusTitle").textContent = title;
  el("pronStatusText").textContent = detail;
}

function renderPronResults(result) {
  el("pronResultsCard").classList.remove("hidden");
  const rows = result.results || [];
  const recognized = rows.filter(x => x.pass).length;
  el("pronResultHeadline").textContent = `${recognized} / ${rows.length} reconocidas`;

  el("pronResultGrid").innerHTML = rows.map(r =>
    `<div class="result-item ${r.pass ? "good" : "bad"}">
      <strong>${r.pass ? "✓" : "⚠"} ${escapeHtml(r.expected)}</strong>
      <small>${r.matched ? `Escuchado: ${escapeHtml(r.matched)}` : "No reconocida"}</small>
    </div>`
  ).join("");

  const missed = rows.filter(x => !x.pass);
  el("reviewOnlyBox").classList.toggle("hidden", missed.length === 0);
  el("reviewWordList").innerHTML = missed.map(r => {
    const item = vocabWords.find(w => w.word.toLowerCase() === String(r.expected).toLowerCase());
    const ipa = item?.ipa ? ` /${item.ipa}/` : "";
    return `<div class="review-word">
      <span><strong>${escapeHtml(r.expected)}</strong>${escapeHtml(ipa)}</span>
      <button class="sound" data-say="${escapeHtml(r.expected)}" aria-label="Escuchar ${escapeHtml(r.expected)}"></button>
    </div>`;
  }).join("");

  el("reviewWordList").querySelectorAll("[data-say]").forEach(btn => {
    btn.addEventListener("click", () => speakText(btn.dataset.say, .68));
  });
}

el("startBatchBtn").addEventListener("click", startBatchRecording);
el("stopBatchBtn").addEventListener("click", stopBatchRecording);
el("listenBlockBtn").addEventListener("click", () => {
  speakText(currentBlockWords().map(x => x.word), .82);
});
el("nextBlockBtn").addEventListener("click", () => {
  if (pronBlockIndex < totalBlocks() - 1) pronBlockIndex++;
  renderPronBlock();
});
el("prevBlockBtn").addEventListener("click", () => {
  if (pronBlockIndex > 0) pronBlockIndex--;
  renderPronBlock();
});
el("blockSizeSelect").addEventListener("change", () => {
  pronBlockIndex = 0;
  renderPronBlock();
});

/* ---------------- CSV / EXPORT / RESET ---------------- */

function parseCSV(text) {
  const lines = text.replace(/\r/g,"").split("\n").filter(x => x.trim());
  if (!lines.length) return [];

  const header = lines[0].split(",").map(s => s.trim().toLowerCase());
  const wi = header.indexOf("word");
  const ii = header.indexOf("ipa");
  if (wi < 0) throw new Error("El CSV necesita una columna llamada word.");

  return lines.slice(1).map(line => {
    const parts = line.split(",").map(s => s.trim().replace(/^"|"$/g,""));
    return {word:parts[wi], ipa:ii >= 0 ? (parts[ii] || "") : ""};
  }).filter(x => x.word);
}

el("csvInput").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const imported = parseCSV(await file.text());
    if (!imported.length) throw new Error("No se encontraron palabras.");
    words = imported;
    if (!custom) level.add(new Option('CSV','csv'));
    custom = true;
    level.value = 'csv';
    vocabWords = words;
    localStorage.removeItem(prefix()+'pron_size');
    loadPronLevel();
    localStorage.setItem('in1m_level','csv');
    vocabIndex = 0;
    pronBlockIndex = 0;
    vocabResults = {};
    pronResults = {};
    saveAll();
    renderVocab();
    renderPronBlock();
  } catch (err) {
    alert(err.message);
  }
});

el("exportBtn").addEventListener("click", () => {
  const rows = [[
    "result_type", "block", "index", "word", "ipa",
    "vocabulary_status", "vocabulary_attempts", "last_sentence",
    "pronunciation_recognized", "heard_as", "match_score", "batch_transcript"
  ]];
  vocabWords.forEach((w,i) => {
    const r = vocabResults[`${i}:${w.word}`] || {attempts:[],status:""};
    const last = r.attempts?.length ? r.attempts[r.attempts.length - 1] : null;
    rows.push([
      "vocabulary", level.value, i + 1, w.word, w.ipa || "", r.status==='pending'?'pending':r.status==='active'?'approved':r.status==='passed'?'skipped':r.attempts.length?'practice':'',
      r.attempts?.length || 0, last?.transcript || "", "", "", "", ""
    ]);
  });

  Object.entries(pronResults).forEach(([key, result]) => {
    const [size, blockIndex] = key.split(":").map(Number);
    const start = blockIndex * size;
    (result.results || []).forEach((item, offset) => {
      const word = vocabWords[start + offset] || {};
      rows.push([
        "pronunciation", blockIndex + 1, start + offset + 1,
        item.expected || word.word || "", word.ipa || "", "", "", "",
        item.pass ? "yes" : "no", item.matched || "", item.score ?? "", result.transcript || ""
      ]);
    });
  });

  const csv = rows.map(row => row.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "IN1M_diagnostic_results.csv";
  a.click();
  URL.revokeObjectURL(url);
});

el("resetBtn").addEventListener("click", () => {
  if (!confirm("¿Borrar todos los resultados guardados en este dispositivo?")) return;
  for (const key of ['in1m_basic_', 'in1m_intermediate_', 'in1m_intermediate2_', 'in1m_advanced_', 'in1m_v3_vocab_']) {
    localStorage.removeItem(key+'pron_results');
    localStorage.removeItem(key+'pron_block');
    localStorage.removeItem(key+'index');
    localStorage.removeItem(key+'results');
  }
  vocabIndex = 0;
  pronBlockIndex = 0;
  vocabResults = {};
  pronResults = {};
  saveAll();
  renderVocab();
  renderPronBlock();
});

el("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("in1m_v3_dark", document.body.classList.contains("dark") ? "1" : "0");
});
if (localStorage.getItem("in1m_v3_dark") === "1") document.body.classList.add("dark");

renderVocab();
renderPronBlock();
showMode("vocab");
