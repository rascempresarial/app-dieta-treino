'use strict';
/* FitClub — front-end de demonstração.
   Sem banco de dados nesta versão: tudo salva no localStorage do aparelho.
   Pacientes/alunos dos painéis são fictícios, rotulados como demonstração. */

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const todayKey = () => new Date().toISOString().slice(0,10);

const ICONS = {
  flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3-1.5 4.6-2.8 6C7.9 9.4 7 11 7 13a5 5 0 0 0 10 0c0-1.5-.6-2.8-1.4-4-.3 1-.9 1.7-1.8 2.2.3-2.9-.5-6.4-1.8-9.2z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/></svg>',
  dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10h3v4h-3zM17.5 10h3v4h-3zM6.5 7.5h2.5v9H6.5zM15 7.5h2.5v9H15z"/><path d="M9 12h6"/></svg>',
  apple:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7c-1-2.4.4-4.6 3-5 .2 2.6-1.2 4.6-3 5z"/><path d="M12 8c-4-2.6-8 .4-8 4.6C4 17 7.4 21 9.6 21c1 0 1.5-.4 2.4-.4s1.4.4 2.4.4c2.2 0 5.6-4 5.6-8.4C20 8.4 16 5.4 12 8z"/></svg>',
  medal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="5.5"/><path d="M8.5 9.5 6 3h4l2 4 2-4h4l-2.5 6.5"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.8-8.5 10.9-8.5 10.9z"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 5.6a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .6 3.3 2.1 3.7 4.7"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke-linejoin="round"/></svg>',
  drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/></svg>',
  camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C5 10 12 4.5 20 4c.5 8-4 15-12 15"/><path d="M5 19c2-5 5.5-8.5 10-10.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7 12 2.5 16.5 7"/><path d="M5 12v8h14v-8"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10.5 12 15.5l5-5"/><path d="M4 20h16"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zM19 15l.9 3 3 .9-3 .9L19 23l-.9-3.2-3-.9 3-.9L19 15z"/></svg>'
};
const icon = n => ICONS[n] || '';


const EX = {
  'supino-reto':['Supino reto com barra','Peito','4 × 6–10',150,'Desce controlado até o peito, sobe empurrando o chão com os pés.'],
  'supino-inclinado':['Supino inclinado com halteres','Peito','3 × 8–12',90,'Banco a 30°, halteres descem na linha do peito.'],
  'remada-curvada':['Remada curvada','Costas','4 × 6–10',150,'Tronco firme a 45°, puxa a barra para o umbigo.'],
  'puxada-alta':['Puxada alta','Costas','3 × 10–12',90,'Peito aberto, cotovelos descem para as costelas.'],
  'desenvolvimento':['Desenvolvimento com halteres','Ombros','3 × 8–10',120,'Sem arquear a lombar; sobe até quase encostar os halteres.'],
  'rosca-direta':['Rosca direta','Bíceps','3 × 10–12',60,'Cotovelos fixos ao lado do corpo.'],
  'triceps-polia':['Tríceps na polia','Tríceps','3 × 10–14',60,'Estende tudo embaixo, volta devagar.'],
  'agachamento':['Agachamento livre','Pernas','4 × 6–10',180,'Joelhos acompanham a ponta dos pés, peito alto.'],
  'leg-press':['Leg press 45°','Pernas','3 × 10–12',120,'Não trava o joelho no topo.'],
  'cadeira-extensora':['Cadeira extensora','Quadríceps','3 × 12–15',60,'Segura 1 segundo no topo de cada repetição.'],
  'mesa-flexora':['Mesa flexora','Posterior','3 × 10–12',90,'Quadril colado no banco o tempo todo.'],
  'panturrilha':['Panturrilha em pé','Panturrilhas','4 × 12–15',60,'Amplitude completa: desce bem, sobe na ponta.'],
  'barra-fixa':['Barra fixa (ou graviton)','Costas','4 × 6–10',150,'Começa pendurado, sobe até o queixo passar a barra.'],
  'remada-unilateral':['Remada unilateral','Costas','3 × 10–12',90,'Puxa o halter para o quadril, sem girar o tronco.'],
  'elevacao-lateral':['Elevação lateral','Ombros','4 × 12–15',60,'Sobe até a altura do ombro, cotovelo levemente flexionado.'],
  'face-pull':['Face pull','Ombros / postura','3 × 12–15',60,'Puxa para a testa, abrindo os cotovelos.'],
  'rosca-martelo':['Rosca martelo','Bíceps / antebraço','3 × 10–12',60,'Pegada neutra, sem balançar o corpo.'],
  'triceps-testa':['Tríceps testa','Tríceps','3 × 8–12',90,'Cotovelos apontando para o teto.'],
  'stiff-romeno':['Stiff romeno','Posterior / glúteos','4 × 8–10',150,'Quadril para trás, barra colada nas pernas.'],
  'afundo':['Afundo com halteres','Pernas','3 × 10 cada perna',90,'Passo longo, tronco levemente inclinado à frente.']
};

const WORKOUTS = {
  'Upper A':{focus:'Peito, costas, ombros e braços',ex:['supino-reto','remada-curvada','supino-inclinado','puxada-alta','desenvolvimento','rosca-direta','triceps-polia']},
  'Lower A':{focus:'Pernas completo',ex:['agachamento','leg-press','cadeira-extensora','mesa-flexora','panturrilha']},
  'Upper B':{focus:'Costas, ombros e braços',ex:['barra-fixa','remada-unilateral','elevacao-lateral','face-pull','rosca-martelo','triceps-testa']},
  'Lower B':{focus:'Posterior, glúteos e panturrilha',ex:['stiff-romeno','afundo','mesa-flexora','cadeira-extensora','panturrilha']},
  'Ombros e braços':{focus:'Ombros, bíceps e tríceps',ex:['desenvolvimento','elevacao-lateral','face-pull','rosca-direta','rosca-martelo','triceps-testa']}
};
/* 0=domingo ... 6=sábado. Descanso: segunda e sábado. */
const WEEK = {0:'Ombros e braços',1:null,2:'Upper A',3:'Lower A',4:'Upper B',5:'Lower B',6:null};
const DAY_NAMES = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

const MEALS = [
  ['07:00','Café da manhã','3 ovos mexidos, 2 fatias de pão, banana e café com leite','~620 kcal · 34 g proteína'],
  ['10:00','Lanche no trabalho','Whey com água ou iogurte + fruta','~220 kcal · 24 g proteína'],
  ['12:30','Almoço','Arroz, feijão, peito de frango, beterraba e salada com azeite','~850 kcal · 55 g proteína'],
  ['17:30','Pré-treino','Suco de beterraba + pão com pasta de amendoim e mel','~420 kcal · 12 g proteína'],
  ['21:00','Jantar pós-treino','Macarrão com patinho moído, brócolis e tomate','~780 kcal · 48 g proteína'],
  ['22:30','Antes de dormir','Leite com aveia e leite em pó','~350 kcal · 18 g proteína']
];
const SHOPPING = ['Arroz 5 kg','Feijão 2 kg','Macarrão 1 kg','Aveia 500 g','Ovos bandeja 30','Peito de frango 3 kg','Sobrecoxa 2 kg','Leite 6 L','Banana 2 dúzias','Pão de forma','Pasta de amendoim','Beterraba 1 kg','Vegetais da estação'];
const REMINDERS = [['07:00','Pesagem (3× na semana)'],['10:00','Lanche proteico no trabalho'],['12:30','Creatina 5 g no almoço'],['15:00','Completar 2 L de água'],['17:30','Pré-treino: suco de beterraba'],['19:40','Treino do dia'],['21:30','Check-in da Mente']];

const BADGES = [
  ['first-workout','Primeiro treino','Concluir o primeiro treino','dumbbell'],
  ['streak-5','5 treinos seguidos','Ofensiva de academia em 5','flame'],
  ['streak-10','10 treinos seguidos','Ofensiva de academia em 10','flame'],
  ['streak-20','20 treinos seguidos','Ofensiva de academia em 20','flame'],
  ['creatine-7','7 dias de creatina','Uma semana sem falhar','bolt'],
  ['creatine-30','30 dias de creatina','Um mês de creatina diária','bolt'],
  ['creatine-60','60 dias de creatina','Dois meses de creatina diária','bolt'],
  ['creatine-100','100 dias de creatina','Cem dias de creatina diária','bolt'],
  ['water-10','10 dias de 3 L+','Dez dias bebendo mais de 3 litros','drop'],
  ['water-30','30 dias de 3 L+','Trinta dias de hidratação completa','drop'],
  ['pr-first','Primeiro novo recorde','Superar uma carga anterior','medal'],
  ['pr-5','5 recordes','Cinco novos recordes de carga','medal'],
  ['weight-1','+1 kg na balança','Primeiro quilo ganho','chart'],
  ['weight-4','+4 kg na balança','Meio caminho do objetivo','chart'],
  ['weight-goal','Meta batida','Chegar ao peso objetivo','spark'],
  ['photo-first','Primeiro registro','Foto de evolução registrada','camera'],
  ['mind-7','7 check-ins da Mente','Uma semana cuidando da cabeça','heart'],
  ['diet-7','7 dias de cardápio','Uma semana seguindo o plano','apple']
];

/* Pacientes/alunos fictícios de demonstração — nenhum dado real. */
const DEMO_PATIENTS = [
  {name:'Paciente Demo 1',goal:'Emagrecimento',adherence:86,weight:'-2,4 kg no mês',streak:12,note:'Adesão alta; revisar lanche da tarde.'},
  {name:'Paciente Demo 2',goal:'Hipertrofia',adherence:72,weight:'+1,1 kg no mês',streak:6,note:'Pular refeições no trabalho; sugerir shake.'},
  {name:'Paciente Demo 3',goal:'Saúde e bem-estar',adherence:64,weight:'-0,8 kg no mês',streak:3,note:'Água abaixo da meta; reforçar lembretes.'},
  {name:'Paciente Demo 4',goal:'Definição',adherence:91,weight:'-1,6 kg no mês',streak:18,note:'Pronta para ajustar macros.'}
];
const DEMO_STUDENTS = [
  {name:'Aluno Demo 1',goal:'Hipertrofia',freq:'5 de 5 treinos',streak:14,pr:'Supino 60 kg',note:'Progressão estável; subir carga no Lower A.'},
  {name:'Aluno Demo 2',goal:'Emagrecimento',freq:'3 de 4 treinos',streak:4,pr:'Leg press 140 kg',note:'Faltou sexta; chamar no WhatsApp.'},
  {name:'Aluno Demo 3',goal:'Força',freq:'4 de 4 treinos',streak:9,pr:'Agachamento 90 kg',note:'Novo recorde esta semana.'},
  {name:'Aluno Demo 4',goal:'Condicionamento',freq:'2 de 3 treinos',streak:2,pr:'Barra fixa 6 reps',note:'Revisar horário dos treinos.'}
];

