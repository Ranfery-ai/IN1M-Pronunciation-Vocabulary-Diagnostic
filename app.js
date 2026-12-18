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
const label = document.createElement('label');
label.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 18px;font-weight:700;flex-wrap:wrap';
label.textContent = 'Nivel de vocabulario';
const level = document.createElement('select');
level.id = 'vocabLevel';
level.style.cssText = 'font:inherit;padding:10px 14px;border-radius:12px;border:1px solid #94a3b8;background:white;color:#111827;width:auto';
level.add(new Option('Basic','basic'));
level.add(new Option('Intermediate','intermediate'));
label.append(level);
el('vocabPanel').prepend(label);
let custom = JSON.stringify(words) !== JSON.stringify(DEFAULT_WORDS);
if (custom) level.add(new Option('CSV','csv'));
const preferred = localStorage.getItem('in1m_level');
level.value = Array.from(level.options).some(o=>o.value===preferred) ? preferred : custom ? 'csv' : 'basic';
const prefix = () => level.value === 'csv' ? 'in1m_v3_vocab_' : 'in1m_' + level.value + '_';
let vocabWords, vocabIndex, vocabResults;
function loadLevel() {
  vocabWords = level.value === 'intermediate' ? intermediate : level.value === 'csv' ? words : basic;
  vocabIndex = Number(localStorage.getItem(prefix()+'index') || 0);
  if (!Number.isInteger(vocabIndex) || vocabIndex < 0 || vocabIndex >= vocabWords.length) vocabIndex = 0;
  vocabResults = JSON.parse(localStorage.getItem(prefix()+'results') || '{}');
  localStorage.setItem('in1m_level',level.value);
}
loadLevel();
level.addEventListener('change',()=>{loadLevel(); renderVocab();});

let pronResults = JSON.parse(localStorage.getItem("in1m_v3_pron_results") || "{}");
let pronBlockIndex = Number(localStorage.getItem("in1m_v3_pron_block") || 0);




function saveAll() {
  localStorage.setItem("in1m_v3_words", JSON.stringify(words));
  localStorage.setItem(prefix()+'index', String(vocabIndex));
  localStorage.setItem(prefix()+'results', JSON.stringify(vocabResults));
  localStorage.setItem("in1m_v3_pron_results", JSON.stringify(pronResults));
  localStorage.setItem("in1m_v3_pron_block", String(pronBlockIndex));
}

function loadWords() {
  try {
    const saved = JSON.parse(localStorage.getItem("in1m_v3_words") || "null");
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return DEFAULT_WORDS;
}

function speakText(text, rate = 0.76) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  const voices = speechSynthesis.getVoices();
  const preferred = voices.find(v => /^en-US/i.test(v.lang)) ||
                    voices.find(v => /^en/i.test(v.lang));
  if (preferred) u.voice = preferred;
  speechSynthesis.speak(u);
}

function showMode(mode) {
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
function showAttempt(last){
  const heard='Whisper escuchó: “'+(last.transcript||'—')+'”';
  if(last.pass) setVocabStatus('good','✓ PALABRA APROBADA',heard);
  else setVocabStatus('warn','POR PRACTICAR',(last.feedback||'Vuelve a intentarlo.')+' '+heard);
}
function renderVocab() {
  clearRetry();
  const item = vocabWords[vocabIndex];
  const r = vocabResult();

  el("vocabWord").textContent = item.word;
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
        if(seconds) timer=setTimeout(stopCapture,seconds*1000);
        else el('stopBatchBtn').disabled=false;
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
    stopCapture=null; el('stopBatchBtn').disabled=true;
    stream?.getTracks().forEach(t=>t.stop()); context?.close().catch(()=>{});
  }
}
el('testMic').onclick=()=>exclusive(async()=>{try{await capture(5,'Prueba local');}catch{}});
function audioName(base,blob){return base+(blob.type.includes('mp4')?'.m4a':blob.type.includes('ogg')?'.ogg':'.webm')}
const retryClip=document.createElement('button');
retryClip.type='button';
retryClip.textContent='Reenviar esta grabación';
retryClip.className='primary';
function clearRetry(){retryClip.remove();retryClip.onclick=null;}
function offerRetry(box, action){
  retryClip.onclick=action;
  el(box).after(retryClip);
}
async function waitForService(status){
  const deadline=Date.now()+100000;
  status('warn','CONECTANDO…','Tu grabación está lista. El servidor puede tardar en iniciar.');
  while(Date.now()<deadline){
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),10000);
    try {
      const reply=await fetch(BACKEND_URL+'/',{signal:ctrl.signal,cache:'no-store'});
      if(reply.ok && (await reply.json()).status==='ok'){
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
    if(path==='/evaluate-batch'?!Array.isArray(data?.results):typeof data?.pass!=='boolean') throw new Error('Respuesta de evaluación incompleta.');
    return data;
  } catch(e){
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
  let blob=saved;
  const item = vocabWords[vocabIndex];
  const r = vocabResult();

  try {
    blob=blob||await capture(7,'Usa “'+item.word+'” en una oración.',setVocabStatus);

    setVocabStatus("warn", "ANALIZANDO…", "Whisper está revisando tu oración.");
    const result = await evaluateSentence(item.word, blob);

    const feedback=checkUsage(item.word,result);
    r.attempts.push({
      feedback,
      timestamp:new Date().toISOString(),
      transcript:result.transcript || "",
      pass:!feedback,
      word_found:Boolean(result.word_found),
      word_count:Number(result.word_count || 0)
    });

    r.status=feedback?'practice':'active';
    showAttempt(r.attempts[r.attempts.length-1]);
    updateVocabSummary();
    saveAll();

  } catch (err) {
    if(err.service) offerRetry('vocabStatusBox',()=>exclusive(()=>scoreSentence(blob)));
    setVocabStatus("bad", err.service?'SERVICIO DE EVALUACIÓN NO DISPONIBLE':'NO SE PUDO GRABAR', err.message || "Intenta de nuevo.");
  }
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
    else if(r?.attempts?.length) practice++;
  });
  const attempted=active+practice, done=attempted+skipped;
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
  return Math.max(1, Math.ceil(words.length / blockSize()));
}

