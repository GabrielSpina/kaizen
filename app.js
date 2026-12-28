const $ = id => document.getElementById(id);
const clamp = x => Math.max(0, Math.min(1, x));
const num = x => new Intl.NumberFormat('pt-BR', {maximumFractionDigits:1}).format(x);
const dayMs = 86400000;
const dateNum = d => Date.parse(d+'T00:00:00Z');
const dateInLisbon = () => new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const rankNames = ['branca','azul','roxa','marrom','preta'];
function ring(key, fraction, label, confirmed=true){
  const el = document.querySelector('[data-goal="'+key+'"]');
  const f=clamp(fraction);
  const angle=f*2*Math.PI;
  el.style.setProperty('--progress',(f*100)+'%');
  el.style.setProperty('--marker-x',(50+45*Math.sin(angle))+'%');
  el.style.setProperty('--marker-y',(50-45*Math.cos(angle))+'%');
  el.querySelector('.ring-progress').textContent=confirmed?Math.round(f*100)+'%':'—';
  el.setAttribute('aria-label',label+(confirmed?'; '+Math.round(f*100)+'% da meta.':''));
}
function healthDailyProgress(d,today=dateInLisbon()){
  const days=Math.max(1,Math.round((dateNum(d.endDate)-dateNum(d.startDate))/dayMs)+1);
  const restWeekdays=new Set(d.health.plannedRestWeekdays??[0]);
  const valid=date=>typeof date==='string'&&date>=d.startDate&&date<=d.endDate&&date<=today;
  const workouts=new Set((d.health.workouts??[]).filter(w=>w.type==='academia'&&valid(w.date)).map(w=>w.date));
  const recovery=new Set((d.health.recoveryDates??[]).filter(valid));
  let trainingDays=0,restDays=0,recoveryDays=0;
  for(let i=0;i<days;i++){
    const date=new Date(dateNum(d.startDate)+i*dayMs);
    const iso=date.toISOString().slice(0,10);
    if(iso>today) break;
    if(restWeekdays.has(date.getUTCDay())) restDays++;
    else if(workouts.has(iso)) trainingDays++;
    else if(recovery.has(iso)) recoveryDays++;
  }
  const fulfilled=trainingDays+restDays+recoveryDays;
  return {days,trainingDays,restDays,recoveryDays,fulfilled,fraction:clamp(fulfilled/days)};
}
function render(d){
  const days = Math.max(1, Math.round((dateNum(d.endDate)-dateNum(d.startDate))/dayMs)+1);
  const validDates = list => [...new Set(list)].filter(x=>x>=d.startDate&&x<=d.endDate);
  const healthPlan=healthDailyProgress(d);
  const health=healthPlan.fraction;
  const reading = d.reading.percent===null ? 0 : clamp(d.reading.percent/100);
  const studyDays = validDates(d.study.completedDates).length;
  const study = clamp(studyDays/days);
  // Maior distância de uma corrida contínua com conforto; nunca a soma das corridas.
  const run = d.run.longestComfortableKm===null ? 0 : clamp(d.run.longestComfortableKm/d.run.goalKm);
  $('healthValue').textContent=num(d.health.currentKg);
  $('healthStatus').textContent=healthPlan.fulfilled+'/'+healthPlan.days+' dias';
  ring('health',health,'Saúde: '+healthPlan.trainingDays+' dias de academia, '+healthPlan.restDays+' descansos programados, '+healthPlan.recoveryDays+' dias de recuperação; '+healthPlan.fulfilled+' de '+healthPlan.days+' dias. Peso registrado: '+num(d.health.currentKg)+' kg.');
  $('readingStatus').textContent=d.reading.percent===null?'A confirmar':reading>=1?'Concluído':'Em leitura';
  ring('reading',reading,'Leitura de Karamázov: '+(d.reading.percent===null?'progresso a confirmar':num(d.reading.percent)+'%'),d.reading.percent!==null);
  $('studyValue').textContent=studyDays+'/'+days;
  $('studyStatus').textContent=studyDays===days?'Concluído':'Aula diária';
  ring('study',study,'Curso OpenAI: '+studyDays+' de '+days+' dias');
  $('runValue').textContent=d.run.longestComfortableKm===null?'—':num(d.run.longestComfortableKm);
  $('runStatus').textContent=run>=1?'Concluído':'5 km seguidos';
  ring('run',run,'Corrida: '+(d.run.longestComfortableKm===null?'distância contínua a confirmar':num(d.run.longestComfortableKm)+' km contínuos')+'; meta 5 km ininterruptos',d.run.longestComfortableKm!==null);
  // Graduation rewards confirmed consistency, not a change in body weight.
  // One fulfilled health day has the same weight as one fulfilled study day.
  const completion = clamp((health+reading+study+run)/4);
  const level=Math.min(24,Math.floor(completion*24+1e-8));
  const rank=Math.floor(level/5), stripes=level%5;
  const screen=$('screen');
  screen.dataset.rank=String(rank);
  screen.dataset.stripes=String(stripes);
  screen.dataset.level=String(level);
  // Every degree increases energy strength; color changes at the next belt.
  screen.style.setProperty('--stage-power', (level===0?0:.28+(level-1)*.027).toFixed(3));
  screen.style.setProperty('--spark-extra', (level/24*.82).toFixed(3));
  $('belt').setAttribute('aria-label','Faixa '+rankNames[rank]+', '+(stripes===0?'sem graus':stripes+' graus'));
  document.querySelectorAll('.stripe-panel i').forEach((el,i)=>el.classList.toggle('earned',i<stripes));
  $('deadline').textContent=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',timeZone:'UTC'}).format(new Date(d.endDate+'T00:00:00Z')).replace('.','').replace(' de ',' ').toUpperCase();
  const remaining=Math.max(0,Math.round((dateNum(d.endDate)-dateNum(dateInLisbon()))/dayMs));
  $('countdown').textContent=Number.isFinite(remaining)?(remaining===0?'Prazo final':remaining+' dias'):'Até 17 jan';
  $('lastUpdated').textContent='';$('lastUpdated').hidden=true;
}

