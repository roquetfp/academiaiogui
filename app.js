const WORKOUTS_PADRAO={"A":{"day":"Terça","weekday":2,"grupo":"musculacao","bloqueadoFase0":false,"ex":[{"id":"legpress","name":"Leg press 45°","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Rampa inclinada, pés na largura dos ombros. <b>Desça só até antes de sentir a bacia começar a girar para trás.</b> Não é preciso trazer os joelhos perto do peito. Sempre bilateral."},{"id":"flexora","name":"Cadeira flexora","target":"12-15","rest":90,"kind":"strength","range":[12,15],"tip":"Sentado, rolo atrás das panturrilhas, costas totalmente apoiadas. Sem deslocar o quadril para buscar mais amplitude.<br><b>Você está em 12 repetições com 50 kg: a faixa é 12-15. Ganhe as repetições antes de subir a carga.</b>"},{"id":"chest","name":"Supino na máquina","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Manoplas na altura do meio do peito. Costas no encosto; <b>não arqueie a lombar para completar a repetição</b>. Volta controlada."},{"id":"remada","name":"Remada com apoio no peito","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Peito apoiado. Não retire o peito do apoio nem balance o tronco para puxar mais peso."},{"id":"lateral","name":"Elevação lateral sentado","target":"12-15","rest":60,"kind":"strength","range":[12,15],"tip":"Banco com encosto e halteres leves. Suba até a linha dos ombros sem inclinar o tronco.<br><b>Faixa 12-15: ganhe repetições com 7 kg antes de pegar o halter de 8.</b>"},{"id":"panturrilha","name":"Panturrilha sentado","target":"15-20","rest":60,"kind":"strength","range":[15,20],"tip":"Movimento controlado, pausa de 1s embaixo e 1s em cima.<br><b>Atenção: você tem feito 12 repetições, mas a faixa aqui é 15-20. Mantenha 25 kg e suba para 15 antes de pensar em carga.</b>"},{"id":"ponte","name":"Ponte unilateral","target":"8-10/lado · 2s no topo","rest":60,"kind":"bird","range":[8,10],"tip":"Deitado de costas, suba o quadril até a linha reta do joelho ao ombro. Com o quadril no alto, <b>estenda uma perna, deixando o joelho reto</b>, segure 2s, recolha e troque.<br><b>O critério não é conforto, é a bacia.</b> Ela não pode cair nem rodar quando a perna estende — imagine uma bandeja de água apoiada nela que não pode derramar. Se a bacia desabar antes da última repetição, termine a série com o joelho dobrado em vez de estendido.<br>Três níveis, do mais fácil ao mais difícil: ponte com os dois pés no chão; ponte levantando o joelho dobrado; ponte estendendo a perna. <b>Suba de nível quando a bacia ficar parada, não quando ficar fácil.</b><br>Não arqueie a lombar para ganhar altura: o topo é a linha reta. Se a posterior da coxa de apoio começar a travar, aproxime o pé do glúteo e empurre com o glúteo, não com o calcanhar."},{"id":"farmer","name":"Farmer hold","target":"3 séries × 45-60s · halter em cada mão","rest":90,"kind":"pallof","range":[45,60],"tip":"Um halter pesado em cada mão, em pé, braços ao lado do corpo. Só segure, parado, pelo tempo marcado.<br><b>Ombros para trás e para baixo, costelas encaixadas, sem inclinar para nenhum lado.</b> O corpo fica na vertical como se não houvesse peso.<br><b>É o ensaio do carregamento, com a dose sob seu controle.</b> Os extensores da lombar seguram o tronco ereto exatamente como quando você carrega equipamento — só que aqui você escolhe o peso e o tempo.<br>Comece com o halter que você aguenta 45s com postura limpa e suba só quando fizer 60s nas três séries. Se a lombar ficar dolorida no dia seguinte, reduza o peso: a dose passou.<br>Respire normalmente. Registre o peso de <b>um</b> halter no campo de carga.<br>Quando as duas pranchas chegarem a 40s, isto vira caminhada carregada e depois suitcase carry, com peso de um lado só."}]},"B":{"day":"Quinta","weekday":4,"grupo":"musculacao","bloqueadoFase0":true,"ex":[{"id":"flexora","name":"Cadeira flexora","target":"12-15","rest":90,"kind":"strength","range":[12,15],"tip":"Costas apoiadas. Não use o tronco para ajudar.<br><b>Faixa 12-15: ganhe repetições antes de subir carga.</b>"},{"id":"extensora","name":"Cadeira extensora","target":"12-15","rest":90,"kind":"strength","range":[12,15],"tip":"Costas no encosto e quadril estável durante toda a série.<br><b>Faixa 12-15: ganhe repetições antes de subir carga.</b>"},{"id":"pulldown","name":"Puxada frontal","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Puxe até a clavícula <b>sem inclinar nem balançar o tronco</b>. Nunca atrás da nuca.<br><b>Parada em 40 kg desde outubro, sempre com 12 repetições fáceis. Suba para 45 kg.</b>"},{"id":"desenv","name":"Desenvolvimento na máquina","target":"10-12","rest":90,"kind":"strength","range":[10,12],"tip":"Encosto alto. Se precisar arquear a lombar para empurrar, reduza a carga.<br><b>12 repetições fáceis com 30 kg: suba para 35.</b>"},{"id":"rosca","name":"Rosca direta sentado","target":"10-12","rest":60,"kind":"strength","range":[10,12],"tip":"Banco com encosto, cotovelos junto ao tronco e sem impulso das costas.<br><b>Parada em 7 kg desde o começo. Suba para 8.</b>"},{"id":"abdutora","name":"Cadeira abdutora","target":"12-15","rest":60,"kind":"strength","range":[12,15],"tip":"Empurre os apoios para fora. Não force amplitude final se a pelve começar a se mover.<br><b>Faixa 12-15: ganhe repetições antes de subir carga.</b>"},{"id":"hiperext","name":"Hiperextensão lombar","target":"10-15 · peso do corpo","rest":90,"kind":"strength","range":[10,15],"tip":"Banco de hiperextensão. <b>A almofada fica abaixo da crista ilíaca, deixando a dobra do quadril livre</b> — se ela subir para a barriga, todo o movimento sai da coluna.<br><b>Suba só até a linha reta do corpo, nunca acima.</b> Passar da linha é onde a compressão nas facetas e no disco posterior dispara.<br>2s para descer, 2s para subir. Nunca caia no fundo e use o repique.<br>Só peso do corpo. Anilha no peito apenas depois que a prancha lateral chegar a 40s limpos. Deixe o campo de carga em branco."}]},"C":{"day":"Sábado","weekday":6,"grupo":"musculacao","bloqueadoFase0":false,"ex":[{"id":"hipthrust","name":"Elevação pélvica (hip thrust)","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"<b>Subiu → alinhou → contraiu os glúteos → parou.</b> Não ganhe altura arqueando a lombar.<br><b>12 repetições fáceis com 40 kg: suba para 45.</b>"},{"id":"legpress","name":"Leg press 45°","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Mesma técnica da terça. Pare antes de a pelve começar a girar para trás.<br><b>12 repetições fáceis com 65 kg: suba para 70.</b>"},{"id":"peck","name":"Peck deck","target":"10-12","rest":90,"kind":"strength","range":[10,12],"tip":"Costas apoiadas, cotovelos levemente flexionados e sem impulso do tronco.<br><b>12 repetições fáceis com 50 kg: suba para 55.</b>"},{"id":"pulldownN","name":"Puxada pegada neutra","target":"10-12","rest":120,"kind":"strength","range":[10,12],"tip":"Tronco quase vertical e estável. Não transforme a puxada em extensão do tronco.<br><b>12 repetições fáceis com 50 kg: suba para 55.</b>"},{"id":"triceps","name":"Tríceps na polia com corda","target":"10-12","rest":60,"kind":"strength","range":[10,12],"tip":"Fique ereto. Se precisar inclinar o tronco para terminar, a série acabou."},{"id":"martelo","name":"Rosca martelo","target":"10-12","rest":60,"kind":"strength","range":[10,12],"tip":"Banco com encosto, palmas uma para a outra e cotovelos próximos ao corpo.<br><b>Parada em 8 kg desde setembro. Suba para 10.</b>"},{"id":"pallof","name":"Pallof hold","target":"15-20s/lado","rest":45,"kind":"pallof","range":[15,20],"tip":"Carga muito leve. <b>Apenas impeça o corpo de girar.</b> Único exercício de core que fica nos treinos de academia: ele não é do Big 3 e treina anti-rotação em pé, com carga.<br>Já está em 20s: o próximo passo é o Pallof press, mesma carga, estendendo e recolhendo os braços."},{"id":"farmer","name":"Farmer hold","target":"3 séries × 45-60s · halter em cada mão","rest":90,"kind":"pallof","range":[45,60],"tip":"Um halter pesado em cada mão, em pé, braços ao lado do corpo. Só segure, parado, pelo tempo marcado.<br><b>Ombros para trás e para baixo, costelas encaixadas, sem inclinar para nenhum lado.</b> O corpo fica na vertical como se não houvesse peso.<br><b>É o ensaio do carregamento, com a dose sob seu controle.</b> Os extensores da lombar seguram o tronco ereto exatamente como quando você carrega equipamento — só que aqui você escolhe o peso e o tempo.<br>Comece com o halter que você aguenta 45s com postura limpa e suba só quando fizer 60s nas três séries. Se a lombar ficar dolorida no dia seguinte, reduza o peso: a dose passou.<br>Respire normalmente. Registre o peso de <b>um</b> halter no campo de carga.<br>Quando as duas pranchas chegarem a 40s, isto vira caminhada carregada e depois suitcase carry, com peso de um lado só."}]},"D":{"day":"Segunda, quarta e sexta","weekday":1,"grupo":"coluna","bloqueadoFase0":false,"ex":[{"id":"catcamel","name":"Cat-camel","target":"6-8 ciclos · aquecimento","rest":15,"kind":"curl","range":[6,8],"tip":"Quatro apoios. Alterne devagar entre arredondar as costas para cima e deixá-las ceder para baixo.<br><b>A intenção é movimento, não alongamento.</b> Não force o fim do arco — você está reduzindo a viscosidade do tecido, não ganhando amplitude.<br>Registre só os ciclos; deixe o campo de segundos em branco."},{"id":"curlup","name":"McGill curl-up","target":"8-6-4 · 8s cada","rest":45,"kind":"curl","range":[4,8],"tip":"Uma perna dobrada com o pé no chão, a outra esticada. <b>Mãos embaixo da lombar, palmas para baixo</b>, para preservar a curvatura — ela não pode achatar. Língua no céu da boca.<br>Suba cabeça, pescoço e ombros <b>como um bloco rígido</b>, poucos centímetros. Não é abdominal: o queixo não vai ao peito.<br>Pirâmide decrescente: 8, depois 6, depois 4 repetições de 8s. <b>Troque a perna dobrada entre as séries.</b><br>Se a mão embaixo das costas deixar de sentir pressão, a lombar achatou."},{"id":"pranchalat","name":"Prancha lateral","target":"20-40s/lado · meta 40s","rest":45,"kind":"plank","range":[20,40],"tip":"Cotovelo embaixo do ombro, antebraço perpendicular ao corpo, mão livre no ombro oposto. Comece com joelhos a 90°.<br>Linha reta do joelho ao ombro, glúteo apertado. <b>O tronco não roda: o peito aponta para a parede, não para o chão.</b><br><b>Meta 40s por lado — é o critério formal para abrir a próxima fase</b> (carregamentos e dobradiça de quadril). Suba 5s na primeira sustentação por semana.<br>Tempo com quadril caído não conta. Encerre firme em vez de chegar aos 40 desabado.<br>O app mostra 's/lado': registre o tempo de um lado."},{"id":"pranchafrontal","name":"Prancha frontal","target":"20-40s · meta 40s","rest":45,"kind":"plank","range":[20,40],"tip":"Antebraços no chão, cotovelos sob os ombros, corpo numa linha só. Glúteo e abdômen contraídos juntos. <b>O quadril não cede para baixo nem sobe em V.</b> Pescoço neutro, olhando um palmo à frente das mãos.<br><b>Meta 40s — o segundo critério da próxima fase, junto com a prancha lateral.</b> Teste quanto aguenta limpo e suba 5s por semana.<br>Aqui o tempo não é por lado: o app mostra 's/lado', mas registre o tempo total da sustentação."},{"id":"birddog","name":"Bird dog","target":"8-6-4/lado · 8s cada","rest":45,"kind":"bird","range":[4,8],"tip":"Quatro apoios, abdômen contraído de leve. Braço e perna opostos estendidos ao mesmo tempo.<br><b>A perna sobe só até a horizontal, nunca acima da linha do quadril.</b> Imagine um copo d'água na lombar que não pode derramar.<br><b>O quadril não roda:</b> as duas cristas ilíacas ficam paralelas ao chão do começo ao fim.<br>Sustente 8s. Ao voltar, varra o chão com a mão e o joelho sem encostar.<br>Pirâmide decrescente: 8, 6 e 4 repetições de cada lado. <b>Nunca aumente o tempo da sustentação — só o número de repetições.</b>"},{"id":"ywbrucos","name":"Y-W de bruços","target":"2×10-15 reps + 1 sustentação de 20-30s","rest":45,"kind":"curl","range":[10,15],"tip":"Deitado de bruços, testa apoiada ou olhando para o chão. Estenda os braços à frente formando um V, depois <b>puxe os cotovelos para junto das costelas</b>, como se guardasse as mãos nos bolsos de trás. Segure 2s e volte ao V.<br><b>O movimento é das escápulas, não dos braços.</b> Pense em descer e juntar as omoplatas.<br><b>O peito sobe muito pouco do chão — poucos centímetros.</b> Se o peito subir alto, vira superman e passa a ser extensão lombar sob o peso do tronco. As pernas ficam no chão o tempo todo.<br>Queixo recolhido, pescoço neutro: não olhe para a frente. 2s para abrir, 2s para puxar, sem impulso e sem peso nas mãos.<br><b>Terceira série diferente: fique parado na posição W por 20 a 30 segundos.</b> A dor no meio das costas ao tocar não é falta de força, é falta de resistência numa posição mantida — e é a sustentação longa que treina isso. Registre esse tempo no campo de segundos."},{"id":"agachparede","name":"Agachamento isométrico na parede","target":"4 séries × 120s","rest":120,"kind":"plank","range":[120,120],"tip":"Costas na parede, pés a uns 50 cm, joelhos perto de 90° e sobre os tornozelos. Fique parado 2 minutos. Quatro séries — <b>use o botão de adicionar série para a quarta</b>.<br><b>Respire normalmente, nunca prenda o ar.</b> Isométrico eleva a pressão arterial de forma aguda e prender a respiração multiplica o efeito.<br>Ajuste o ângulo do joelho, não o tempo: os últimos 30s de cada série devem ser difíceis mas sustentáveis.<br>Isto é tratamento de pressão arterial, não cardio: não gera prana no Sopro Firme.<br>O app mostra 's/lado': registre os 120s de cada série."}]}};
let WORKOUTS = JSON.parse(JSON.stringify(WORKOUTS_PADRAO));
const PHASES=[
{name:"Semanas 1-2",sets:2,reserve:"4-5 reps em reserva",note:"A na terça e C no sábado. Aprender aparelhos e amplitude.",weekly:2},
{name:"A partir da semana 3",sets:2,reserve:"3-4 reps em reserva",note:"B entra apenas se não houver piora dos sintomas e a recuperação estiver boa.",weekly:3},
{name:"Fase seguinte",sets:3,reserve:"2-3 reps em reserva",note:"Progressão de carga pelo critério de execução.",weekly:3}
]
const APP_VERSAO="2.9.18";
const STORAGE="iogui-v2";const OLD_STORAGE="treino-dados";
const MAX_BACKUP_BYTES=5*1024*1024;
const MAX_PROGRAM_BYTES=512*1024;
const MAX_HISTORY_ENTRIES=1000;
const MAX_HISTORY_ITEMS=100;
const MAX_SETS_PER_ITEM=8;
const MAX_CARDIO_ENTRIES=200;
const MAX_DIARIO_ENTRIES=2000;
const PRANA_META=60;
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const defaultData=()=>({version:2,profile:{name:"Roque",start:new Date().toISOString().slice(0,10)},phase:0,autoAdvance:true,history:[],cardio:[],diario:[],videos:{},inProgress:null,programa:{url:"",json:null,versao:"",atualizado:"",modo:"padrao"},som:{ativo:true}});
let data=defaultData(), installPrompt=null, timerId=null, autoAdvanceTimer=null;
let editorProgram=null, editorCtx=null, pendingDelete=null, pendingDateId=null;
let evoExerciseId=null, evoPeriod='12', evoSelectedWeek=null;
let calendarCursor=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let historyReviewOnly=false, appIniciado=false, sessaoEsquecidaIgnorada='';
function novoId(prefix='h'){try{return prefix+'-'+crypto.randomUUID()}catch(e){return prefix+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,9)}}
function garantirIdsHistorico(){let mudou=false;(data.history||[]).forEach(h=>{if(!h.id){h.id=novoId('treino');mudou=true}});return mudou}


function normalizarProgramaState(p){const raw=p||{},tinhaModo=!!raw.modo;const out=Object.assign(defaultData().programa,raw);if(!tinhaModo)out.modo=out.url?'remoto':(out.json?'local':'padrao');return out}
function load(){try{const raw=localStorage.getItem(STORAGE);if(raw){data=sanitizarEstado(JSON.parse(raw));data.programa=normalizarProgramaState(data.programa);garantirIdsHistorico();save();return}const old=localStorage.getItem(OLD_STORAGE);if(old){const o=JSON.parse(old),m=defaultData();m.phase=Math.max(0,Math.min(2,o.fase||0));m.history=(o.historico||[]).map(s=>({id:novoId('treino'),workout:s.treino,iso:s.iso,phase:m.phase,weeklyGoal:(PHASES[m.phase]||PHASES[0]).weekly,items:(s.itens||[]).map(it=>({id:it.id,name:it.nome,summary:it.resumo,sets:[]}))}));m.videos=o.videos||{};data=sanitizarEstado(m);save()}}catch(e){console.warn('Iogui: dados locais inválidos; iniciando estado seguro.',e);data=defaultData()}}
function save(){localStorage.setItem(STORAGE,JSON.stringify(data))}
function aplicarProgramaSalvo(){
  if(!data.programa || !data.programa.json) return;
  const v = validarPrograma(data.programa.json);
  if(v.ok) aplicarPrograma(v); else data.programa.json = null;
}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2200)}
function phase(){return PHASES[data.phase]||PHASES[0]}

/* ---------- Ficha substituivel ----------
   A ficha vive num arquivo .json separado. O app le esse arquivo de uma URL
   (GitHub cru ou GitHub Pages), guarda uma copia local e so troca a ficha se o
   arquivo passar na validacao. Arquivo invalido nunca derruba o app. */
function escHtml(v){return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
// A ficha salva passa de novo por aqui a cada abertura. Por isso as entidades sao
// desfeitas antes de escapar: sem isto, cada abertura escapava o texto mais uma vez
// ("d'agua" virava "d&amp;amp;#39;agua"). O escape vem sempre depois, nunca antes.
function desfazerEntidades(v){
  return String(v??'').replace(/&(?:amp;)+/g,'&')
    .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
}
function tipSeguro(v){
  let s=escHtml(desfazerEntidades(v));
  s=s.replace(/&lt;(\/?)(b|strong)&gt;/gi,'<$1$2>');
  s=s.replace(/&lt;br\s*\/?&gt;/gi,'<br>');
  return s;
}
function textoSemMarkup(v,campo){const s=String(v??'').trim();if(/[<>]/.test(s))throw new Error(`${campo} não pode conter HTML.`);return s}
function validarPrograma(obj){
  try{
    if(!obj || typeof obj !== 'object' || Array.isArray(obj)) return {ok:false, erro:'Arquivo não é um objeto JSON.'};
    const treinos = obj.treinos || obj.workouts;
    if(!treinos || typeof treinos !== 'object' || Array.isArray(treinos)) return {ok:false, erro:'Faltando a chave "treinos".'};
    const chaves = Object.keys(treinos);
    if(!chaves.length) return {ok:false, erro:'Nenhum treino no arquivo.'};
    const limpo = {}; const dias = new Set();
    for(const k0 of chaves){
      const k=String(k0);
      if(!/^[A-Za-z0-9_-]{1,20}$/.test(k)) return {ok:false, erro:`Identificador de treino inválido: "${k}".`};
      const t = treinos[k0];
      if(!t || !Array.isArray(t.ex) || !t.ex.length) return {ok:false, erro:`Treino "${k}" sem lista de exercícios.`};
      const grupoRaw=String(t.grupo||'musculacao');
      if(!['musculacao','coluna'].includes(grupoRaw)) return {ok:false, erro:`grupo inválido no treino "${k}": ${t.grupo}`};
      const grupo=grupoRaw;
      let weekday=null;
      if(t.weekday!==undefined && t.weekday!==null){
        if(!Number.isInteger(t.weekday) || t.weekday<0 || t.weekday>6) return {ok:false, erro:`weekday do treino "${k}" deve estar entre 0 e 6.`};
        weekday=t.weekday;
        if(dias.has(weekday)) return {ok:false, erro:`Há mais de um treino configurado para o mesmo weekday (${weekday}).`};
        dias.add(weekday);
      }
      const ids = new Set(), ex=[];
      for(const e of t.ex){
        if(!e || e.id===undefined || e.name===undefined) return {ok:false, erro:`Exercício sem "id" ou "name" no treino "${k}".`};
        const id=String(e.id).trim();
        if(!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return {ok:false, erro:`ID de exercício inválido no treino "${k}": "${id}".`};
        if(ids.has(id)) return {ok:false, erro:`Exercício "${id}" repetido dentro do treino "${k}".`};
        ids.add(id);
        const kind=String(e.kind||'strength');
        if(!['strength','bird','plank','pallof','curl'].includes(kind)) return {ok:false, erro:`kind inválido em "${id}": ${kind}.`};
        const rest=Number(e.rest);
        if(!Number.isFinite(rest) || rest<15 || rest>300) return {ok:false, erro:`Descanso de "${id}" deve ser um número entre 15 e 300 segundos.`};
        if(!Array.isArray(e.range) || e.range.length!==2) return {ok:false, erro:`range de "${id}" deve ter dois números.`};
        const r0=Number(e.range[0]), r1=Number(e.range[1]);
        if(!Number.isFinite(r0)||!Number.isFinite(r1)||r0<=0||r1<r0) return {ok:false, erro:`range inválido em "${id}".`};
        const name=textoSemMarkup(e.name,`name de ${id}`);
        const target=textoSemMarkup(e.target||`${r0}-${r1}`,`target de ${id}`);
        ex.push({id,name,target,rest,kind,range:[r0,r1],tip:tipSeguro(e.tip||'Sem observação cadastrada para este exercício.')});
      }
      const day=textoSemMarkup(t.day||t.dia||k,`day do treino ${k}`);
      limpo[k]={day,weekday,grupo,bloqueadoFase0:!!t.bloqueadoFase0,ex};
    }
    return {ok:true, treinos:limpo, versao:textoSemMarkup(obj.versao||obj.version||'','versao'), nome:textoSemMarkup(obj.nome||'','nome')};
  }catch(err){return {ok:false, erro:err?.message||'Ficha inválida.'}}
}
/* ---------- Camada de segurança v2.9 ---------- */
function textoPlanoSeguro(v,max=240){
  return String(v??'')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,' ')
    .replace(/[<>]/g,'')
    .slice(0,max);
}
function idSeguro(v,max=64){
  const s=String(v??'').trim();
  return new RegExp(`^[A-Za-z0-9_-]{1,${max}}$`).test(s)?s:'';
}
function isoSeguro(v,fallback=''){
  const s=String(v??'').trim(),t=Date.parse(s);
  return Number.isFinite(t)?new Date(t).toISOString():fallback;
}
function diaSeguro(v,fallback=''){
  const s=String(v??'').trim();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return fallback;
  const d=new Date(s+'T12:00:00Z');
  return Number.isFinite(d.getTime())?s:fallback;
}
function valorSerieSeguro(v){
  if(v===null||v===undefined||v==='')return '';
  const s=String(v).trim().replace(',','.');
  if(!/^\d{1,5}(?:\.\d{1,3})?$/.test(s))return '';
  const n=Number(s);
  return Number.isFinite(n)&&n>=0&&n<=99999?s:'';
}
function setSeguro(raw){
  const s=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},out={};
  ['load','reps','hold'].forEach(k=>{if(k in s)out[k]=valorSerieSeguro(s[k])});
  return out;
}
function itemHistoricoSeguro(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const id=idSeguro(raw.id);
  if(!id)return null;
  const sets=Array.isArray(raw.sets)?raw.sets.slice(0,MAX_SETS_PER_ITEM).map(setSeguro):[];
  const difficulty=['v','a','r'].includes(raw.difficulty)?raw.difficulty:'';
  return {id,name:textoPlanoSeguro(raw.name||id,100),summary:textoPlanoSeguro(raw.summary||'',600),difficulty,sets};
}
function entradaHistoricoSegura(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const workout=idSeguro(raw.workout,20),iso=isoSeguro(raw.iso);
  if(!workout||!iso)return null;
  const phaseN=Number(raw.phase),phaseSafe=Number.isInteger(phaseN)?Math.max(0,Math.min(2,phaseN)):0;
  const g=Number(raw.weeklyGoal);
  const items=Array.isArray(raw.items)?raw.items.slice(0,MAX_HISTORY_ITEMS).map(itemHistoricoSeguro).filter(Boolean):[];
  return {id:idSeguro(raw.id,100)||novoId('treino'),workout,iso,started:isoSeguro(raw.started,''),dataManual:isoSeguro(raw.dataManual,''),phase:phaseSafe,weeklyGoal:Number.isFinite(g)&&g>=1&&g<=7?Math.round(g):(PHASES[phaseSafe]||PHASES[0]).weekly,items};
}
function urlVideoSegura(raw){
  const s=String(raw??'').trim();
  if(!s)return '';
  if(s.length>2048)throw new Error('Endereço de vídeo muito longo.');
  let u;try{u=new URL(s)}catch(e){throw new Error('Endereço de vídeo inválido.')}
  if(u.protocol!=='https:')throw new Error('O vídeo precisa usar https://.');
  u.username='';u.password='';return u.href;
}
function youtubeIdSeguro(raw){
  let u;try{u=new URL(urlVideoSegura(raw))}catch(e){return ''}
  const host=u.hostname.toLowerCase().replace(/^www\./,''),p=u.pathname;let id='';
  if(host==='youtu.be')id=p.split('/').filter(Boolean)[0]||'';
  else if(host==='youtube.com'||host==='m.youtube.com'||host==='youtube-nocookie.com'){
    if(p==='/watch')id=u.searchParams.get('v')||'';
    else{const m=p.match(/^\/(?:shorts|embed)\/([A-Za-z0-9_-]+)/);if(m)id=m[1]}
  }
  return /^[A-Za-z0-9_-]{6,20}$/.test(id)?id:'';
}
function urlFichaPermitida(raw){
  const s=String(raw??'').trim();
  if(!s)return '';
  if(s.length>2048)throw new Error('Endereço da ficha muito longo.');
  let u;try{u=new URL(s,location.href)}catch(e){throw new Error('Endereço da ficha inválido.')}
  if(u.protocol!=='https:')throw new Error('A ficha remota precisa usar https://.');
  const mesmoSite=(location.protocol==='https:'&&u.origin===location.origin);
  const githubRaw=u.hostname.toLowerCase()==='raw.githubusercontent.com';
  if(!mesmoSite&&!githubRaw)throw new Error('Por segurança, use raw.githubusercontent.com ou este próprio site.');
  u.username='';u.password='';return u.href;
}
function programaCanonico(v){return {nome:v.nome||'',versao:v.versao||'',treinos:JSON.parse(JSON.stringify(v.treinos))}}
const CARDIO_MULT={caminhada:1,corrida:2,natacao:2,bike:1.5};
const ESFORCO_MULT={leve:.8,moderado:1,forte:1.2};
const CARDIO_LABEL={caminhada:'Caminhada',corrida:'Corrida',natacao:'Natação',bike:'Bicicleta'};
const ESFORCO_LABEL={leve:'leve',moderado:'moderado',forte:'forte'};
function calcularPrana(modalidade,minutos,esforco='moderado'){
  const m=Number(minutos),a=CARDIO_MULT[modalidade],b=ESFORCO_MULT[esforco];
  if(!Number.isFinite(m)||m<=0||!a||!b)return 0;
  return Math.round(m*a*b);
}
function cardioSessaoSegura(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const iso=isoSeguro(raw.iso),modalidade=String(raw.modalidade||''),esforco=String(raw.esforco||'moderado');
  const minutos=Math.round(Number(raw.minutos));
  if(!iso||!CARDIO_MULT[modalidade]||!ESFORCO_MULT[esforco]||!Number.isFinite(minutos)||minutos<1||minutos>600)return null;
  return {id:idSeguro(raw.id,100)||novoId('cardio'),iso,modalidade,minutos,esforco,prana:calcularPrana(modalidade,minutos,esforco)};
}

/* Diário da manhã: um registro por dia.
   dia = dia a que se refere; iso/hora = momento real do preenchimento;
   editado = última alteração. "ontem" fala do dia anterior a `dia`. */
const DOR_LOCAIS={meiocostas:'Meio das costas',pescoco:'Pescoço',ombro:'Ombro',cotovelo:'Cotovelo',punho:'Punho ou mão',quadril:'Quadril ou glúteo',coxa:'Coxa',joelho:'Joelho',panturrilha:'Panturrilha',pe:'Tornozelo ou pé',outro:'Outro lugar'};
const DOR_TIPOS={muscular:'Músculo cansado',pontada:'Pontada ou articulação',irradia:'Desce pela perna'};
const SONO_LABEL={1:'Péssimo',2:'Ruim',3:'Regular',4:'Bom',5:'Ótimo'};
function inteiroEntre(v,min,max){if(v===null||v===undefined||v==='')return null;const n=Number(v);return Number.isInteger(n)&&n>=min&&n<=max?n:null}
function horaLocal(d){return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
function registroDiarioSeguro(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const dia=diaSeguro(raw.dia),iso=isoSeguro(raw.iso),lombar=inteiroEntre(raw.lombar,0,10),sono=inteiroEntre(raw.sono,1,5);
  if(!dia||!iso||lombar===null||sono===null)return null;
  const local=Object.hasOwn(DOR_LOCAIS,raw.outroLocal)?raw.outroLocal:'',grau=local?inteiroEntre(raw.outroGrau,1,10):null;
  return {id:idSeguro(raw.id,100)||novoId('diario'),dia,iso,hora:/^([01]\d|2[0-3]):[0-5]\d$/.test(raw.hora)?raw.hora:horaLocal(new Date(iso)),editado:isoSeguro(raw.editado,''),
    lombar,outroLocal:grau===null?'':local,outroGrau:grau,tipoDor:Object.hasOwn(DOR_TIPOS,raw.tipoDor)?raw.tipoDor:'',sono,
    carregouPesoOntem:raw.carregouPesoOntem===true,tocouTecladoOntem:raw.tocouTecladoOntem===true,
    // null = registro anterior a esta pergunta (não foi perguntado, diferente de "não")
    muitoParadoOntem:typeof raw.muitoParadoOntem==='boolean'?raw.muitoParadoOntem:null,obs:textoPlanoSeguro(raw.obs||'',1000).trim()};
}
function diarioSeguro(raw){
  const porDia=new Map();
  (Array.isArray(raw)?raw:[]).slice(0,MAX_DIARIO_ENTRIES).map(registroDiarioSeguro).filter(Boolean).forEach(r=>{if(!porDia.has(r.dia))porDia.set(r.dia,r)});
  return [...porDia.values()].sort((a,b)=>b.dia.localeCompare(a.dia));
}

function sessaoSegura(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
  const workout=idSeguro(raw.workout,20);if(!workout||!Array.isArray(raw.items))return null;
  const items=raw.items.slice(0,MAX_HISTORY_ITEMS).map(it=>{
    if(!it||typeof it!=='object'||Array.isArray(it))return null;
    const id=idSeguro(it.id),kind=['strength','bird','plank','pallof','curl'].includes(it.kind)?it.kind:'strength';
    if(!id)return null;
    return {id,kind,sets:Array.isArray(it.sets)?it.sets.slice(0,MAX_SETS_PER_ITEM).map(setSeguro):[],difficulty:['v','a','r'].includes(it.difficulty)?it.difficulty:''};
  }).filter(Boolean);
  if(!items.length)return null;
  const ph=Number(raw.phase);
  return {workout,index:Number.isInteger(Number(raw.index))?Math.max(0,Math.min(items.length-1,Number(raw.index))):0,started:isoSeguro(raw.started,new Date().toISOString()),phase:Number.isInteger(ph)?Math.max(0,Math.min(2,ph)):0,items};
}
function sanitizarEstado(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Backup não é um objeto válido.');
  if(!Array.isArray(raw.history))throw new Error('Backup sem histórico válido.');
  const out=defaultData();out.version=2;
  const profile=raw.profile&&typeof raw.profile==='object'&&!Array.isArray(raw.profile)?raw.profile:{};
  out.profile={name:textoPlanoSeguro(profile.name||'Roque',30)||'Roque',start:diaSeguro(profile.start,new Date().toISOString().slice(0,10))};
  const phaseN=Number(raw.phase);out.phase=Number.isInteger(phaseN)?Math.max(0,Math.min(2,phaseN)):0;out.autoAdvance=raw.autoAdvance!==false;
  out.history=raw.history.slice(0,MAX_HISTORY_ENTRIES).map(entradaHistoricoSegura).filter(Boolean);
  out.cardio=Array.isArray(raw.cardio)?raw.cardio.slice(0,MAX_CARDIO_ENTRIES).map(cardioSessaoSegura).filter(Boolean).sort((a,b)=>new Date(b.iso)-new Date(a.iso)):[];
  out.diario=diarioSeguro(raw.diario);
  out.videos={};
  if(raw.videos&&typeof raw.videos==='object'&&!Array.isArray(raw.videos))Object.entries(raw.videos).slice(0,500).forEach(([k,v])=>{const id=idSeguro(k);if(!id)return;try{const safe=urlVideoSegura(v);if(safe)out.videos[id]=safe}catch(e){}});
  out.inProgress=sessaoSegura(raw.inProgress);
  const p=raw.programa&&typeof raw.programa==='object'&&!Array.isArray(raw.programa)?raw.programa:{},programa=defaultData().programa;
  if(p.json){const v=validarPrograma(p.json);if(v.ok){programa.json=programaCanonico(v);programa.versao=textoPlanoSeguro(p.versao||v.versao||'',60);programa.atualizado=isoSeguro(p.atualizado,'');programa.modo=['local','remoto'].includes(p.modo)?p.modo:'local'}}
  if(p.url){try{programa.url=urlFichaPermitida(p.url);if(programa.url&&programa.modo!=='local')programa.modo='remoto'}catch(e){programa.url='';if(programa.modo==='remoto')programa.modo=programa.json?'local':'padrao'}}
  if(!programa.json&&!programa.url)programa.modo='padrao';out.programa=programa;
  out.som={ativo:!(raw.som&&raw.som.ativo===false)};return out;
}

function aplicarPrograma(v){
  WORKOUTS = v.treinos;
  conferirSessao();
}
// Uma sessao aberta pode apontar para um treino que a ficha nova nao tem mais.
// Sem isto, finalizar o treino quebrava e os dados ficavam presos.
function sessaoCompativel(s,w){
  if(!s||!w||!Array.isArray(s.items)||s.items.length!==w.ex.length)return false;
  return s.items.every((it,i)=>{
    const ex=w.ex[i];if(!it||it.id!==ex.id)return false;
    if(it.kind && it.kind!==ex.kind)return false;
    const esperado=new Set(fieldsFor(ex).map(f=>f.k));
    const sets=Array.isArray(it.sets)?it.sets:[];
    return sets.every(set=>Object.keys(set||{}).every(k=>esperado.has(k)));
  });
}
function conferirSessao(){
  const s=data.inProgress;if(!s)return true;
  const w=WORKOUTS[s.workout];
  if(!sessaoCompativel(s,w)){
    clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;
    data.inProgress=null;
    try{save()}catch(e){}
    try{toast('A ficha mudou. O treino em andamento foi encerrado para evitar misturar exercícios.')}catch(e){}
    return false;
  }
  if(s.index>=w.ex.length){s.index=Math.max(0,w.ex.length-1);try{save()}catch(e){}}
  if(appIniciado)avisarSessaoEsquecida(s);
  return true;
}
function avisarSessaoEsquecida(s=data.inProgress){
  if(!s||!diaLocalAntesDeHoje(s.started)||sessaoEsquecidaIgnorada===s.started)return;
  const txt=$('#forgottenTxt');if(!txt)return;
  txt.innerHTML=`Você tem o <b>Treino ${escHtml(s.workout)}</b> aberto desde ${fmtDia(s.started)}.`;
  try{$('#dlgForgotten').showModal()}catch(e){}
}
function continuarSessaoEsquecida(){const s=data.inProgress;if(s)sessaoEsquecidaIgnorada=s.started;try{$('#dlgForgotten').close()}catch(e){};showView('session')}
function finalizarSessaoEsquecida(){const s=data.inProgress;if(s)sessaoEsquecidaIgnorada=s.started;try{$('#dlgForgotten').close()}catch(e){};showView('session');reviewWorkout()}
function descartarSessaoEsquecida(){if(!data.inProgress)return; if(!confirm('Descartar este treino em andamento? Os dados digitados nesta sessão serão perdidos.'))return;clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;data.inProgress=null;save();try{$('#dlgForgotten').close()}catch(e){};toast('Treino em andamento descartado.');showView('home')}

function usarProgramaPadrao(){
  WORKOUTS=JSON.parse(JSON.stringify(WORKOUTS_PADRAO));
  data.programa={url:"",json:null,versao:"",atualizado:"",modo:"padrao"};
  if(data.inProgress){data.inProgress=null;clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null}
  save();renderSettings();renderHome();toast('Ficha padrão restaurada. Atualizações externas foram desativadas.');
}
function programaRemotoAtivo(){const p=data.programa||{};return !!String(p.url||'').trim() && p.modo!=='padrao' && p.modo!=='local'}

async function buscarPrograma(manual, timeoutMs=manual?8000:2200){
  let url='';
  try{url=urlFichaPermitida(data.programa?.url||'')}catch(e){if(manual)toast(e.message);return false}
  if(!url){if(manual)toast('Informe o endereço do arquivo da ficha.');return false}
  const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),timeoutMs);
  try{
    const sep=url.includes('?')?'&':'?';
    const r=await fetch(url+sep+'t='+Date.now(),{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});
    if(!r.ok)throw new Error('HTTP '+r.status);
    const len=Number(r.headers.get('content-length')||0);
    if(Number.isFinite(len)&&len>MAX_PROGRAM_BYTES)throw new Error('Ficha grande demais.');
    const txt=await r.text();
    if(new Blob([txt]).size>MAX_PROGRAM_BYTES)throw new Error('Ficha grande demais.');
    const obj=JSON.parse(txt),v=validarPrograma(obj);
    if(!v.ok){if(manual)toast('Ficha recusada: '+v.erro);return false}
    data.programa=Object.assign(defaultData().programa,data.programa||{});
    data.programa.url=url;data.programa.json=programaCanonico(v);data.programa.versao=v.versao||new Date().toISOString().slice(0,10);
    data.programa.atualizado=new Date().toISOString();data.programa.modo='remoto';
    aplicarPrograma(v);save();
    if($('#view-settings')?.classList.contains('active'))renderSettings();
    renderHome();if(manual)toast('Ficha atualizada'+(v.versao?` para ${v.versao}`:'')+'.');
    return true;
  }catch(e){
    if(manual)toast(e?.name==='AbortError'?'A busca demorou demais. Tente novamente.':(e?.message==='Ficha grande demais.'?e.message:'Não consegui buscar a ficha. Verifique o endereço e a conexão.'));
    return false;
  }finally{clearTimeout(tm)}
}
function fieldsFor(ex){if(ex.kind==="bird")return[{k:"reps",u:"reps/lado",mode:"numeric"},{k:"hold",u:"s",mode:"numeric"}];if(ex.kind==="plank")return[{k:"hold",u:"s/lado",mode:"numeric"}];if(ex.kind==="pallof")return[{k:"load",u:"kg",mode:"decimal"},{k:"hold",u:"s/lado",mode:"numeric"}];if(ex.kind==="curl")return[{k:"reps",u:"reps",mode:"numeric"},{k:"hold",u:"s",mode:"numeric"}];return[{k:"load",u:"kg",mode:"decimal"},{k:"reps",u:"reps",mode:"numeric"}]}
function blankSet(ex){const s={};fieldsFor(ex).forEach(f=>s[f.k]="");return s}
function setSummary(ex,s){return fieldsFor(ex).filter(f=>s[f.k]!==""&&s[f.k]!=null).map(f=>`${s[f.k]} ${f.u}`).join(" × ")}
function itemSummary(ex,item){if(item.summary)return item.summary;return(item.sets||[]).map(s=>setSummary(ex,s)).filter(Boolean).join(" · ")||"sem carga anotada"}
function allExercisesUnique(){const m=new Map();Object.values(WORKOUTS).forEach(w=>w.ex.forEach(ex=>{if(!m.has(ex.id))m.set(ex.id,ex)}));return[...m.values()]}
function findEx(id){return allExercisesUnique().find(e=>e.id===id)}
function weekStart(d){const x=new Date(d);x.setHours(0,0,0,0);const n=(x.getDay()+6)%7;x.setDate(x.getDate()-n);return x.getTime()}
function dataSessao(h){const m=isoSeguro(h?.dataManual);return m||h?.iso}
function diaLocalAntesDeHoje(iso){const d=new Date(iso),h=new Date();if(!Number.isFinite(d.getTime()))return false;d.setHours(0,0,0,0);h.setHours(0,0,0,0);return d<h}
function fmtDia(iso,ano=false){const d=new Date(iso);return Number.isFinite(d.getTime())?d.toLocaleDateString('pt-BR',ano?{day:'2-digit',month:'2-digit',year:'2-digit'}:{day:'2-digit',month:'2-digit'}):'—'}
function isoComDiaLocal(dia,isoHora){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(dia||'')))return '';const [a,m,d]=dia.split('-').map(Number),base=new Date(isoHora);if(!Number.isFinite(base.getTime()))return '';const x=new Date(a,m-1,d,base.getHours(),base.getMinutes(),base.getSeconds(),base.getMilliseconds());if(x.getFullYear()!==a||x.getMonth()!==m-1||x.getDate()!==d)return '';return x.toISOString()}
function dataNoFuturo(dia){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(dia||'')))return true;const [a,m,d]=dia.split('-').map(Number),x=new Date(a,m-1,d),h=new Date();x.setHours(0,0,0,0);h.setHours(0,0,0,0);return !Number.isFinite(x.getTime())||x>h}
function dataAntesDoPrograma(dia){return /^\d{4}-\d{2}-\d{2}$/.test(String(dia||''))&&data.profile?.start&&dia<data.profile.start}
function precisaConferirData(h){return !!(!h?.dataManual&&h?.started&&h?.iso&&localDayKey(h.started)!==localDayKey(h.iso))}
function grupoDoTreino(k){return WORKOUTS[k]?.grupo||'musculacao'}
function gruposDaFicha(){return [...new Set(chavesTreino().map(grupoDoTreino))]}
function contaPorGrupo(entries){
  const c={};for(const g of gruposDaFicha())c[g]=0;
  for(const h of entries){const g=grupoDoTreino(h.workout);if(g in c)c[g]++}
  return c;
}
function requisitosCumpridos(entries){
  const c=contaPorGrupo(entries);
  return gruposDaFicha().filter(g=>c[g]>=minimoGrupo(g)).length;
}
function rotuloGrupo(g){
  if(g==='coluna'){
    const ks=chavesTreino().filter(k=>grupoDoTreino(k)==='coluna');
    return ks.length?`treino ${ks.join(' ou ')}`:'treino de coluna';
  }
  return 'musculação';
}
function semanaCorteBraco(){
  const prim=[...(data.history||[])]
    .filter(h=>grupoDoTreino(h.workout)==='coluna')
    .sort((a,b)=>new Date(dataSessao(a))-new Date(dataSessao(b)))[0];
  return prim?weekStart(new Date(dataSessao(prim))):null;
}
function countThisWeek(){
  const ws=weekStart(new Date());
  return data.history.filter(h=>weekStart(new Date(dataSessao(h)))===ws&&grupoDoTreino(h.workout)==='musculacao').length;
}
function goalHistorico(h){const g=Number(h?.weeklyGoal);if(Number.isFinite(g)&&g>0)return g;return (PHASES[h?.phase]||PHASES[0]).weekly}
function goalDaSemana(entries,fallback=phase().weekly){return entries.length?Math.max(...entries.map(goalHistorico)):fallback}
function streakWeeks(){
  const one=7*864e5,current=weekStart(new Date());
  const musculacao=(ws)=>data.history.filter(h=>weekStart(new Date(dataSessao(h)))===ws&&grupoDoTreino(h.workout)==='musculacao');
  const atual=musculacao(current),goalAtual=phase().weekly;
  let streak=0,i=atual.length>=goalAtual?0:1;
  for(;i<60;i++){
    const start=current-i*one,entries=musculacao(start);
    if(!entries.length)break;
    if(entries.length>=goalDaSemana(entries))streak++;else break;
  }
  return streak;
}
// O Braço da Constância exige o mínimo de cada grupo definido pela ficha:
// 2 sessões de musculação e 1 sessão do treino de coluna.
// Antes da primeira sessão de coluna, o histórico mantém a regra antiga: 2 sessões totais.
// MANUTENCAO continua sendo o nível cheio do braço, ou seja 2 requisitos cumpridos,
// e não o mínimo de um grupo: os dois valores eram iguais até a v2.9.13.
const MANUTENCAO = 2;
const MINIMO_GRUPO = {musculacao:2, coluna:1};
function minimoGrupo(g){const n=MINIMO_GRUPO[g];return Number.isFinite(n)&&n>0?n:MANUTENCAO}
function armState(){
  const one=7*864e5,current=weekStart(new Date());
  const hist=[...(data.history||[])].filter(h=>Number.isFinite(Date.parse(dataSessao(h)))).sort((a,b)=>new Date(dataSessao(a))-new Date(dataSessao(b)));
  const grupos=gruposDaFicha(),corte=semanaCorteBraco();
  const entriesNow=hist.filter(h=>weekStart(new Date(dataSessao(h)))===current);
  const porGrupo=contaPorGrupo(entriesNow),faltam={};
  grupos.forEach(g=>faltam[g]=Math.max(0,minimoGrupo(g)-(porGrupo[g]||0)));
  if(!hist.length)return{raise:0,weeks:0,done:0,porGrupo,faltam,virgem:true,regraNova:false};

  let semana=weekStart(new Date(dataSessao(hist[0]))),weeks=0,baseRaise=0;
  while(semana<current){
    const entries=hist.filter(h=>weekStart(new Date(dataSessao(h)))===semana);
    const regraNova=corte!==null&&semana>=corte;
    const ok=regraNova
      ? grupos.every(g=>(contaPorGrupo(entries)[g]||0)>=minimoGrupo(g))
      : entries.length>=MANUTENCAO;
    if(ok){baseRaise=MANUTENCAO;weeks++}else{baseRaise=0;weeks=0}
    semana+=one;
  }

  const regraNovaAgora=corte!==null&&current>=corte;
  let progressoAtual=0;
  if(regraNovaAgora){
    progressoAtual=Math.min(MANUTENCAO,requisitosCumpridos(entriesNow));
  }else if(grupos.length===1){
    progressoAtual=Math.min(MANUTENCAO,entriesNow.length);
  }else{
    // Enquanto ainda não existe sessão de coluna, mantém a leitura histórica antiga.
    progressoAtual=Math.min(MANUTENCAO,entriesNow.length);
  }
  const raise=baseRaise>=MANUTENCAO?MANUTENCAO:progressoAtual;
  return{raise,weeks,done:countThisWeek(),porGrupo,faltam,virgem:false,regraNova:regraNovaAgora};
}
function armLevel(raise){ return raise >= 2 ? 3 : raise === 1 ? 1 : 0; }