function currentBlockWords() {
  const size = blockSize();
  const start = pronBlockIndex * size;
  return words.slice(start, start + size).map((x, j) => ({
    ...x,
    globalIndex:start + j
  }));
}

function renderPronBlock() {
  clearRetry();
  if (pronBlockIndex >= totalBlocks()) pronBlockIndex = totalBlocks() - 1;
  const block = currentBlockWords();

  el("pronBlockLabel").textContent = `Bloque ${pronBlockIndex + 1} de ${totalBlocks()}`;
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
  return exclusive(async()=>{
    try {
      const block=currentBlockWords();
      blob=blob||await capture(0,'Pronunciación',setPronStatus);
      setPronStatus('warn','ANALIZANDO…','Enviando el bloque al servidor.');
      const form=new FormData();
      form.append('audio',blob,audioName('block',blob));
      form.append('expected_words',JSON.stringify(block.map(x=>x.word)));
      const result=await analyze('/evaluate-batch',form);
      pronResults[blockKey()]=result;
      saveAll(); renderPronResults(result);
      const recognized=result.results.filter(x=>x.pass).length;
      setPronStatus('good','✓ ANÁLISIS TERMINADO',recognized+' de '+result.results.length+' palabras fueron reconocidas.');
    } catch(e){if(e.service) offerRetry('pronStatusBox',()=>startBatchRecording(blob));setPronStatus('bad',e.service?'SERVICIO DE EVALUACIÓN NO DISPONIBLE':'NO SE PUDO COMPLETAR EL BLOQUE',e.message)}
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
    const item = words.find(w => w.word.toLowerCase() === String(r.expected).toLowerCase());
    const ipa = item?.ipa ? ` /${item.ipa}/` : "";
    return `<div class="review-word">
      <span><strong>${escapeHtml(r.expected)}</strong>${escapeHtml(ipa)}</span>
      <button data-say="${escapeHtml(r.expected)}">🔊</button>
    </div>`;
  }).join("");

  el("reviewWordList").querySelectorAll("[data-say]").forEach(btn => {
    btn.addEventListener("click", () => speakText(btn.dataset.say, .68));
  });
}

el("startBatchBtn").addEventListener("click", startBatchRecording);
el("stopBatchBtn").addEventListener("click", stopBatchRecording);
el("listenBlockBtn").addEventListener("click", () => {
  speakText(currentBlockWords().map(x => x.word).join(". "), .65);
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
      "vocabulary", "", i + 1, w.word, w.ipa || "", r.status==='active'?'approved':r.status==='passed'?'skipped':r.attempts.length?'practice':'',
      r.attempts?.length || 0, last?.transcript || "", "", "", "", ""
    ]);
  });

  Object.entries(pronResults).forEach(([key, result]) => {
    const [size, blockIndex] = key.split(":").map(Number);
    const start = blockIndex * size;
    (result.results || []).forEach((item, offset) => {
      const word = words[start + offset] || {};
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
  for (const key of ['in1m_basic_', 'in1m_intermediate_', 'in1m_v3_vocab_']) {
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