const DEFAULT_STATE = {
  user:null, theme:'personal', tab:'hoje',
  days:{},            // 'YYYY-MM-DD': {meals:[],water:0,creatine:false,mood:0,workoutDone:false,exDone:{},loads:{}}
  streaks:{gym:0,creatine:0,water:0}, streakBest:{gym:0,creatine:0,water:0},
  lastGymDay:null, lastCreatineDay:null, lastWaterDay:null,
  badges:{}, prs:{}, prCount:0, workoutsTotal:0,
  shopping:{}, planNutri:'', planPersonal:'', weightLog:[], photos:0, mindCheckins:0,
  phraseIdx:0, startWeight:71, goalWeight:79,
  accounts:{}, nutriPlan:null, nutriPatient:0
};
let S;
try { S = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), JSON.parse((localStorage.getItem('fitclub') || localStorage.getItem('portal-deuses')) || '{}')); }
catch { S = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
const save = () => localStorage.setItem('fitclub', JSON.stringify(S));
const day = (k=todayKey()) => (S.days[k] ||= {meals:[],water:0,creatine:false,mood:0,workoutDone:false,exDone:{},loads:{}});
const todayWorkout = () => WEEK[new Date().getDay()];

function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}
function unlock(id){
  if (S.badges[id]) return false;
  S.badges[id] = todayKey(); save();
  const b = BADGES.find(x => x[0] === id);
  if (b) setTimeout(() => toast('Insígnia desbloqueada: ' + b[1]), 350);
  return true;
}
function checkStreakBadges(){
  if (S.streaks.gym >= 5) unlock('streak-5');
  if (S.streaks.gym >= 10) unlock('streak-10');
  if (S.streaks.gym >= 20) unlock('streak-20');
  if (S.streaks.creatine >= 7) unlock('creatine-7');
  if (S.streaks.creatine >= 30) unlock('creatine-30');
  if (S.streaks.creatine >= 60) unlock('creatine-60');
  if (S.streaks.creatine >= 100) unlock('creatine-100');
  if (S.streaks.water >= 10) unlock('water-10');
  if (S.streaks.water >= 30) unlock('water-30');
}

/* Detalhe de cada insígnia para o pop-up: como conquistou, critério,
   pontos/nível e progresso atual (para as ainda bloqueadas). */