function lastHistory(){return data.history[0]||null}
function chavesTreino(){return Object.keys(WORKOUTS)}
function scheduledWorkoutToday(){
  const d=new Date().getDay();
  const porWeekday=chavesTreino().find(k=>WORKOUTS[k].weekday===d);
  if(porWeekday) return porWeekday;
  const padrao={2:'A',4:'B',6:'C'}[d];
  return padrao && WORKOUTS[padrao] ? padrao : null;
}
function bloqueado(k){return data.phase===0 && (WORKOUTS[k]?.bloqueadoFase0 ?? k==='B')}
function todayWorkout(){const k=scheduledWorkoutToday();if(k&&bloqueado(k))return null;return k}
function localDayKey(d=new Date()){const x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`}
function treinoConcluidoHoje(k){const hoje=localDayKey();return data.history.some(h=>h.workout===k&&localDayKey(dataSessao(h))===hoje)}
function plannedToday(){const d=new Date().getDay(),sched=scheduledWorkoutToday();if(sched&&bloqueado(sched))return`${WORKOUTS[sched].day} · fase inicial: Treino ${sched} ainda bloqueado`;if(sched)return treinoConcluidoHoje(sched)?`Treino ${sched} · concluído hoje ✓`:`Treino ${sched} · ${WORKOUTS[sched].day}`;if(d===1||d===3||d===5)return"Pilates · sem musculação";if(d===0)return"Descanso";return"Dia livre da musculação"}
function yogiPx(x,y,w=1,h=1,f='#2f1a12'){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`}
function yogiSprite(level=0, cls='yogi-svg'){
  const O='#2f1a12', S='#d8a067', R='#f4ecd9', G='#2f7a53', B='#6b4228', H='#ead7b5';
  const base =
    yogiPx(7,1,4,1,S)+yogiPx(6,2,6,4,S)+
    yogiPx(7,3,1,1,O)+yogiPx(10,3,1,1,O)+
    yogiPx(6,5,1,1,B)+yogiPx(7,5,4,1,B)+yogiPx(11,5,1,1,B)+
    yogiPx(7,6,4,1,B)+yogiPx(8,7,2,1,B)+
    yogiPx(6,8,6,6,R)+yogiPx(7,11,4,1,G)+
    yogiPx(5,9,1,5,S)+yogiPx(5,14,1,1,B)+
    yogiPx(7,14,1,4,B)+yogiPx(10,14,1,4,B)+
    yogiPx(6,18,6,1,H)+yogiPx(4,19,10,1,'#8b5a2b');
  let arm = '';
  if(level===0){
    arm = yogiPx(12,9,1,4,S)+yogiPx(12,13,1,1,B)+yogiPx(11,13,1,1,S);
  }else if(level===1){
    arm = yogiPx(12,7,1,4,S)+yogiPx(13,5,1,2,S)+yogiPx(14,3,1,2,S)+yogiPx(14,2,1,1,B);
  }else if(level===2){
    arm = yogiPx(12,4,1,7,S)+yogiPx(12,1,1,3,S)+yogiPx(11,-1,2,2,B);
  }else{
    // Braço totalmente erguido: precisa passar da cabeça, por isso o viewBox
    // reserva espaço acima da figura.
    arm = yogiPx(12,-3,1,13,S)+yogiPx(11,-5,2,2,B);
  }
  return `<svg class="${cls}" viewBox="0 -6 18 26" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">${base}${arm}</svg>`;
}
function paintYogi(target, level=0, cls='yogi-svg'){
  const el = typeof target==='string' ? $(target) : target;
  if(!el) return;
  el.innerHTML = yogiSprite(level, cls);
}
function soproSprite(level=0, cls='sopro-yogi'){
  const O='#2f1a12', S='#d8a067', R='#f4ecd9', G='#2f7a53', B='#6b4228', H='#ead7b5';
  const body =
    yogiPx(7,2,4,1,S)+yogiPx(6,3,6,4,S)+
    yogiPx(8,4,1,1,O)+yogiPx(10,4,1,1,O)+
    yogiPx(6,6,6,4,R)+
    yogiPx(7,10,4,1,G)+
    yogiPx(7,6,4,1,B)+yogiPx(8,7,2,1,B)+
    yogiPx(5,8,1,4,S)+yogiPx(12,8,1,4,S)+
    yogiPx(3,12,4,1,S)+yogiPx(10,12,4,1,S)+
    yogiPx(4,13,2,1,S)+yogiPx(11,13,2,1,S)+
    yogiPx(4,14,2,1,B)+yogiPx(11,14,2,1,B)+
    yogiPx(7,15,1,3,S)+yogiPx(10,15,1,3,S)+
    yogiPx(6,18,6,1,H)+yogiPx(4,19,10,1,'#8b5a2b');
  let breeze='';
  if(level>=1){
    breeze += '<g class="breeze"><path d="M12 6 C15 5, 18 4.8, 20 5.6"/><path d="M12.2 7.6 C15.4 7.1, 18.7 7.3, 22 8.7"/></g>';
  }
  if(level>=2){
    breeze = '<g class="breeze"><path d="M12 5.6 C15.5 4.2, 19 4.1, 22.5 5.8"/><path d="M12 7.2 C15.7 6.6, 19.8 7.1, 24 9.2"/><path d="M13 9.1 C16 10.3, 18.7 11.1, 21.6 10.8"/></g>';
  }
  const state = level===0?'off':(level===2?'active blow2':'active blow1');
  return `<svg class="${cls} ${state}" viewBox="0 0 26 22" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><g class="body">${body}</g>${breeze}</svg>`;
}
function paintSoproYogi(target, level=0, cls='sopro-yogi'){
  const el = typeof target==='string' ? $(target) : target;
  if(!el) return;
  el.innerHTML = soproSprite(level, cls);
}
function animateSplash(){
  const el = $('#splashYogi');
  if(!el) return;
  const seq = [0,1,2,3,2,3,3];
  let i = 0;
  const draw = () => paintYogi(el, seq[i], 'yogi-svg splash-svg');
  draw();
  const iv = setInterval(()=>{
    i++;
    if(i>=seq.length){
      clearInterval(iv);
      paintYogi(el, 3, 'yogi-svg splash-svg');
      return;
    }
    draw();
  }, 170);
}
function greeting(){const h=new Date().getHours();return h<12?"Bom dia":h<18?"Boa tarde":"Boa noite"}
function dayText(){return new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}

