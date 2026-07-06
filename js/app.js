/* ============================================================
   APP.JS — Nucleo da Plataforma ENEM
   Gerenciamento de estado, autenticacao simulada e dados
   ============================================================ */

'use strict';

/* ---- Constantes de plano ---- */
const PLAN_FREE    = 'free';
const PLAN_PREMIUM = 'premium';

const LIMITS = {
  free: {
    questoesPorDia:        5,
    correcoesPorSemana:    1,
    dashboardAcesso:       false,
  },
  premium: {
    questoesPorDia:        Infinity,
    correcoesPorSemana:    Infinity,
    dashboardAcesso:       true,
  },
};

/* ---- Banco de questoes ---- */
const QUESTOES = [
  /* LINGUAGENS */
  {
    id: 1,
    area: 'Linguagens',
    disciplina: 'Lingua Portuguesa',
    ano: 2023,
    enunciado: 'A norma-padrao da lingua portuguesa e aquela ensinada nas escolas e utilizada em contextos formais. Sobre o uso da norma-padrao, assinale a alternativa correta:',
    alternativas: [
      'A norma-padrao e a unica forma legitima de comunicacao.',
      'A norma-padrao deve ser usada em todos os contextos comunicativos, independentemente da situacao.',
      'A norma-padrao e uma entre as varias variedades da lingua, sendo mais adequada a contextos formais.',
      'A norma-padrao e superior linguisticamente as demais variedades.',
      'A norma-padrao elimina a necessidade de outras variedades linguisticas.',
    ],
    gabarito: 2,
    explicacao: 'A norma-padrao e uma variedade de prestigio social utilizada em contextos formais (textos academicos, documentos oficiais, etc.), mas nao e linguisticamente superior as demais variedades. Cada variedade tem sua funcao comunicativa especifica.',
  },
  {
    id: 2,
    area: 'Linguagens',
    disciplina: 'Literatura',
    ano: 2022,
    enunciado: 'O Modernismo brasileiro de 1922 representou uma ruptura com os padroes esteticos vigentes. Uma das principais caracteristicas desse movimento foi:',
    alternativas: [
      'A valorizacao da metrica classica e das formas fixas de versificacao.',
      'A busca pela linguagem coloquial e a valorizacao da cultura nacional.',
      'A imitacao dos modelos literarios europeus do seculo XIX.',
      'O apego a linguagem rebuscada e ao vocabulario erudito.',
      'A rejeicao de qualquer influencia das vanguardas europeias.',
    ],
    gabarito: 1,
    explicacao: 'O Modernismo de 1922 buscou romper com o academicismo, valorizando a linguagem coloquial, a cultura popular brasileira e incorporando influencias das vanguardas europeias (cubismo, futurismo, etc.) de forma critica e criativa.',
  },
  {
    id: 3,
    area: 'Linguagens',
    disciplina: 'Lingua Portuguesa',
    ano: 2023,
    enunciado: 'Leia o trecho: "Embora o candidato tivesse se preparado bastante, o resultado nao foi o esperado." A oracao subordinada adverbial presente no periodo expressa:',
    alternativas: [
      'Causa',
      'Consequencia',
      'Concessao',
      'Condicao',
      'Finalidade',
    ],
    gabarito: 2,
    explicacao: 'A conjuncao "embora" introduz uma oracao subordinada adverbial concessiva, pois indica uma ideia que contraria ou se opoe ao que e dito na oracao principal, sem impedir que o fato ocorra.',
  },
  /* MATEMATICA */
  {
    id: 4,
    area: 'Matematica',
    disciplina: 'Matematica',
    ano: 2023,
    enunciado: 'Uma empresa produz caixas no formato de paralelepipedo com dimensoes 30 cm x 20 cm x 15 cm. Qual e o volume, em litros, de cada caixa?',
    alternativas: [
      '3 litros',
      '6 litros',
      '9 litros',
      '12 litros',
      '15 litros',
    ],
    gabarito: 2,
    explicacao: 'Volume = 30 x 20 x 15 = 9.000 cm3. Como 1 litro = 1.000 cm3, temos 9.000 / 1.000 = 9 litros.',
  },
  {
    id: 5,
    area: 'Matematica',
    disciplina: 'Matematica',
    ano: 2022,
    enunciado: 'Uma funcao do 2o grau e definida por f(x) = x2 - 4x + 3. Os zeros dessa funcao sao:',
    alternativas: [
      'x = 1 e x = 3',
      'x = -1 e x = -3',
      'x = 1 e x = -3',
      'x = -1 e x = 3',
      'x = 2 e x = 4',
    ],
    gabarito: 0,
    explicacao: 'Resolvendo x2 - 4x + 3 = 0 pela formula de Bhaskara: Delta = 16 - 12 = 4. x = (4 +- 2)/2. Logo x1 = 3 e x2 = 1. Os zeros sao x = 1 e x = 3.',
  },
  {
    id: 6,
    area: 'Matematica',
    disciplina: 'Matematica',
    ano: 2023,
    enunciado: 'Em uma progressao aritmetica (PA), o primeiro termo e 3 e a razao e 4. Qual e o decimo termo dessa PA?',
    alternativas: [
      '35',
      '39',
      '43',
      '47',
      '51',
    ],
    gabarito: 1,
    explicacao: 'A formula do termo geral de uma PA e an = a1 + (n-1).r. Para n = 10: a10 = 3 + (10-1).4 = 3 + 36 = 39.',
  },
  /* CIENCIAS NATUREZA */
  {
    id: 7,
    area: 'Ciencias',
    disciplina: 'Biologia',
    ano: 2023,
    enunciado: 'A fotossintese e um processo fundamental para a vida na Terra. Sobre esse processo, e correto afirmar que:',
    alternativas: [
      'Ocorre apenas nas folhas das plantas.',
      'Produz CO2 e consome O2.',
      'Converte energia luminosa em energia quimica armazenada na glicose.',
      'E realizada exclusivamente por plantas superiores.',
      'Nao depende da presenca de clorofila.',
    ],
    gabarito: 2,
    explicacao: 'A fotossintese converte energia luminosa em energia quimica, armazenando-a na forma de glicose. O processo utiliza CO2 e H2O como reagentes e libera O2 como subproduto. Ocorre em organismos fotossintetizantes como plantas, algas e cianobacterias.',
  },
  {
    id: 8,
    area: 'Ciencias',
    disciplina: 'Quimica',
    ano: 2022,
    enunciado: 'A tabela periodica organiza os elementos quimicos de acordo com suas propriedades. Os elementos de um mesmo grupo (coluna) apresentam:',
    alternativas: [
      'O mesmo numero de massa.',
      'O mesmo numero de neutrons.',
      'O mesmo numero de camadas eletronicas.',
      'O mesmo numero de eletrons na camada de valencia.',
      'O mesmo numero atomico.',
    ],
    gabarito: 3,
    explicacao: 'Elementos do mesmo grupo (familia) possuem o mesmo numero de eletrons na camada de valencia, o que lhes confere propriedades quimicas semelhantes. Elementos do mesmo periodo possuem o mesmo numero de camadas eletronicas.',
  },
  {
    id: 9,
    area: 'Ciencias',
    disciplina: 'Fisica',
    ano: 2023,
    enunciado: 'Um objeto e lancado verticalmente para cima com velocidade inicial de 20 m/s. Considerando g = 10 m/s2, qual e a altura maxima atingida pelo objeto?',
    alternativas: [
      '10 m',
      '20 m',
      '30 m',
      '40 m',
      '50 m',
    ],
    gabarito: 1,
    explicacao: 'Na altura maxima, a velocidade e zero. Usando v2 = v02 - 2gh: 0 = 400 - 2.10.h -> h = 400/20 = 20 m.',
  },
  /* CIENCIAS HUMANAS */
  {
    id: 10,
    area: 'Humanas',
    disciplina: 'Historia',
    ano: 2022,
    enunciado: 'A Revolucao Industrial, iniciada na Inglaterra no seculo XVIII, trouxe profundas transformacoes sociais. Uma das principais consequencias sociais desse processo foi:',
    alternativas: [
      'A eliminacao das desigualdades sociais.',
      'O fortalecimento do modo de producao feudal.',
      'O surgimento do proletariado urbano e as precarias condicoes de trabalho.',
      'A reducao da jornada de trabalho para 8 horas desde o inicio.',
      'O aumento do poder politico da aristocracia rural.',
    ],
    gabarito: 2,
    explicacao: 'A Revolucao Industrial criou o proletariado urbano, classe trabalhadora que vendia sua forca de trabalho em condicoes precarias: longas jornadas, trabalho infantil, baixos salarios e pessimas condicoes de vida nas cidades industriais.',
  },
  {
    id: 11,
    area: 'Humanas',
    disciplina: 'Geografia',
    ano: 2023,
    enunciado: 'O fenomeno El Nino e caracterizado pelo aquecimento anormal das aguas do Oceano Pacifico. No Brasil, esse fenomeno geralmente provoca:',
    alternativas: [
      'Chuvas intensas na regiao Nordeste e seca na regiao Sul.',
      'Seca na regiao Nordeste e chuvas intensas na regiao Sul.',
      'Temperaturas uniformes em todo o territorio nacional.',
      'Reducao das chuvas em toda a regiao Norte.',
      'Aumento das temperaturas apenas na regiao Centro-Oeste.',
    ],
    gabarito: 1,
    explicacao: 'O El Nino provoca seca na regiao Nordeste do Brasil e chuvas intensas na regiao Sul, alem de alteracoes climaticas em outras regioes. Esse fenomeno afeta os padroes de circulacao atmosferica global.',
  },
  {
    id: 12,
    area: 'Humanas',
    disciplina: 'Filosofia',
    ano: 2022,
    enunciado: 'Para Immanuel Kant, o imperativo categorico e um principio moral fundamental. Qual das alternativas melhor expressa esse imperativo?',
    alternativas: [
      'Age de modo a maximizar o prazer e minimizar a dor.',
      'Age apenas segundo a maxima que possas ao mesmo tempo querer que se torne lei universal.',
      'Age sempre em conformidade com as leis do Estado.',
      'Age de modo a obter o maior bem para o maior numero de pessoas.',
      'Age conforme os costumes e tradicoes da tua sociedade.',
    ],
    gabarito: 1,
    explicacao: 'O imperativo categorico de Kant estabelece que devemos agir somente segundo principios que possamos querer que se tornem leis universais. E uma etica deontologica, baseada no dever e na razao, nao nas consequencias.',
  },
];