const currentWeight = () => { const l = S.weightLog[S.weightLog.length - 1]; return l ? l.kg : S.startWeight; };
const dietDays = () => Object.values(S.days || {}).filter(d => (d.meals || []).length >= MEALS.length).length;
const BADGE_META = {
  'first-workout': {points:10, how:'Você concluiu seu primeiro treino no Modo Academia. O primeiro passo é o que separa intenção de resultado.', criterion:'Finalizar 1 treino completo', progress:() => [S.workoutsTotal, 1, 'treino']},
  'streak-5':  {points:25, how:'Você treinou 5 vezes seguidas nos dias programados, sem quebrar a ofensiva de academia.', criterion:'Ofensiva de academia em 5 treinos', progress:() => [Math.max(S.streaks.gym, S.streakBest.gym), 5, 'treinos seguidos']},
  'streak-10': {points:50, how:'Dez treinos seguidos nos dias programados. Constância de verdade, não sorte.', criterion:'Ofensiva de academia em 10 treinos', progress:() => [Math.max(S.streaks.gym, S.streakBest.gym), 10, 'treinos seguidos']},
  'streak-20': {points:100, how:'Vinte treinos seguidos sem falhar nos dias programados. Isso já é estilo de vida.', criterion:'Ofensiva de academia em 20 treinos', progress:() => [Math.max(S.streaks.gym, S.streakBest.gym), 20, 'treinos seguidos']},
  'creatine-7':   {points:15, how:'Uma semana inteira de creatina diária, sem falhar um dia.', criterion:'7 dias seguidos de creatina', progress:() => [Math.max(S.streaks.creatine, S.streakBest.creatine), 7, 'dias de creatina']},
  'creatine-30':  {points:40, how:'Um mês de creatina diária. O hábito simples que você manteve todos os dias.', criterion:'30 dias seguidos de creatina', progress:() => [Math.max(S.streaks.creatine, S.streakBest.creatine), 30, 'dias de creatina']},
  'creatine-60':  {points:70, how:'Dois meses de creatina diária sem interrupção. Disciplina silenciosa.', criterion:'60 dias seguidos de creatina', progress:() => [Math.max(S.streaks.creatine, S.streakBest.creatine), 60, 'dias de creatina']},
  'creatine-100': {points:120, how:'Cem dias de creatina diária. Pouca gente sustenta um hábito por tanto tempo.', criterion:'100 dias seguidos de creatina', progress:() => [Math.max(S.streaks.creatine, S.streakBest.creatine), 100, 'dias de creatina']},
  'water-10': {points:25, how:'Dez dias bebendo mais de 3 litros de água. Hidratação levada a sério.', criterion:'10 dias com 3 L+ de água', progress:() => [Math.max(S.streaks.water, S.streakBest.water), 10, 'dias de 3 L+']},
  'water-30': {points:60, how:'Trinta dias de hidratação completa, acima de 3 litros por dia.', criterion:'30 dias com 3 L+ de água', progress:() => [Math.max(S.streaks.water, S.streakBest.water), 30, 'dias de 3 L+']},
  'pr-first': {points:25, how:'Você superou uma carga anterior e registrou seu primeiro novo recorde.', criterion:'Superar 1 carga anterior', progress:() => [S.prCount, 1, 'recorde']},
  'pr-5': {points:60, how:'Cinco novos recordes de carga. Força subindo de forma consistente.', criterion:'5 novos recordes de carga', progress:() => [S.prCount, 5, 'recordes']},
  'weight-1': {points:25, how:'A balança subiu o primeiro quilo desde o início do protocolo.', criterion:'Ganhar 1 kg desde o início', progress:() => [Math.max(0, +(currentWeight() - S.startWeight).toFixed(1)), 1, 'kg ganhos']},
  'weight-4': {points:60, how:'Quatro quilos ganhos: meio caminho do objetivo, com o corpo preenchendo.', criterion:'Ganhar 4 kg desde o início', progress:() => [Math.max(0, +(currentWeight() - S.startWeight).toFixed(1)), 4, 'kg ganhos']},
  'weight-goal': {points:150, how:'Você chegou ao peso objetivo do protocolo. Meta batida.', criterion:'Chegar ao peso objetivo', progress:() => [Math.max(0, +(currentWeight() - S.startWeight).toFixed(1)), Math.max(1, S.goalWeight - S.startWeight), 'kg ganhos']},
  'photo-first': {points:15, how:'Você registrou sua primeira foto de evolução. É assim que a mudança aparece.', criterion:'Registrar 1 foto de evolução', progress:() => [S.photos, 1, 'foto']},
  'mind-7': {points:25, how:'Uma semana de check-ins da Mente, cuidando da cabeça junto com o corpo.', criterion:'7 check-ins da Mente', progress:() => [S.mindCheckins, 7, 'check-ins']},
  'diet-7': {points:40, how:'Uma semana seguindo o cardápio completo, refeição por refeição.', criterion:'7 dias de cardápio completo', progress:() => [dietDays(), 7, 'dias de cardápio']}
};
const badgeLevel = pts => pts >= 100 ? 'Ouro' : pts >= 40 ? 'Prata' : 'Bronze';
const fmtBadgeDate = k => {
  const [y,m,d] = String(k).split('-').map(Number);
  return (y && m && d) ? new Date(y, m - 1, d).toLocaleDateString('pt-BR', {day:'numeric', month:'long', year:'numeric'}) : '';
};
function showBadgePopup(id){
  const b = BADGES.find(x => x[0] === id); if (!b) return;
  const [, name, desc, ic] = b;
  const meta = BADGE_META[id] || {points:10, how:desc, criterion:desc, progress:null};
  const unlockedAt = S.badges[id];
  const [cur, goal, unit] = meta.progress ? meta.progress() : [0, 1, ''];
  const pct = Math.min(100, Math.round(cur / goal * 100));
  const missing = Math.max(0, +(goal - cur).toFixed(1));
  document.getElementById('badge-popup')?.remove();
  const pop = document.createElement('div');
  pop.className = 'badge-popup' + (unlockedAt ? ' unlocked' : ' locked');
  pop.id = 'badge-popup';
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-label', 'Insígnia ' + name);
  pop.innerHTML = `<div class="badge-popup-card">
    <button class="badge-popup-x" id="badge-popup-x" aria-label="Fechar">×</button>
    <div class="badge-popup-medal">${icon(ic)}</div>
    <div class="badge-popup-tag">${unlockedAt ? 'INSÍGNIA DESBLOQUEADA' : 'AINDA BLOQUEADA'}</div>
    <h2 class="badge-popup-name">${esc(name)}</h2>
    <p class="badge-popup-how">${unlockedAt ? esc(meta.how) : 'Para conquistar: ' + esc(meta.criterion.toLowerCase()) + '.'}</p>
    ${unlockedAt
      ? `<div class="badge-popup-meta"><span>Conquistada em <strong>${fmtBadgeDate(unlockedAt)}</strong></span></div>`
      : `<div class="badge-popup-progress"><div class="mini-bar"><i style="width:${pct}%"></i></div>
         <span>${String(cur).replace('.', ',')} de ${goal} ${unit} · faltam ${String(missing).replace('.', ',')}</span></div>`}
    <div class="badge-popup-chips">
      <span class="chip">Nível ${badgeLevel(meta.points)}</span>
      <span class="chip">${meta.points} pontos</span>
      <span class="chip">${esc(meta.criterion)}</span>
    </div>
    <button class="btn" id="badge-popup-close">${unlockedAt ? 'Boa, continuar' : 'Entendi, bora buscar'}</button>
  </div>`;
  document.body.appendChild(pop);
  const close = () => { pop.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  pop.addEventListener('click', e => { if (e.target === pop) close(); });
  pop.querySelector('#badge-popup-close').onclick = close;
  pop.querySelector('#badge-popup-x').onclick = close;
  pop.querySelector('#badge-popup-close').focus();
}

/* ---------- Pop-up de perfil (botão com a inicial no topo) ---------- */
function showProfilePopup(){
  if (!S.user) return;
  const first = S.user.name.split(' ')[0];
  const profileLabel = { paciente:'Aluno', nutricionista:'Nutricionista', personal:'Personal trainer' }[S.user.profile] || 'Perfil';
  const isAluno = S.user.profile === 'paciente';
  const unlocked = BADGES.filter(b => S.badges[b[0]])
    .sort((a,b) => String(S.badges[b[0]]).localeCompare(String(S.badges[a[0]])));
  const recent = unlocked.slice(0, 3);
  const people = S.user.profile === 'nutricionista' ? DEMO_PATIENTS : DEMO_STUDENTS;
  const proSummary = S.user.profile === 'nutricionista'
    ? `<div class="profile-stats">
         <div><strong>${people.length}</strong><span>pacientes demo</span></div>
         <div><strong>${Math.round(people.reduce((a,p)=>a+p.adherence,0)/people.length)}%</strong><span>adesão média demo</span></div>
         <div><strong>150</strong><span>vagas da 1ª leva</span></div>
       </div>
       <p class="profile-note">Resumo de demonstração do painel. Com o banco de dados, aqui entram seus pacientes reais.</p>`
    : `<div class="profile-stats">
         <div><strong>${people.length}</strong><span>alunos demo</span></div>
         <div><strong>${Math.max(...people.map(p=>p.streak))}</strong><span>maior ofensiva demo</span></div>
         <div><strong>150</strong><span>vagas da 1ª leva</span></div>
       </div>
       <p class="profile-note">Resumo de demonstração do painel. Com o banco de dados, aqui entram seus alunos reais.</p>`;
  const alunoSummary = `
    <div class="profile-stats">
      <div><strong>${S.workoutsTotal}</strong><span>${S.workoutsTotal === 1 ? 'treino finalizado' : 'treinos finalizados'}</span></div>
      <div><strong>${S.streaks.gym}</strong><span>ofensiva de academia</span></div>
      <div><strong>${unlocked.length}</strong><span>${unlocked.length === 1 ? 'insígnia' : 'insígnias'}</span></div>
    </div>
    ${recent.length
      ? `<div class="profile-badges">${recent.map(([id,name,,ic]) =>
          `<button type="button" class="profile-badge" data-profile-badge="${id}" aria-label="Ver insígnia ${esc(name)}">
             <span class="profile-badge-medal">${icon(ic)}</span><span>${esc(name)}</span>
           </button>`).join('')}</div>`
      : '<p class="profile-note">Sua primeira insígnia está a um treino de distância.</p>'}`;
  document.getElementById('profile-popup')?.remove();
  const pop = document.createElement('div');
  pop.className = 'badge-popup profile-popup';
  pop.id = 'profile-popup';
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-label', 'Perfil de ' + S.user.name);
  pop.innerHTML = `<div class="badge-popup-card profile-card-pop">
    <button class="badge-popup-x" id="profile-popup-x" aria-label="Fechar">×</button>
    <div class="profile-avatar-big">${esc((first[0] || 'F').toUpperCase())}</div>
    <div class="badge-popup-tag">${esc(profileLabel).toUpperCase()}</div>
    <h2 class="badge-popup-name">${esc(S.user.name)}</h2>
    ${S.user.cpf ? `<p class="profile-note">Acesso pelo CPF ${maskCpf(S.user.cpf)}</p>` : ''}
    ${isAluno ? alunoSummary : proSummary}
    <p class="profile-farewell">Até logo, ${esc(first)}. ${isAluno ? 'A gente se vê no próximo treino.' : S.user.profile === 'nutricionista' ? 'Obrigado por cuidar de quem confia em você.' : 'A gente se vê na próxima sessão.'}</p>
    <button class="btn" id="profile-popup-close">Continuar no FitClub</button>
    <button class="btn secondary profile-logout" id="profile-logout">Sair</button>
  </div>`;
  document.body.appendChild(pop);
  const close = () => { pop.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  pop.addEventListener('click', e => { if (e.target === pop) close(); });
  pop.querySelector('#profile-popup-x').onclick = close;
  pop.querySelector('#profile-popup-close').onclick = close;
  pop.querySelectorAll('[data-profile-badge]').forEach(b => b.onclick = () => { close(); showBadgePopup(b.dataset.profileBadge); });
  const out = pop.querySelector('#profile-logout');
  out.onclick = () => {
    if (!out.dataset.confirm) {
      out.dataset.confirm = '1';
      out.textContent = 'Confirmar saída';
      out.classList.add('confirm');
      return;
    }
    close();
    S.user = null; save(); render();
  };
  pop.querySelector('#profile-popup-close').focus();
}

/* ---------- Acesso por CPF ----------
   O CPF é o ID de acesso de aluno, nutricionista e personal.
   Demonstração (sem banco): cadastros ficam no localStorage deste aparelho
   e qualquer CPF válido pode se cadastrar no primeiro acesso.
   Produção (Supabase): o CPF precisa estar previamente cadastrado/autorizado
   na tabela de autorizados para o acesso ser liberado; CPF não cadastrado
   não entra. O CPF identifica a pessoa, mas sozinho NÃO é autenticação
   segura para dados de saúde — a liberação exige cadastro prévio + Supabase
   Auth + RLS (ver README). CPF é dado pessoal: nunca exibir completo na tela. */
const DEMO_ACCOUNTS = {
  '12345678909': { name:'Aluno Demo', email:'aluno@demo.fitclub', profile:'paciente' },
  '98765432100': { name:'Nutricionista Demo', email:'nutri@demo.fitclub', profile:'nutricionista' },
  '11122233396': { name:'Personal Demo', email:'personal@demo.fitclub', profile:'personal' }
};
const cpfDigits = v => String(v || '').replace(/\D/g, '').slice(0, 11);
const formatCpf = v => {
  const d = cpfDigits(v);
  return [d.slice(0,3), d.slice(3,6), d.slice(6,9)].filter(Boolean).join('.')
    + (d.length > 9 ? '-' + d.slice(9) : '');
};
const maskCpf = v => {
  const d = cpfDigits(v);
  return d.length === 11 ? '***.***.' + d.slice(6,9) + '-' + d.slice(9) : '***.***.***-**';
};
function isValidCpf(v){
  const d = cpfDigits(v);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  for (const t of [9, 10]) {
    let sum = 0;
    for (let i = 0; i < t; i++) sum += +d[i] * (t + 1 - i);
    const check = (sum * 10) % 11;
    if ((check === 10 ? 0 : check) !== +d[t]) return false;
  }
  return true;
}
function enterWithCpf(digits){
  const acc = DEMO_ACCOUNTS[digits] || (S.accounts || {})[digits];
  if (!acc) return false;
  S.user = { name: acc.name, email: acc.email, profile: acc.profile, cpf: digits };
  S.theme = acc.profile === 'nutricionista' ? 'nutri' : 'personal';
  S.tab = acc.profile === 'paciente' ? 'hoje' : 'painel';
  save(); render();
  toast('Bem-vindo ao FitClub, ' + acc.name.split(' ')[0] + '!');
  return true;
}
let loginMode = 'login'; // 'login' | 'signup'
let signupProfile = 'paciente';
function loginBg(){
  return `<div class="login-bg" aria-hidden="true">
    <svg viewBox="0 0 520 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="lg1" cx="78%" cy="12%" r="55%">
          <stop offset="0%" stop-color="#d9f24f" stop-opacity=".85"/>
          <stop offset="100%" stop-color="#d9f24f" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="lg2" cx="8%" cy="82%" r="60%">
          <stop offset="0%" stop-color="#f3b7c6" stop-opacity=".55"/>
          <stop offset="100%" stop-color="#f3b7c6" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="520" height="900" fill="#0a0b0b"/>
      <rect width="520" height="900" fill="url(#lg1)"/>
      <rect width="520" height="900" fill="url(#lg2)"/>
      <g fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="1.6">
        <circle cx="430" cy="150" r="92"/><circle cx="430" cy="150" r="132"/><circle cx="430" cy="150" r="172"/>
      </g>
      <g fill="#ffffff" fill-opacity=".10">
        ${Array.from({length:60},(_,i)=>`<circle cx="${20+(i%10)*52}" cy="${560+Math.floor(i/10)*46}" r="2.4"/>`).join('')}
      </g>
      <path d="M0 700 C120 640 210 760 330 700 C420 655 480 690 520 665 L520 900 L0 900 Z" fill="#10130a" fill-opacity=".72"/>
      <path d="M0 760 C130 705 240 810 360 755 C440 720 490 745 520 730 L520 900 L0 900 Z" fill="#050606" fill-opacity=".85"/>
      <g transform="translate(356 96)" stroke="#10130a" stroke-width="13" stroke-linecap="round">
        <path d="M-58 54 V118 M-92 72 V100 M58 54 V118 M92 72 V100 M-58 86 H58"/>
      </g>
      <g transform="translate(88 612)" fill="none" stroke="#d9f24f" stroke-opacity=".8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 66 C6 30 34 8 74 4 C78 44 56 74 22 74"/>
        <path d="M6 66 C18 44 36 30 56 22"/>
      </g>
    </svg>
  </div>`;
}
function renderLanding(){
  document.body.dataset.theme = 'personal';
  const shell = inner => {
    $('#app').innerHTML = `<section class="login-screen">${loginBg()}
      <div class="login-card">
        <div class="logo login-logo"><span class="logo-mark">${icon('bolt')}</span> FITCLUB</div>
        ${inner}
      </div>
    </section>`;
  };
  if (loginMode === 'signup') {
    shell(`
      <form id="signup">
        <div class="field"><label for="f-name">Nome</label>
          <input id="f-name" required autocomplete="name" placeholder="Seu nome"></div>
        <div class="field"><label for="f-email">E-mail</label>
          <input id="f-email" type="email" required autocomplete="email" placeholder="voce@email.com"></div>
        <div class="field"><label for="f-cpf">CPF</label>
          <input id="f-cpf" class="code-input" required inputmode="numeric" autocomplete="off"
            spellcheck="false" placeholder="000.000.000-00" maxlength="14"></div>
        <div class="field"><label>Você é</label>
          <div class="chips" id="signup-profiles">
            ${[['paciente','Aluno / paciente'],['nutricionista','Nutricionista'],['personal','Personal']]
              .map(([id,t]) => `<button type="button" class="chip ${signupProfile===id?'chip-on':''}" data-signup-profile="${id}" aria-pressed="${signupProfile===id}">${t}</button>`).join('')}
          </div></div>
        <p class="login-error" id="signup-error" role="alert"></p>
        <button class="btn" type="submit">Cadastrar e entrar</button>
      </form>
      <button class="login-link" id="back-login" type="button">Já tenho cadastro</button>`);
    const cpfInput = $('#f-cpf');
    cpfInput.oninput = () => { cpfInput.value = formatCpf(cpfInput.value); $('#signup-error').textContent = ''; };
    $$('[data-signup-profile]').forEach(b => b.onclick = () => {
      signupProfile = b.dataset.signupProfile;
      $$('[data-signup-profile]').forEach(x => {
        const on = x.dataset.signupProfile === signupProfile;
        x.classList.toggle('chip-on', on); x.setAttribute('aria-pressed', on);
      });
    });
    $('#back-login').onclick = () => { loginMode = 'login'; renderLanding(); };
    $('#signup').onsubmit = e => {
      e.preventDefault();
      const digits = cpfDigits(cpfInput.value);
      const err = $('#signup-error');
      if (digits.length !== 11) { err.textContent = 'Digite os 11 números do CPF.'; return; }
      if (!isValidCpf(digits)) { err.textContent = 'CPF inválido. Confira os números.'; return; }
      S.accounts = S.accounts || {};
      if (DEMO_ACCOUNTS[digits] || S.accounts[digits]) {
        err.textContent = 'CPF já cadastrado. Entre só com ele.';
        return;
      }
      S.accounts[digits] = {
        name: $('#f-name').value.trim(), email: $('#f-email').value.trim(),
        profile: signupProfile, cpf: digits, createdAt: todayKey()
      };
      save();
      loginMode = 'login';
      enterWithCpf(digits);
      toast('Cadastro pronto. Nas próximas vezes, entre só com seu CPF.');
    };
    return;
  }
  shell(`
    <form id="cpf-login">
      <div class="field"><label for="f-cpf">Seu CPF</label>
        <input id="f-cpf" class="code-input" required inputmode="numeric" autocomplete="off"
          spellcheck="false" placeholder="000.000.000-00" maxlength="14"></div>
      <p class="login-error" id="login-error" role="alert"></p>
      <button class="btn" type="submit">Entrar</button>
    </form>
    <button class="login-link" id="first-access" type="button">Primeiro acesso</button>
    <details class="demo-access">
      <summary>Testar a demonstração</summary>
      ${[['12345678909','Aluno'],['98765432100','Nutricionista'],['11122233396','Personal']]
        .map(([cpf,label]) => `<button type="button" class="demo-access-item" data-demo-cpf="${cpf}">
          <span>${label}</span><strong>${formatCpf(cpf)}</strong></button>`).join('')}
    </details>`);
  const input = $('#f-cpf');
  input.oninput = () => {
    input.value = formatCpf(input.value);
    $('#login-error').textContent = '';
  };
  $$('[data-demo-cpf]').forEach(b => b.onclick = () => enterWithCpf(b.dataset.demoCpf));
  $('#first-access').onclick = () => { loginMode = 'signup'; renderLanding(); };
  $('#cpf-login').onsubmit = e => {
    e.preventDefault();
    const digits = cpfDigits(input.value);
    const err = $('#login-error');
    if (digits.length !== 11) { err.textContent = 'Digite os 11 números do CPF.'; return; }
    if (!isValidCpf(digits)) { err.textContent = 'CPF inválido. Confira os números.'; return; }
    if (!enterWithCpf(digits)) err.textContent = 'CPF não cadastrado neste aparelho. Faça o primeiro acesso.';
  };
  setTimeout(() => input.focus(), 60);
}

/* ---------- Shell ---------- */
function navItems(){
  // Home (Hoje/Painel) no centro, na bolinha em destaque; Dieta à esquerda.
  if (!S.user || S.user.profile === 'paciente')
    return [['dieta','Dieta','apple'],['treino','Treino','dumbbell'],['hoje','Hoje','home'],['progresso','Insígnias','medal'],['mente','Mente','heart']];
  return [['progresso','Insígnias','medal'],['painel','Painel','users'],['mente','Mente','heart']];
}
function render(){
  if (!S.user) return renderLanding();
  document.body.dataset.theme = S.theme;
  const views = { hoje:viewHoje, treino:viewTreino, dieta:viewDieta, progresso:viewProgresso,
                  mente:viewMente, painel:viewPainel };
  const first = S.user.name.split(' ')[0];
  $('#app').innerHTML = `
  <div class="demo-bar">Demonstração · sem banco ainda · pacientes/alunos fictícios</div>
  <header class="topbar">
    <div class="logo"><span class="logo-mark">${icon('bolt')}</span><span>FitClub</span></div>
    <div class="theme-toggle" role="group" aria-label="Identidade visual">
      <button data-theme-set="nutri" aria-pressed="${S.theme==='nutri'}" class="${S.theme==='nutri'?'on':''}">Nutri</button>
      <button data-theme-set="personal" aria-pressed="${S.theme==='personal'}" class="${S.theme==='personal'?'on':''}">Personal</button>
    </div>
    <button class="avatar" id="profile-btn" title="Abrir perfil" aria-label="Abrir perfil">${esc(first[0] || 'D')}</button>
  </header>
  <main id="view"></main>
  <nav class="bottom-nav">
    ${navItems().map(([id,label,ic]) => `<button data-tab="${id}" aria-label="${label}"${S.tab===id?' aria-current="page"':''} class="${S.tab===id?'on':''}${id==='hoje'||id==='painel'?' nav-center':''}">${icon(ic)}${label}</button>`).join('')}
  </nav>`;
  $$('[data-theme-set]').forEach(b => b.onclick = () => { S.theme = b.dataset.themeSet; save(); render(); });
  $$('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; save(); render(); window.scrollTo(0,0); });
  $('#profile-btn').onclick = showProfilePopup;
  (views[S.tab] || viewHoje)($('#view'));
}

/* ---------- Hoje ---------- */
function streakCard(kind, label){
  const n = S.streaks[kind];
  const dots = Array.from({length:7}, (_,i) => `<span class="dot ${i < Math.min(n,7) ? 'on' : ''}"></span>`).join('');
  return `<div class="streak"><div class="num"><span class="flame">${icon('flame')}</span> ${n}</div>
    <div class="lbl">${label}</div><div class="dots">${dots}</div>
    <div class="lbl">recorde: ${S.streakBest[kind]}</div></div>`;
}

function recentBadgeSeal(){
  const unlocked = BADGES.filter(b => S.badges[b[0]])
    .sort((a,b) => String(S.badges[b[0]]).localeCompare(String(S.badges[a[0]])));
  if (unlocked.length) {
    const [id,name,,ic] = unlocked[0];
    return `<button class="badge-seal" id="badge-seal" data-badge-id="${id}" aria-label="Conquista recente: ${esc(name)}. Ver detalhes da insígnia">
      <span class="seal-medal">${icon(ic)}</span>
      <span class="seal-text"><small>Conquista recente</small><strong>${esc(name)}</strong></span>
    </button>`;
  }
  // Sem conquista ainda: mostra a próxima perto de desbloquear, sem fingir conquista.
  const next = [
    ['first-workout', S.workoutsTotal, 1, 'treino'],
    ['creatine-7', S.streaks.creatine, 7, 'dias de creatina'],
    ['water-10', S.streaks.water, 10, 'dias de água'],
    ['streak-5', S.streaks.gym, 5, 'treinos seguidos']
  ].map(([id,cur,goal,unit]) => ({ b: BADGES.find(x => x[0] === id), cur, goal, unit, ratio: cur / goal }))
   .sort((a,b) => b.ratio - a.ratio)[0];
  return `<button class="badge-seal next" id="badge-seal" data-badge-id="${next.b[0]}" aria-label="Próxima insígnia: ${esc(next.b[1])}. Ver detalhes da insígnia">
    <span class="seal-medal">${icon(next.b[3])}</span>
    <span class="seal-text"><small>Próxima insígnia · ${next.cur}/${next.goal} ${next.unit}</small><strong>${esc(next.b[1])}</strong></span>
  </button>`;
}
function viewHoje(el){
  const d = day(), w = todayWorkout(), first = S.user.name.split(' ')[0];
  const exTotal = w ? WORKOUTS[w].ex.length : 0;
  const exDone = w ? WORKOUTS[w].ex.filter(id => d.exDone[id]).length : 0;
  el.innerHTML = `
  <div class="hoje-head"><h1>Olá, ${esc(first)}.</h1>${recentBadgeSeal()}</div>
  <div class="streak-row">
    ${streakCard('gym','Academia')}${streakCard('creatine','Creatina')}${streakCard('water','Água 3 L+')}
  </div>
  ${w ? `<section class="workout-hero">
      <div class="tag">TREINO DE HOJE · 19:40</div><h2>${w}</h2>
      <p style="margin:0;opacity:.85">${WORKOUTS[w].focus} · ${exTotal} exercícios · ~50 min</p>
      <div class="progress"><i style="width:${exTotal ? exDone/exTotal*100 : 0}%"></i></div>
      <p class="small" style="margin:0 0 14px">${d.workoutDone ? 'Treino finalizado. Chama acesa.' : exDone + ' de ' + exTotal + ' exercícios feitos'}</p>
      <button class="btn" id="go-treino">${icon('dumbbell')} Abrir Modo Academia</button>
    </section>`
  : `<section class="workout-hero"><div class="tag">HOJE É DESCANSO</div><h2>Recuperar também é treinar</h2>
      <p style="margin:0;opacity:.85">Descanso programado não quebra sua ofensiva de academia.</p></section>`}
  <h2>Checks de hoje</h2>
  <div class="card">
    ${MEALS.map((m,i) => `<div class="check-row ${d.meals.includes(i)?'done':''}">
      <button class="check-btn ${d.meals.includes(i)?'done':''}" data-meal="${i}" aria-pressed="${d.meals.includes(i)}" aria-label="Marcar refeição">${icon('check')}</button>
      <div class="grow"><h3>${m[0]} · ${m[1]}</h3><span class="muted small">${m[3]}</span></div></div>`).join('')}
    <div class="check-row ${d.creatine?'done':''}">
      <button class="check-btn ${d.creatine?'done':''}" id="ck-creatine" aria-pressed="${!!d.creatine}" aria-label="Marcar creatina">${icon('check')}</button>
      <div class="grow"><h3>Creatina 5 g</h3><span class="muted small">Todo dia, inclusive descanso</span></div></div>
    <div class="check-row">
      <span class="check-btn ${d.water>=3?'done':''}" style="color:${d.water>=3?'#fff':'var(--accent)'}">${icon('drop')}</span>
      <div class="grow"><h3>Água: ${d.water.toFixed(1).replace('.',',')} / 3,0 L</h3>
      <div class="mini-bar"><i style="width:${Math.min(d.water/3*100,100)}%"></i></div></div>
      <button class="btn secondary small-btn" id="water-add">+ 500 ml</button></div>
  </div>
  <details class="card routine-details">
    <summary>Rotina e lembretes</summary>
    ${REMINDERS.map(r => `<div class="reminder"><span class="time">${r[0]}</span><span>${r[1]}</span></div>`).join('')}
    ${S.user.cpf ? `<div class="reminder"><span class="time">CPF</span><span>Seu acesso: <strong>${maskCpf(S.user.cpf)}</strong></span></div>` : ''}
  </details>`;
  const seal = $('#badge-seal'); if (seal) seal.onclick = () => showBadgePopup(seal.dataset.badgeId);
  const go = $('#go-treino'); if (go) go.onclick = () => { S.tab = 'treino'; save(); render(); };
  $$('[data-meal]').forEach(b => b.onclick = () => {
    const i = +b.dataset.meal;
    d.meals = d.meals.includes(i) ? d.meals.filter(x => x !== i) : [...d.meals, i];
    if (d.meals.length === MEALS.length) toast('Cardápio completo hoje. Insígnia a caminho.');
    save(); render();
  });
  $('#ck-creatine').onclick = () => {
    if (!d.creatine) {
      d.creatine = true;
      if (S.lastCreatineDay !== todayKey()) {
        const y = new Date(Date.now() - 864e5).toISOString().slice(0,10);
        S.streaks.creatine = S.lastCreatineDay === y ? S.streaks.creatine + 1 : 1;
        S.lastCreatineDay = todayKey();
        S.streakBest.creatine = Math.max(S.streakBest.creatine, S.streaks.creatine);
        checkStreakBadges();
      }
      toast('Creatina registrada. Ofensiva em ' + S.streaks.creatine + '.');
    } else d.creatine = false;
    save(); render();
  };
  $('#water-add').onclick = () => {
    d.water = Math.round((d.water + 0.5) * 10) / 10;
    if (d.water >= 3 && S.lastWaterDay !== todayKey()) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0,10);
      S.streaks.water = S.lastWaterDay === y ? S.streaks.water + 1 : 1;
      S.lastWaterDay = todayKey();
      S.streakBest.water = Math.max(S.streakBest.water, S.streaks.water);
      checkStreakBadges();
      toast('Meta de água batida: 3 L+. Ofensiva em ' + S.streaks.water + '.');
    }
    save(); render();
  };
}

/* ---------- Treino / Modo Academia ---------- */
let workoutStart = null, timerInt = null, timerLeft = 0, timerTotal = 0;
function fmtClock(s){ return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); }
function startTimer(sec){
  timerLeft = timerTotal = sec;
  clearInterval(timerInt);
  const paint = () => {
    const c = $('#timer-clock'); if (!c) return clearInterval(timerInt);
    c.textContent = fmtClock(Math.max(timerLeft,0));
    c.classList.toggle('running', timerLeft > 0);
    const bar = $('#timer-bar'); if (bar) bar.style.width = (timerTotal ? timerLeft/timerTotal*100 : 0) + '%';
  };
  paint();
  timerInt = setInterval(() => {
    timerLeft--; paint();
    if (timerLeft <= 0) {
      clearInterval(timerInt);
      if (navigator.vibrate) navigator.vibrate([200,100,200]);
      try { const ctx = new (window.AudioContext||window.webkitAudioContext)();
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(.25, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .7);
        o.start(); o.stop(ctx.currentTime + .7); } catch {}
      toast('Descanso acabou. Próxima série!');
    }
  }, 1000);
}
function viewTreino(el){
  const d = day(), w = todayWorkout();
  const weekHtml = `<div class="week-strip">${DAY_NAMES.map((n,i) => {
    const dt = new Date(); dt.setDate(dt.getDate() - dt.getDay() + i);
    const k = dt.toISOString().slice(0,10);
    const done = S.days[k] && S.days[k].workoutDone;
    return `<div class="day ${i===new Date().getDay()?'today':''} ${done?'done':''} ${WEEK[i]?'':'rest'}">
      ${n}<span class="d">${dt.getDate()}</span>${WEEK[i] ? (done ? '✓' : '·') : 'descanso'}</div>`;
  }).join('')}</div>`;
  if (!w) {
    el.innerHTML = `<h1>Treino</h1>${weekHtml}
    <div class="card"><h3>Hoje é descanso programado</h3>
    <p class="muted">Segunda e sábado são descanso. Sua ofensiva de academia conta só os dias programados, então ela continua viva.</p>
    <p class="muted small">Semana: ter Upper A · qua Lower A · qui Upper B · sex Lower B · dom Ombros e braços.</p></div>`;
    return;
  }
  const list = WORKOUTS[w].ex, doneCount = list.filter(id => d.exDone[id]).length;
  el.innerHTML = `<h1>Modo Academia</h1>${weekHtml}
  <section class="workout-hero"><div class="tag">${w.toUpperCase()} · 19:40</div>
    <h2>${doneCount} de ${list.length} exercícios</h2>
    <p style="margin:0;opacity:.85">${WORKOUTS[w].focus}</p>
    <div class="progress"><i style="width:${doneCount/list.length*100}%"></i></div></section>
  <div class="card timer">
    <div class="muted small" style="font-weight:800;letter-spacing:.1em">DESCANSO ENTRE SÉRIES</div>
    <div class="clock" id="timer-clock">0:00</div>
    <div class="progress"><i id="timer-bar" style="width:0%"></i></div>
    <div class="preset-row">
      ${[60,90,120,180].map(s => `<button class="preset" data-timer="${s}" aria-pressed="false">${fmtClock(s)}</button>`).join('')}
      <button class="preset" id="timer-stop">Parar</button>
    </div>
    <p class="muted small" style="margin:0">Orientação: compostos 2–3 min · isoladores 60–90 s. Marcar exercício feito dispara o descanso dele.</p>
  </div>
  ${list.map((id,idx) => { const [name,muscle,rx,rest,tip] = EX[id];
    const loads = d.loads[id] || [{},{},{}];
    const pr = S.prs[id];
    return `<article class="ex-card" id="ex-${id}">
    <p class="muted small" style="margin:0 0 8px;font-weight:800;letter-spacing:.08em">EXERCÍCIO ${idx+1} DE ${list.length} · ${muscle.toUpperCase()}</p>
    <img class="ex-gif" src="${(window.EXERCISE_GIFS||{})[id]||''}" alt="Execução animada: ${name}" loading="lazy">
    <h2 style="margin:14px 0 2px">${name}</h2>
    <p style="margin:0"><strong>${rx}</strong> <span class="muted">· descanso ${fmtClock(rest)}${pr ? ' · recorde ' + pr + ' kg' : ''}</span></p>
    <p class="muted small">${tip}</p>
    <div class="sets">${[0,1,2].map(si => `<div class="set-row"><span>Série ${si+1}</span>
      <input inputmode="decimal" placeholder="kg" value="${loads[si]?.kg ?? ''}" data-load="${id}:${si}:kg" aria-label="Carga série ${si+1}">
      <input inputmode="numeric" placeholder="reps" value="${loads[si]?.reps ?? ''}" data-load="${id}:${si}:reps" aria-label="Repetições série ${si+1}"></div>`).join('')}
    </div>
    <button class="btn ${d.exDone[id] ? 'secondary' : ''}" data-ex-done="${id}">
      ${d.exDone[id] ? '✓ Feito — tocar para desmarcar' : 'Marcar como feito'}</button>
  </article>`; }).join('')}
  <button class="btn" id="finish" ${doneCount ? '' : 'disabled style="opacity:.45"'}>${icon('spark')} Finalizar treino</button>
  <p class="muted small" style="text-align:center">Ao finalizar: celebração, foto do momento e card para compartilhar.</p>`;
  $$('[data-timer]').forEach(b => b.onclick = () => { $$('[data-timer]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); startTimer(+b.dataset.timer); });
  $('#timer-stop').onclick = () => { $$('[data-timer]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed','false'); }); clearInterval(timerInt); timerLeft = 0; const c = $('#timer-clock'); if (c) { c.textContent = '0:00'; c.classList.remove('running'); } };
  $$('[data-load]').forEach(inp => inp.onchange = () => {
    const [id, si, field] = inp.dataset.load.split(':');
    d.loads[id] ||= [{},{},{}];
    d.loads[id][+si][field] = inp.value;
    if (field === 'kg') {
      const kg = parseFloat(String(inp.value).replace(',', '.'));
      if (kg > 0 && (!S.prs[id] || kg > S.prs[id])) {
        const had = !!S.prs[id];
        S.prs[id] = kg;
        if (had) { S.prCount++; unlock('pr-first'); if (S.prCount >= 5) unlock('pr-5');
          toast('Novo recorde em ' + EX[id][0] + ': ' + kg + ' kg!'); }
      }
    }
    save();
  });
  $$('[data-ex-done]').forEach(b => b.onclick = () => {
    const id = b.dataset.exDone;
    if (!workoutStart) workoutStart = Date.now();
    d.exDone[id] = !d.exDone[id];
    save(); render();
    if (d.exDone[id]) { startTimer(EX[id][3]); const card = $('#ex-' + id); if (card) card.scrollIntoView?.({behavior:'smooth', block:'center'}); }
  });
  const fin = $('#finish');
  if (fin) fin.onclick = () => finishWorkout(w);
}

/* ---------- Finalizar treino -> foto -> card (estilo Strava) ---------- */
function finishWorkout(w){
  const d = day();
  const minutes = workoutStart ? Math.max(1, Math.round((Date.now() - workoutStart) / 60000)) : 50;
  if (!d.workoutDone) {
    d.workoutDone = true; S.workoutsTotal++;
    if (S.lastGymDay !== todayKey()) { S.streaks.gym++; S.lastGymDay = todayKey();
      S.streakBest.gym = Math.max(S.streakBest.gym, S.streaks.gym); }
    unlock('first-workout'); checkStreakBadges(); save();
  }
  const colors = S.theme === 'nutri' ? ['#f7c8d3','#e2607f','#fff','#33262a'] : ['#d9f24f','#ffffff','#3a3f3c','#16a34a'];
  const confetti = Array.from({length:70}, (_,i) =>
    `<span class="confetti" style="left:${Math.random()*100}%;background:${colors[i%4]};
     animation-duration:${2.2+Math.random()*2.2}s;animation-delay:${Math.random()*.7}s"></span>`).join('');
  document.body.insertAdjacentHTML('beforeend', `
  <div class="celebrate" id="celebrate">${confetti}
    <div class="big-check">${icon('check')}</div>
    <h1>Mais um treino<br>finalizado!</h1>
    <p style="opacity:.88;max-width:340px">${w} · ~${minutes} min · ofensiva de academia em ${S.streaks.gym} ${S.streaks.gym===1?'dia':'dias'} programados.</p>
    <button class="btn" id="celebrate-photo" style="max-width:360px">${icon('camera')} Registrar o momento com foto</button>
    <button class="btn ghost" id="celebrate-skip" style="max-width:360px;margin-top:10px;color:inherit">Agora não</button>
  </div>`);
  if (navigator.vibrate) navigator.vibrate([120,60,180]);
  $('#celebrate-skip').onclick = () => { $('#celebrate').remove(); S.tab = 'hoje'; save(); render(); };
  $('#celebrate-photo').onclick = () => { $('#celebrate').remove(); photoFlow(w, minutes); };
}
function photoFlow(w, minutes){
  const el = $('#view');
  el.innerHTML = `<h1>Registre o momento</h1>
  <p class="muted">Tire uma foto ou escolha da galeria. A gente monta o card do treino para baixar ou compartilhar, estilo Strava.</p>
  <div class="photo-drop">
    <div style="color:var(--accent)"><span style="display:inline-block;width:44px;height:44px">${icon('camera')}</span></div>
    <p><strong>${w}</strong> · ~${minutes} min · ofensiva ${S.streaks.gym}</p>
    <label class="btn" for="photo-input">${icon('camera')} Abrir câmera / galeria</label>
    <input id="photo-input" type="file" accept="image/*" capture="environment" hidden>
    <button class="btn secondary" id="photo-none" style="margin-top:10px">Gerar card sem foto</button>
  </div>
  <div id="share-area"></div>`;
  const make = img => buildShareCard(w, minutes, img);
  $('#photo-input').onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    const img = new Image();
    img.onload = () => { S.photos++; unlock('photo-first'); save(); make(img); };
    img.src = URL.createObjectURL(file);
  };
  $('#photo-none').onclick = () => make(null);
}
function buildShareCard(w, minutes, img){
  // Story 1080x1920 (9:16): foto em cover com crop centralizado, sem distorcer.
  // Áreas seguras do Instagram: nada essencial nos ~250px do topo nem nos
  // ~280px da base, onde ficam perfil, resposta e ações do story.
  const W = 1080, H = 1920;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  const nutri = S.theme === 'nutri';
  const accent = nutri ? '#e2607f' : '#d9f24f';
  const dark = nutri ? '#33262a' : '#0b0d0c';
  if (img) {
    const scale = Math.max(W/img.width, H/img.height);
    x.drawImage(img, (W - img.width*scale)/2, (H - img.height*scale)/2, img.width*scale, img.height*scale);
    const gTop = x.createLinearGradient(0, 0, 0, 560);
    gTop.addColorStop(0, 'rgba(0,0,0,.55)'); gTop.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gTop; x.fillRect(0, 0, W, 560);
    const g = x.createLinearGradient(0, 980, 0, H);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,.92)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  } else {
    x.fillStyle = nutri ? '#fdf1f3' : '#0b0d0c'; x.fillRect(0,0,W,H);
    x.fillStyle = accent; x.beginPath(); x.arc(900, 430, 340, 0, 7); x.fill();
    x.fillStyle = nutri ? 'rgba(226,96,127,.25)' : 'rgba(217,242,79,.18)';
    x.beginPath(); x.arc(120, 1450, 300, 0, 7); x.fill();
  }
  const ink = img || !nutri ? '#ffffff' : dark;
  // Marca dentro da área segura superior (abaixo da interface do story).
  x.fillStyle = accent;
  x.beginPath(); x.roundRect(72, 292, 430, 72, 36); x.fill();
  x.fillStyle = nutri && !img ? '#ffffff' : '#11150f';
  x.font = '800 34px -apple-system, sans-serif'; x.fillText('FITCLUB', 108, 340);
  // Bloco de informações no terço inferior, terminando antes da área de resposta.
  x.fillStyle = accent; x.font = '900 34px -apple-system, sans-serif';
  x.fillText('MAIS UM TREINO', 72, 1212);
  x.fillStyle = ink; x.font = '900 108px -apple-system, sans-serif';
  x.fillText('Treino', 72, 1324); x.fillText('finalizado!', 72, 1438);
  x.font = '800 48px -apple-system, sans-serif'; x.fillStyle = accent;
  x.fillText(w + ' · ' + minutes + ' min', 72, 1518);
  x.font = '600 40px -apple-system, sans-serif'; x.fillStyle = ink;
  x.fillText('Ofensiva: ' + S.streaks.gym + ' ' + (S.streaks.gym === 1 ? 'treino seguido' : 'treinos seguidos'), 72, 1584);
  const recent = BADGES.filter(b => S.badges[b[0]])
    .sort((a,b) => String(S.badges[b[0]]).localeCompare(String(S.badges[a[0]])))[0];
  x.font = '600 36px -apple-system, sans-serif';
  x.fillText((recent ? 'Insígnia: ' + recent[1] + ' · ' : '') +
    new Date().toLocaleDateString('pt-BR'), 72, 1644);
  const url = c.toDataURL('image/png');
  $('#share-area').innerHTML = `
    <img class="share-preview" src="${url}" alt="Card do treino finalizado em formato story 1080 por 1920">
    <p class="muted small" style="text-align:center">Story 1080×1920, pronto para o Instagram.</p>
    <button class="btn" id="share-btn">${icon('share')} Compartilhar card</button>
    <a class="btn secondary" id="download-btn" href="${url}" download="fitclub-story.png" style="margin-top:10px;text-decoration:none">${icon('download')} Baixar imagem</a>
    <button class="btn ghost" id="share-done" style="margin-top:10px">Voltar para Hoje</button>`;
  $('#share-area').scrollIntoView?.({behavior:'smooth'});
  $('#share-btn').onclick = async () => {
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], 'fitclub-story.png', {type:'image/png'});
      if (navigator.canShare && navigator.canShare({files:[file]}))
        await navigator.share({files:[file], title:'Treino finalizado', text:'Mais um treino finalizado no FitClub.'});
      else toast('Compartilhamento direto não disponível aqui. Baixe a imagem.');
    } catch {}
  };
  $('#share-done').onclick = () => { S.tab = 'hoje'; save(); render(); };
}

