# ENEM Prep - Plataforma de Estudos

Plataforma web de estudos para o ENEM desenvolvida com HTML5, CSS3 e JavaScript puro (sem frameworks ou dependencias externas).

---

## Estrutura de arquivos

```
enem-plataforma/
├── index.html                  # Tela inicial: login e cadastro
├── pages/
│   ├── planos.html             # Selecao de plano (Free ou Premium)
│   ├── questoes.html           # Banco de questoes
│   ├── redacao.html            # Corretor de redacao
│   └── dashboard.html          # Dashboard de desempenho
├── css/
│   ├── global.css              # Variaveis, tipografia, botoes, formularios
│   ├── auth.css                # Estilos das telas de login/cadastro
│   ├── layout.css              # Topbar, sidebar, area de conteudo
│   ├── modules.css             # Questoes, redacao, dashboard, planos, modais
│   └── refinements.css         # Animacoes, micro-interacoes, responsividade
└── js/
    └── app.js                  # Logica central: auth, estado, dados, UI
```

---

## Como usar

1. Abra o arquivo index.html em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).
2. Crie uma conta na aba Criar conta ou faca login se ja tiver cadastro.
3. Escolha seu plano na tela de planos.
4. Navegue pelos modulos pelo menu lateral.

Nao e necessario servidor web. O projeto funciona diretamente pelo sistema de arquivos (file://).

---

## Funcionalidades

### Autenticacao
- Cadastro com nome, e-mail e senha
- Login com validacao de campos
- Dados armazenados no localStorage do navegador
- Sessao persistente entre recarregamentos

### Planos

| Recurso                        | Free      | Premium    |
|-------------------------------|-----------|------------|
| Questoes por dia              | 5         | Ilimitadas |
| Correcoes de redacao/semana   | 1         | Ilimitadas |
| Dashboard de desempenho       | Bloqueado | Disponivel |
| Gabaritos comentados          | Sim       | Sim        |

### Banco de questoes
- 12 questoes distribuidas em 4 areas: Linguagens, Matematica, Ciencias da Natureza e Ciencias Humanas
- Filtro por area e disciplina
- Gabarito com explicacao detalhada apos resposta
- Contador de questoes respondidas no dia (plano Free)
- Modal de aviso ao atingir o limite diario

### Corretor de redacao
- 4 temas propostos no estilo ENEM
- Editor de texto com formatacao basica (negrito, italico, sublinhado)
- Contador de palavras e caracteres em tempo real
- Avaliacao simulada com nota por competencia (I a V, 0 a 200 pontos cada)
- Nota total de 0 a 1000 pontos
- Feedback textual detalhado por competencia
- Limite semanal de 1 correcao (plano Free)

### Dashboard (exclusivo Premium)
- Cards com estatisticas gerais (total de questoes, taxa de acerto, redacoes, media)
- Grafico de barras de desempenho por area do conhecimento
- Resumo de redacoes com nivel de desempenho
- Historico das ultimas 20 atividades

---

## Tecnologias utilizadas

- HTML5 - Estrutura semantica das paginas
- CSS3 - Estilizacao com variaveis CSS, Grid, Flexbox e animacoes
- JavaScript ES6+ - Logica de negocio, manipulacao do DOM e localStorage
- Fonte: Segoe UI (fonte do sistema, sem dependencias externas)

---

## Personalizacao

### Adicionar questoes
Edite o array QUESTOES no arquivo js/app.js. Cada questao segue o formato:

```js
{
  id:           1,           // ID unico
  area:         'Linguagens', // Linguagens | Matematica | Ciencias | Humanas
  disciplina:   'Lingua Portuguesa',
  ano:          2023,
  enunciado:    'Texto da questao...',
  alternativas: ['A', 'B', 'C', 'D', 'E'],
  gabarito:     2,           // indice da alternativa correta (0 a 4)
  explicacao:   'Explicacao do gabarito...',
}
```

### Adicionar temas de redacao
Edite o array TEMAS_REDACAO no arquivo js/app.js:

```js
{
  id:       5,
  titulo:   'Titulo do tema',
  descricao: 'Descricao e contextualizacao do tema...',
}
```

### Alterar limites do plano Free
Edite o objeto LIMITS no arquivo js/app.js:

```js
const LIMITS = {
  free: {
    questoesPorDia:     5,    // altere aqui
    correcoesPorSemana: 1,    // altere aqui
    dashboardAcesso:    false,
  },
  // ...
};
```

---

## Observacoes tecnicas

- Os dados sao armazenados no localStorage do navegador. Ao limpar o cache, os dados sao perdidos.
- A correcao de redacao e simulada (algoritmo baseado em quantidade de palavras e variacao controlada). Em producao, seria integrada a uma API de IA.
- O pagamento do plano Premium e simulado. Em producao, seria integrado a um gateway como Stripe ou PagSeguro.
- O projeto e totalmente client-side e pode ser hospedado em qualquer servidor de arquivos estaticos (GitHub Pages, Netlify, Vercel, etc.).