// Acesso somente de leitura. O token nunca é enviado a outro destino.
const TOKEN_KEY='kaizen.github.read-token.v1';
const DATA_URL='https://api.github.com/repos/GabrielSpina/kaizen-dados/contents/progress.json?ref=main';
let token='';try{token=localStorage.getItem(TOKEN_KEY)||'';}catch{}
let refreshing=false;
const accessButton=$('accessButton'),dialog=$('accessDialog'),accessError=$('accessError');
async function readProgress(candidate){
  const response=await fetch(DATA_URL,{headers:{Authorization:'Bearer '+candidate,Accept:'application/vnd.github+json'},cache:'no-store'});
  if(!response.ok){const error=new Error(response.status===401||response.status===403||response.status===404?'Token sem acesso ao repositório privado. Confira Contents: Read.':'Não foi possível ler os registros. Tente novamente.');error.status=response.status;throw error;}
  const envelope=await response.json();
  const bytes=Uint8Array.from(atob(envelope.content.replace(/\s/g,'')), c=>c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
function connected(){accessButton.textContent='Sair';accessButton.setAttribute('aria-label','Desconectar acesso privado');}
function disconnected(){accessButton.textContent='Conectar';accessButton.setAttribute('aria-label','Conectar acesso privado');}
function forget(){token='';try{localStorage.removeItem(TOKEN_KEY);}catch{}window.location.reload();}
accessButton.addEventListener('click',()=>{if(token){forget();return;}accessError.textContent='';dialog.showModal();});
$('accessClose').addEventListener('click',()=>dialog.close());
$('accessForm').addEventListener('submit',async e=>{
  e.preventDefault();const button=e.target.querySelector('button[type=submit]');const input=$('githubToken');const candidate=input.value.trim();button.disabled=true;accessError.textContent='Conectando…';
  try{const data=await readProgress(candidate);render(data);token=candidate;try{localStorage.setItem(TOKEN_KEY,token);}catch{}input.value='';connected();dialog.close();}
  catch(err){accessError.textContent=err.message||'Falha de conexão.';}
  finally{button.disabled=false;}
});
async function refresh(){if(!token||refreshing)return;refreshing=true;try{render(await readProgress(token));connected();}catch(err){console.warn('Dados privados indisponíveis');if([401,403,404].includes(err.status)){token='';try{localStorage.removeItem(TOKEN_KEY);}catch{}disconnected();$('lastUpdated').textContent='ACESSO EXPIRADO';$('lastUpdated').hidden=false;}else{$('lastUpdated').textContent='SEM CONEXÃO';$('lastUpdated').hidden=false;}}finally{refreshing=false;}}
if(token)refresh();else disconnected();document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});setInterval(()=>{if(!document.hidden)refresh()},60000);