/* ---------- Banco de alimentos + plano da nutricionista ----------
   Base em assets/foods.js (FOODS): valores de referência por 100 g,
   inspirados em TACO/IBGE. Plano prescrito persiste no localStorage. */
const foodByName = name => FOODS.find(f => f[0] === name);
const fmt1 = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
const fmt0 = n => Math.round(n).toString();
function foodNutrients(f, grams){
  const k = grams / 100;
  const v = i => f[i] == null ? null : f[i] * k;
  return { kcal:v(2), prot:v(3), carb:v(4), fat:v(5), fiber:v(6),
           sodium:v(7), potassium:v(8), calcium:v(9), iron:v(10), vitC:v(11) };
}
function sumNutrients(items){
  const t = { kcal:0, prot:0, carb:0, fat:0, fiber:0 };
  items.forEach(it => {
    const f = foodByName(it.food); if (!f) return;
    const n = foodNutrients(f, it.grams);
    Object.keys(t).forEach(k => t[k] += n[k] || 0);
  });
  return t;
}
function defaultNutriPlan(){
  const item = (food, grams) => ({ food, grams });
  const sub = (food, grams, replaces) => ({ food, grams, replaces });
  return { meals: [
    { name:'Café da manhã', time:'07:00',
      items:[item('Ovo mexido',150), item('Pão francês',50), item('Banana prata',100), item('Leite integral',200)],
      subs:[sub('Tapioca (goma hidratada)',60,'Pão francês'), sub('Mamão papaia',150,'Banana prata')] },
    { name:'Lanche no trabalho', time:'10:00',
      items:[item('Whey protein (pó, média de rótulo)',30), item('Maçã',130)],
      subs:[sub('Iogurte grego',170,'Whey protein (pó, média de rótulo)')] },
    { name:'Almoço', time:'12:30',
      items:[item('Arroz branco cozido',200), item('Feijão carioca cozido',150),
             item('Peito de frango grelhado',150), item('Beterraba cozida',80), item('Alface',40), item('Tomate',60)],
      subs:[sub('Sobrecoxa de frango assada',150,'Peito de frango grelhado'),
            sub('Arroz integral cozido',200,'Arroz branco cozido'),
            sub('Lentilha cozida',150,'Feijão carioca cozido')] },
    { name:'Pré-treino', time:'17:30',
      items:[item('Pão de forma integral',50), item('Pasta de amendoim integral',20), item('Mel',20), item('Banana prata',100)],
      subs:[sub('Aveia em flocos',40,'Pão de forma integral')] },
    { name:'Jantar pós-treino', time:'21:00',
      items:[item('Macarrão cozido',220), item('Patinho grelhado',150), item('Brócolis cozido',100), item('Tomate',60)],
      subs:[sub('Tilápia grelhada',180,'Patinho grelhado'), sub('Batata-doce cozida',250,'Macarrão cozido')] },
    { name:'Antes de dormir', time:'22:30',
      items:[item('Leite integral',250), item('Aveia em flocos',30), item('Leite em pó integral',20)],
      subs:[sub('Iogurte natural integral',200,'Leite integral')] }
  ]};
}
function nutriPlan(){
  if (!S.nutriPlan || !Array.isArray(S.nutriPlan.meals)) { S.nutriPlan = defaultNutriPlan(); save(); }
  return S.nutriPlan;
}
function mealTotalsLine(items){
  const t = sumNutrients(items);
  return `${fmt0(t.kcal)}&nbsp;kcal · P&nbsp;${fmt1(t.prot)}&nbsp;g · C&nbsp;${fmt1(t.carb)}&nbsp;g · G&nbsp;${fmt1(t.fat)}&nbsp;g · fibra&nbsp;${fmt1(t.fiber)}&nbsp;g`;
}
function dayTotals(){
  return sumNutrients(nutriPlan().meals.flatMap(m => m.items));
}

