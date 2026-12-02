/**
 * Explicadores do King's Sports. Mesma estrutura dos explicadores do King's
 * Economy, nesta ordem: em uma frase → pense assim (analogia) → como funciona →
 * o que muda no jogo → mito ou fato → teste rápido → fontes.
 *
 * Cada explicador tem página própria em /sports/explica/<slug>, gerada no build
 * (sem função no servidor a cada visita).
 *
 * Regra editorial: o texto só traz fatos estáveis (regras, leis, formatos).
 * Regras que mudam de temporada (critérios de vaga, pontuação) dizem isso e
 * apontam para a fonte oficial. Ao mudar uma regra, atualize o texto e o
 * campo updatedAt.
 */

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  why: string;
};

export type Explainer = {
  slug: string;
  /** Modalidade (slug de lib/sports.ts). */
  sport: string;
  /** Rótulo da área, nos cartões ("Regras", "Competições", "Gestão"). */
  topic: "Regras" | "Competições" | "Gestão";
  level: "Iniciante" | "Essencial" | "Intermediário";
  readingMinutes: number;
  title: string;
  /** Resumo para o Google e para os cartões (até ~160 caracteres). */
  description: string;
  oneLiner: string;
  analogy: { title: string; paragraphs: string[] };
  howItWorks: string[];
  inTheGame: { title: string; text: string }[];
  myth: { myth: string; fact: string };
  quiz: QuizQuestion[];
  sources: { label: string; url: string }[];
  related: string[];
  /** Simulador ligado ao tema, se houver. */
  simulator?: { href: string; title: string; text: string };
  /** dd/mm/aaaa: última revisão do texto. */
  updatedAt: string;
};

