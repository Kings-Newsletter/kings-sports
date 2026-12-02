/**
 * Quizzes temáticos do King's Sports (/quiz/<tema>), além dos testes de cada
 * explicador. As perguntas também entram no sorteio do quiz semanal.
 * Só fatos estáveis; as respostas batem com lib/curiosities.ts e os explicadores.
 */

import type { QuizQuestion } from "@/lib/explainers";

export type QuizTheme = {
  slug: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
};

export const quizThemes: QuizTheme[] = [
  {
    slug: "regras-do-futebol",
    title: "Regras do futebol",
    description: "Campo, bola, cartões, impedimento e VAR: o que vale dentro das quatro linhas.",
    questions: [
      {
        question: "Quais são as medidas do gol?",
        options: ["7,32 m por 2,44 m", "7 m por 2,5 m", "8 m por 2,4 m"],
        correctIndex: 0,
        why: "8 jardas de largura por 8 pés de altura: 7,32 m por 2,44 m.",
      },
      {
        question: "Quantas substituições cada time pode fazer num jogo oficial hoje?",
        options: ["Três", "Cinco", "Sete"],
        correctIndex: 1,
        why: "Cinco, regra temporária em 2020 que virou permanente em 2022.",
      },
      {
        question: "O goleiro pode pegar com a mão um passe de pé de um companheiro?",
        options: ["Sim", "Não, é tiro livre indireto", "Só dentro da pequena área"],
        correctIndex: 1,
        why: "Desde 1992, o recuo com o pé não pode ser segurado com as mãos.",
      },
      {
        question: "Em qual destas situações não existe impedimento?",
        options: ["Passe em profundidade", "Arremesso lateral", "Rebote do goleiro"],
        correctIndex: 1,
        why: "Arremesso lateral, tiro de meta e escanteio não têm impedimento.",
      },
      {
        question: "O VAR pode revisar um cartão amarelo comum?",
        options: ["Sim", "Não", "Só no segundo tempo"],
        correctIndex: 1,
        why: "O VAR revisa gol, pênalti, vermelho direto e identidade errada.",
      },
      {
        question: "Quanto dura um jogo de futebol sem prorrogação?",
        options: ["Dois tempos de 40 minutos", "Dois tempos de 45 minutos", "Quatro tempos de 20 minutos"],
        correctIndex: 1,
        why: "Dois tempos de 45 minutos, mais os acréscimos.",
      },
      {
        question: "Dois amarelos no mesmo jogo significam:",
        options: ["Advertência dupla", "Expulsão", "Suspensão só no jogo seguinte"],
        correctIndex: 1,
        why: "O segundo amarelo vem com o vermelho.",
      },
      {
        question: "Qual o tamanho mínimo de um campo em jogos internacionais?",
        options: ["90 m de comprimento", "100 m de comprimento", "120 m de comprimento"],
        correctIndex: 1,
        why: "Em jogos internacionais, de 100 a 110 metros de comprimento.",
      },
    ],
  },
  {
    slug: "historia-e-recordes",
    title: "História e recordes",
    description: "Copas, a origem das regras e as marcas que entraram para a história.",
    questions: [
      {
        question: "Em que Copa os cartões amarelo e vermelho estrearam?",
        options: ["1958", "1970", "1986"],
        correctIndex: 1,
        why: "Na Copa de 1970, no México.",
      },
      {
        question: "Qual é o único jogador tricampeão mundial?",
        options: ["Pelé", "Cafu", "Maradona"],
        correctIndex: 0,
        why: "Pelé venceu em 1958, 1962 e 1970.",
      },
      {
        question: "Quem é a maior artilheira da história das Copas, entre homens e mulheres?",
        options: ["Marta", "Abby Wambach", "Birgit Prinz"],
        correctIndex: 0,
        why: "Marta tem 17 gols em Copas do Mundo femininas.",
      },
      {
        question: "Em que ano o pênalti foi criado?",
        options: ["1863", "1891", "1930"],
        correctIndex: 1,
        why: "Em 1891, por proposta do goleiro irlandês William McCrum.",
      },
      {
        question: "Qual foi a primeira Copa com VAR?",
        options: ["2014", "2018", "2022"],
        correctIndex: 1,
        why: "A Copa de 2018, na Rússia.",
      },
      {
        question: "Quem venceu a primeira Libertadores, em 1960?",
        options: ["Santos", "Peñarol", "Independiente"],
        correctIndex: 1,
        why: "O Peñarol, do Uruguai.",
      },
      {
        question: "Desde que ano o Brasileirão Série A é disputado em pontos corridos?",
        options: ["1995", "2003", "2010"],
        correctIndex: 1,
        why: "Desde 2003. O Cruzeiro foi o primeiro campeão nesse formato.",
      },
      {
        question: "Qual destas não é uma Copa vencida pelo Brasil?",
        options: ["1962", "1982", "2002"],
        correctIndex: 1,
        why: "O Brasil venceu em 1958, 1962, 1970, 1994 e 2002.",
      },
    ],
  },
  {
    slug: "f1-nba-nfl",
    title: "F1, NBA e NFL",
    description: "Pontos, recordes e regras dos outros esportes que a newsletter acompanha.",
    questions: [
      {
        question: "Quantos pontos vale a vitória num Grande Prêmio de F1?",
        options: ["10", "20", "25"],
        correctIndex: 2,
        why: "25 pontos para o vencedor, até 1 ponto para o 10º.",
      },
      {
        question: "Quem foi o primeiro campeão mundial da F1, em 1950?",
        options: ["Juan Manuel Fangio", "Giuseppe Farina", "Alberto Ascari"],
        correctIndex: 1,
        why: "Giuseppe Farina, com a Alfa Romeo.",
      },
      {
        question: "Quantos títulos mundiais Ayrton Senna conquistou?",
        options: ["Dois", "Três", "Quatro"],
        correctIndex: 1,
        why: "Três: 1988, 1990 e 1991.",
      },
      {
        question: "Qual é o recorde de títulos de pilotos na F1?",
        options: ["Cinco", "Seis", "Sete"],
        correctIndex: 2,
        why: "Schumacher e Hamilton têm sete cada.",
      },
      {
        question: "Quanto tempo um time da NBA tem para arremessar?",
        options: ["24 segundos", "30 segundos", "35 segundos"],
        correctIndex: 0,
        why: "O relógio de posse de 24 segundos existe desde 1954.",
      },
      {
        question: "Quantos times disputam a NBA?",
        options: ["24", "30", "32"],
        correctIndex: 1,
        why: "30 times, 15 em cada conferência.",
      },
      {
        question: "Quanto vale um touchdown, sem o ponto extra?",
        options: ["3", "6", "7"],
        correctIndex: 1,
        why: "Seis pontos; o extra pode somar 1 ou 2.",
      },
      {
        question: "Em que ano foi disputado o primeiro Super Bowl?",
        options: ["1959", "1967", "1975"],
        correctIndex: 1,
        why: "Em janeiro de 1967, vencido pelo Green Bay Packers.",
      },
    ],
  },
];

export function getQuizTheme(slug: string): QuizTheme | undefined {
  return quizThemes.find((theme) => theme.slug === slug);
}