/* ---------- Dieta ---------- */
function viewDieta(el){
  const d = day();
  const plan = nutriPlan(), tot = dayTotals();
  el.innerHTML = `<h1>Dieta do dia</h1>
  <div class="stat-grid">
    <div class="stat"><div class="v">${fmt0(tot.kcal)}</div><div class="l">kcal do plano / dia</div></div>
    <div class="stat"><div class="v">${fmt1(tot.prot)}&nbsp;g</div><div class="l">proteína / dia</div></div>
    <div class="stat"><div class="v">3,0 L</div><div class="l">água / dia</div></div>
    <div class="stat"><div class="v">R$ 350</div><div class="l">ticket / mês</div></div>
  </div>
  <h2>Plano da nutricionista</h2>
  <div class="card">${plan.meals.map((m,i) => `<div class="meal">
    <h3>${m.time} · ${esc(m.name)} ${d.meals.includes(i) ? '· ✓ feito' : ''}</h3>
    ${m.items.map(it => `<div class="food-line"><span>${esc(it.food)}</span><strong class="food-qty">${it.grams}&nbsp;g</strong></div>`).join('')}
    <span class="muted small">${mealTotalsLine(m.items)}</span>
    ${(m.subs || []).length ? `<div class="subs"><span class="subs-tag">Troca possível</span>
      ${m.subs.map(sb => `<div class="food-line sub"><span>${esc(sb.food)}${sb.replaces ? ' <span class="muted">(no lugar de ' + esc(sb.replaces) + ')</span>' : ''}</span><strong class="food-qty">${sb.grams}&nbsp;g</strong></div>`).join('')}
    </div>` : ''}
  </div>`).join('')}
    <p class="muted small">Valores nutricionais de referência (base brasileira tipo TACO/IBGE). Sem álcool; 2 dias do lixo por mês.</p></div>
  <h2>Lista de compras do ticket</h2>
  <div class="card">
    ${SHOPPING.map((item,i) => `<div class="check-row ${S.shopping[i]?'done':''}">
      <button class="check-btn ${S.shopping[i]?'done':''}" data-shop="${i}" aria-pressed="${!!S.shopping[i]}" aria-label="Marcar item">${icon('check')}</button>
      <div class="grow">${item}</div></div>`).join('')}
    <button class="btn secondary" id="shop-reset" style="margin-top:12px">Desmarcar tudo</button>
  </div>`;
  $$('[data-shop]').forEach(b => b.onclick = () => { const i = b.dataset.shop; S.shopping[i] = !S.shopping[i]; save(); render(); });
  $('#shop-reset').onclick = () => { S.shopping = {}; save(); render(); };
}

