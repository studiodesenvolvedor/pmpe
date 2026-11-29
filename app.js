'use strict';
const $ = id => document.getElementById(id);
const key = 'ritmo-pmpe-v1';
let saved;
try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
const state = saved || {sessions: [], clock: {base: 0, since: null, started: false}, quizzes: {}, diaryDraft: {}};
state.diaryDraft ||= {};
state.quizzes ||= {};
let page = 'home', active = null, practiceSubject = null, diaryFilter = '', focusReturn = null;
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function persist() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { if (!$('storageError')) { const warning = document.createElement('p'); warning.id = 'storageError'; warning.className = 'error'; warning.setAttribute('role','alert'); warning.textContent = 'O navegador não conseguiu salvar o progresso. Mantenha esta página aberta.'; document.querySelector('header').append(warning); } }
}
const elapsed = () => state.clock.base + (state.clock.since === null ? 0 : Math.max(0, Date.now() - state.clock.since));
function format(ms) {
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2,'0')).join(':');
}
const digitalSegments = ['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
function tick() {
  const value = format(elapsed());
  for (const clock of document.querySelectorAll('[data-clock]')) {
    if (clock.dataset.value === value) continue;
    clock.dataset.value = value;
    clock.setAttribute('role','timer');
    const [hours, minutes, seconds] = value.split(':').map(Number);
    clock.setAttribute('aria-label', hours+' h '+minutes+' min '+seconds+' s');
    clock.innerHTML = [...value].map(char => {
      if (char === ':') return '<span class="separator" aria-hidden="true"></span>';
      const lit = digitalSegments[Number(char)];
      const segments = [...'abcdefg'].map(segment =>
        '<span class="segment '+segment+(lit.includes(segment)?' lit':'')+'"></span>'
      ).join('');
      return '<span class="digit" aria-hidden="true">'+segments+'</span>';
    }).join('');
  }
}
const duration = ms => {const [h,m,s] = format(ms).split(':'); return h+' h '+m+' min'+(Number(h)||Number(m)||!Number(s)?'':' '+s+' s');};
const sum = sessions => sessions.reduce((total,s) => total+s.ms,0);
const button = (action,label,primary=false) => '<button '+(primary?'class="primary" ':'')+'data-action="'+action+'">'+label+'</button>';
const controls = () => button('toggle',state.clock.since !== null ? 'Pausar' : state.clock.started ? 'Retomar' : 'Iniciar estudo',true)+(state.clock.started ? button('finish','Encerrar e registrar'):'');
const practiceButton = id => '<button data-quiz="'+id+'">'+(state.quizzes[id] ? (state.quizzes[id].done ? 'Ver resultado' : 'Continuar prática') : 'Praticar')+'</button>';
const subjectPracticeButton = id => '<button data-practice-subject="'+id+'">Ver assuntos</button>';
const quizQuestions = id => practiceTopics[id]?.questions || legacyPracticeTopics[id]?.questions || bank[id];
const choices = () => subjects.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join('');
$('subject').innerHTML='<option value="">Selecione</option>'+choices();
function home() {
  return '<p class="eyebrow">PMPE · Soldado QPMG</p><h1>Seu painel de estudos</h1><p class="muted">Acompanhe as horas, registre o que aprendeu e pratique por matéria.</p><div class="dashboard"><section class="clockbox" aria-label="Cronômetro"><strong>Cronômetro de estudo</strong><div class="digits" data-clock></div><div class="actions">'+controls()+button('focus','Tela cheia')+'</div></section><section class="panel"><h2>Seu progresso</h2><div class="stats"><div class="stat">Tempo estudado <strong>'+duration(sum(state.sessions))+'</strong></div><div class="stat">Sessões registradas <strong>'+state.sessions.length+'</strong></div><div class="stat">Questões respondidas <strong>'+Object.values(state.quizzes).reduce((n,q)=>n+q.answers.length,0)+'</strong></div></div></section></div><h2>Horas por matéria</h2><div class="cards">'+subjects.map(s=>{const logs=state.sessions.filter(l=>l.id===s.id);return '<article class="card"><h3>'+s.name+'</h3><strong class="hours">'+duration(sum(logs))+'</strong><small>'+logs.length+' '+(logs.length===1?'sessão':'sessões')+'</small><div class="actions"><button data-diary="'+s.id+'">Ver diário</button>'+(s.id==='red'?'<button data-page="essay">Treinar redação</button>':!bank[s.id]?'':subjectPracticeButton(s.id))+'</div></article>';}).join('')+'</div>';
}
function diary() {
  const logs = state.sessions.filter(s=>!diaryFilter || s.id===diaryFilter).slice().reverse();
  return '<h1>Diário de estudos</h1><div class="panel section"><label>Filtrar por matéria<select id="diaryFilter"><option value="">Todas as matérias</option>'+choices()+'</select></label>'+ (logs.length ? logs.map(s=>'<article class="entry"><small>'+new Date(s.at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Fortaleza'})+' · '+subjects.find(x=>x.id===s.id).name+' · '+duration(s.ms)+'</small><h3>'+escape(s.topic)+'</h3><p>'+escape(s.summary)+'</p></article>').join(''):'<p class="muted">Nenhuma sessão registrada para este filtro.</p>')+'</div>';
}
function practice() {
  if (!practiceSubject) {
    return '<h1>Práticas por assunto</h1><p class="muted">Escolha a matéria para ver os blocos de 20 questões com correção imediata.</p><div class="cards section">'+subjects.filter(s=>bank[s.id]).map(s=>'<article class="card"><h3>'+s.name+'</h3>'+subjectPracticeButton(s.id)+'</article>').join('')+'</div>';
  }
  const subject = subjects.find(s=>s.id===practiceSubject);
  if (!active) {
    const cards = Object.entries(practiceTopics).filter(([,topic])=>topic.subject===subject.id).map(([id,topic])=>
      '<article class="card"><h3>'+escape(topic.name)+'</h3><small>20 questões · '+(state.quizzes[id]?.answers.length||0)+' respondidas</small>'+practiceButton(id)+'</article>');
    const previousIds = [subject.id, ...Object.keys(legacyPracticeTopics)
      .filter(id => legacyPracticeTopics[id].subject === subject.id)]
      .filter(id => state.quizzes[id]);
    const previous = previousIds.length ? '<details class="section"><summary>Tentativas anteriores</summary>'+
      previousIds.map(id => '<article class="entry"><strong>'+escape(legacyPracticeTopics[id]?.name || 'Simulado geral da matéria')+
        '</strong><div class="actions">'+practiceButton(id)+'</div></article>').join('')+'</details>' : '';
    return '<div class="actions">'+button('list','Todas as matérias')+'</div><h1 class="section">'+subject.name+'</h1><div class="cards section">'+cards.join('')+'</div>'+previous;
  }
  const topic = practiceTopics[active] || legacyPracticeTopics[active];
  const attempt = state.quizzes[active];
  const questions = quizQuestions(active);
  let body;
  if (attempt.done) {
    const wrong = attempt.answers.map((a,i)=>({a,q:questions[attempt.order[i]]})).filter(x=>x.a!==0);
    const topics = new Map();
    for (const {q} of wrong) topics.set(q.topic,(topics.get(q.topic)||0)+1);
    const priorities = [...topics].sort((a,b)=>b[1]-a[1]);
    const correct = attempt.answers.length-wrong.length;
    body = '<h2>Resultado do simulado</h2><div class="result"><div><strong>'+correct+'</strong>Acertos</div><div><strong>'+wrong.length+'</strong>Erros</div><div><strong>'+Math.round(100*correct/questions.length)+'%</strong>Aproveitamento</div></div><h3 class="section">O que revisar</h3>'+ (wrong.length ? '<ul>'+priorities.map(([t,n])=>'<li>'+escape(t)+' · '+n+' '+(n===1?'erro':'erros')+'</li>').join('')+'</ul><details><summary>Rever questões que errei</summary>'+wrong.map(({a,q})=>'<article class="entry"><strong>'+escape(q.prompt)+'</strong><p>Sua resposta: '+escape(q.options[a])+'</p><p>Gabarito: '+escape(q.options[0])+'</p><p>'+escape(q.why)+'</p></article>').join('')+'</details>':'<p>Você acertou todas as questões deste simulado.</p>')+'<div class="actions actionbar">'+button('restart','Refazer simulado',true)+'</div>';
  } else {
    const i = attempt.cursor, q = questions[attempt.order[i]], answered = i < attempt.answers.length, picked = attempt.answers[i];
    const order = attempt.choices[i];
    body = '<p class="muted">Questão '+(i+1)+' de '+questions.length+' · '+escape(q.topic)+'</p><progress max="'+questions.length+'" value="'+attempt.answers.length+'" aria-label="Questões respondidas"></progress><h2 class="prompt" id="question" tabindex="-1">'+escape(q.prompt)+'</h2>'+order.map((n,j)=>'<button class="option '+(answered?(n===0?'correct':n===picked?'wrong':''):'')+'" data-answer="'+n+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+j)+'</b><span>'+escape(q.options[n])+'</span></button>').join('')+(answered?'<div class="feedback '+(picked===0?'good':'bad')+'" id="feedback" tabindex="-1"><strong>'+(picked===0?'Você acertou':'Você errou. Gabarito '+String.fromCharCode(65+order.indexOf(0))+'.')+'</strong>'+(picked===0?'':'<p>Sua resposta: '+escape(q.options[picked])+'</p>')+'<p>'+escape(q.why)+'</p></div>'+button('next',i===questions.length-1?'Ver resultado':'Próxima questão',true):'');
  }
  return '<div class="block"><div class="actions">'+button('topics','Voltar aos assuntos')+'</div><h1 class="section">'+escape(topic?.name || subject.name)+'</h1><section class="panel">'+body+'</section></div>';
}
function render() {
  document.querySelectorAll('[data-page]').forEach(b=>b.dataset.page===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('main').innerHTML=page==='home'?home():page==='diary'?diary():page==='essay'?'':practice();
  if (page==='essay') essay.mount($('main'));
  if ($('diaryFilter')) $('diaryFilter').value=diaryFilter;
  $('focusActions').innerHTML=controls()+button('exit','Sair da tela cheia');
  $('focusState').textContent=state.clock.since!==null?'Estudo em andamento':state.clock.started?'Estudo pausado':'Cronômetro de estudo';
  tick();
}
function showFocus() {
  if ($('focus').hidden) {
    focusReturn=document.activeElement;
    $('focus').hidden=false;
    document.body.style.overflow='hidden';
    for(const id of ['main']) $(id).inert=true;
    document.querySelector('header').inert=true;
    document.querySelector('footer').inert=true;
  }
  $('focusActions').querySelector('button')?.focus();
}
async function requestFullScreen() {
  showFocus();
  try { if (!document.fullscreenElement) await $('focus').requestFullscreen(); } catch {}
}
function hideFocus() {
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  $('focus').hidden=true;
  document.body.style.overflow='';
  $('main').inert=false;
  document.querySelector('header').inert=false;
  document.querySelector('footer').inert=false;
  (focusReturn?.isConnected ? focusReturn : document.querySelector('[data-action="focus"]') || document.querySelector('[data-page="home"]'))?.focus();
}
function pause() { state.clock.base=elapsed(); state.clock.since=null; }
function shuffled(values) { for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}return values; }
function newAttempt(id) { const questions=quizQuestions(id); return {order:shuffled(questions.map((_,i)=>i)),choices:questions.map(()=>shuffled([0,1,2,3,4])),answers:[],cursor:0,done:false}; }
function navigate(next) { page=next; render(); window.scrollTo(0,0); }
document.addEventListener('click',async event=>{
  const b=event.target.closest('button'); if(!b) return;
  if(b.dataset.page){ active=null; practiceSubject=null; diaryFilter=''; navigate(b.dataset.page); return; }
  if(b.dataset.diary){ diaryFilter=b.dataset.diary; navigate('diary'); return; }
  if(b.dataset.practiceSubject){ practiceSubject=b.dataset.practiceSubject; active=null; navigate('quiz'); return; }
  if(b.dataset.quiz){ active=b.dataset.quiz; state.quizzes[active] ||= newAttempt(active); persist(); navigate('quiz'); return; }
  if(b.dataset.answer!==undefined){ const attempt=state.quizzes[active]; if(attempt.cursor!==attempt.answers.length)return; attempt.answers.push(Number(b.dataset.answer)); persist(); render(); $('feedback').focus();return; }
  switch(b.dataset.action){
    case 'toggle':
      if(state.clock.since===null){state.clock.started=true;state.clock.since=Date.now();render();requestFullScreen();}
      else {pause();render();if(!$('focus').hidden)showFocus();}
      persist();break;
    case 'focus':requestFullScreen();break;
    case 'exit':hideFocus();break;
    case 'finish':
      pause();persist();hideFocus();render();
      $('logtime').textContent='Tempo da sessão '+format(elapsed());
      $('formError').textContent='';
      for(const field of ['subject','topic','summary']) $(field).value=state.diaryDraft[field]||'';
      $('log').showModal();break;
    case 'cancel':$('log').close();showFocus();break;
    case 'list':practiceSubject=null;active=null;navigate('quiz');break;
    case 'topics':active=null;navigate('quiz');break;
    case 'next': {
      const a=state.quizzes[active];
      if(a.cursor+1===quizQuestions(active).length)a.done=true;else a.cursor++;
      persist();navigate('quiz');$('question')?.focus();break;
    }
    case 'restart':state.quizzes[active]=newAttempt(active);persist();navigate('quiz');$('question')?.focus();break;
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('focus').hidden&&!$('log').open)hideFocus();});
document.addEventListener('change',e=>{if(e.target.id==='diaryFilter'){diaryFilter=e.target.value;render();$('diaryFilter').focus();}});
$('logform').addEventListener('input',e=>{state.diaryDraft[e.target.id]=e.target.value;persist();});
$('logform').addEventListener('submit',event=>{
  event.preventDefault();
  const topic=$('topic').value.trim(), summary=$('summary').value.trim();
  if(!topic||!summary){$('formError').textContent='Preencha o assunto e o resumo.';return;}
  state.sessions.push({id:$('subject').value,topic,summary,ms:elapsed(),at:Date.now()});
  state.clock={base:0,since:null,started:false}; state.diaryDraft={}; persist(); $('log').close();navigate('home');
});
render();setInterval(tick,250);
