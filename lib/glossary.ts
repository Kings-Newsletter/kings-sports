/**
 * Glossário do King's Sports: os termos do noticiário esportivo em uma frase,
 * com um exemplo. Os que têm explicador próprio apontam para ele.
 */

export type GlossaryTerm = {
  id: string;
  term: string;
  sport: "Futebol" | "Basquete" | "Fórmula 1" | "Geral";
  definition: string;
  example?: string;
  explainer?: string;
};

export const glossary: GlossaryTerm[] = [
  {
    id: "aproveitamento",
    term: "Aproveitamento",
    sport: "Geral",
    definition: "Porcentagem dos pontos disputados que o time conquistou.",
    example: "10 jogos valem 30 pontos; quem fez 21 tem 70% de aproveitamento.",
    explainer: "pontos-corridos",
  },
  {
    id: "saldo-de-gols",
    term: "Saldo de gols",
    sport: "Futebol",
    definition: "Gols marcados menos gols sofridos.",
    example: "Time com 40 gols pró e 25 contra tem saldo de +15.",
    explainer: "pontos-corridos",
  },
  {
    id: "confronto-direto",
    term: "Confronto direto",
    sport: "Futebol",
    definition: "Resultado somado dos jogos entre dois times empatados, usado como critério de desempate.",
    explainer: "pontos-corridos",
  },
  {
    id: "turno-e-returno",
    term: "Turno e returno",
    sport: "Futebol",
    definition: "As duas metades do campeonato de pontos corridos: no returno, os jogos do turno se repetem com o mando invertido.",
  },
  {
    id: "mando-de-campo",
    term: "Mando de campo",
    sport: "Geral",
    definition: "Direito de jogar em casa, com a própria torcida e o próprio estádio.",
  },
  {
    id: "z4",
    term: "Z4",
    sport: "Futebol",
    definition: "Zona de rebaixamento: as quatro últimas posições da Série A, que caem para a Série B.",
    explainer: "rebaixamento-e-vagas",
  },
  {
    id: "g4-g6",
    term: "G4 e G6",
    sport: "Futebol",
    definition: "Grupo dos quatro ou seis primeiros da tabela, que costumam garantir vaga na Libertadores.",
    explainer: "rebaixamento-e-vagas",
  },
  {
    id: "mata-mata",
    term: "Mata-mata",
    sport: "Geral",
    definition: "Fase em que quem perde é eliminado, em jogo único ou ida e volta.",
  },
  {
    id: "agregado",
    term: "Placar agregado",
    sport: "Futebol",
    definition: "Soma dos gols dos jogos de ida e volta de um confronto de mata-mata.",
    example: "Vitória por 2 a 0 na ida e derrota por 1 a 0 na volta: 2 a 1 no agregado.",
  },
  {
    id: "impedimento",
    term: "Impedimento",
    sport: "Futebol",
    definition: "Infração do atacante que, no passe, está à frente da bola e do penúltimo defensor e participa da jogada.",
    explainer: "impedimento",
  },
  {
    id: "var",
    term: "VAR",
    sport: "Futebol",
    definition: "Árbitro de vídeo que pode recomendar revisão em gol, pênalti, vermelho direto e identidade errada.",
    explainer: "var",
  },
  {
    id: "tiro-livre-indireto",
    term: "Tiro livre indireto",
    sport: "Futebol",
    definition: "Cobrança em que a bola precisa tocar em outro jogador antes de entrar no gol para o gol valer.",
    explainer: "impedimento",
  },
  {
    id: "saf",
    term: "SAF",
    sport: "Futebol",
    definition: "Sociedade Anônima do Futebol: empresa criada para administrar o futebol de um clube, que pode ter dono e investidores.",
    explainer: "saf",
  },
  {
    id: "janela-de-transferencias",
    term: "Janela de transferências",
    sport: "Futebol",
    definition: "Período do ano em que os clubes podem registrar jogadores contratados.",
  },
  {
    id: "multa-rescisoria",
    term: "Multa rescisória",
    sport: "Futebol",
    definition: "Valor previsto no contrato que outro clube paga para tirar o jogador antes do fim do vínculo.",
  },
  {
    id: "pole-position",
    term: "Pole position",
    sport: "Fórmula 1",
    definition: "Primeiro lugar no grid de largada, conquistado com a volta mais rápida da classificação.",
    explainer: "formula-1-pontos",
  },
  {
    id: "sprint",
    term: "Corrida sprint",
    sport: "Fórmula 1",
    definition: "Corrida curta em alguns fins de semana, que dá pontos aos oito primeiros.",
    explainer: "formula-1-pontos",
  },
  {
    id: "pit-stop",
    term: "Pit stop",
    sport: "Fórmula 1",
    definition: "Parada nos boxes para trocar pneus ou fazer reparos durante a corrida.",
    explainer: "formula-1-pontos",
  },
  {
    id: "safety-car",
    term: "Safety car",
    sport: "Fórmula 1",
    definition: "Carro de segurança que entra na pista após acidente ou perigo, e obriga os pilotos a andar em fila atrás dele, sem ultrapassar.",
  },
  {
    id: "construtores",
    term: "Campeonato de construtores",
    sport: "Fórmula 1",
    definition: "Disputa entre equipes, que soma os pontos dos dois pilotos de cada uma.",
    explainer: "formula-1-pontos",
  },
  {
    id: "conferencia",
    term: "Conferência",
    sport: "Basquete",
    definition: "Cada metade da NBA (Leste e Oeste), que decide seu campeão antes da final.",
    explainer: "nba-temporada",
  },
  {
    id: "play-in",
    term: "Play-in",
    sport: "Basquete",
    definition: "Mini-torneio entre o 7º e o 10º de cada conferência da NBA, que define as duas últimas vagas nos playoffs.",
    explainer: "nba-temporada",
  },
  {
    id: "melhor-de-sete",
    term: "Melhor de sete",
    sport: "Geral",
    definition: "Série de até sete jogos em que avança quem vencer quatro primeiro.",
    explainer: "nba-temporada",
  },
  {
    id: "playoffs",
    term: "Playoffs",
    sport: "Geral",
    definition: "Fase final de mata-mata depois da temporada regular, comum nas ligas americanas.",
    explainer: "nba-temporada",
  },
];