/* ---------- Progresso / insígnias ---------- */
function viewProgresso(el){
  const unlocked = BADGES.filter(b => S.badges[b[0]]).length;
  const last = S.weightLog[S.weightLog.length - 1];
  const current = last ? last.kg : S.startWeight;
  const pts = S.weightLog.length > 1 ? S.weightLog : [{kg:S.startWeight},{kg:current}];
  const min = Math.min(...pts.map(p => p.kg)) - 1, max = Math.max(...pts.map(p => p.kg), S.goalWeight) + .5;
  const poly = pts.map((p,i) => `${40 + i*(420/Math.max(pts.length-1,1))},${170 - (p.kg-min)/(max-min)*140}`).join(' ');
  el.innerHTML = `<h1>Insígnias e progresso</h1>
  <div class="streak-row">${streakCard('gym','Academia')}${streakCard('creatine','Creatina')}${streakCard('water','Água 3 L+')}</div>
  <div class="card">
    <h3>Peso: ${String(current).replace('.',',')} kg → meta ${S.goalWeight} kg</h3>
    <svg class="chart" viewBox="0 0 500 200" role="img" aria-label="Gráfico de peso">
      <polyline points="${poly}" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map((p,i) => `<circle cx="${40 + i*(420/Math.max(pts.length-1,1))}" cy="${170 - (p.kg-min)/(max-min)*140}" r="7" fill="var(--accent)"/>`).join('')}
    </svg>
    <form id="weight-form" style="display:flex;gap:8px">
      <input id="weight-input" inputmode="decimal" placeholder="Peso de hoje (kg)" style="flex:1;padding:12px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)">
      <button class="btn small-btn" type="submit">Registrar</button></form>
    <p class="muted small">Treinos finalizados: ${S.workoutsTotal} · recordes de carga: ${S.prCount} · fotos registradas: ${S.photos}</p>
  </div>
  <h2>${unlocked} de ${BADGES.length} insígnias</h2>
  <div class="badge-grid">${BADGES.map(([id,name,desc,ic]) => `
    <button type="button" class="badge ${S.badges[id] ? 'unlocked' : 'locked'}" data-badge="${id}"
      aria-label="Insígnia ${name}, ${S.badges[id] ? 'desbloqueada' : 'bloqueada'}. Ver detalhes">
      <span class="medal">${icon(ic)}</span><span class="b-name">${name}</span>
      <span class="b-desc">${S.badges[id] ? 'Desbloqueada · toque para ver' : desc}</span></button>`).join('')}
  </div>
  <p class="muted small">Insígnia desbloqueada nunca se perde, mesmo se a ofensiva quebrar.</p>`;
  $('#weight-form').onsubmit = e => {
    e.preventDefault();
    const kg = parseFloat($('#weight-input').value.replace(',', '.'));
    if (!(kg > 30 && kg < 300)) return toast('Informe um peso válido.');
    S.weightLog.push({date: todayKey(), kg});
    if (kg >= S.startWeight + 1) unlock('weight-1');
    if (kg >= S.startWeight + 4) unlock('weight-4');
    if (kg >= S.goalWeight) unlock('weight-goal');
    save(); render(); toast('Peso registrado: ' + kg + ' kg.');
  };
  $$('[data-badge]').forEach(b => b.onclick = () => showBadgePopup(b.dataset.badge));
}