function showView(name){document.body.classList.toggle('session-mode',name==='session');$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));$$('.navbtn').forEach(b=>b.classList.toggle('active',b.dataset.view===name));if(name==='home')renderHome();if(name==='progress')renderProgress();if(name==='settings')renderSettings();if(name==='session'){if(data.inProgress)renderSession();else openPicker()}
  if(lerDescanso())tickDescanso();}

function renderHome(){
  const n=data.profile.name||'Roque',t=todayWorkout(),feito=t&&treinoConcluidoHoje(t);
  $('#hello').textContent=`${greeting()}, ${n}. · ${dayText()}`;
  $('#todayPlan').textContent=plannedToday();
  $('#phaseSummary').textContent=`${phase().name} · ${phase().sets} séries · ${phase().reserve}`;
  const last=[...(data.history||[])].sort((a,b)=>(Date.parse(dataSessao(b))||0)-(Date.parse(dataSessao(a))||0))[0];
  if(last){
    const dificuldades=(last.items||[]).map(it=>it.difficulty).filter(x=>['v','a','r'].includes(x));
    const d=dificuldades.includes('r')?'r':dificuldades.includes('a')?'a':dificuldades.includes('v')?'v':'';
    const dt=new Date(dataSessao(last)).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
    $('#lastSummary').innerHTML=`${d?`<i class="difficulty-dot ${d}" title="Dificuldade máxima: ${dificuldadeLabel(d)}"></i>`:''}<span>Último treino: <b>Treino ${escHtml(last.workout)} · ${dt}</b></span>`;
  }else $('#lastSummary').innerHTML='<span class="muted">Nenhum treino salvo ainda.</span>';
  $('#startToday').disabled=!t||feito;$('#startToday').textContent=feito?`Treino ${t} concluído ✓`:(t?`Começar Treino ${t}`:'Sem treino hoje');
  const arm=armState(),done=countThisWeek(),goal=phase().weekly;paintYogi('#miniYogi',armLevel(arm.raise),'yogi-svg');
  $('#armScore').innerHTML=arm.weeks?`<b class="arm-weeks">${arm.weeks}</b> semana${arm.weeks>1?'s':''} com o braço levantado`:(arm.raise>=MANUTENCAO?'Braço levantado. A contagem começa no fim desta semana.':arm.raise===1?'1 de 2 requisitos · braço a meia altura.':(arm.virgem?'Braço abaixado.':'O braço abaixou.'));
  const bars=$('#armBars');bars.innerHTML='';for(let i=0;i<goal;i++){const x=document.createElement('i');if(i<done)x.className='done';else if(i===done&&done>0)x.className='partial';bars.appendChild(x)}
  const grupos=gruposDaFicha();
  const faltaTexto=(g,n)=>n===1?`1 ${g==='coluna'?'sessão':'treino'} de ${rotuloGrupo(g)}`:`${n} ${g==='coluna'?'sessões':'treinos'} de ${rotuloGrupo(g)}`;
  let txt;
  if(!arm.regraNova){
    if(arm.virgem)txt='Dois treinos nesta semana levantam o braço pela primeira vez.';
    else if(arm.raise<MANUTENCAO)txt=arm.raise===1?'Você fez 1 treino: o braço fica a meia altura. Falta 1 para levantá-lo totalmente.':'O braço abaixou. Faça 2 treinos para levantá-lo de novo.';
    else txt=done?`${done} treino${done>1?'s':''} de musculação esta semana. O braço continua firme.`:'O braço continua firme nesta semana.';
  }else{
    const pend=grupos.filter(g=>(arm.faltam[g]||0)>0);
    if(arm.virgem){txt=`${grupos.map(g=>faltaTexto(g,minimoGrupo(g))).join(' e ')} nesta semana levantam o braço pela primeira vez.`}
    else if(!pend.length){txt='Musculação e treino de coluna em dia esta semana. O braço continua firme.'}
    else if(arm.raise>=MANUTENCAO){txt=`Faltam ${pend.map(g=>faltaTexto(g,arm.faltam[g])).join(' e ')} esta semana para o braço não abaixar.`}
    else{txt=`O braço abaixou. Para levantá-lo: ${pend.map(g=>faltaTexto(g,arm.faltam[g])).join(' e ')}.`}
  }
  $('#streakTxt').textContent=txt;
  renderSoproHome();renderDiarioHome();
  const grid=$('#workoutGrid');grid.innerHTML='';chavesTreino().forEach(k=>{const lock=bloqueado(k);const b=document.createElement('button');b.className='workout-pick'+(lock?' lock':'');b.disabled=lock;b.innerHTML=`<b>${k}</b><span>${WORKOUTS[k].day}${lock?' · bloqueado nesta fase':''}</span>`;b.onclick=()=>startWorkout(k);grid.appendChild(b)});
}
function openPicker(){const c=$("#pickList");c.innerHTML='';chavesTreino().forEach(k=>{const lock=bloqueado(k);const b=document.createElement('button');b.className='btn sec';b.style.cssText='width:100%;margin:6px 0;text-align:left';b.disabled=lock;b.textContent=`Treino ${k} · ${WORKOUTS[k].day}${lock?' · bloqueado':''}`;b.onclick=()=>{$('#dlgPick').close();startWorkout(k)};c.appendChild(b)});$("#dlgPick").showModal()}

