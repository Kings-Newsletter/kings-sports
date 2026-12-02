/**
 * Curiosidades do King's Sports. Só fatos estáveis e verificáveis (regras,
 * datas históricas, recordes encerrados), cada um com a fonte. Recordes que
 * ainda podem mudar são escritos com a data ("até 2025").
 */

export type Curiosity = {
  id: string;
  theme: "Regras" | "História" | "Recordes" | "Fórmula 1" | "Basquete e NFL";
  title: string;
  text: string;
  source: { label: string; url: string };
  explainer?: string;
};

const IFAB = "https://www.theifab.com/laws-of-the-game-documents/";

export const curiosities: Curiosity[] = [
  {
    id: "gol-medidas",
    theme: "Regras",
    title: "O gol tem 7,32 m por 2,44 m",
    text: "As medidas vêm do sistema inglês: 8 jardas de largura e 8 pés de altura. É a mesma em qualquer estádio do mundo.",
    source: { label: "IFAB: Regra 1", url: IFAB },
  },
  {
    id: "bola",
    theme: "Regras",
    title: "A bola oficial tem de 68 a 70 cm de circunferência",
    text: "A regra também fixa o peso, de 410 a 450 gramas no início do jogo, e a pressão. Bola fora do padrão não pode ser usada.",
    source: { label: "IFAB: Regra 2", url: IFAB },
  },
  {
    id: "campo",
    theme: "Regras",
    title: "Os campos de futebol não têm tamanho único",
    text: "A regra permite de 90 a 120 metros de comprimento e de 45 a 90 de largura. Em jogos internacionais, a faixa é menor: 100 a 110 por 64 a 75 metros.",
    source: { label: "IFAB: Regra 1", url: IFAB },
  },
  {
    id: "recuo",
    theme: "Regras",
    title: "Desde 1992, o goleiro não pode pegar o recuo com a mão",
    text: "Até 1992, o goleiro podia segurar com as mãos o passe de pé de um companheiro. A mudança veio depois da Copa de 1990, considerada lenta demais por causa da cera.",
    source: { label: "IFAB", url: IFAB },
  },
  {
    id: "cinco-substituicoes",
    theme: "Regras",
    title: "Cinco substituições nasceram na pandemia",
    text: "A IFAB liberou cinco trocas em 2020 como regra temporária, por causa do calendário apertado. Em 2022, a regra se tornou permanente.",
    source: { label: "IFAB: Regra 3", url: IFAB },
  },
  {
    id: "cartoes",
    theme: "História",
    title: "Os cartões amarelo e vermelho estrearam na Copa de 1970",
    text: "A ideia é atribuída ao árbitro inglês Ken Aston, que se inspirou nas cores de um semáforo para que todos entendessem a punição, em qualquer idioma.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
    explainer: "cartoes-e-suspensao",
  },
  {
    id: "penalti",
    theme: "História",
    title: "O pênalti foi criado em 1891",
    text: "A regra foi proposta pelo goleiro irlandês William McCrum e aprovada pelo órgão que cuida das regras do futebol.",
    source: { label: "IFAB: história", url: "https://www.theifab.com/history/" },
    explainer: "mata-mata-e-penaltis",
  },
  {
    id: "tres-pontos",
    theme: "História",
    title: "A vitória nem sempre valeu três pontos",
    text: "A Inglaterra adotou os três pontos por vitória em 1981, para incentivar o ataque. Nas Copas do Mundo, a regra estreou em 1994.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
    explainer: "pontos-corridos",
  },
  {
    id: "var-copa",
    theme: "História",
    title: "O VAR estreou em Copas em 2018",
    text: "A Copa da Rússia foi a primeira com árbitro de vídeo. Quatro anos depois, no Catar, estreou o impedimento semiautomático, com câmeras que seguem os jogadores.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
    explainer: "var",
  },
  {
    id: "maracana",
    theme: "História",
    title: "O Maracanã foi inaugurado para a Copa de 1950",
    text: "O estádio foi construído para o Mundial que o Brasil sediou em 1950 e voltou a receber uma final de Copa em 2014.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
  },
  {
    id: "libertadores-1960",
    theme: "História",
    title: "A primeira Libertadores foi em 1960",
    text: "O Peñarol, do Uruguai, venceu a primeira edição. Hoje a competição reúne clubes dos dez países da CONMEBOL.",
    source: { label: "CONMEBOL", url: "https://www.conmebol.com/pt-br/conmebol-libertadores/" },
    explainer: "libertadores",
  },
  {
    id: "brasil-copas",
    theme: "Recordes",
    title: "Os cinco títulos mundiais do Brasil",
    text: "O Brasil venceu a Copa do Mundo em 1958, 1962, 1970, 1994 e 2002, e esteve em todas as edições do torneio até 2022.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
  },
  {
    id: "pele",
    theme: "Recordes",
    title: "Pelé é o único jogador com três Copas",
    text: "Ele foi campeão em 1958, aos 17 anos, em 1962 e em 1970. Nenhum outro jogador venceu três Mundiais.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
  },
  {
    id: "marta",
    theme: "Recordes",
    title: "Marta é a maior artilheira da história das Copas",
    text: "Com 17 gols em Copas do Mundo femininas, ela tem mais gols em Mundiais do que qualquer jogador, homem ou mulher.",
    source: { label: "FIFA", url: "https://www.fifa.com/" },
  },
  {
    id: "f1-1950",
    theme: "Fórmula 1",
    title: "O primeiro Mundial de F1 foi em 1950",
    text: "O italiano Giuseppe Farina, da Alfa Romeo, foi o primeiro campeão mundial da categoria.",
    source: { label: "Formula 1", url: "https://www.formula1.com/" },
    explainer: "formula-1-pontos",
  },
  {
    id: "f1-brasileiros",
    theme: "Fórmula 1",
    title: "Três brasileiros já foram campeões da F1",
    text: "Emerson Fittipaldi venceu em 1972 e 1974, Nelson Piquet em 1981, 1983 e 1987, e Ayrton Senna em 1988, 1990 e 1991.",
    source: { label: "Formula 1", url: "https://www.formula1.com/" },
  },
  {
    id: "f1-sete",
    theme: "Fórmula 1",
    title: "Sete títulos é o recorde da F1",
    text: "Michael Schumacher e Lewis Hamilton dividem a marca de sete campeonatos mundiais de pilotos.",
    source: { label: "Formula 1", url: "https://www.formula1.com/" },
  },
  {
    id: "nba-tres",
    theme: "Basquete e NFL",
    title: "A cesta de três pontos chegou à NBA em 1979",
    text: "A linha de três estreou na temporada 1979-80. Hoje, os arremessos de longe são uma das principais armas das equipes.",
    source: { label: "NBA", url: "https://www.nba.com/" },
    explainer: "nba-temporada",
  },
  {
    id: "nba-24",
    theme: "Basquete e NFL",
    title: "Os 24 segundos salvaram a NBA do tédio",
    text: "O relógio de posse, adotado em 1954, obriga o time a arremessar em até 24 segundos. Antes dele, quem estava na frente podia só segurar a bola.",
    source: { label: "NBA", url: "https://www.nba.com/" },
    explainer: "nba-temporada",
  },
  {
    id: "super-bowl",
    theme: "Basquete e NFL",
    title: "O primeiro Super Bowl foi em 1967",
    text: "A final reuniu os campeões de duas ligas rivais, a NFL e a AFL, que se fundiram pouco depois. O Green Bay Packers venceu.",
    source: { label: "NFL", url: "https://www.nfl.com/" },
    explainer: "nfl-temporada",
  },
];