/* ---- Temas de redacao ---- */
const TEMAS_REDACAO = [
  {
    id: 1,
    titulo: 'O impacto das redes sociais na saude mental dos jovens brasileiros',
    descricao: 'Considerando os dados sobre o aumento dos transtornos de ansiedade e depressao entre adolescentes e jovens adultos, discuta os efeitos do uso excessivo das redes sociais na saude mental, propondo medidas para minimizar os impactos negativos.',
  },
  {
    id: 2,
    titulo: 'Desafios para a inclusao de pessoas com deficiencia no mercado de trabalho',
    descricao: 'Analise os principais obstaculos enfrentados por pessoas com deficiencia para ingressar e se manter no mercado de trabalho brasileiro, considerando aspectos legais, estruturais e culturais, e proponha solucoes para superar essas barreiras.',
  },
  {
    id: 3,
    titulo: 'A questao da seguranca alimentar no Brasil contemporaneo',
    descricao: 'Diante do cenario de inseguranca alimentar que afeta milhoes de brasileiros, discuta as causas estruturais desse problema e apresente propostas de intervencao que envolvam diferentes esferas da sociedade.',
  },
  {
    id: 4,
    titulo: 'Fake news e seus efeitos sobre a democracia brasileira',
    descricao: 'Reflita sobre o fenomeno da desinformacao e das noticias falsas no contexto digital, analisando seus impactos sobre os processos democraticos e propondo mecanismos eficazes de combate a disseminacao de fake news.',
  },
];