// Pré-preenchimento do próximo treino.
// Usa o registro mais recente daquele exercício no histórico. A cópia é feita
// apenas ao CRIAR uma nova sessão; depois disso os campos continuam totalmente
// editáveis e o usuário pode apagar ou reescrever qualquer valor.

// Registros do exercício sempre ordenados pela DATA real, do mais recente
// para o mais antigo. Assim exercícios repetidos em treinos diferentes (ex.:
// leg press na terça e no sábado) usam a última execução de verdade, e não
// "o último treino do mesmo dia da semana".
function registrosExercicioOrdenados(exid){
  return (data.history||[])
    .map(h=>({h,it:(h.items||[]).find(x=>x.id===exid)}))
    .filter(x=>x.it)
    .sort((a,b)=>{
      const tb=Date.parse(dataSessao(b.h)||'')||0, ta=Date.parse(dataSessao(a.h)||'')||0;
      return tb-ta;
    });
}
function ultimoRegistroExercicio(exid){
  return registrosExercicioOrdenados(exid)[0]||null;
}

// Pré-preenchimento do próximo treino.
// Além dos valores, mantém a QUANTIDADE DE SÉRIES usada na última execução
// daquele exercício. Se ainda não há histórico, usa a quantidade da fase.
function setsDoUltimoRegistro(ex, quantidadePadrao){
  const campos=fieldsFor(ex).map(f=>f.k);
  const registros=registrosExercicioOrdenados(ex.id);

  for(const rec of registros){
    const it=rec.it;
    if(!it || !Array.isArray(it.sets))continue;

    const temAlgumValor=it.sets.some(set=>
      campos.some(k=>set && set[k]!=='' && set[k]!==null && set[k]!==undefined)
    );
    if(!temAlgumValor)continue;

    const quantidade=Math.max(1,Math.min(4,it.sets.length||quantidadePadrao||1));
    return Array.from({length:quantidade},(_,i)=>{
      const destino=blankSet(ex), origem=it.sets[i];
      if(!origem || typeof origem!=='object')return destino;
      campos.forEach(k=>{
        const v=origem[k];
        if(v!=='' && v!==null && v!==undefined)destino[k]=String(v);
      });
      return destino;
    });
  }

  return Array.from({length:Math.max(1,quantidadePadrao||1)},()=>blankSet(ex));
}

function startWorkout(k,opt={}){
  if(!WORKOUTS[k]){toast('Treino não existe nesta ficha.');return false}
  if(bloqueado(k)){toast(`Treino ${k} bloqueado na fase inicial.`);return false}
  if(data.inProgress){
    if(data.inProgress.workout===k){showView('session');return true}
    if(opt.auto){showView('session');return false}
    if(!confirm(`Há um Treino ${data.inProgress.workout} em andamento. Descartá-lo e iniciar o Treino ${k}?`))return false;
    data.inProgress=null;clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;
  }
  if(treinoConcluidoHoje(k)&&!opt.auto){if(!confirm(`O Treino ${k} já foi concluído hoje. Iniciar novamente?`))return false}
  if(treinoConcluidoHoje(k)&&opt.auto)return false;
  const w=WORKOUTS[k],nSets=phase().sets;
  data.inProgress={workout:k,index:0,started:new Date().toISOString(),phase:data.phase,items:w.ex.map(ex=>({id:ex.id,kind:ex.kind,sets:setsDoUltimoRegistro(ex,nSets),difficulty:''}))};
  save();showView('session');return true;
}
function currentSession(){return data.inProgress}
function currentEx(){const s=currentSession();return s?WORKOUTS[s.workout].ex[s.index]:null}
function currentItem(){const s=currentSession();return s?s.items[s.index]:null}
function lastItemFor(exid){return ultimoRegistroExercicio(exid)}
function recentItemsFor(exid,n=2){return registrosExercicioOrdenados(exid).slice(0,n)}
function numeric(v){const n=parseFloat(String(v).replace(',','.'));return Number.isFinite(n)?n:null}
function dificuldadeLabel(v){return v==='v'?'Fácil':v==='a'?'Médio':v==='r'?'Muito difícil':'Sem registro'}
function topReached(ex,rec){
  const it=rec?.it;if(!it||!it.sets?.length||ex.kind!=='strength')return false;
  const top=ex.range[1],vals=it.sets.map(s=>numeric(s.reps)).filter(n=>n!=null);
  return vals.length===it.sets.length&&vals.every(n=>n>=top)&&it.difficulty==='v';
}
function progressionSuggestion(ex){
  const rec=recentItemsFor(ex.id,2),d=rec[0]?.it?.difficulty;
  if(d==='r')return{kind:'redbox',text:'A última execução foi muito difícil. Não aumentaria a carga agora; prefira repetir ou reduzir um pouco antes de progredir.'};
  if(d==='a')return{kind:'warnbox',text:'A última execução teve dificuldade média. Mantenha a carga e tente ganhar repetições ou melhorar o controle antes de aumentar.'};
  if(d==='v'){
    if(ex.kind==='strength'&&topReached(ex,rec[0]))return{kind:'',text:'A última execução foi fácil e você atingiu o topo da faixa. Se a técnica continuar boa, considere o próximo incremento pequeno de carga.'};
    if(ex.kind==='strength')return{kind:'',text:'A última execução foi fácil. Antes de subir a carga, tente aumentar as repetições dentro da faixa prevista.'};
    return{kind:'',text:'A última execução foi fácil. Progrida primeiro aumentando repetições ou tempo dentro da faixa prevista.'};
  }
  return{kind:'',text:'Ainda não há dificuldade anterior registrada. Ao terminar este exercício, marque Fácil, Médio ou Muito difícil.'};
}
function openExerciseEvolution(exid){
  evoExerciseId=exid;evoSelectedWeek=null;showView('progress');
  setTimeout(()=>document.getElementById('evoSection')?.scrollIntoView({behavior:'smooth',block:'start'}),80);
}
function renderSession(){
 const s=currentSession();if(!s){showView('home');return}const w=WORKOUTS[s.workout];
 if(!w||!w.ex[s.index]||!s.items[s.index]){data.inProgress=null;save();toast('A ficha mudou. O treino em andamento foi encerrado.');showView('home');return}
 const ex=w.ex[s.index],it=s.items[s.index];$('#sessionName').textContent=`Treino ${s.workout} · ${w.day}`;$('#sessionPhase').textContent=`${phase().name} · exercício ${s.index+1} de ${w.ex.length}`;$('#sessionProgress').style.width=`${((s.index+1)/w.ex.length)*100}%`;
 const last=lastItemFor(ex.id),sug=progressionSuggestion(ex),lastDiff=last?.it?.difficulty;
 let lastHtml='<div class="last-box muted">Primeira vez registrada neste exercício.</div>';if(last)lastHtml=`<div class="last-box"><b>Última vez:</b> ${escHtml(itemSummary(ex,last.it))}</div>`;
 let setRows='';it.sets.forEach((set,idx)=>{setRows+=`<div class="set-row"><span class="set-num">${idx+1}</span>`;fieldsFor(ex).forEach(f=>{setRows+=`<label class="field"><input data-set="${idx}" data-key="${f.k}" inputmode="${f.mode}" value="${escHtml(set[f.k]??'')}" placeholder="—"><span class="unit">${f.u}</span></label>`});if(it.sets.length>1)setRows+=`<button class="del-set" data-del="${idx}" aria-label="Apagar série ${idx+1}">&times;</button>`;setRows+='</div>'});
 const canAdd=it.sets.length<4,video=data.videos[ex.id]?`<button class="btn blue" id="videoBtn">Ver execução</button>`:'';
 const diffHtml=lastDiff?`<span class="last-diff-inline" title="Última dificuldade: ${dificuldadeLabel(lastDiff)}" aria-label="Última dificuldade: ${dificuldadeLabel(lastDiff)}"><i class="difficulty-dot ${lastDiff}"></i></span>`:`<span class="last-diff-inline" title="Sem dificuldade anterior" aria-label="Sem dificuldade anterior"><i class="difficulty-dot"></i></span>`;
 const detailHtml=`<div class="exercise-details" id="exerciseDetails" hidden><div class="tip">${ex.tip}</div>${lastHtml}<div class="suggest-box ${sug.kind}"><b>Sugestão do Iogui:</b> ${sug.text}</div></div>`;
 const prefillHint='';
 $('#exerciseCard').innerHTML=`<div class="exercise-head"><div class="kicker">Exercício ${s.index+1} de ${w.ex.length}</div><button class="exercise-name-btn" id="exerciseInfoToggle" aria-expanded="false"><span>${escHtml(ex.name)}</span><span class="info-arrow">▸</span></button><div class="exercise-meta"><span class="target">ALVO ${escHtml(ex.target)}</span>${diffHtml}</div></div>${detailHtml}${prefillHint}<div class="sets">${setRows}${canAdd?'<button class="add-set" id="addSet">+ adicionar série</button>':''}</div><div class="exercise-tools"><button class="btn sec" id="restBtn">Descanso ${ex.rest}s</button>${video}<button class="btn sec exercise-evolution-btn" id="exerciseEvolution"><svg viewBox="0 0 30 18" aria-hidden="true"><line x1="2" y1="16" x2="28" y2="16" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="2" x2="2" y2="16" stroke="currentColor" stroke-width="1.5"/><polyline points="3,14 9,11 14,12 20,6 27,3" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="20" cy="6" r="1.5" fill="currentColor"/><circle cx="27" cy="3" r="1.5" fill="currentColor"/></svg><span>Evolução</span></button></div><div class="lumbar-box difficulty-box"><div class="signals"><button class="signal v ${it.difficulty==='v'?'on':''}" data-s="v" aria-label="Fácil" title="Fácil"></button><button class="signal a ${it.difficulty==='a'?'on':''}" data-s="a" aria-label="Médio" title="Médio"></button><button class="signal r ${it.difficulty==='r'?'on':''}" data-s="r" aria-label="Muito difícil" title="Muito difícil"></button></div></div>`;
 const infoToggle=$('#exerciseInfoToggle'),details=$('#exerciseDetails');infoToggle.onclick=()=>{const open=details.hasAttribute('hidden');if(open)details.removeAttribute('hidden');else details.setAttribute('hidden','');infoToggle.setAttribute('aria-expanded',open?'true':'false')};
 $$('#exerciseCard input').forEach(inp=>inp.oninput=e=>{const idx=+e.target.dataset.set;it.sets[idx][e.target.dataset.key]=e.target.value;save()});const add=$('#addSet');if(add)add.onclick=()=>{it.sets.push(blankSet(ex));save();renderSession()};$$('#exerciseCard .del-set').forEach(b=>b.onclick=()=>{if(it.sets.length<=1)return;it.sets.splice(+b.dataset.del,1);save();renderSession()});$('#restBtn').onclick=()=>startTimer(ex.rest,ex.name);const vb=$('#videoBtn');if(vb)vb.onclick=()=>openVideo(ex);$('#exerciseEvolution').onclick=()=>openExerciseEvolution(ex.id);$$('.signal').forEach(b=>b.onclick=()=>setSignal(b.dataset.s));$('#prevExercise').disabled=s.index===0;$('#prevExercise').onclick=()=>{s.index=Math.max(0,s.index-1);save();renderSession();scrollTo(0,0)};const lastIndex=s.index===w.ex.length-1;$('#nextExercise').textContent=lastIndex?'Revisar e finalizar →':'Próximo →';$('#nextExercise').onclick=()=>lastIndex?reviewWorkout():nextExercise();
}
function setSignal(sig){
  clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;const it=currentItem();if(!it)return;
  it.difficulty=it.difficulty===sig?'':sig;save();renderSession();
  if(it.difficulty&&data.autoAdvance)autoAdvanceTimer=setTimeout(()=>{autoAdvanceTimer=null;nextExercise()},350);
}
function nextExercise(){const s=currentSession();if(!s)return;const max=WORKOUTS[s.workout].ex.length-1;if(s.index<max){s.index++;save();renderSession();scrollTo(0,0)}else reviewWorkout()}