export const explainers: Explainer[] = [
  {
    slug: "impedimento",
    sport: "futebol",
    topic: "Regras",
    level: "Iniciante",
    readingMinutes: 4,
    title: "Impedimento: a regra que impede o atacante de ficar esperando a bola na área",
    description:
      "Quando um jogador está impedido, quando a posição vira infração e por que não existe impedimento em tiro de meta, lateral e escanteio.",
    oneLiner:
      "Um atacante está impedido quando, no instante do passe, está mais perto da linha de fundo adversária do que a bola e do que o penúltimo defensor, e participa da jogada.",
    analogy: {
      title: "Pense numa fila",
      paragraphs: [
        "Imagine que o campo de ataque é uma fila e o goleiro e os zagueiros estão nela. O atacante pode se aproximar quanto quiser, mas não pode furar a fila: na hora do passe, ele precisa ter pelo menos dois adversários na frente dele (ou na mesma linha). Normalmente são o goleiro e o último zagueiro.",
        "A regra existe para o jogo não virar um chuveirinho para o centroavante plantado ao lado do goleiro. É ela que faz as defesas subirem a linha e os atacantes correrem no tempo certo.",
      ],
    },
    howItWorks: [
      "A posição é medida no momento em que um companheiro toca na bola, não quando o atacante a recebe. Quem estava em posição legal no passe pode terminar a jogada atrás da zaga.",
      "Só contam cabeça, tronco e pernas. Braços e mãos, até a axila, ficam de fora, porque com eles não se pode jogar a bola de forma legal.",
      "Estar em posição de impedimento não é infração por si só. Vira infração quando o jogador interfere: toca na bola, atrapalha a visão ou o movimento de um adversário, ou ganha vantagem com um rebote.",
      "Não há impedimento no próprio campo de defesa, nem em tiro de meta, arremesso lateral ou escanteio.",
      "A punição é um tiro livre indireto para o time que defendia, cobrado no lugar da infração.",
    ],
    inTheGame: [
      {
        title: "Linha de impedimento",
        text: "Quando a zaga sobe junta no momento do passe, deixa o atacante para trás de propósito. Se um defensor se atrasa, ele dá condição de jogo para todos.",
      },
      {
        title: "Bandeira que demora a subir",
        text: "Em lance de gol, o assistente costuma esperar a jogada terminar para levantar a bandeira. Assim, se ele errar, o VAR ainda consegue corrigir; se tivesse parado o lance, não haveria o que corrigir.",
      },
      {
        title: "Impedimento por centímetros",
        text: "Com as linhas desenhadas pelo VAR, a decisão passa a depender do quadro exato do passe e de qual parte do corpo está mais à frente. Por isso alguns lances levam minutos.",
      },
    ],
    myth: {
      myth: "Se o atacante estava impedido, o lance tem de ser parado na hora.",
      fact: "Posição de impedimento só é falta quando o jogador participa da jogada. Um atacante impedido que não toca na bola nem atrapalha ninguém pode ficar ali sem punição.",
    },
    quiz: [
      {
        question: "Em que momento se mede se o atacante está impedido?",
        options: ["Quando ele recebe a bola", "Quando o companheiro toca na bola", "Quando ele chuta ao gol"],
        correctIndex: 1,
        why: "A posição vale no instante do passe ou do toque do companheiro. Onde ele recebe a bola não importa.",
      },
      {
        question: "Existe impedimento em cobrança de escanteio?",
        options: ["Sim, sempre", "Só se a bola for direto ao atacante", "Não"],
        correctIndex: 2,
        why: "A regra exclui escanteio, tiro de meta e arremesso lateral.",
      },
      {
        question: "O braço do atacante à frente do zagueiro deixa o lance impedido?",
        options: ["Sim", "Não, braços e mãos até a axila não contam", "Depende do árbitro"],
        correctIndex: 1,
        why: "Só contam as partes do corpo com que se pode jogar a bola legalmente.",
      },
    ],
    sources: [
      { label: "IFAB: Regra 11, Impedimento", url: "https://www.theifab.com/laws/latest/offside/" },
      { label: "CBF: Regras do Jogo", url: "https://www.cbf.com.br/a-cbf/arbitragem/regras-do-jogo" },
    ],
    related: ["var", "pontos-corridos"],
    updatedAt: "02/12/2026",
  },
  {
    slug: "var",
    sport: "futebol",
    topic: "Regras",
    level: "Iniciante",
    readingMinutes: 4,
    title: "VAR: quando o vídeo pode mudar a decisão do árbitro e quando não pode",
    description:
      "As quatro situações em que o VAR pode intervir, o que é \"erro claro e óbvio\" e por que a palavra final continua sendo do árbitro de campo.",
    oneLiner:
      "O VAR é um árbitro que assiste ao jogo em vídeo e só pode chamar o árbitro de campo em quatro situações, quando vê um erro claro ou um lance grave que passou despercebido.",
    analogy: {
      title: "Pense num corretor de prova",
      paragraphs: [
        "O VAR não refaz a prova do árbitro. Ele é o professor que confere só as questões que valem mais pontos: gol, pênalti, expulsão e jogador punido por engano. O resto da prova (laterais, faltas no meio-campo, cartões amarelos) fica com a nota que o árbitro deu.",
        "E ele não troca uma resposta razoável por outra razoável. Só corrige quando a resposta está claramente errada.",
      ],
    },
    howItWorks: [
      "O VAR pode intervir em quatro situações: gol (e a jogada que levou a ele), pênalti, cartão vermelho direto e identidade errada (cartão dado ao jogador errado).",
      "O padrão é \"erro claro e óbvio\" ou \"incidente grave não visto\". Lance interpretativo em que as duas leituras são defensáveis fica com a decisão de campo.",
      "Em lances de fato, como impedimento ou bola fora, o próprio VAR informa a correção e o árbitro aplica. Em lances de interpretação, o árbitro vai até o monitor na beira do campo (a revisão em campo) e decide.",
      "A decisão final é sempre do árbitro de campo. O VAR recomenda.",
      "Cartão amarelo, mesmo o segundo, não é revisado pelo VAR, a não ser em caso de identidade errada.",
    ],
    inTheGame: [
      {
        title: "Gol comemorado duas vezes",
        text: "Como o VAR checa todo gol, a festa só fica oficial depois do recomeço do jogo. Por isso os árbitros esperam a checagem antes de autorizar a saída de bola.",
      },
      {
        title: "\"Fala, VAR\" não é pedido de jogador",
        text: "Jogador e técnico não podem pedir revisão. Quem pede o desenho do retângulo com as mãos para pedir VAR leva cartão amarelo.",
      },
      {
        title: "Lance que volta muito no tempo",
        text: "O VAR pode olhar a jogada desde o início do ataque que terminou em gol ou pênalti. Uma falta no começo da jogada pode anular o gol no fim dela.",
      },
    ],
    myth: {
      myth: "O VAR pode revisar qualquer lance que gere dúvida.",
      fact: "São só quatro situações: gol, pênalti, vermelho direto e identidade errada. Falta comum, lateral e cartão amarelo ficam fora.",
    },
    quiz: [
      {
        question: "Quantas situações o protocolo do VAR permite revisar?",
        options: ["Duas", "Quatro", "Qualquer lance"],
        correctIndex: 1,
        why: "Gol, pênalti, cartão vermelho direto e identidade errada.",
      },
      {
        question: "Quem dá a palavra final depois da revisão?",
        options: ["O VAR", "O árbitro de campo", "O quarto árbitro"],
        correctIndex: 1,
        why: "O VAR recomenda; a decisão é sempre do árbitro de campo.",
      },
      {
        question: "O VAR pode anular o segundo cartão amarelo de um jogador?",
        options: ["Sim, sempre", "Não, só se o cartão foi para o jogador errado", "Só no segundo tempo"],
        correctIndex: 1,
        why: "Amarelo fica fora do protocolo, exceto por identidade errada.",
      },
    ],
    sources: [
      { label: "IFAB: Protocolo do VAR", url: "https://www.theifab.com/laws/latest/video-assistant-referee-var-protocol/" },
      { label: "CBF: Arbitragem", url: "https://www.cbf.com.br/a-cbf/arbitragem" },
    ],
    related: ["impedimento"],
    updatedAt: "02/12/2026",
  },
  {
    slug: "pontos-corridos",
    sport: "futebol",
    topic: "Competições",
    level: "Essencial",
    readingMinutes: 5,
    title: "Pontos corridos: como o Brasileirão decide o campeão e quem desempata",
    description:
      "Como funcionam as 38 rodadas, por que vitória vale três pontos e quais são os critérios de desempate quando dois times somam a mesma pontuação.",
    oneLiner:
      "No sistema de pontos corridos, todos jogam contra todos em turno e returno, e o campeão é quem soma mais pontos no fim; não há final.",
    analogy: {
      title: "Pense numa maratona, não numa corrida de 100 metros",
      paragraphs: [
        "No mata-mata, um dia ruim elimina qualquer um, como num tiro de 100 metros. Nos pontos corridos, o campeonato premia a regularidade ao longo de meses: perder um jogo raramente decide o título, mas perder vários seguidos quase sempre decide.",
        "Por isso é comum dizer que nos pontos corridos \"o campeão é quem tropeça menos\", principalmente contra os times de baixo da tabela.",
      ],
    },
    howItWorks: [
      "A Série A tem 20 clubes. Cada um enfrenta todos os outros duas vezes, uma em casa e outra fora: são 38 rodadas por time.",
      "Vitória vale 3 pontos, empate vale 1 e derrota não vale nada. Os três pontos por vitória existem para premiar quem joga para ganhar, em vez de se contentar com o empate.",
      "Em caso de igualdade de pontos, o regulamento recente da CBF usa, nesta ordem: mais vitórias, maior saldo de gols, mais gols marcados, confronto direto, menos cartões vermelhos, menos cartões amarelos e, por último, sorteio.",
      "Os critérios podem mudar de uma temporada para outra. Quando a disputa estiver apertada, vale conferir o regulamento específico do campeonato no site da CBF.",
    ],
    inTheGame: [
      {
        title: "Aproveitamento",
        text: "É a porcentagem dos pontos disputados que o time conquistou. Quem jogou 10 partidas disputou 30 pontos; se fez 20, tem 66,7% de aproveitamento. Ajuda a comparar times com número diferente de jogos.",
      },
      {
        title: "Vitória vale mais que saldo",
        text: "Como o primeiro critério é o número de vitórias, um time que ganhou mais jogos fica à frente mesmo com saldo de gols pior.",
      },
      {
        title: "Jogo a menos",
        text: "Quando uma partida é adiada, a tabela fica \"torta\". Olhar o aproveitamento e os pontos possíveis ajuda a ver quem está de fato na frente.",
      },
    ],
    myth: {
      myth: "Em caso de empate em pontos, o saldo de gols é o primeiro critério.",
      fact: "No Brasileirão, o primeiro critério é o número de vitórias. O saldo de gols só entra se os times também tiverem vencido o mesmo número de jogos.",
    },
    quiz: [
      {
        question: "Quantas rodadas cada time joga na Série A com 20 clubes?",
        options: ["19", "38", "40"],
        correctIndex: 1,
        why: "Cada time enfrenta os outros 19 duas vezes: 19 × 2 = 38.",
      },
      {
        question: "Um time com 10 jogos e 18 pontos tem qual aproveitamento?",
        options: ["18%", "60%", "90%"],
        correctIndex: 1,
        why: "Ele disputou 30 pontos (10 × 3) e conquistou 18: 18 ÷ 30 = 60%.",
      },
      {
        question: "Dois times empatados em pontos: qual o primeiro critério no Brasileirão?",
        options: ["Saldo de gols", "Confronto direto", "Número de vitórias"],
        correctIndex: 2,
        why: "Vitórias vêm antes de saldo, gols marcados e confronto direto.",
      },
    ],
    sources: [
      { label: "CBF: Regulamentos das competições", url: "https://www.cbf.com.br/futebol-brasileiro/competicoes" },
    ],
    related: ["rebaixamento-e-vagas", "impedimento"],
    simulator: {
      href: "/simulador/desempate",
      title: "Teste o desempate",
      text: "Coloque dois times empatados em pontos e veja, critério por critério, quem fica na frente.",
    },
    updatedAt: "02/12/2026",
  },
  {
    slug: "rebaixamento-e-vagas",
    sport: "futebol",
    topic: "Competições",
    level: "Essencial",
    readingMinutes: 5,
    title: "Z4, G4, G6: como a tabela do Brasileirão decide rebaixamento e vagas na Libertadores",
    description:
      "Quem cai para a Série B, quem sobe, como as vagas na Libertadores e na Sul-Americana são distribuídas e por que a vaga às vezes \"desce\" na tabela.",
    oneLiner:
      "Os quatro últimos da Série A caem para a Série B; os primeiros garantem vaga na Libertadores do ano seguinte, e o número de vagas pode crescer quando os campeões de copa já estão classificados.",
    analogy: {
      title: "Pense em um prédio com elevador",
      paragraphs: [
        "As Séries A, B, C e D são andares de um prédio. Todo ano, os quatro últimos de cada andar descem e os quatro primeiros do andar de baixo sobem. Ninguém tem o lugar garantido para sempre.",
        "Já a Libertadores é a cobertura: os primeiros colocados da Série A ganham a chave. Quando alguém que já tem chave por outro caminho (a Copa do Brasil, por exemplo) também termina lá em cima, a chave sobra para o próximo da fila.",
      ],
    },
    howItWorks: [
      "Rebaixamento: os quatro últimos da Série A (17º ao 20º, a \"zona de rebaixamento\" ou Z4) disputam a Série B no ano seguinte, e os quatro primeiros da Série B sobem.",
      "Libertadores: nos últimos anos, o Brasil tem recebido sete vagas. Em geral, os primeiros da Série A vão direto à fase de grupos (o \"G4\"), os seguintes vão à fase preliminar, e o campeão da Copa do Brasil tem vaga garantida.",
      "Vaga que desce: se o campeão da Copa do Brasil, da Libertadores ou da Sul-Americana já está classificado pela tabela, a vaga extra passa para o próximo colocado do Brasileirão. Por isso a briga pela Libertadores às vezes vai até o 8º ou 9º lugar.",
      "Sul-Americana: os times que ficam logo abaixo da zona da Libertadores costumam ir à Sul-Americana.",
      "Os números exatos (quantas vagas, de qual posição a qual) mudam conforme o regulamento de cada ano e conforme os campeões das copas. Confira sempre o regulamento oficial.",
    ],
    inTheGame: [
      {
        title: "Por que o fim do campeonato tem tanta conta",
        text: "Com vagas que dependem das finais das copas, um time pode estar fora da Libertadores numa rodada e dentro na outra sem jogar, só pelo resultado de outra competição.",
      },
      {
        title: "Brigar contra o Z4 também é disputa",
        text: "No fim do ano, metade da tabela costuma ter algo em jogo: título, Libertadores, Sul-Americana ou permanência. Jogo \"sem importância\" é raro.",
      },
    ],
    myth: {
      myth: "Só os quatro primeiros do Brasileirão vão para a Libertadores.",
      fact: "Os primeiros vão direto à fase de grupos, mas outras posições levam à fase preliminar, e a vaga pode descer na tabela quando campeões de copa já estão classificados.",
    },
    quiz: [
      {
        question: "Quantos times caem da Série A para a Série B?",
        options: ["Dois", "Três", "Quatro"],
        correctIndex: 2,
        why: "Os quatro últimos colocados, do 17º ao 20º.",
      },
      {
        question: "O campeão da Copa do Brasil terminou em 3º no Brasileirão. O que acontece com a vaga da Copa do Brasil?",
        options: ["Ela some", "Passa para o próximo colocado do Brasileirão", "Vai para o vice da Copa do Brasil"],
        correctIndex: 1,
        why: "Como o campeão já estava classificado pela tabela, a vaga extra desce para o próximo da fila no Brasileirão.",
      },
      {
        question: "Por que vale conferir o regulamento todo ano?",
        options: [
          "Porque o número de vagas e as posições podem mudar",
          "Porque a Série A muda de número de times todo ano",
          "Porque a Libertadores muda de nome",
        ],
        correctIndex: 0,
        why: "A distribuição das vagas depende do regulamento da temporada e dos campeões das copas.",
      },
    ],
    sources: [
      { label: "CBF: Regulamentos das competições", url: "https://www.cbf.com.br/futebol-brasileiro/competicoes" },
      { label: "CONMEBOL Libertadores", url: "https://www.conmebol.com/pt-br/conmebol-libertadores/" },
    ],
    related: ["pontos-corridos", "saf"],
    simulator: {
      href: "/simulador/pontos",
      title: "Quantos pontos faltam?",
      text: "Diga quantos pontos o seu time tem e qual é a meta, e veja quantas vitórias e empates ele precisa.",
    },
    updatedAt: "02/12/2026",
  },
  {
    slug: "saf",
    sport: "futebol",
    topic: "Gestão",
    level: "Intermediário",
    readingMinutes: 5,
    title: "SAF: o que muda quando um clube vira empresa",
    description:
      "O que é a Sociedade Anônima do Futebol, criada pela Lei 14.193/2021, por que clubes endividados aderiram e o que o torcedor deve acompanhar.",
    oneLiner:
      "A SAF é uma empresa criada para cuidar do futebol de um clube: ela pode receber investidores, ter dono e distribuir lucro, enquanto o clube associativo continua existindo.",
    analogy: {
      title: "Pense numa casa de família com um sócio novo",
      paragraphs: [
        "Antes, o futebol de quase todo clube grande brasileiro era de uma associação sem dono: os sócios elegiam um presidente, que administrava por alguns anos e ia embora. Ninguém era dono das dívidas nem dos lucros.",
        "Com a SAF, a família (o clube associativo) cria uma empresa para o futebol e pode vender parte dela, ou a maior parte, para um investidor. O investidor traz dinheiro, mas passa a mandar e espera retorno.",
      ],
    },
    howItWorks: [
      "A Lei 14.193, de 2021, criou a Sociedade Anônima do Futebol. O clube transfere para a SAF o departamento de futebol, a marca de uso esportivo e os direitos ligados aos jogadores.",
      "O clube associativo continua existindo e costuma manter parte das ações. Em vários casos, ele mantém poder de veto em temas sensíveis, como nome, escudo, cores e sede.",
      "A lei criou caminhos para lidar com dívidas antigas, como o regime centralizado de execuções e a possibilidade de recuperação judicial, e um regime de tributação específico para a SAF.",
      "Na prática, a SAF permite que o futebol tenha dono, receba aporte de investidores e seja cobrado por resultado financeiro, como qualquer empresa.",
    ],
    inTheGame: [
      {
        title: "Dinheiro novo não é dinheiro infinito",
        text: "O investidor paga pela SAF e se compromete com aportes, mas espera que o clube se sustente. Contratar caro sem receita para pagar continua sendo um problema.",
      },
      {
        title: "Quem manda mudou",
        text: "Na SAF, as decisões do futebol ficam com quem tem a maioria das ações, não com o presidente eleito pelos sócios. A torcida passa a cobrar um dono, não uma diretoria que muda a cada eleição.",
      },
      {
        title: "Exemplos conhecidos",
        text: "Botafogo, Cruzeiro, Vasco e Bahia estão entre os clubes da Série A que adotaram o modelo depois da lei de 2021.",
      },
    ],
    myth: {
      myth: "Quando vira SAF, o clube deixa de existir e passa a ser só uma empresa.",
      fact: "O clube associativo continua existindo, com seus sócios, e normalmente fica com parte das ações da SAF e com direitos sobre nome, escudo e cores.",
    },
    quiz: [
      {
        question: "Qual lei criou a Sociedade Anônima do Futebol?",
        options: ["Lei Pelé", "Lei 14.193/2021", "Estatuto do Torcedor"],
        correctIndex: 1,
        why: "A SAF foi criada pela Lei 14.193, sancionada em 2021.",
      },
      {
        question: "Depois que a SAF é criada, o clube associativo:",
        options: ["É extinto", "Continua existindo", "Vira uma ONG"],
        correctIndex: 1,
        why: "O clube segue existindo e costuma manter ações e direitos sobre marca e símbolos.",
      },
      {
        question: "Uma diferença importante da SAF para o modelo associativo é:",
        options: [
          "A SAF não pode contratar jogadores",
          "A SAF pode ter dono e receber investidores",
          "A SAF não paga impostos",
        ],
        correctIndex: 1,
        why: "A SAF é uma empresa: pode ter acionista majoritário e receber aportes. Ela paga tributos por um regime próprio.",
      },
    ],
    sources: [
      { label: "Planalto: Lei 14.193/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14193.htm" },
    ],
    related: ["rebaixamento-e-vagas"],
    updatedAt: "02/12/2026",
  },
  {
    slug: "copa-do-mundo-48",
    sport: "futebol",
    topic: "Competições",
    level: "Iniciante",
    readingMinutes: 4,
    title: "Copa do Mundo com 48 seleções: como funciona o novo formato",
    description:
      "Grupos de quatro, os oito melhores terceiros colocados e a nova fase de 32 avos: o formato da Copa do Mundo desde 2026.",
    oneLiner:
      "Desde 2026, a Copa do Mundo tem 48 seleções em 12 grupos de quatro; passam os dois primeiros de cada grupo e os oito melhores terceiros, que fazem um mata-mata a partir dos 32 avos de final.",
    analogy: {
      title: "Pense num vestibular com mais vagas",
      paragraphs: [
        "Até 2022, eram 32 seleções em 8 grupos, e só os dois primeiros de cada grupo avançavam. Com 48, a FIFA abriu mais vagas e criou uma etapa a mais de mata-mata.",
        "Como no vestibular com lista de espera, nem todo terceiro colocado é eliminado: os oito melhores terceiros também passam, comparados entre todos os grupos.",
      ],
    },
    howItWorks: [
      "São 48 seleções divididas em 12 grupos de quatro. Cada seleção faz três jogos na fase de grupos.",
      "Avançam os dois primeiros de cada grupo (24) e os oito melhores terceiros colocados, num total de 32.",
      "A partir daí é mata-mata: 32 avos de final, oitavas, quartas, semifinal e final. São 104 jogos no total, contra 64 no formato antigo.",
      "A seleção campeã joga oito partidas, uma a mais do que no formato de 32 seleções.",
    ],
    inTheGame: [
      {
        title: "Terceiro lugar ainda tem esperança",
        text: "Com os melhores terceiros classificados, o saldo de gols e os gols marcados passam a valer muito na última rodada de cada grupo, porque eles comparam grupos diferentes.",
      },
      {
        title: "Mais seleções estreantes",
        text: "Com 16 vagas a mais, confederações como África, Ásia e Concacaf ganharam mais representantes, e seleções que nunca tinham ido à Copa conseguiram se classificar.",
      },
    ],
    myth: {
      myth: "Com 48 seleções, a fase de grupos passou a ter grupos de três.",
      fact: "A FIFA chegou a aprovar grupos de três, mas mudou o plano em 2023 para 12 grupos de quatro, com os melhores terceiros avançando.",
    },
    quiz: [
      {
        question: "Quantos grupos tem a Copa com 48 seleções?",
        options: ["8", "12", "16"],
        correctIndex: 1,
        why: "São 12 grupos de quatro seleções.",
      },
      {
        question: "Quantos terceiros colocados avançam?",
        options: ["Nenhum", "Quatro", "Oito"],
        correctIndex: 2,
        why: "Os oito melhores terceiros completam as 32 vagas do mata-mata.",
      },
      {
        question: "Quantos jogos a campeã disputa?",
        options: ["Sete", "Oito", "Nove"],
        correctIndex: 1,
        why: "Três na fase de grupos e cinco no mata-mata (32 avos, oitavas, quartas, semi e final).",
      },
    ],
    sources: [{ label: "FIFA: formato da Copa do Mundo de 2026", url: "https://www.fifa.com/" }],
    related: ["pontos-corridos"],
    updatedAt: "02/12/2026",
  },
  {
    slug: "formula-1-pontos",
    sport: "automobilismo",
    topic: "Competições",
    level: "Iniciante",
    readingMinutes: 4,
    title: "Fórmula 1: como funciona o fim de semana e a pontuação",
    description:
      "Treinos, classificação, corrida sprint e Grande Prêmio: o que vale ponto, quanto vale cada posição e por que existem dois campeonatos ao mesmo tempo.",
    oneLiner:
      "Na Fórmula 1, os dez primeiros de cada Grande Prêmio pontuam (de 25 pontos para o vencedor a 1 para o décimo), e a soma decide dois títulos: o de pilotos e o de construtores.",
    analogy: {
      title: "Pense num campeonato de provas",
      paragraphs: [
        "Cada Grande Prêmio é uma prova da temporada. Ganhar uma prova ajuda, mas o título vai para quem soma mais pontos no ano todo. Um piloto que chega sempre em segundo pode ser campeão contra outro que vence algumas e abandona várias.",
        "E a nota da equipe é a soma das notas dos seus dois pilotos: é o campeonato de construtores, o que define quanto dinheiro de premiação cada equipe recebe.",
      ],
    },
    howItWorks: [
      "Um fim de semana normal tem treinos livres, a classificação (que define o grid de largada) e a corrida no domingo.",
      "No Grande Prêmio, os dez primeiros pontuam: 25, 18, 15, 12, 10, 8, 6, 4, 2 e 1.",
      "Em alguns fins de semana há a corrida sprint, mais curta, em que os oito primeiros pontuam, de 8 pontos para o vencedor a 1 para o oitavo.",
      "Cada equipe tem dois carros. Os pontos dos pilotos somam para o campeonato de pilotos e, juntos, para o de construtores.",
      "Em corrida com pista seca, cada carro precisa usar pelo menos dois tipos diferentes de pneu. É isso que obriga ao menos uma parada nos boxes.",
    ],
    inTheGame: [
      {
        title: "Estratégia de pneus",
        text: "Pneu mais macio é mais rápido e se desgasta antes. A equipe escolhe quando parar para trocar, tentando ganhar posições nos boxes em vez de na pista.",
      },
      {
        title: "Pole position não garante vitória",
        text: "Largar na frente ajuda muito em pistas onde é difícil ultrapassar, como Mônaco, mas a corrida ainda depende de estratégia, ritmo e sorte com o safety car.",
      },
    ],
    myth: {
      myth: "Ganha o título quem vence mais corridas.",
      fact: "Ganha quem soma mais pontos. Regularidade conta: chegar sempre entre os primeiros pode valer mais do que algumas vitórias e vários abandonos.",
    },
    quiz: [
      {
        question: "Quantos pontos o vencedor de um Grande Prêmio recebe?",
        options: ["10", "20", "25"],
        correctIndex: 2,
        why: "A tabela vai de 25 pontos para o 1º a 1 ponto para o 10º.",
      },
      {
        question: "Quantos pilotos pontuam numa corrida sprint?",
        options: ["Três", "Oito", "Dez"],
        correctIndex: 1,
        why: "Na sprint, pontuam os oito primeiros, de 8 a 1 ponto.",
      },
      {
        question: "O campeonato de construtores soma os pontos de:",
        options: ["Só o melhor piloto da equipe", "Os dois pilotos da equipe", "Só as vitórias"],
        correctIndex: 1,
        why: "Os pontos dos dois carros da equipe somam para o título de construtores.",
      },
    ],
    sources: [{ label: "Formula 1: regras e regulamentos", url: "https://www.formula1.com/en/latest/article/rules-and-regulations-explained" }],
    related: ["nba-temporada"],
    updatedAt: "02/12/2026",
  },
  {
    slug: "nba-temporada",
    sport: "basquete",
    topic: "Competições",
    level: "Iniciante",
    readingMinutes: 4,
    title: "NBA: como a temporada regular leva aos playoffs e ao título",
    description:
      "Conferências Leste e Oeste, as 82 partidas da temporada regular, o play-in e as séries melhor de sete que decidem o campeão.",
    oneLiner:
      "Na NBA, 30 times jogam 82 partidas na temporada regular; os melhores de cada conferência vão aos playoffs, disputados em séries melhor de sete até a final.",
    analogy: {
      title: "Pense em duas chaves de um torneio",
      paragraphs: [
        "A liga é dividida em duas metades, Leste e Oeste, como dois lados de uma chave. Cada lado decide seu campeão, e os dois se encontram na final.",
        "A temporada regular é longa porque serve para ordenar os times: quem termina mais bem colocado enfrenta adversários mais fracos no início e joga mais vezes em casa.",
      ],
    },
    howItWorks: [
      "São 30 times divididos em duas conferências de 15, Leste e Oeste. Cada time joga 82 partidas na temporada regular.",
      "Os seis primeiros de cada conferência vão direto aos playoffs. Do 7º ao 10º, os times disputam o play-in, um mini-torneio que define as duas últimas vagas.",
      "Os playoffs têm quatro rodadas, todas em séries melhor de sete: avança quem vencer quatro jogos primeiro.",
      "Os campeões das conferências fazem as Finais da NBA, também em melhor de sete.",
    ],
    inTheGame: [
      {
        title: "Mando de quadra",
        text: "O time mais bem colocado faz até quatro dos sete jogos em casa. Por isso a briga pela posição continua mesmo para quem já está classificado.",
      },
      {
        title: "Retrospecto, não pontos",
        text: "A classificação da NBA é por vitórias e derrotas (por exemplo, 50-32), não por pontos. Não existe empate: jogo empatado vai para a prorrogação.",
      },
    ],
    myth: {
      myth: "Na NBA, o melhor time da temporada regular é o campeão.",
      fact: "A temporada regular só define quem vai aos playoffs e em que posição. O título é decidido nas séries de mata-mata.",
    },
    quiz: [
      {
        question: "Quantos jogos cada time faz na temporada regular?",
        options: ["38", "82", "162"],
        correctIndex: 1,
        why: "São 82 partidas por time. 162 é o número da MLB, no beisebol.",
      },
      {
        question: "Quais posições disputam o play-in?",
        options: ["Do 5º ao 8º", "Do 7º ao 10º", "Do 9º ao 12º"],
        correctIndex: 1,
        why: "Os times do 7º ao 10º de cada conferência disputam as duas últimas vagas.",
      },
      {
        question: "Quantas vitórias um time precisa para vencer uma série de playoff?",
        options: ["Três", "Quatro", "Cinco"],
        correctIndex: 1,
        why: "As séries são melhor de sete: quem vence quatro avança.",
      },
    ],
    sources: [{ label: "NBA: regras oficiais", url: "https://official.nba.com/" }],
    related: ["formula-1-pontos"],
    updatedAt: "02/12/2026",
  },
];

export function getExplainer(slug: string): Explainer | undefined {
  return explainers.find((item) => item.slug === slug);
}