/* ---------- Mente ---------- */
const EMOTIONS = [
  {id:'feliz',  label:'Feliz',  value:4},
  {id:'triste', label:'Triste', value:2},
  {id:'alegre', label:'Alegre', value:5},
  {id:'normal', label:'Normal', value:3}
];
function faceIcon(id){
  const mouth = {
    feliz:'<path d="M8.5 14.5c1 1.6 2.2 2.4 3.5 2.4s2.5-.8 3.5-2.4"/>',
    alegre:'<path d="M8 14c.8 2.4 2.2 3.6 4 3.6s3.2-1.2 4-3.6z" fill="currentColor" stroke="none"/>',
    triste:'<path d="M8.5 17c1-1.6 2.2-2.4 3.5-2.4s2.5.8 3.5 2.4"/>',
    normal:'<path d="M9 15.5h6"/>'
  }[id];
  const brows = id === 'triste'
    ? '<path d="M7 7.8 10 6.8M17 7.8 14 6.8"/>' : '';
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.2"/>${brows}
    <circle cx="8.6" cy="10.2" r=".4" fill="currentColor"/><circle cx="15.4" cy="10.2" r=".4" fill="currentColor"/>
    ${mouth}</svg>`;
}
const EMOTION_FX = {
  triste:{tag:'ESTAMOS COM VOCÊ', phrases:[
    'Dia pesado também faz parte do caminho. Você não precisa carregar tudo sozinho agora.',
    'Respira. Um passo pequeno já é movimento, mesmo nos dias difíceis.',
    'Seu valor não depende do dia de hoje. Cuida de você com a mesma paciência que teria com um amigo.']},
  feliz:{tag:'QUE BOM TE VER ASSIM', phrases:[
    'Esse ânimo é combustível. Guarda essa sensação para os dias em que ela faltar.',
    'Você está colhendo o que plantou. Segue nesse ritmo, um dia de cada vez.']},
  alegre:{tag:'ENERGIA LÁ EM CIMA', phrases:[
    'Aproveita essa energia e canaliza para o treino de hoje. Vai ser grande.',
    'Alegria também é progresso. Celebra e segue construindo.']},
  normal:{tag:'EQUILÍBRIO TAMBÉM CONTA', phrases:[
    'Dia normal, cabeça no lugar. Constância é feita de dias assim.',
    'Nem todo dia precisa ser intenso. Estar presente já mantém a jornada viva.']}
};
function showEmotionFx(id){
  const fx = EMOTION_FX[id]; if (!fx) return;
  document.getElementById('emotion-fx')?.remove();
  const phrase = fx.phrases[S.mindCheckins % fx.phrases.length];
  let deco = '';
  if (id === 'feliz' || id === 'alegre') {
    deco = Array.from({length:26}, (_,i) =>
      `<span class="emotion-confetti" style="left:${(i*37)%100}%;background:${['var(--accent)','#f6c453','#f3b7c6','#ffffff'][i%4]};animation-delay:${(i%9)*.12}s;animation-duration:${2.2+(i%5)*.35}s"></span>`).join('');
  } else if (id === 'triste') {
    deco = '<span class="emotion-hug"></span><span class="emotion-hug delay"></span>';
  } else {
    deco = '<span class="emotion-ring"></span><span class="emotion-ring delay"></span><span class="emotion-ring delay2"></span>';
  }
  const pop = document.createElement('div');
  pop.className = 'emotion-fx ' + id; pop.id = 'emotion-fx';
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-label', 'Check-in emocional registrado');
  pop.innerHTML = `${deco}<div class="emotion-fx-card">
    <div class="emotion-fx-face">${faceIcon(id)}</div>
    <div class="badge-popup-tag">${fx.tag}</div>
    <p class="emotion-fx-phrase">${phrase}</p>
    ${id === 'triste' ? '<button class="btn" id="emotion-breathe">Respirar 1 minuto</button>' : ''}
    <button class="btn ${id === 'triste' ? 'ghost' : ''}" id="emotion-close">${id === 'triste' ? 'Agora não' : 'Boa, seguir'}</button>
  </div>`;
  document.body.appendChild(pop);
  if (navigator.vibrate) navigator.vibrate(id === 'triste' ? [50] : [40,30,40]);
  const close = () => { pop.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  pop.addEventListener('click', e => { if (e.target === pop) close(); });
  pop.querySelector('#emotion-close').onclick = close;
  const breathe = pop.querySelector('#emotion-breathe');
  if (breathe) breathe.onclick = () => {
    close();
    const btn = $('#breath-btn');
    if (btn) { btn.scrollIntoView({behavior:'smooth', block:'center'}); setTimeout(() => btn.click(), 450); }
  };
  pop.querySelector('#emotion-close').focus();
}
function viewMente(el){
  const d = day();
  el.innerHTML = `<h1>Mente</h1>
  <p class="muted">Apoio emocional da jornada: motivação, ansiedade, autoestima e disciplina sem culpa. Não substitui acompanhamento profissional.</p>
  <div class="card"><h3>Como você está hoje?</h3>
    <div class="emotion-row">${EMOTIONS.map(e => `
      <button type="button" class="emotion ${d.mood===e.value?'on':''}" data-mood="${e.value}" data-emotion="${e.id}"
        aria-label="Estou ${e.label.toLowerCase()}" aria-pressed="${d.mood===e.value}">
        <span class="emotion-face">${faceIcon(e.id)}</span><span class="emotion-name">${e.label}</span>
      </button>`).join('')}</div>
    <p class="muted small" id="mind-checkins">Check-ins registrados: ${S.mindCheckins}</p></div>
  <div class="card" style="text-align:center"><h3>Respiração guiada · 1 minuto</h3>
    <p class="muted small">Inspire 4s, segure 4s, solte 6s. Um minuto só seu.</p>
    <div class="breath" id="breath">Respire</div>
    <div class="breath-count" id="breath-count" aria-live="polite">1:00</div>
    <div class="breath-progress" aria-hidden="true"><i id="breath-bar"></i></div>
    <button class="btn secondary" id="breath-btn">Começar</button></div>
  <div class="card"><h3>Se precisar de ajuda agora</h3>
    <p class="muted">CVV 188 (24h, gratuito) · SAMU 192 · Emergência 190.</p></div>`;
  $$('[data-mood]').forEach(b => b.onclick = () => {
    if (!d.mood) { S.mindCheckins++; if (S.mindCheckins >= 7) unlock('mind-7'); }
    d.mood = +b.dataset.mood; save();
    $$('[data-mood]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const cc = $('#mind-checkins'); if (cc) cc.textContent = 'Check-ins registrados: ' + S.mindCheckins;
    showEmotionFx(b.dataset.emotion);
  });
  const BREATH_PHRASES = [
    'Seu corpo ouviu. Agora vai com calma: um passo de cada vez já muda o dia.',
    'Você não precisa resolver tudo agora. Respira, escolhe o próximo passo e segue.',
    'A pressa diminuiu um pouco. Leva essa calma com você para o resto do dia.',
    'Você acabou de cuidar de você por um minuto. Isso conta, e conta muito.',
    'Nem tudo precisa estar pronto hoje. Você está no caminho, e isso já é movimento.',
    'As coisas podem ficar mais leves daqui para frente. Começa por este momento.'
  ];
  let breathTimer = null;
  const stopBreathing = (reset = true) => {
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
    const b = $('#breath'), count = $('#breath-count'), bar = $('#breath-bar'), btn = $('#breath-btn');
    if (reset && b) {
      b.textContent = 'Respire'; b.classList.remove('in'); b.style.transitionDuration = '1s';
      if (count) count.textContent = '1:00';
      if (bar) bar.style.width = '0%';
      if (btn) btn.textContent = 'Começar';
    }
  };
  const showBreathPopup = () => {
    if (!document.body.contains(el)) return;
    const phrase = BREATH_PHRASES[Math.floor(Math.random() * BREATH_PHRASES.length)];
    const particles = Array.from({length:22}, (_,i) => {
      const left = 6 + (i * 41) % 88, size = 4 + (i % 4) * 2, delay = (i % 7) * .28, dur = 3.4 + (i % 5) * .55;
      return `<span class="breath-particle" style="left:${left}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${dur}s"></span>`;
    }).join('');
    const pop = document.createElement('div');
    pop.className = 'breath-popup'; pop.id = 'breath-popup';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', 'Respiração concluída');
    pop.innerHTML = `${particles}<div class="breath-popup-card">
      <div class="breath-orb">${icon('heart')}</div>
      <div class="breath-popup-tag">1 MINUTO PARA VOCÊ</div>
      <p class="breath-popup-phrase">${phrase}</p>
      <button class="btn" id="breath-popup-close">Fechar</button>
      <button class="btn ghost" id="breath-popup-again">Respirar de novo</button>
    </div>`;
    document.body.appendChild(pop);
    if (navigator.vibrate) navigator.vibrate([60,40,60]);
    const close = () => pop.remove();
    $('#breath-popup-close').onclick = close;
    $('#breath-popup-again').onclick = () => { close(); startBreathing(); };
    pop.onclick = e => { if (e.target === pop) close(); };
    $('#breath-popup-close').focus();
  };
  const startBreathing = () => {
    const b = $('#breath'), count = $('#breath-count'), bar = $('#breath-bar'), btn = $('#breath-btn');
    if (!b || breathTimer) return;
    // 4 ciclos de 4·4·6 (56s) + 4s de fechamento livre = 60s exatos.
    const phases = [];
    for (let i = 0; i < 4; i++) phases.push(['Inspire',4,'in'],['Segure',4,'in'],['Solte',6,'out']);
    phases.push(['Respire livre',4,'out']);
    const total = 60, started = Date.now();
    let phaseIdx = -1;
    btn.textContent = 'Parar';
    const tick = () => {
      if (!document.body.contains(b)) { stopBreathing(false); return; }
      const elapsed = (Date.now() - started) / 1000;
      const remaining = Math.max(0, Math.ceil(total - elapsed));
      count.textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2,'0');
      bar.style.width = Math.min(100, elapsed / total * 100) + '%';
      if (elapsed >= total) {
        stopBreathing();
        showBreathPopup();
        return;
      }
      let acc = 0, idx = 0;
      while (idx < phases.length - 1 && elapsed >= acc + phases[idx][1]) { acc += phases[idx][1]; idx++; }
      if (idx !== phaseIdx) {
        phaseIdx = idx;
        const [label, dur, mode] = phases[idx];
        b.textContent = label;
        b.style.transitionDuration = dur + 's';
        b.classList.toggle('in', mode === 'in');
      }
    };
    tick();
    breathTimer = setInterval(tick, 100);
  };
  $('#breath-btn').onclick = () => { if (breathTimer) stopBreathing(); else startBreathing(); };
}

/* ---------- Painéis profissionais ---------- */
let foodSearch = '', selectedFood = null, foodGrams = 100, foodMealIdx = 2, foodReplaces = '';
const normText = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function foodDetailHtml(f, grams){
  const n = foodNutrients(f, grams);
  const cell = (label, val, unit) => `<div class="nutri-cell"><span>${label}</span><strong>${val == null ? '—' : fmt1(val) + ' ' + unit}</strong></div>`;
  return `<div class="food-detail">
    <h3>${esc(f[0])}</h3>
    <span class="muted small">${esc(f[1])} · valores de referência por ${grams} g (base tipo TACO/IBGE)</span>
    <div class="nutri-grid">
      ${cell('Calorias', n.kcal, 'kcal')}${cell('Proteína', n.prot, 'g')}
      ${cell('Carboidrato', n.carb, 'g')}${cell('Gordura', n.fat, 'g')}
      ${cell('Fibra', n.fiber, 'g')}${cell('Sódio', n.sodium, 'mg')}
      ${cell('Potássio', n.potassium, 'mg')}${cell('Cálcio', n.calcium, 'mg')}
      ${cell('Ferro', n.iron, 'mg')}${cell('Vitamina C', n.vitC, 'mg')}
    </div>
  </div>`;
}
function nutriFoodBankHtml(){
  const plan = nutriPlan(), tot = dayTotals();
  const q = normText(foodSearch.trim());
  const results = (q
    ? FOODS.filter(f => normText(f[0]).includes(q) || normText(f[1]).includes(q))
    : FOODS).slice(0, 14);
  const meal = plan.meals[foodMealIdx] || plan.meals[0];
  return `
  <h2>Banco de alimentos</h2>
  <div class="card">
    <div class="field"><label for="food-q">Buscar alimento (${FOODS.length} na base brasileira)</label>
      <input id="food-q" type="search" placeholder="Ex.: frango, feijão, banana, aveia" value="${esc(foodSearch)}"></div>
    <div class="food-results">
      ${results.length ? results.map(f => `<button type="button" class="food-result ${selectedFood === f[0] ? 'on' : ''}" data-food="${esc(f[0])}">
        <span>${esc(f[0])}<small>${esc(f[1])}</small></span>
        <strong>${fmt0(f[2])}&nbsp;kcal<small>P&nbsp;${fmt1(f[3])}&nbsp;g&nbsp;/100&nbsp;g</small></strong>
      </button>`).join('') : '<p class="muted small">Nenhum alimento encontrado. Tente outro nome.</p>'}
    </div>
    ${selectedFood && foodByName(selectedFood) ? `
    ${foodDetailHtml(foodByName(selectedFood), foodGrams)}
    <div class="food-add-grid">
      <div class="field"><label for="food-grams">Quantidade (g)</label>
        <input id="food-grams" type="number" min="1" max="2000" step="5" value="${foodGrams}"></div>
      <div class="field"><label for="food-meal">Refeição</label>
        <select id="food-meal">${plan.meals.map((m,i) =>
          `<option value="${i}" ${i === foodMealIdx ? 'selected' : ''}>${m.time} · ${esc(m.name)}</option>`).join('')}</select></div>
    </div>
    <div class="field"><label for="food-replaces">Na substituição, troca por qual item? (opcional)</label>
      <select id="food-replaces"><option value="">Sem item específico</option>
      ${meal.items.map(it => `<option value="${esc(it.food)}" ${foodReplaces === it.food ? 'selected' : ''}>${esc(it.food)} (${it.grams} g)</option>`).join('')}
      </select></div>
    <div class="food-actions">
      <button class="btn" id="food-add" type="button">Adicionar à refeição</button>
      <button class="btn secondary" id="food-add-sub" type="button">Adicionar como substituição</button>
    </div>` : '<p class="muted small">Toque em um alimento para ver macros e micronutrientes e adicionar ao plano.</p>'}
  </div>
  <h2>Plano do paciente · ${fmt0(tot.kcal)} kcal/dia</h2>
  <p class="muted small">Proteína&nbsp;${fmt1(tot.prot)}&nbsp;g · carboidrato&nbsp;${fmt1(tot.carb)}&nbsp;g · gordura&nbsp;${fmt1(tot.fat)}&nbsp;g · fibra&nbsp;${fmt1(tot.fiber)}&nbsp;g. O paciente vê este plano, com as trocas, na aba Dieta.</p>
  ${plan.meals.map((m,mi) => `<div class="card meal-edit">
    <h3>${m.time} · ${esc(m.name)}</h3>
    <span class="muted small">${mealTotalsLine(m.items)}</span>
    ${m.items.map((it,ii) => `<div class="food-line">
      <span>${esc(it.food)}</span>
      <span class="food-line-actions"><strong class="food-qty">${it.grams}&nbsp;g</strong>
      <button type="button" class="mini-x" data-remove-item="${mi}:${ii}" aria-label="Remover ${esc(it.food)}">×</button></span>
    </div>`).join('') || '<p class="muted small">Sem itens ainda.</p>'}
    ${(m.subs || []).length ? `<div class="subs"><span class="subs-tag">Substituições</span>
      ${m.subs.map((sb,si) => `<div class="food-line sub">
        <span>${esc(sb.food)}${sb.replaces ? ' <span class="muted">(no lugar de ' + esc(sb.replaces) + ')</span>' : ''}</span>
        <span class="food-line-actions"><strong class="food-qty">${sb.grams}&nbsp;g</strong>
        <button type="button" class="mini-x" data-remove-sub="${mi}:${si}" aria-label="Remover substituição ${esc(sb.food)}">×</button></span>
      </div>`).join('')}</div>` : ''}
  </div>`).join('')}`;
}
function bindNutriFoodBank(){
  const q = $('#food-q'); if (!q) return;
  q.oninput = () => {
    foodSearch = q.value;
    const pos = q.selectionStart;
    render();
    const nq = $('#food-q');
    if (nq) { nq.focus(); nq.setSelectionRange(pos, pos); }
  };
  $$('[data-food]').forEach(b => b.onclick = () => { selectedFood = b.dataset.food; render(); });
  const grams = $('#food-grams');
  if (grams) grams.onchange = () => { foodGrams = Math.max(1, Math.min(2000, +grams.value || 100)); render(); };
  const mealSel = $('#food-meal');
  if (mealSel) mealSel.onchange = () => { foodMealIdx = +mealSel.value; foodReplaces = ''; render(); };
  const repSel = $('#food-replaces');
  if (repSel) repSel.onchange = () => { foodReplaces = repSel.value; };
  const add = asSub => {
    if (!selectedFood) return;
    const g = Math.max(1, Math.min(2000, +($('#food-grams').value) || foodGrams || 100));
    foodGrams = g;
    const meal = nutriPlan().meals[foodMealIdx];
    if (asSub) {
      meal.subs = meal.subs || [];
      meal.subs.push({ food: selectedFood, grams: g, replaces: $('#food-replaces').value || '' });
      toast('Substituição adicionada em ' + meal.name + '.');
    } else {
      meal.items.push({ food: selectedFood, grams: g });
      toast(selectedFood + ' adicionado em ' + meal.name + '.');
    }
    save(); render();
  };
  const addBtn = $('#food-add'); if (addBtn) addBtn.onclick = () => add(false);
  const subBtn = $('#food-add-sub'); if (subBtn) subBtn.onclick = () => add(true);
  $$('[data-remove-item]').forEach(b => b.onclick = () => {
    const [mi,ii] = b.dataset.removeItem.split(':').map(Number);
    nutriPlan().meals[mi].items.splice(ii, 1); save(); render();
  });
  $$('[data-remove-sub]').forEach(b => b.onclick = () => {
    const [mi,si] = b.dataset.removeSub.split(':').map(Number);
    nutriPlan().meals[mi].subs.splice(si, 1); save(); render();
  });
}
function viewPainel(el){
  const nutri = S.user.profile === 'nutricionista';
  const people = nutri ? DEMO_PATIENTS : DEMO_STUDENTS;
  el.innerHTML = `<h1>${nutri ? 'Painel da nutricionista' : 'Painel do personal'}</h1>
  <p class="muted">${nutri
    ? 'Pacientes, plano alimentar, peso, fotos e adesão em um só lugar.'
    : 'Alunos, treino da semana, cargas, recordes e frequência em um só lugar.'}
    Abaixo, dados fictícios de demonstração.</p>
  <div class="stat-grid">
    <div class="stat"><div class="v">${people.length}</div><div class="l">${nutri ? 'pacientes demo' : 'alunos demo'}</div></div>
    <div class="stat"><div class="v">150</div><div class="l">vagas da primeira leva</div></div>
    <div class="stat"><div class="v">${nutri ? Math.round(people.reduce((a,p)=>a+p.adherence,0)/people.length) + '%' : '14'}</div>
      <div class="l">${nutri ? 'adesão média' : 'treinos na semana'}</div></div>
    <div class="stat"><div class="v">${Math.max(...people.map(p=>p.streak))}</div><div class="l">maior ofensiva ativa</div></div>
  </div>
  <h2>${nutri ? 'Pacientes' : 'Alunos'}</h2>
  <div class="card">${people.map(p => `
    <div class="person-row"><span class="avatar">${p.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>
      <div class="grow"><h3>${p.name}</h3>
      <span class="muted small">${p.goal} · ${nutri ? p.weight : p.freq + ' · recorde ' + p.pr} · ofensiva ${p.streak}</span>
      ${nutri ? `<div class="mini-bar"><i style="width:${p.adherence}%"></i></div>
      <span class="muted small">Adesão ${p.adherence}%</span>` : ''}
      <div class="muted small">${p.note}</div></div></div>`).join('')}
  </div>
  ${nutri ? nutriFoodBankHtml() : `
  <h2>Treino da semana padrão</h2>
  <div class="card">
    ${Object.entries(WORKOUTS).map(([name,w]) => `<div class="meal"><h3>${name}</h3>
      <p style="margin:2px 0">${w.focus}</p><span class="muted small">${w.ex.map(id=>EX[id][0]).join(' · ')}</span></div>`).join('')}
  </div>`}
  <div class="card">
    <div class="field"><label for="plan-note">Anotações do profissional (salva neste aparelho)</label>
    <textarea id="plan-note" rows="3" placeholder="Ajustes, observações, próximos passos...">${esc(nutri ? S.planNutri : S.planPersonal)}</textarea></div>
    <button class="btn" id="plan-save">Salvar anotações</button>
  </div>
  <div class="card"><h3>Próxima etapa: banco de dados</h3>
    <p class="muted">Hoje o sistema roda com dados locais de demonstração. Com o Supabase, cada ${nutri ? 'paciente' : 'aluno'} real entra com o CPF cadastrado dele, você acompanha os registros em tempo real e ele vê só o próprio portal.</p></div>`;
  if (nutri) bindNutriFoodBank();
  $('#plan-save').onclick = () => {
    if (nutri) S.planNutri = $('#plan-note').value; else S.planPersonal = $('#plan-note').value;
    save(); toast('Anotações salvas neste aparelho.');
  };
}

/* Links de demonstração: ?demo=paciente|nutricionista|personal&tab=hoje|treino|dieta|progresso|mente|painel&theme=nutri|personal */
(function demoLink(){
  const q = new URLSearchParams(location.search);
  const demo = q.get('demo');
  if (demo && ['paciente','nutricionista','personal'].includes(demo)) {
    S.user = { name:'Alexsander Demo', email:'demo@fitclub.local', profile:demo,
      cpf: demo === 'nutricionista' ? '98765432100' : demo === 'personal' ? '11122233396' : '12345678909' };
    S.theme = q.get('theme') || (demo === 'nutricionista' ? 'nutri' : 'personal');
    S.tab = q.get('tab') || (demo === 'paciente' ? 'hoje' : 'painel');
    save();
  }
})();
render();

/* Pegada de app: toque duplo não dá zoom. touch-action:manipulation (CSS)
   resolve na maioria dos navegadores; aqui vai o reforço para iOS antigo,
   sem bloquear rolagem nem toques rápidos em botões diferentes. */
document.addEventListener('dblclick', e => e.preventDefault(), { passive:false });
let lastTouchEnd = 0, lastTouchTarget = null;
document.addEventListener('touchend', e => {
  const now = Date.now();
  const t = e.target;
  const isField = t.closest && t.closest('input,textarea,select');
  if (!isField && now - lastTouchEnd < 320 && t === lastTouchTarget) e.preventDefault();
  lastTouchEnd = now; lastTouchTarget = t;
}, { passive:false });