// Nada é gravado sem esta revisão: a dificuldade registrada não encerra o treino sozinha.
function collectItems(){
 const s=currentSession();if(!s)return[];const w=WORKOUTS[s.workout];if(!w)return[];
 return s.items.map((it,i)=>{const ex=w.ex[i];if(!ex)return null;const hasValues=(it.sets||[]).some(set=>fieldsFor(ex).some(f=>(set[f.k]??'')!==''));if(!hasValues&&!it.difficulty)return null;return{id:it.id,name:ex.name,sets:it.sets,difficulty:['v','a','r'].includes(it.difficulty)?it.difficulty:'',summary:itemSummary(ex,it)}}).filter(Boolean);
}
function reviewWorkout(){
 const s=currentSession();if(!s)return;const w=WORKOUTS[s.workout];if(!w){data.inProgress=null;save();toast('A ficha mudou. O treino em andamento foi encerrado.');showView('home');return}
 const items=collectItems();if(!items.length){toast('Nada anotado ainda.');return}const falta=w.ex.length-items.length;
 $('#finishSub').innerHTML=`<b>${items.length} de ${w.ex.length}</b> exercícios registrados${falta?` · ${falta} sem anotação`:''}. Depois de finalizar, o treino vai para o histórico.`;
 $('#finishList').innerHTML=items.map(it=>{const ex=findEx(it.id)||{kind:'strength'},d=it.difficulty;return`<div class="hist-line"><span>${escHtml(it.name)}</span><span>${escHtml(itemSummary(ex,it))} ${d?`<span class="difficulty-inline"><i class="difficulty-dot ${d}"></i>${dificuldadeLabel(d)}</span>`:''}</span></div>`}).join('');
 const wrap=$('#finishDateWrap'),inp=$('#finishDateInput'),note=$('#finishDateNote');
 if(wrap&&inp&&note&&diaLocalAntesDeHoje(s.started)){
   wrap.hidden=false;inp.value=localDayKey();
   note.innerHTML=`Este treino foi aberto em <b>${fmtDia(s.started)}</b> e você está finalizando em <b>${fmtDia(new Date())}</b>. Em que dia você treinou?`;
 }else if(wrap){wrap.hidden=true;if(inp)inp.value='';if(note)note.textContent=''}
 $('#finishOk').textContent=falta?'Finalizar assim mesmo':'Finalizar treino';$('#dlgFinish').showModal();
}
function finishWorkout(){
 const s=currentSession();if(!s)return;if(!WORKOUTS[s.workout]){data.inProgress=null;save();try{$('#dlgFinish').close()}catch(e){}toast('A ficha mudou. O treino em andamento foi encerrado.');showView('home');return}
 const items=collectItems();if(!items.length){toast('Nada anotado ainda.');return}
 const agora=new Date(),iso=agora.toISOString();let dataManual='';
 const fin=$('#finishDateWrap'),inp=$('#finishDateInput');
 if(fin&&!fin.hidden&&inp?.value){
   if(dataNoFuturo(inp.value)){toast('A data do treino não pode estar no futuro.');return}
   if(inp.value!==localDayKey(agora)){dataManual=isoComDiaLocal(inp.value,iso);if(!dataManual){toast('Data do treino inválida.');return}}
 }
 data.history.unshift({id:novoId('treino'),workout:s.workout,iso,started:s.started,dataManual,phase:s.phase,weeklyGoal:(PHASES[s.phase]||PHASES[0]).weekly,items});data.history=data.history.slice(0,180);data.inProgress=null;save();calendarCursor=new Date(new Date().getFullYear(),new Date().getMonth(),1);try{$('#dlgFinish').close()}catch(e){}toast('Treino salvo. Braço firme.');showView('progress');
}
function abortSession(){if(!data.inProgress)return showView('home');if(confirm('Sair do treino? O que você já digitou ficará salvo para continuar depois.'))showView('home')}

/* O descanso e guardado como HORA DE TERMINO, nao como contagem regressiva.
   O iOS congela o JavaScript quando o app sai da tela; recalculando pelo relogio,
   o tempo continua correndo mesmo com o celular bloqueado ou em outro app.
   O que nao e possivel numa pagina web e ALERTAR em segundo plano. */
const REST_KEY='iogui-descanso';
function lerDescanso(){try{const r=localStorage.getItem(REST_KEY);return r?JSON.parse(r):null}catch(e){return null}}
function gravarDescanso(d){try{d?localStorage.setItem(REST_KEY,JSON.stringify(d)):localStorage.removeItem(REST_KEY)}catch(e){}}
function restanteDescanso(){const d=lerDescanso();if(!d)return null;return Math.round((d.fim-Date.now())/1000)}

/* Aviso sonoro. O iOS exige um gesto do usuario para liberar o audio, entao o
   contexto e destravado no toque que inicia o descanso. O som so sai com o app
   em primeiro plano: em segundo plano o iOS congela o JavaScript da pagina. */

let somTocado = false;
const BOWL_START = 0.37; // depois do silêncio inicial

function bowl(){
  return document.getElementById('bowlAudio');
}

// Chamado diretamente pelo toque em "Descanso".
// O mesmo <audio> toca apenas o trecho silencioso e é pausado antes da tigela.
// Isso libera este elemento para tocar depois no iPhone sem emitir som agora.
// O áudio não é mais pré-tocado ao iniciar o descanso.
// Isso evita que o Iogui tome a sessão de mídia do Spotify.

async function tocarTigela(mostrarErro=false){
  if(data.som && data.som.ativo === false) return false;
  const a=bowl();
  if(!a){
    if(mostrarErro) alert('Não encontrei o arquivo de áudio da tigela.');
    return false;
  }
  try{
    a.pause();
    a.currentTime=BOWL_START;
    const p=a.play();
    if(p && typeof p.then==='function') await p;
    if(navigator.vibrate)try{navigator.vibrate([90])}catch(e){}
    return true;
  }catch(e){
    console.warn('Iogui: áudio bloqueado pelo iPhone',e);
    if(mostrarErro){
      alert('O iPhone bloqueou o áudio. Aumente o volume de mídia e toque em “Testar som” novamente.');
    }
    return false;
  }
}

function tocarBipe(){
  return tocarTigela(false);
}

function startTimer(sec,name){
  // Não toca nem "destrava" áudio neste clique. No iPhone, até um trecho
  // silencioso de <audio> pode assumir a sessão de mídia e pausar o Spotify.
  // A tigela só é tentada quando o cronômetro realmente chega a zero.
  gravarDescanso({fim:Date.now()+sec*1000,nome:name,total:sec,iniciado:Date.now(),origem:'botao-descanso'});
  somTocado = false;
  $('#timerLab').textContent=`Descanso · ${name}`;
  $('#timer').classList.add('on');
  tickDescanso(); clearInterval(timerId); timerId=setInterval(tickDescanso,250);
}

function tickDescanso(){
  const d=lerDescanso();
  if(!d){pararTimer();return}
  const falta=Math.round((d.fim-Date.now())/1000);
  if(falta<=0 && !somTocado && !document.hidden && d.origem==='botao-descanso'){
    somTocado = true;
    tocarBipe();
  }
  const chip=$('#restChip'), naSessao=$('#view-session')?.classList.contains('active');
  const txt = falta>0 ? String(falta) : '0';
  $('#timerT').textContent=txt;
  $('#chipT').textContent = falta>0 ? txt : 'Fim';
  $('#chipL').textContent = d.nome||'';
  chip.classList.toggle('done', falta<=0);
  $('#timer').classList.toggle('on', naSessao);
  chip.classList.toggle('on', !naSessao);
  if(falta<=-15){ gravarDescanso(null); pararTimer(); }
}

function pararTimer(){clearInterval(timerId);gravarDescanso(null);
  const t=$('#timer');if(t)t.classList.remove('on');
  const c=$('#restChip');if(c){c.classList.remove('on');c.classList.remove('done')}}

// ao voltar para o app, reconcilia com o relogio
function retomarDescanso(){
  const d=lerDescanso(); if(!d) return;
  const falta=Math.round((d.fim-Date.now())/1000);

  // Compatibilidade: timer antigo/inválido nunca pode tocar sozinho.
  if(!d.fim || !Number.isFinite(Number(d.fim)) || d.origem!=='botao-descanso'){
    gravarDescanso(null);pararTimer();return;
  }

  // Se terminou enquanto o app estava fora de foco, apenas avisa visualmente.
  // O som da tigela toca somente quando um descanso iniciado pelo botão chega
  // a zero com o Iogui em primeiro plano.
  if(falta<=0){
    somTocado=true;
    gravarDescanso(null);pararTimer();
    toast(`Descanso de ${d.nome||'exercício'} terminou.`);
    return;
  }

  somTocado=false;
  clearInterval(timerId); tickDescanso(); timerId=setInterval(tickDescanso,250);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)retomarDescanso()});
window.addEventListener('focus',retomarDescanso);
function openVideo(ex){
  let url='';
  try{url=urlVideoSegura(data.videos[ex.id]||'')}catch(e){toast('Link de vídeo inválido. Corrija em Ajustes.');return}
  if(!url)return;
  $('#videoTitle').textContent=ex.name;
  const body=$('#videoBody');body.replaceChildren();
  const yt=youtubeIdSeguro(url);
  if(yt){
    const wrap=document.createElement('div');wrap.style.cssText='aspect-ratio:9/16;background:#000';
    const frame=document.createElement('iframe');
    frame.style.cssText='width:100%;height:100%;border:0';
    frame.src=`https://www.youtube-nocookie.com/embed/${yt}?rel=0`;
    frame.title=`Execução: ${ex.name}`;
    frame.loading='lazy';frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');
    frame.setAttribute('allow','accelerometer; encrypted-media; gyroscope; picture-in-picture');
    frame.setAttribute('allowfullscreen','');
    wrap.appendChild(frame);body.appendChild(wrap);
  }else{
    const p=document.createElement('p');p.textContent='Abra o vídeo no aplicativo ou navegador de origem:';
    const btn=document.createElement('button');btn.className='btn blue';btn.textContent='Abrir vídeo';
    const small=document.createElement('p');small.className='tiny muted';small.style.wordBreak='break-all';small.textContent=url;
    btn.onclick=()=>window.open(url,'_blank','noopener,noreferrer');
    body.append(p,btn,small);
  }
  $('#dlgVideo').showModal();
}
// Enquanto o iframe existe, ele mantem a sessao de audio do sistema tomada e o
// Spotify nao volta sozinho. Destruir no fechamento libera o audio.
$('#dlgVideo').addEventListener('close',()=>{const b=$('#videoBody');b.querySelectorAll('iframe').forEach(f=>{f.src='about:blank';f.remove()});b.innerHTML=''});


/* ---------- Evolução semanal por exercício ---------- */
function media(nums){
  const v=nums.filter(n=>Number.isFinite(n));
  return v.length?v.reduce((a,b)=>a+b,0)/v.length:null;
}
function fmt1(v){
  if(v===null||v===undefined||!Number.isFinite(Number(v)))return '—';
  return new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1}).format(Number(v));
}
function metricasEvolucao(ex){
  if(ex.kind==='plank')return{primary:'hold',primaryLabel:'Tempo',primaryUnit:'s/lado',secondary:null,secondaryLabel:''};
  if(ex.kind==='bird')return{primary:'reps',primaryLabel:'Repetições',primaryUnit:'reps/lado',secondary:'hold',secondaryLabel:'s'};
  if(ex.kind==='curl')return{primary:'reps',primaryLabel:'Repetições',primaryUnit:'reps',secondary:'hold',secondaryLabel:'s'};
  if(ex.kind==='pallof')return{primary:'load',primaryLabel:'Carga',primaryUnit:'kg',secondary:'hold',secondaryLabel:'s/lado'};
  return{primary:'load',primaryLabel:'Carga',primaryUnit:'kg',secondary:'reps',secondaryLabel:'reps'};
}
function sessaoParaEvolucao(ex,it){
  if(!it||!Array.isArray(it.sets))return null;
  const m=metricasEvolucao(ex);
  const prim=media(it.sets.map(s=>numeric(s?.[m.primary])).filter(n=>n!==null));
  if(prim===null)return null;
  const sec=m.secondary?media(it.sets.map(s=>numeric(s?.[m.secondary])).filter(n=>n!==null)):null;
  return{primary:prim,secondary:sec};
}
function semanaFimLabel(ws){
  const ini=new Date(ws),fim=new Date(ws+6*864e5);
  const a=ini.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
  const b=fim.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
  return `${a}–${b}`;
}
function labelSemanaCurto(ws,longo=false){
  const d=new Date(ws);
  if(longo)return d.toLocaleDateString('pt-BR',{month:'short',year:'2-digit'}).replace('.','');
  return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
}
function dadosSemanaisExercicio(ex){
  const atual=weekStart(new Date()),map=new Map(),hist=[...data.history].sort((a,b)=>new Date(dataSessao(a))-new Date(dataSessao(b)));
  hist.forEach(h=>{
    const ws=weekStart(new Date(dataSessao(h)));
    const it=(h.items||[]).find(x=>x.id===ex.id);
    if(!it)return;
    const s=sessaoParaEvolucao(ex,it);if(!s)return;
    if(!map.has(ws))map.set(ws,[]);
    map.get(ws).push(s);
  });
  const fechar=(ws,sessoes)=>({
    week:ws,
    primary:media(sessoes.map(s=>s.primary)),
    secondary:media(sessoes.map(s=>s.secondary).filter(n=>n!==null)),
    sessions:sessoes.length
  });
  const closed=[...map.entries()].filter(([ws])=>ws<atual).map(([ws,s])=>fechar(ws,s)).sort((a,b)=>a.week-b.week);
  const current=map.has(atual)?fechar(atual,map.get(atual)):null;
  return{closed,current};
}
function periodizarEvolucao(points){
  if(evoPeriod==='all')return points;
  const n=Number(evoPeriod)||12;
  return points.slice(-n);
}
function tickStepEvolucao(n){
  if(n<=12)return 1;
  return Math.max(1,Math.ceil(n/8));
}
function exComMaisHistorico(){
  const exs=allExercisesUnique();
  if(!exs.length)return null;
  let best=exs[0],score=-1;
  exs.forEach(ex=>{const s=data.history.reduce((acc,h)=>acc+((h.items||[]).some(it=>it.id===ex.id)?1:0),0);if(s>score){score=s;best=ex}});
  return best;
}
function renderEvolution(){
  const sel=$('#evoExercise'),chart=$('#evoChart'),sum=$('#evoSummary'),cur=$('#evoCurrent'),detail=$('#evoDetail');
  if(!sel||!chart||!sum||!cur||!detail)return;

  const exs=allExercisesUnique();
  if(!exs.length){
    sel.innerHTML='';chart.innerHTML='<div class="evo-empty">Nenhum exercício disponível.</div>';sum.innerHTML='';cur.textContent='';detail.textContent='';return;
  }
  if(!evoExerciseId||!exs.some(e=>e.id===evoExerciseId))evoExerciseId=(exComMaisHistorico()||exs[0]).id;

  sel.innerHTML=exs.map(ex=>`<option value="${escHtml(ex.id)}" ${ex.id===evoExerciseId?'selected':''}>${escHtml(ex.name)}</option>`).join('');
  sel.onchange=()=>{evoExerciseId=sel.value;evoSelectedWeek=null;renderEvolution()};

  $$('.evo-period').forEach(b=>{
    b.classList.toggle('on',b.dataset.evoPeriod===evoPeriod);
    b.onclick=()=>{evoPeriod=b.dataset.evoPeriod;evoSelectedWeek=null;renderEvolution()};
  });

  const ex=findEx(evoExerciseId)||exs[0],met=metricasEvolucao(ex),raw=dadosSemanaisExercicio(ex),pts=periodizarEvolucao(raw.closed);

  if(raw.current){
    const sec=raw.current.secondary!==null?` · ${fmt1(raw.current.secondary)} ${met.secondaryLabel}`:'';
    cur.innerHTML=`<b>Semana atual em andamento:</b> ${fmt1(raw.current.primary)} ${met.primaryUnit}${sec} · ${raw.current.sessions} treino${raw.current.sessions>1?'s':''}. Ainda não entra na curva.`;
  }else{
    cur.innerHTML='<b>Semana atual em andamento:</b> ainda sem registro deste exercício.';
  }

  if(!pts.length){
    sum.innerHTML='<div class="mini"><b>—</b><span>Evolução</span></div><div class="mini"><b>—</b><span>Melhor semana</span></div>';
    chart.innerHTML='<div class="evo-empty">Ainda não há uma semana encerrada com dados deste exercício.</div>';
    detail.textContent='O primeiro ponto aparecerá quando a semana atual terminar.';
    return;
  }

  const first=pts[0],last=pts[pts.length-1],best=pts.reduce((a,b)=>b.primary>a.primary?b:a,pts[0]);
  const delta=first.primary!==0?((last.primary-first.primary)/Math.abs(first.primary))*100:null;
  const deltaTxt=delta===null?'—':`${delta>=0?'+':''}${fmt1(delta)}%`;
  sum.innerHTML=`<div class="mini"><b>${fmt1(first.primary)} → ${fmt1(last.primary)} ${met.primaryUnit}</b><span>${deltaTxt} · ${pts.length} semana${pts.length>1?'s':''}</span></div><div class="mini"><b>${fmt1(best.primary)} ${met.primaryUnit}</b><span>Melhor semana · ${labelSemanaCurto(best.week)}</span></div>`;

  const W=620,H=300,L=52,R=16,T=26,B=72,plotW=W-L-R,plotH=H-T-B;
  const vals=pts.map(p=>p.primary),minV=Math.min(...vals),maxV=Math.max(...vals);
  let span=maxV-minV;
  if(span===0)span=Math.max(1,Math.abs(maxV)*.15||1);
  let yMin=Math.max(0,minV-span*.18),yMax=maxV+span*.18;
  if(yMax===yMin)yMax=yMin+1;

  const x=(i)=>pts.length===1?L+plotW/2:L+(i/(pts.length-1))*plotW;
  const y=(v)=>T+((yMax-v)/(yMax-yMin))*plotH;
  const yTicks=4;
  let svg=`<svg class="evo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução semanal de ${escHtml(ex.name)}">`;

  for(let i=0;i<=yTicks;i++){
    const v=yMax-(i/yTicks)*(yMax-yMin),yy=T+(i/yTicks)*plotH;
    svg+=`<line class="evo-grid" x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}"/>`;
    svg+=`<text class="evo-ylabel" x="${L-7}" y="${yy+3}" text-anchor="end">${escHtml(fmt1(v))}</text>`;
  }
  svg+=`<line class="evo-axis" x1="${L}" y1="${T}" x2="${L}" y2="${T+plotH}"/><line class="evo-axis" x1="${L}" y1="${T+plotH}" x2="${W-R}" y2="${T+plotH}"/>`;
  svg+=`<text class="evo-axis-title" x="${L}" y="13">${escHtml(met.primaryLabel)} (${escHtml(met.primaryUnit)})</text>`;

  const poly=pts.map((p,i)=>`${x(i)},${y(p.primary)}`).join(' ');
  if(pts.length>1)svg+=`<polyline class="evo-line" points="${poly}"/>`;

  const step=tickStepEvolucao(pts.length),longAxis=pts.length>26;
  pts.forEach((p,i)=>{
    const xx=x(i),yy=y(p.primary),selected=evoSelectedWeek===p.week?' active':'';
    svg+=`<circle class="evo-dot${selected}" data-evo-index="${i}" cx="${xx}" cy="${yy}" r="${pts.length>40?3.5:4.8}"/>`;
    const show=(i%step===0)||i===pts.length-1;
    if(show){
      const sec=p.secondary!==null?`(${fmt1(p.secondary)} ${met.secondaryLabel})`:'';
      svg+=`<text class="evo-xlabel" x="${xx}" y="${T+plotH+18}" text-anchor="middle"><tspan x="${xx}" dy="0">${escHtml(labelSemanaCurto(p.week,longAxis))}</tspan>${sec?`<tspan x="${xx}" dy="11">${escHtml(sec)}</tspan>`:''}</text>`;
    }
  });
  svg+='</svg>';
  chart.innerHTML=svg;

  const showDetail=(p)=>{
    evoSelectedWeek=p.week;
    const sec=p.secondary!==null?` · ${fmt1(p.secondary)} ${met.secondaryLabel}`:'';
    detail.innerHTML=`<b>${semanaFimLabel(p.week)}</b> · ${fmt1(p.primary)} ${met.primaryUnit}${sec} · média de ${p.sessions} treino${p.sessions>1?'s':''} na semana.`;
    chart.querySelectorAll('.evo-dot').forEach((c,j)=>c.classList.toggle('active',pts[j].week===p.week));
  };
  const initial=pts.find(p=>p.week===evoSelectedWeek)||last;
  showDetail(initial);
  chart.querySelectorAll('.evo-dot').forEach((c,i)=>c.onclick=()=>showDetail(pts[i]));
}