/* ============================================================
   GERENCIAMENTO DE ESTADO (localStorage)
   ============================================================ */
const Storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

const Auth = {
  getCurrentUser() {
    return Storage.get('enem_current_user');
  },
  login(email, senha) {
    const users = Storage.get('enem_users') || [];
    const user  = users.find(u => u.email === email && u.senha === senha);
    if (!user) return { ok: false, msg: 'E-mail ou senha incorretos.' };
    Storage.set('enem_current_user', user);
    return { ok: true, user };
  },
  register(nome, email, senha) {
    const users = Storage.get('enem_users') || [];
    if (users.find(u => u.email === email)) {
      return { ok: false, msg: 'Este e-mail ja esta cadastrado.' };
    }
    const newUser = {
      id:        Date.now(),
      nome,
      email,
      senha,
      plano:     PLAN_FREE,
      criadoEm:  new Date().toISOString(),
    };
    users.push(newUser);
    Storage.set('enem_users', users);
    Storage.set('enem_current_user', newUser);
    return { ok: true, user: newUser };
  },
  logout() {
    Storage.remove('enem_current_user');
    window.location.href = '../index.html';
  },
  updatePlan(plano) {
    const user = Auth.getCurrentUser();
    if (!user) return;
    user.plano = plano;
    Storage.set('enem_current_user', user);
    const users = Storage.get('enem_users') || [];
    const idx   = users.findIndex(u => u.id === user.id);
    if (idx !== -1) { users[idx] = user; Storage.set('enem_users', users); }
  },
  requireAuth() {
    if (!Auth.getCurrentUser()) {
      window.location.href = '../index.html';
    }
  },
};

