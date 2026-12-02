/**
 * Estado (UF) dos clubes brasileiros que aparecem nas tabelas das Séries A e B.
 * O nome é comparado sem acento e em minúsculas. Clube novo nas séries sem
 * entrada aqui aparece como "estado não cadastrado" no mapa: basta incluir.
 */

export const UF_NAMES: Record<string, string> = {
  ac: "Acre", al: "Alagoas", ap: "Amapá", am: "Amazonas", ba: "Bahia", ce: "Ceará", df: "Distrito Federal",
  es: "Espírito Santo", go: "Goiás", ma: "Maranhão", mt: "Mato Grosso", ms: "Mato Grosso do Sul", mg: "Minas Gerais",
  pa: "Pará", pb: "Paraíba", pr: "Paraná", pe: "Pernambuco", pi: "Piauí", rj: "Rio de Janeiro", rn: "Rio Grande do Norte",
  rs: "Rio Grande do Sul", ro: "Rondônia", rr: "Roraima", sc: "Santa Catarina", sp: "São Paulo", se: "Sergipe", to: "Tocantins",
};

const CLUB_UF: Record<string, string> = {
  // Série A e B (2025–2026) e clubes que costumam frequentá-las
  "flamengo": "rj", "fluminense": "rj", "vasco da gama": "rj", "vasco": "rj", "botafogo": "rj",
  "palmeiras": "sp", "santos": "sp", "sao paulo": "sp", "corinthians": "sp", "red bull bragantino": "sp", "bragantino": "sp",
  "mirassol": "sp", "novorizontino": "sp", "sao bernardo": "sp", "botafogo-sp": "sp", "ponte preta": "sp", "guarani": "sp",
  "ituano": "sp", "santo andre": "sp", "agua santa": "sp",
  "cruzeiro": "mg", "atletico-mg": "mg", "atletico mineiro": "mg", "america mineiro": "mg", "america-mg": "mg", "athletic": "mg",
  "tombense": "mg", "ipatinga": "mg",
  "athletico paranaense": "pr", "athletico-pr": "pr", "coritiba": "pr", "operario pr": "pr", "operario-pr": "pr", "londrina": "pr",
  "internacional": "rs", "gremio": "rs", "juventude": "rs", "brasil de pelotas": "rs", "ypiranga": "rs",
  "bahia": "ba", "vitoria": "ba",
  "fortaleza": "ce", "ceara": "ce", "ferroviario": "ce",
  "sport": "pe", "sport recife": "pe", "nautico": "pe", "santa cruz": "pe",
  "goias": "go", "vila nova": "go", "atletico goianiense": "go", "atletico-go": "go",
  "chapecoense": "sc", "criciuma": "sc", "avai": "sc", "figueirense": "sc", "brusque": "sc",
  "remo": "pa", "paysandu": "pa",
  "crb": "al", "csa": "al",
  "cuiaba": "mt", "abc": "rn", "america-rn": "rn", "sampaio correa": "ma", "botafogo-pb": "pb", "confianca": "se",
  "amazonas": "am", "manaus": "am", "brasiliense": "df", "gama": "df",
};

function normalize(name: string) {
  return name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function clubUf(name: string): string | undefined {
  return CLUB_UF[normalize(name)];
}