/* ---------- Sopro Firme ---------- */
function pranaSemana(ws){return (data.cardio||[]).filter(c=>weekStart(new Date(c.iso))===ws).reduce((a,c)=>a+Number(c.prana||0),0)}
function soproState(){
 const one=7*864e5,current=weekStart(new Date()),sessions=[...(data.cardio||[])].filter(c=>Number.isFinite(Date.parse(c.iso))).sort((a,b)=>new Date(a.iso)-new Date(b.iso));
 const atual=pranaSemana(current),faltam=Math.max(0,PRANA_META-atual);
 if(!sessions.length)return{virgem:true,active:false,weeks:0,current:atual,faltam};
 let w=weekStart(new Date(sessions[0].iso)),active=false,weeks=0;
 while(w<current){const total=pranaSemana(w);if(total>=PRANA_META){active=true;weeks++}else{active=false;weeks=0}w+=one}
 if(atual>0&&!active)active=true;
 return{virgem:false,active,weeks,current:atual,faltam};
}
function renderSoproHome(){
 const st=soproState(),score=$('#soproScore'),txt=$('#soproTxt'),bar=$('#soproBar'),pr=$('#soproPrana'),halo=$('#soproHalo');if(!score||!txt||!bar||!pr||!halo)return;
 const level=!st.active&&st.current===0?0:(st.current>=PRANA_META||st.weeks>0?2:1);
 paintSoproYogi('#miniSoproYogi',level,'sopro-yogi');
 pr.textContent=`${st.current} / ${PRANA_META}`;bar.style.width=`${Math.min(100,(st.current/PRANA_META)*100)}%`;
 halo.className='sopro-halo '+(st.active||st.current>0?'active':'off')+(st.current>=PRANA_META?' goal':'');
 if(st.weeks>0)score.innerHTML=`<b class="arm-weeks">${st.weeks}</b> semana${st.weeks>1?'s':''} em Sopro Firme`;
 else if(st.active)score.textContent='Sopro firme';else if(st.virgem)score.textContent='Sopro em repouso';else score.textContent='O sopro afrouxou';
 if(st.virgem)txt.textContent='60 de prana nesta semana acendem o Sopro Firme.';
 else if(!st.active)txt.textContent=`O sopro afrouxou. Uma sessão já restaura o estado. Faltam ${st.faltam} de prana esta semana.`;
 else if(st.weeks===0)txt.textContent=`Sopro firme. A contagem começa no fim desta semana.${st.faltam?` Faltam ${st.faltam} de prana.`:''}`;
 else txt.textContent=st.faltam?`Faltam ${st.faltam} de prana esta semana.`:'Meta semanal atingida.';
}
function abrirCardio(){
 $('#cardioMinutos').value='';$('#cardioModalidade').value='caminhada';$('#cardioEsforco').value='moderado';atualizarPreviewCardio();$('#dlgCardio').showModal();
}
function atualizarPreviewCardio(){const p=calcularPrana($('#cardioModalidade')?.value,Number($('#cardioMinutos')?.value||0),$('#cardioEsforco')?.value||'moderado');const el=$('#cardioPreview');if(el)el.textContent=String(p)}
function salvarCardio(){
 const modalidade=$('#cardioModalidade').value,esforco=$('#cardioEsforco').value,minutos=Math.round(Number($('#cardioMinutos').value));if(!CARDIO_MULT[modalidade]||!ESFORCO_MULT[esforco]||!Number.isFinite(minutos)||minutos<1||minutos>600){alert('Informe uma modalidade e minutos válidos.');return}
 const c={id:novoId('cardio'),iso:new Date().toISOString(),modalidade,minutos,esforco,prana:calcularPrana(modalidade,minutos,esforco)};data.cardio=[c,...(data.cardio||[])].slice(0,MAX_CARDIO_ENTRIES);save();$('#dlgCardio').close();renderHome();if($('#view-progress')?.classList.contains('active'))renderProgress();toast(`${c.prana} de prana registrados.`);
}
function ultimasSemanasPrana(n=12){const one=7*864e5,current=weekStart(new Date()),out=[];for(let i=n-1;i>=0;i--){const ws=current-i*one;out.push({week:ws,prana:pranaSemana(ws),current:ws===current})}return out}
function renderPranaChart(){
 const box=$('#pranaChart');if(!box)return;const pts=ultimasSemanasPrana(12),W=620,H=230,L=44,R=14,T=22,B=45,pW=W-L-R,pH=H-T-B,max=Math.max(PRANA_META,...pts.map(p=>p.prana),1),yMax=Math.max(PRANA_META,max*1.12),x=i=>L+(i/(pts.length-1))*pW,y=v=>T+((yMax-v)/yMax)*pH;
 let svg=`<svg class="prana-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Prana nas últimas 12 semanas">`;
 for(let i=0;i<=3;i++){const v=yMax-(i/3)*yMax,yy=T+(i/3)*pH;svg+=`<line class="prana-grid" x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}"/><text class="prana-label" x="${L-6}" y="${yy+3}" text-anchor="end">${Math.round(v)}</text>`}
 const gy=y(PRANA_META);svg+=`<line class="prana-goal" x1="${L}" y1="${gy}" x2="${W-R}" y2="${gy}"/><text class="prana-label" x="${W-R-2}" y="${gy-4}" text-anchor="end">meta 60</text><line class="prana-axis" x1="${L}" y1="${T}" x2="${L}" y2="${T+pH}"/><line class="prana-axis" x1="${L}" y1="${T+pH}" x2="${W-R}" y2="${T+pH}"/>`;
 if(pts.length>1)svg+=`<polyline class="prana-line-svg" points="${pts.map((p,i)=>`${x(i)},${y(p.prana)}`).join(' ')}"/>`;
 pts.forEach((p,i)=>{const xx=x(i),yy=y(p.prana);svg+=`<circle class="prana-dot${p.current?' current':''}" cx="${xx}" cy="${yy}" r="4.5"/><text class="prana-label" x="${xx}" y="${T+pH+17}" text-anchor="middle">${labelSemanaCurto(p.week,false)}</text><text class="prana-label" x="${xx}" y="${yy-8}" text-anchor="middle">${p.prana}</text>`});
 svg+='</svg>';box.innerHTML=svg;
}
function renderCardioHistory(){
 const box=$('#cardioHistory');if(!box)return;const arr=[...(data.cardio||[])].sort((a,b)=>new Date(b.iso)-new Date(a.iso));if(!arr.length){box.innerHTML='<div class="cardio-empty">Nenhuma sessão de cardio registrada ainda.</div>';return}
 box.innerHTML=arr.map(c=>{const d=new Date(c.iso).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'});return`<div class="cardio-row"><div><b>${CARDIO_LABEL[c.modalidade]||escHtml(c.modalidade)} · ${c.minutos} min</b><span>${d} · esforço ${ESFORCO_LABEL[c.esforco]||escHtml(c.esforco)}</span><button class="cardio-delete" data-cardio-delete="${escHtml(c.id)}">Apagar sessão</button></div><span class="cardio-prana">${c.prana} prana</span></div>`}).join('');
 $$('[data-cardio-delete]').forEach(b=>b.onclick=()=>apagarCardio(b.dataset.cardioDelete));
}
function apagarCardio(id){const c=(data.cardio||[]).find(x=>x.id===id);if(!c)return;if(!confirm(`Apagar ${CARDIO_LABEL[c.modalidade]||'esta sessão'} de ${c.minutos} min (${c.prana} prana)?`))return;data.cardio=(data.cardio||[]).filter(x=>x.id!==id);save();renderSoproHome();renderPranaChart();renderCardioHistory();toast('Sessão de cardio apagada. Sopro recalculado.');}

/* ---------- Diário da manhã ---------- */
const DIARIO_DEPOIS_KEY='iogui-diario-depois';
const DIARIO_VISIVEIS=3;
let diarioForm={lombar:null,sono:null}, diarioTodos=false;
function registroDoDia(dia){return (data.diario||[]).find(r=>r.dia===dia)||null}
function diaAnterior(dia){const [a,m,d]=dia.split('-').map(Number);return localDayKey(new Date(a,m-1,d-1))}
function fmtDiaChave(dia){const [a,m,d]=dia.split('-');return `${d}/${m}/${a.slice(2)}`}
function treinosDoDia(dia){return [...new Set((data.history||[]).filter(h=>localDayKey(dataSessao(h))===dia).map(h=>String(h.workout)))].sort()}
function marcarEscala(sel,campo){$$(sel+' button').forEach(b=>{const on=Number(b.dataset.v)===diarioForm[campo];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function atualizarDiarioForm(){
  marcarEscala('#diarioLombar','lombar');marcarEscala('#diarioSono','sono');
  const temLocal=!!$('#diarioLocal').value;$('#diarioGrauWrap').hidden=!temLocal;
  $('#diarioTipoWrap').hidden=!(diarioForm.lombar>0||temLocal);
  $('#diarioAlerta').hidden=$('#diarioTipoWrap').hidden||$('#diarioTipo').value!=='irradia';
}
function carregarDiario(dia){
  const r=registroDoDia(dia);diarioForm={lombar:r?r.lombar:null,sono:r?r.sono:null};
  $('#diarioDia').value=dia;$('#diarioDia').max=localDayKey();
  $('#diarioLocal').value=r?.outroLocal||'';$('#diarioGrau').value=r?.outroGrau?String(r.outroGrau):'';$('#diarioTipo').value=r?.tipoDor||'';
  $('#diarioPeso').checked=!!r?.carregouPesoOntem;$('#diarioTeclado').checked=!!r?.tocouTecladoOntem;$('#diarioParado').checked=!!r?.muitoParadoOntem;$('#diarioObs').value=r?.obs||'';
  $('#diarioVespera').textContent=dia===localDayKey()?'Ontem eu…':`No dia anterior (${fmtDiaChave(diaAnterior(dia))}) eu…`;
  $('#diarioInfo').textContent=r?`Preenchido em ${fmtDia(r.iso,true)} às ${r.hora}. Salvar de novo altera este registro.`:'O dia e a hora do preenchimento ficam gravados.';
  atualizarDiarioForm();
}
function abrirDiario(dia=localDayKey()){carregarDiario(dia);const d=$('#dlgDiario');if(!d.open)d.showModal();d.scrollTop=0}
function salvarDiario(){
  const dia=diaSeguro($('#diarioDia').value);
  if(!dia||dataNoFuturo(dia)){alert('Escolha um dia válido, até hoje.');return}
  if(diarioForm.lombar===null){alert('Marque a dor na lombar, de 0 a 10. Sem dor é 0.');return}
  if(diarioForm.sono===null){alert('Marque a qualidade do sono.');return}
  const local=$('#diarioLocal').value;
  if(local&&!$('#diarioGrau').value){alert('Escolha o grau da dor no outro lugar.');return}
  const antigo=registroDoDia(dia),agora=new Date();
  const r=registroDiarioSeguro({id:antigo?.id,dia,iso:antigo?.iso||agora.toISOString(),hora:antigo?.hora||horaLocal(agora),editado:antigo?agora.toISOString():'',
    lombar:diarioForm.lombar,outroLocal:local,outroGrau:$('#diarioGrau').value,tipoDor:diarioForm.lombar>0||local?$('#diarioTipo').value:'',sono:diarioForm.sono,
    carregouPesoOntem:$('#diarioPeso').checked,tocouTecladoOntem:$('#diarioTeclado').checked,muitoParadoOntem:$('#diarioParado').checked,obs:$('#diarioObs').value});
  if(!r){alert('Não foi possível salvar este registro.');return}
  data.diario=diarioSeguro([r,...(data.diario||[]).filter(x=>x.dia!==dia)]);save();$('#dlgDiario').close();
  renderDiarioHome();if($('#view-progress').classList.contains('active'))renderDiarioHistory();
  toast(antigo?'Registro atualizado.':`Registro salvo às ${r.hora}.`);
}
function resumoDiario(r){return `Lombar ${r.lombar}/10 · sono ${SONO_LABEL[r.sono].toLowerCase()}`}
function renderDiarioHome(){
  const r=registroDoDia(localDayKey());
  $('#diarioResumo').textContent=r?`${resumoDiario(r)} · preenchido às ${r.hora}`:'Como você acordou? Leva uns 10 segundos.';
  const b=$('#diarioOpen');b.textContent=r?'Ver ou alterar':'Registrar a manhã';b.classList.toggle('sec',!!r);
}
function renderDiarioHistory(){
  const box=$('#diarioHistory'),arr=data.diario||[];
  if(!arr.length){box.innerHTML='<div class="cardio-empty">Nenhuma manhã registrada ainda.</div>';return}
  box.innerHTML=(diarioTodos?arr:arr.slice(0,DIARIO_VISIVEIS)).map(r=>{
    const treinos=treinosDoDia(diaAnterior(r.dia)),linhas=[`Véspera: ${treinos.length?'treino '+treinos.join(' e '):'sem treino'}${r.carregouPesoOntem?' · carregou peso':''}${r.tocouTecladoOntem?' · tocou teclado':''}${r.muitoParadoOntem?' · muito tempo parado':''}`];
    if(r.outroLocal)linhas.push(`${DOR_LOCAIS[r.outroLocal]} ${r.outroGrau}/10`);
    if(r.tipoDor)linhas.push(`Tipo: ${DOR_TIPOS[r.tipoDor].toLowerCase()}`);
    if(r.obs)linhas.push(r.obs);
    linhas.push(`Preenchido em ${fmtDia(r.iso,true)} às ${r.hora}${r.editado?' · alterado depois':''}`);
    return `<details class="diario-row"><summary>${fmtDiaChave(r.dia).slice(0,5)} · ${escHtml(resumoDiario(r))}</summary><div class="diario-corpo">${linhas.map(l=>`<span>${escHtml(l)}</span>`).join('')}<div class="diario-row-acoes"><button class="editor-mini" data-diario-edit="${r.dia}">Alterar</button><button class="editor-mini danger" data-diario-del="${r.dia}">Apagar</button></div></div></details>`}).join('')
    +(arr.length>DIARIO_VISIVEIS?`<button class="diario-mais" id="diarioMais">${diarioTodos?'Mostrar só os últimos':`Ver todos (${arr.length})`}</button>`:'');
  const mais=$('#diarioMais');if(mais)mais.onclick=()=>{diarioTodos=!diarioTodos;renderDiarioHistory()};
  $$('[data-diario-edit]').forEach(b=>b.onclick=()=>abrirDiario(b.dataset.diarioEdit));
  $$('[data-diario-del]').forEach(b=>b.onclick=()=>apagarDiario(b.dataset.diarioDel));
}
function apagarDiario(dia){if(!confirm(`Apagar o registro da manhã de ${fmtDiaChave(dia)}?`))return;data.diario=(data.diario||[]).filter(r=>r.dia!==dia);save();renderDiarioHistory();toast('Registro apagado.')}
function adiarDiario(){try{localStorage.setItem(DIARIO_DEPOIS_KEY,localDayKey())}catch(e){}$('#dlgDiario').close()}
/* Pergunta sozinho uma vez por dia; nunca por cima de outro aviso nem no meio de um treino. */
function perguntarDiario(){
  const hoje=localDayKey();let adiado='';try{adiado=localStorage.getItem(DIARIO_DEPOIS_KEY)||''}catch(e){}
  if(registroDoDia(hoje)||adiado===hoje||document.querySelector('dialog[open]'))return false;
  showView('home');abrirDiario(hoje);return true;
}

/* ---------- Calendário mensal de musculação ---------- */
const CAL_COLORS={A:'#2f7a53',B:'#d19a5a',C:'#3586e4',D:'#7467a8'},CAL_PALETTE=['#2f7a53','#d19a5a','#3586e4','#8b5a2b','#c84e3a','#7467a8'];
function corTreino(k){if(CAL_COLORS[k])return CAL_COLORS[k];let h=0;for(const c of String(k||''))h=(h+c.charCodeAt(0))%CAL_PALETTE.length;return CAL_PALETTE[h]}
function chaveDia(y,m,d){return`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function renderCalendar(){
 const title=$('#calendarTitle'),grid=$('#calendarGrid'),legend=$('#calendarLegend');if(!title||!grid||!legend)return;const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth(),nome=calendarCursor.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});title.textContent=nome.charAt(0).toUpperCase()+nome.slice(1);
 const porDia=new Map();(data.history||[]).forEach(h=>{const d=new Date(dataSessao(h));if(!h?.workout||!Number.isFinite(d.getTime())||d.getFullYear()!==y||d.getMonth()!==m)return;const k=chaveDia(y,m,d.getDate());if(!porDia.has(k))porDia.set(k,[]);porDia.get(k).push(String(h.workout))});
 const first=new Date(y,m,1),offset=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),today=localDayKey();let html='';for(let i=0;i<offset;i++)html+='<div class="calendar-day empty"></div>';
 for(let d=1;d<=days;d++){const key=chaveDia(y,m,d),treinos=[...new Set(porDia.get(key)||[])],badges=treinos.map(k=>`<span class="calendar-badge" style="background:${corTreino(k)}" title="Treino ${escHtml(k)}">${escHtml(String(k).slice(0,2))}</span>`).join('');html+=`<div class="calendar-day ${key===today?'today':''}"><div class="calendar-number">${d}</div><div class="calendar-badges">${badges}</div></div>`}
 const used=offset+days,total=Math.ceil(used/7)*7;for(let i=used;i<total;i++)html+='<div class="calendar-day empty"></div>';grid.innerHTML=html;legend.innerHTML=chavesTreino().map(k=>`<span><i style="background:${corTreino(k)}"></i>Treino ${escHtml(k)}${WORKOUTS[k]?.day?` · ${escHtml(WORKOUTS[k].day)}`:''}</span>`).join('');
 $('#calendarPrev').onclick=()=>{calendarCursor=new Date(y,m-1,1);renderCalendar()};$('#calendarNext').onclick=()=>{calendarCursor=new Date(y,m+1,1);renderCalendar()};
}

function renderProgress(){
  const total=data.history.length,week=countThisWeek(),st=streakWeeks();
  $('#stats').innerHTML=`<div class="stat card"><b>${total}</b><span>treinos</span></div><div class="stat card"><b>${week}/${phase().weekly}</b><span>esta semana</span></div><div class="stat card"><b>${st}</b><span>semanas seguidas</span></div>`;
  renderDiarioHistory();renderCalendar();renderEvolution();renderPranaChart();renderCardioHistory();renderLoadProgress();
  const revisar=(data.history||[]).filter(precisaConferirData),f=$('#historyReviewFilter');
  if(f){f.hidden=!revisar.length;f.classList.toggle('on',historyReviewOnly);f.textContent=historyReviewOnly?`Mostrando ${revisar.length} com data a conferir · mostrar todos`:`${revisar.length} treino${revisar.length!==1?'s':''} com data a conferir.`;f.onclick=()=>{historyReviewOnly=!historyReviewOnly;renderProgress()}}
  const h=$('#history');h.innerHTML='';
  if(!data.history.length){h.innerHTML='<div class="card" style="padding:20px;text-align:center">Nenhum treino salvo ainda.</div>';return}
  let lista=[...data.history].sort((a,b)=>(Date.parse(dataSessao(b))||0)-(Date.parse(dataSessao(a))||0));
  if(historyReviewOnly)lista=lista.filter(precisaConferirData);
  lista.slice(0,30).forEach(s=>{
    if(!s.id)s.id=novoId('treino');const card=document.createElement('div');card.className='hist-card card';
    const date=fmtDia(dataSessao(s),true),revisar=precisaConferirData(s),marca=revisar?` <span class="date-review" title="Vale conferir esta data">⚠ <i>aberto em ${fmtDia(s.started)}</i></span>`:'';
    card.innerHTML=`<div class="hd"><b>Treino ${escHtml(s.workout)}</b><span>${date}${marca}</span></div>`+(s.items||[]).map(it=>{const ex=findEx(it.id)||{kind:'strength'},d=it.difficulty;return`<div class="hist-line"><span>${escHtml(it.name)}</span><span>${escHtml(itemSummary(ex,it))} ${d?`<span class="difficulty-inline"><i class="difficulty-dot ${d}"></i>${dificuldadeLabel(d)}</span>`:''}</span></div>`}).join('')+`<div class="hist-actions"><button class="hist-date" data-history-date="${escHtml(s.id)}">📅 Corrigir data</button><button class="hist-delete" data-history-id="${escHtml(s.id)}">🗑 Apagar este treino</button></div>`;
    h.appendChild(card)
  });
  save();$$('#history .hist-delete').forEach(b=>b.onclick=()=>askDelete(b.dataset.historyId));$$('#history .hist-date').forEach(b=>b.onclick=()=>abrirCorrecaoData(b.dataset.historyDate));
}

function abrirCorrecaoData(id){
  const s=data.history.find(x=>x.id===id);if(!s)return;pendingDateId=id;
  const efetiva=dataSessao(s),inp=$('#dataInput'),txt=$('#dataTxt'),av=$('#dataAviso'),reset=$('#dataReset');if(!inp||!txt||!av||!reset)return;
  inp.value=localDayKey(efetiva);
  txt.innerHTML=`Treino <b>${escHtml(s.workout)}</b>, hoje marcado em <b>${fmtDia(efetiva)}</b>. A sessão foi aberta em <b>${fmtDia(s.started)}</b> e finalizada em <b>${fmtDia(s.iso)}</b>.`;
  reset.hidden=!s.dataManual;atualizarAvisoData();try{$('#dlgData').showModal()}catch(e){}
}
function atualizarAvisoData(){
  const inp=$('#dataInput'),av=$('#dataAviso');if(!inp||!av)return;
  if(!inp.value){av.textContent='Escolha uma data válida.';return}
  if(dataNoFuturo(inp.value)){av.textContent='A data do treino não pode estar no futuro.';return}
  av.textContent=(dataAntesDoPrograma(inp.value)?'Atenção: esta data é anterior ao início do programa. ':'')+'Mudar a data pode mover o treino para outra semana. O braço da constância e as semanas seguidas serão recalculados na hora.';
}
function salvarCorrecaoData(){
  const s=data.history.find(x=>x.id===pendingDateId),inp=$('#dataInput');if(!s||!inp)return;
  if(!inp.value){toast('Escolha uma data válida.');return}if(dataNoFuturo(inp.value)){toast('A data do treino não pode estar no futuro.');return}
  const iso=isoComDiaLocal(inp.value,s.iso);if(!iso){toast('Data do treino inválida.');return}
  s.dataManual=iso;save();try{$('#dlgData').close()}catch(e){};pendingDateId=null;renderProgress();renderHome();toast('Data salva. Constância recalculada.');
}
function resetCorrecaoData(){
  const s=data.history.find(x=>x.id===pendingDateId);if(!s)return;s.dataManual='';save();try{$('#dlgData').close()}catch(e){};pendingDateId=null;renderProgress();renderHome();toast('Data voltou ao registro original.');
}

function askDelete(id){
  const s=data.history.find(x=>x.id===id);if(!s)return;
  pendingDelete=id;
  const d=new Date(dataSessao(s)).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'});
  $('#deleteTxt').innerHTML=`Treino <b>${escHtml(s.workout)}</b> de ${d}, com ${(s.items||[]).length} exercício${(s.items||[]).length!==1?'s':''}. Depois de apagar, <b>o braço da constância e as semanas seguidas serão recalculados na hora</b>.`;
  try{$('#dlgDelete').showModal()}catch(e){if(confirm($('#deleteTxt').textContent))apagarTreinoHistorico(id)}
}
function apagarTreinoHistorico(id){
  const antes=data.history.length;
  data.history=data.history.filter(x=>x.id!==id);
  pendingDelete=null;save();
  try{$('#dlgDelete').close()}catch(e){}
  renderProgress();renderHome();
  toast(data.history.length<antes?'Treino apagado. Constância recalculada.':'Nada foi apagado.');
}

function bestLoad(it){if(!it?.sets)return null;const vals=it.sets.map(s=>numeric(s.load)).filter(n=>n!=null);return vals.length?Math.max(...vals):null}
function renderLoadProgress(){const box=$('#loadProgress');let rows='<div class="progress-row h"><span>Exercício</span><span>Última</span><span>Tendência</span></div>';allExercisesUnique().filter(e=>e.kind==='strength'||e.kind==='pallof').forEach(ex=>{const rec=recentItemsFor(ex.id,2),a=bestLoad(rec[0]?.it),b=bestLoad(rec[1]?.it);if(a==null)return;const arrow=b==null?'—':a>b?'↑':a<b?'↓':'→';const cls=a>b?'up':'same';rows+=`<div class="progress-row"><span>${escHtml(ex.name)}</span><span>${escHtml(a)} kg</span><span class="arrow ${cls}">${arrow}</span></div>`});box.innerHTML=rows}


function clone(v){return JSON.parse(JSON.stringify(v))}
function weekdayInferido(k,t){if(Number.isInteger(t?.weekday))return t.weekday;return ({A:2,B:4,C:6,D:1})[k]??null}
function programaAtualEditavel(){
  if(data.programa?.json){
    const v=validarPrograma(data.programa.json);
    if(v.ok)return clone({nome:data.programa.json.nome||v.nome||'Minha ficha',versao:data.programa.json.versao||v.versao||localDayKey(),treinos:data.programa.json.treinos||data.programa.json.workouts});
  }
  const treinos={};
  Object.entries(WORKOUTS).forEach(([k,t])=>{treinos[k]={day:t.day||k,weekday:weekdayInferido(k,t),grupo:t.grupo||'musculacao',bloqueadoFase0:!!(t.bloqueadoFase0??(k==='B')),ex:clone(t.ex)}});
  return {nome:'Minha ficha do Iogui',versao:localDayKey(),treinos};
}
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
function abrirEditorPrograma(){
  editorProgram=programaAtualEditavel();
  $('#editProgramName').value=editorProgram.nome||'Minha ficha';
  $('#editProgramVersion').value=editorProgram.versao||localDayKey();
  renderEditorPrograma();
  $('#dlgProgramEditor').showModal();
}
function renderEditorPrograma(){
  const box=$('#editorWorkouts');box.innerHTML='';
  Object.entries(editorProgram.treinos||{}).forEach(([k,t])=>{
    const card=document.createElement('div');card.className='editor-workout';
    const opts=DIAS.map((d,i)=>`<option value="${i}" ${weekdayInferido(k,t)===i?'selected':''}>${d}</option>`).join('');
    card.innerHTML=`<div class="editor-workout-head"><b>Treino ${escHtml(k)}</b><span>${escHtml(t.day||'')}</span></div>
      <div class="settings-actions">
        <div class="form-row"><label>Dia da semana</label><select data-wday="${escHtml(k)}">${opts}</select></div>
        <div class="form-row"><label>Nome do dia</label><input data-day="${escHtml(k)}" value="${escHtml(t.day||'')}"></div>
      </div>
      <div class="form-row" style="margin:4px 0 8px"><label>Grupo</label><select data-grupo="${escHtml(k)}"><option value="musculacao" ${(t.grupo||'musculacao')==='musculacao'?'selected':''}>Musculação</option><option value="coluna" ${t.grupo==='coluna'?'selected':''}>Coluna</option></select></div>
      <label class="toggle" style="margin:4px 0 8px"><input type="checkbox" data-lock="${escHtml(k)}" ${t.bloqueadoFase0?'checked':''}> Bloquear na fase inicial</label>
      <div class="editor-ex-list"></div>
      <button class="editor-add" data-add="${escHtml(k)}">+ adicionar exercício</button>`;
    const list=card.querySelector('.editor-ex-list');
    (t.ex||[]).forEach((ex,i)=>{
      const row=document.createElement('div');row.className='editor-ex';
      row.innerHTML=`<div><b>${escHtml(ex.name)}</b><small>${escHtml(ex.target)} · descanso ${Number(ex.rest)||0}s · ${escHtml(ex.kind||'strength')}</small></div>
        <div class="editor-ex-actions">
          <button class="editor-mini" data-edit="${escHtml(k)}" data-i="${i}">Editar</button>
          <button class="editor-mini" data-up="${escHtml(k)}" data-i="${i}" ${i===0?'disabled':''}>↑</button>
          <button class="editor-mini" data-down="${escHtml(k)}" data-i="${i}" ${i===t.ex.length-1?'disabled':''}>↓</button>
          <button class="editor-mini danger" data-del="${escHtml(k)}" data-i="${i}">×</button>
        </div>`;
      list.appendChild(row)
    });
    box.appendChild(card)
  });
  $$('[data-wday]').forEach(s=>s.onchange=()=>{const k=s.dataset.wday;editorProgram.treinos[k].weekday=+s.value});
  $$('[data-day]').forEach(i=>i.oninput=()=>{editorProgram.treinos[i.dataset.day].day=i.value});
  $$('[data-grupo]').forEach(i=>i.onchange=()=>{editorProgram.treinos[i.dataset.grupo].grupo=i.value});
  $$('[data-lock]').forEach(i=>i.onchange=()=>{editorProgram.treinos[i.dataset.lock].bloqueadoFase0=i.checked});
  $$('[data-edit]').forEach(b=>b.onclick=()=>abrirEditorExercicio(b.dataset.edit,+b.dataset.i,false));
  $$('[data-add]').forEach(b=>b.onclick=()=>abrirEditorExercicio(b.dataset.add,-1,true));
  $$('[data-up]').forEach(b=>b.onclick=()=>moverEx(b.dataset.up,+b.dataset.i,-1));
  $$('[data-down]').forEach(b=>b.onclick=()=>moverEx(b.dataset.down,+b.dataset.i,1));
  $$('[data-del]').forEach(b=>b.onclick=()=>removerEx(b.dataset.del,+b.dataset.i));
}
function moverEx(k,i,delta){
  const a=editorProgram.treinos[k].ex,j=i+delta;if(j<0||j>=a.length)return;
  [a[i],a[j]]=[a[j],a[i]];renderEditorPrograma()
}
function removerEx(k,i){
  const ex=editorProgram.treinos[k].ex[i];if(!ex)return;
  if((editorProgram.treinos[k].ex||[]).length<=1){toast('Cada treino precisa ter ao menos um exercício.');return}
  if(confirm(`Remover "${ex.name}" do Treino ${k}?`)){editorProgram.treinos[k].ex.splice(i,1);renderEditorPrograma()}
}
function idTemHistorico(id){return !!id && data.history.some(h=>(h.items||[]).some(it=>it.id===id))}
function abrirEditorExercicio(k,i,novo){
  const t=editorProgram.treinos[k];if(!t)return;
  const ex=novo?{id:'novo_'+Date.now(),name:'Novo exercício',target:'10-12',rest:90,kind:'strength',range:[10,12],tip:'Orientação de execução.'}:clone(t.ex[i]);
  editorCtx={k,i,novo,originalId:ex.id};
  $('#exerciseEditorTitle').textContent=novo?`Novo exercício · Treino ${k}`:`Editar exercício · Treino ${k}`;
  $('#eeId').value=ex.id;$('#eeName').value=ex.name;$('#eeTarget').value=ex.target;$('#eeRest').value=ex.rest;$('#eeKind').value=ex.kind||'strength';$('#eeMin').value=ex.range?.[0]||1;$('#eeMax').value=ex.range?.[1]||1;
  $('#eeTip').value=String(ex.tip||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/?(b|strong)>/gi,'');
  const lock=!novo&&idTemHistorico(ex.id);$('#eeId').disabled=lock;$('#eeIdHint').textContent=lock?'Este ID já existe no histórico e foi bloqueado para preservar suas cargas anteriores.':'Use letras, números, _ ou -. Depois que houver histórico, o ID ficará bloqueado.';
  $('#dlgExerciseEditor').showModal()
}
function salvarEditorExercicio(){
  if(!editorCtx)return;
  const ex={id:$('#eeId').value.trim(),name:$('#eeName').value.trim(),target:$('#eeTarget').value.trim(),rest:+$('#eeRest').value,kind:$('#eeKind').value,range:[+$('#eeMin').value,+$('#eeMax').value],tip:$('#eeTip').value.trim().replace(/\n/g,'<br>')};
  const teste={nome:'teste',versao:'teste',treinos:{X:{day:'Teste',weekday:0,bloqueadoFase0:false,ex:[ex]}}},v=validarPrograma(teste);
  if(!v.ok){alert('Não consegui salvar este exercício: '+v.erro);return}
  const arr=editorProgram.treinos[editorCtx.k].ex;
  if(editorCtx.novo)arr.push(ex);else arr[editorCtx.i]=ex;
  $('#dlgExerciseEditor').close();renderEditorPrograma()
}
function salvarEditorPrograma(){
  editorProgram.nome=$('#editProgramName').value.trim()||'Minha ficha';
  editorProgram.versao=$('#editProgramVersion').value.trim()||localDayKey();
  const v=validarPrograma(editorProgram);
  if(!v.ok){alert('A ficha ainda tem um problema: '+v.erro);return}
  if(data.inProgress&&!sessaoCompativel(data.inProgress,v.treinos[data.inProgress.workout])){
    if(!confirm('Esta mudança não é compatível com o treino que está em andamento. Salvar a ficha vai encerrar esse treino. Continuar?'))return
  }
  data.programa=Object.assign(defaultData().programa,data.programa||{});
  data.programa.json=programaCanonico(v);data.programa.versao=v.versao||localDayKey();data.programa.atualizado=new Date().toISOString();data.programa.modo='local';
  aplicarPrograma(v);save();$('#dlgProgramEditor').close();renderHome();renderSettings();toast('Ficha salva no aparelho. GitHub pausado até você buscar novamente.')
}
function fichaParaDownload(){
  const p=data.programa?.json?clone(data.programa.json):programaAtualEditavel();
  p.nome=p.nome||'Minha ficha do Iogui';p.versao=p.versao||localDayKey();return p
}
function baixarFicha(){
  const p=fichaParaDownload(),blob=new Blob([JSON.stringify(p,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ficha-iogui.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200);
  toast('Ficha pronta: envie este ficha-iogui.json ao GitHub.')
}

function statusFicha(){
  const p=data.programa||{};
  if(!p.json)return 'Em uso: ficha padrão embutida no app · atualizações externas desativadas.';
  const d=p.atualizado?new Date(p.atualizado).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}):'—';
  const n=Object.keys(WORKOUTS).length,e=Object.values(WORKOUTS).reduce((a,t)=>a+t.ex.length,0),modo=p.modo==='local'?'arquivo local':'ficha externa';
  return `Em uso: ${modo}${p.versao?` ${p.versao}`:''} · ${n} treinos · ${e} exercícios · atualizada em ${d}.`;
}
function renderSom(){ const c=$('#cfgSom'); if(c) c.checked = !(data.som && data.som.ativo===false); }
function renderPrograma(){
  const u=$('#cfgProgramUrl'); if(u) u.value = data.programa?.url || '';
  const st=$('#programStatus'); if(st) st.textContent = statusFicha();
}
function renderSettings(){renderPrograma();renderSom();$('#cfgName').value=data.profile.name||'Roque';$('#cfgStart').value=data.profile.start||'';$('#cfgAuto').checked=data.autoAdvance!==false;const ps=$('#cfgPhase');ps.innerHTML=PHASES.map((p,i)=>`<option value="${i}" ${i===data.phase?'selected':''}>${p.name}</option>`).join('');const vs=$('#videoSettings');vs.innerHTML='';allExercisesUnique().forEach(ex=>{const r=document.createElement('div'),lab=document.createElement('label'),inp=document.createElement('input');r.className='video-row';lab.textContent=ex.name;inp.type='url';inp.dataset.id=ex.id;inp.value=data.videos[ex.id]||'';inp.placeholder='https://';r.append(lab,inp);vs.appendChild(r)});updateInstallUI()}
function saveSettings(){data.profile.name=$('#cfgName').value.trim()||'Roque';data.profile.start=$('#cfgStart').value||data.profile.start;const newPhase=+$('#cfgPhase').value;data.phase=Math.max(0,Math.min(2,newPhase));data.autoAdvance=$('#cfgAuto').checked;if(data.inProgress&&bloqueado(data.inProgress.workout)){if(confirm(`O Treino ${data.inProgress.workout} fica bloqueado nesta fase. Encerrar a sessão em andamento?`)){data.inProgress=null;clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null}else{data.phase=data.inProgress.phase}}save();toast('Ajustes salvos.');renderHome()}
function saveVideos(){
  const novo={};
  try{$$('#videoSettings input').forEach(i=>{const v=i.value.trim();if(v)novo[i.dataset.id]=urlVideoSegura(v)})}
  catch(e){alert(e.message||'Há um endereço de vídeo inválido.');return}
  data.videos=novo;save();toast('Vídeos salvos com validação de segurança.');
}
function exportData(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`iogui-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function importData(file){
  if(!file)return;
  if(file.size>MAX_BACKUP_BYTES){alert('Backup recusado: o arquivo ultrapassa 5 MB.');return}
  const r=new FileReader();
  r.onload=()=>{
    try{
      const txt=String(r.result||'');if(new Blob([txt]).size>MAX_BACKUP_BYTES)throw new Error('Arquivo grande demais.');
      const obj=JSON.parse(txt),limpo=sanitizarEstado(obj);
      if(confirm(`Importar backup validado com ${limpo.history.length} treino${limpo.history.length===1?'':'s'} e substituir os dados atuais?`)){
        data=limpo;data.programa=normalizarProgramaState(data.programa);garantirIdsHistorico();aplicarProgramaSalvo();conferirSessao();save();toast('Backup validado e importado.');renderHome();renderSettings();
      }
    }catch(e){console.warn(e);alert('Arquivo de backup recusado: estrutura inválida ou conteúdo não permitido.')}
  };
  r.readAsText(file);
}
function updateInstallUI(){const b=$('#installBtn'),h=$('#installHint');if(installPrompt){b.disabled=false;b.textContent='Instalar Iogui';h.textContent='Instale como aplicativo para abrir em tela cheia e usar offline.'}else{b.disabled=false;b.textContent='Como instalar';h.textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)?'No iPhone/iPad: toque em Compartilhar → Adicionar à Tela de Início.':'Se o botão automático não aparecer, use o menu do navegador → Instalar app / Adicionar à tela inicial.'}}
async function installApp(){if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;updateInstallUI()}else alert($('#installHint').textContent)}


/* ---------- Gestos no iPhone ----------
   O CSS touch-action resolve a maior parte dos casos, mas o Safari em modo
   instalado ainda pode interpretar dois toques rápidos como zoom.
   Aqui bloqueamos apenas o gesto de DUPLO TOQUE. Se o segundo toque for em
   um controle, reproduzimos o clique via JS para que tocar rápido em
   Próximo/Anterior continue funcionando. Gestos com 2 dedos nunca entram
   nesta regra, portanto pinch-to-zoom permanece disponível. */
let ultimoToqueRapido={tempo:0,x:0,y:0}, gestoComDoisDedos=false;

document.addEventListener('touchstart',e=>{
  if(e.touches && e.touches.length>1){
    gestoComDoisDedos=true;
    ultimoToqueRapido.tempo=0;
  }
},{passive:true});

document.addEventListener('touchend',e=>{
  if(gestoComDoisDedos){
    if(!e.touches || e.touches.length===0)gestoComDoisDedos=false;
    return;
  }
  if(!e.changedTouches || e.changedTouches.length!==1 || (e.touches&&e.touches.length))return;

  const t=e.changedTouches[0], agora=Date.now();
  const dt=agora-ultimoToqueRapido.tempo;
  const dx=t.clientX-ultimoToqueRapido.x, dy=t.clientY-ultimoToqueRapido.y;
  const perto=(dx*dx+dy*dy)<=1600; // 40 px

  if(dt>0 && dt<330 && perto){
    const alvo=e.target?.closest?.('button,a,[role="button"]');
    e.preventDefault(); // impede o double-tap-to-zoom
    ultimoToqueRapido.tempo=0;

    // preserva o segundo clique quando ele ocorreu em um controle
    if(alvo && !alvo.disabled){
      setTimeout(()=>{try{alvo.click()}catch(err){}},0);
    }
    return;
  }

  ultimoToqueRapido={tempo:agora,x:t.clientX,y:t.clientY};
},{passive:false});

document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});


// events
$$('.navbtn').forEach(b=>b.onclick=()=>showView(b.dataset.view));$('#gear').onclick=()=>showView('settings');$('#startToday').onclick=()=>{const t=todayWorkout();if(t)startWorkout(t)};$('#chooseWorkout')?.addEventListener('click',openPicker);$('#cardioOpen').onclick=abrirCardio;$('#cardioMinutos').addEventListener('input',atualizarPreviewCardio);['cardioModalidade','cardioEsforco'].forEach(id=>$('#'+id).addEventListener('change',atualizarPreviewCardio));$('#cardioSave').onclick=salvarCardio;$('#diarioOpen').onclick=()=>abrirDiario();$('#diarioSalvar').onclick=salvarDiario;$('#diarioDepois').onclick=adiarDiario;$('#dlgDiario').addEventListener('cancel',e=>{e.preventDefault();adiarDiario()});
$('#diarioLombar').innerHTML=Array.from({length:11},(_,i)=>`<button type="button" data-v="${i}">${i}</button>`).join('');
$('#diarioSono').innerHTML=Object.entries(SONO_LABEL).map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join('');
$('#diarioLocal').innerHTML='<option value="">Não</option>'+Object.entries(DOR_LOCAIS).map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
$('#diarioTipo').innerHTML='<option value="">Não sei dizer</option>'+Object.entries(DOR_TIPOS).map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
$('#diarioGrau').innerHTML='<option value="">Escolha</option>'+Array.from({length:10},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');
$$('#diarioLombar button').forEach(b=>b.onclick=()=>{diarioForm.lombar=Number(b.dataset.v);atualizarDiarioForm()});
$$('#diarioSono button').forEach(b=>b.onclick=()=>{diarioForm.sono=Number(b.dataset.v);atualizarDiarioForm()});
['diarioLocal','diarioTipo'].forEach(id=>$('#'+id).addEventListener('change',atualizarDiarioForm));
$('#diarioDia').addEventListener('change',()=>{const d=diaSeguro($('#diarioDia').value);if(d&&!dataNoFuturo(d))carregarDiario(d);else carregarDiario(localDayKey())});
$('#sessionBack').onclick=()=>showView('home');$('#abortSession').onclick=abortSession;$('#timer').onclick=e=>{if(e.target.id==='timer')showView('home')};
$('#restChip').onclick=()=>{if(restanteDescanso()<=0){pararTimer();return}if(data.inProgress)showView('session');};
$('#timerSkip').onclick=()=>pararTimer();$('#saveSettings').onclick=saveSettings;$('#saveVideos').onclick=saveVideos;$('#exportBtn').onclick=exportData;$('#importBtn').onclick=()=>$('#importFile').click();$('#importFile').onchange=e=>e.target.files[0]&&importData(e.target.files[0]);$('#installBtn').onclick=installApp;$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#somSalvar').onclick=()=>{data.som={ativo:$('#cfgSom').checked};save();toast(data.som.ativo?'Aviso sonoro ligado.':'Aviso sonoro desligado.')};
$('#somTeste').onclick=async()=>{
  const antigo=data.som?.ativo;
  data.som=Object.assign({},data.som,{ativo:true});
  const ok=await tocarTigela(true);
  data.som.ativo=(antigo!==false);
  if(ok)toast('Tigela tibetana tocando.');
};
$('#programEdit').onclick=abrirEditorPrograma;$('#programDownload').onclick=baixarFicha;$('#editorSave').onclick=salvarEditorPrograma;$('#exerciseEditorSave').onclick=salvarEditorExercicio;
$('#programFetch').onclick=async()=>{
  data.programa=Object.assign(defaultData().programa,data.programa||{});
  try{data.programa.url=urlFichaPermitida($('#cfgProgramUrl').value.trim())}catch(e){toast(e.message);return}
  data.programa.modo=data.programa.url?'remoto':'padrao';save();await buscarPrograma(true)
};
$('#programReset').onclick=()=>{if(confirm('Voltar para a ficha padrão do app? O histórico é mantido e a atualização externa será desativada.'))usarProgramaPadrao()};
$('#programFile').onclick=()=>$('#programInput').click();
$('#programInput').onchange=e=>{const f=e.target.files[0];if(!f)return;
  if(f.size>MAX_PROGRAM_BYTES){toast('Ficha recusada: arquivo grande demais.');e.target.value='';return}
  const rd=new FileReader();
  rd.onload=()=>{try{const txt=String(rd.result||'');if(new Blob([txt]).size>MAX_PROGRAM_BYTES)throw new Error('grande');const obj=JSON.parse(txt);const v=validarPrograma(obj);
    if(!v.ok){toast('Ficha recusada: '+v.erro);return}
    data.programa=Object.assign(defaultData().programa,data.programa||{});data.programa.json=programaCanonico(v);data.programa.versao=v.versao||'arquivo local';
    data.programa.atualizado=new Date().toISOString();data.programa.modo='local';data.programa.url='';aplicarPrograma(v);save();
    renderPrograma();renderHome();toast('Ficha carregada e validada. Atualizações remotas foram pausadas.')}catch(err){toast('Ficha recusada: arquivo inválido.')}};
  rd.readAsText(f);e.target.value=''};
$('#finishOk').onclick=()=>finishWorkout();
$('#deleteOk').onclick=()=>pendingDelete&&apagarTreinoHistorico(pendingDelete);
$('#dataInput').addEventListener('input',atualizarAvisoData);$('#dataCancel').onclick=()=>{pendingDateId=null;$('#dlgData').close()};$('#dataReset').onclick=resetCorrecaoData;$('#dataOk').onclick=salvarCorrecaoData;
$('#forgottenFinish').onclick=finalizarSessaoEsquecida;$('#forgottenContinue').onclick=continuarSessaoEsquecida;$('#forgottenDiscard').onclick=descartarSessaoEsquecida;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;updateInstallUI()});

function registrarServiceWorker(){
  if(!('serviceWorker' in navigator)||location.protocol!=='https:')return;
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(reg=>{try{reg.update()}catch(e){}}).catch(err=>console.warn('Iogui: service worker não registrado.',err));
}

function autoOpenDailyWorkout(){
  if(data.inProgress){showView('session');return}
  const treinoHoje=todayWorkout(),agendado=scheduledWorkoutToday();
  if(treinoHoje){if(treinoConcluidoHoje(treinoHoje)){showView('home');toast(`Treino ${treinoHoje} já concluído hoje.`);return}startWorkout(treinoHoje,{auto:true});return}
  if(agendado&&bloqueado(agendado))toast(`${WORKOUTS[agendado].day}: Treino ${agendado} está bloqueado na fase inicial.`);
}
(()=>{const a=$('#appVersao'),b=$('#splashVersao');if(a)a.textContent='v'+APP_VERSAO;if(b)b.textContent='V'+APP_VERSAO.toUpperCase()})();
const esperar=ms=>new Promise(r=>setTimeout(r,ms));
async function iniciarApp(){
  load();aplicarProgramaSalvo();renderHome();animateSplash();retomarDescanso();
  const minimo=esperar(1500),remoto=programaRemotoAtivo()?buscarPrograma(false,2200):Promise.resolve(false);
  await Promise.allSettled([minimo,remoto]);
  $('#splash')?.classList.add('out');await esperar(480);$('#splash')?.remove();
  appIniciado=true;conferirSessao();
  // Abrir o app só para o diário não pode iniciar o treino do dia.
  if(!data.inProgress&&perguntarDiario())return;
  autoOpenDailyWorkout();
}
iniciarApp();
registrarServiceWorker();