/* ---- Controle de limites diarios/semanais ---- */
const Limites = {
  _key(tipo) {
    const user = Auth.getCurrentUser();
    return `enem_limite_${user.id}_${tipo}`;
  },
  _hoje() {
    return new Date().toISOString().slice(0, 10);
  },
  _semana() {
    const d = new Date();
    const dia = d.getDay();
    const diff = d.getDate() - dia + (dia === 0 ? -6 : 1);
    return new Date(d.setDate(diff)).toISOString().slice(0, 10);
  },
  getQuestoes() {
    const data = Storage.get(this._key('questoes')) || {};
    const hoje = this._hoje();
    if (data.data !== hoje) return 0;
    return data.count || 0;
  },
  addQuestao() {
    const hoje = this._hoje();
    const data = Storage.get(this._key('questoes')) || {};
    const count = data.data === hoje ? (data.count || 0) + 1 : 1;
    Storage.set(this._key('questoes'), { data: hoje, count });
  },
  getCorrecoes() {
    const data = Storage.get(this._key('correcoes')) || {};
    const sem  = this._semana();
    if (data.semana !== sem) return 0;
    return data.count || 0;
  },
  addCorrecao() {
    const sem  = this._semana();
    const data = Storage.get(this._key('correcoes')) || {};
    const count = data.semana === sem ? (data.count || 0) + 1 : 1;
    Storage.set(this._key('correcoes'), { semana: sem, count });
  },
  podeResponderQuestao() {
    const user   = Auth.getCurrentUser();
    const limite = LIMITS[user.plano].questoesPorDia;
    if (limite === Infinity) return true;
    return this.getQuestoes() < limite;
  },
  podeCorrigirRedacao() {
    const user   = Auth.getCurrentUser();
    const limite = LIMITS[user.plano].correcoesPorSemana;
    if (limite === Infinity) return true;
    return this.getCorrecoes() < limite;
  },
};

/* ---- Estatisticas do usuario ---- */
const Stats = {
  _key() {
    const user = Auth.getCurrentUser();
    return `enem_stats_${user.id}`;
  },
  get() {
    return Storage.get(this._key()) || {
      totalQuestoes:   0,
      totalAcertos:    0,
      totalRedacoes:   0,
      somaRedacao:     0,
      mediaRedacao:    0,
      porArea: {
        Linguagens: { total: 0, acertos: 0 },
        Matematica: { total: 0, acertos: 0 },
        Ciencias:   { total: 0, acertos: 0 },
        Humanas:    { total: 0, acertos: 0 },
      },
      historico: [],
    };
  },
  registrarQuestao(area, acertou) {
    const s = this.get();
    s.totalQuestoes++;
    if (acertou) s.totalAcertos++;
    if (!s.porArea[area]) s.porArea[area] = { total: 0, acertos: 0 };
    s.porArea[area].total++;
    if (acertou) s.porArea[area].acertos++;
    s.historico.unshift({
      tipo: 'questao',
      area,
      acertou,
      data: new Date().toLocaleString('pt-BR'),
    });
    if (s.historico.length > 20) s.historico.pop();
    Storage.set(this._key(), s);
  },
  registrarRedacao(nota) {
    const s = this.get();
    s.totalRedacoes++;
    s.somaRedacao += nota;
    s.mediaRedacao = Math.round(s.somaRedacao / s.totalRedacoes);
    s.historico.unshift({
      tipo: 'redacao',
      nota,
      data: new Date().toLocaleString('pt-BR'),
    });
    if (s.historico.length > 20) s.historico.pop();
    Storage.set(this._key(), s);
  },
};

/* ============================================================
   UI HELPERS
   ============================================================ */
const UI = {
  initModals() {
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) modal.style.display = 'none';
      });
    });
  },
  showModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = 'flex';
  },
  hideModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = 'none';
  },
  renderUserInfo() {
    const user = Auth.getCurrentUser();
    if (!user) return;
    const initials = user.nome.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    document.querySelectorAll('.user-avatar').forEach(el => el.textContent = initials);
    document.querySelectorAll('.user-name').forEach(el => el.textContent = user.nome);
    document.querySelectorAll('.user-plan').forEach(el => {
      el.textContent = 'Plano ' + user.plano.charAt(0).toUpperCase() + user.plano.slice(1);
    });
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.onclick = () => Auth.logout();
  },
  setActiveNav(module) {
    document.querySelectorAll('.nav-link').forEach(link => {
      if (link.getAttribute('href').includes(module)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },
  initSidebar() {
    const user = Auth.getCurrentUser();
    if (user && user.plano === PLAN_PREMIUM) {
      document.querySelectorAll('.nav-link .badge-pro').forEach(b => b.style.display = 'none');
    }
  }
};

/* ---- Exportar para uso global ---- */
window.ENEM = {
  PLAN_FREE, PLAN_PREMIUM, LIMITS, QUESTOES, TEMAS_REDACAO,
  Storage, Auth, Limites, Stats, UI
};

/* ---- Inicializacao global ---- */
document.addEventListener('DOMContentLoaded', () => {
  UI.initModals();
  UI.initSidebar();
});
