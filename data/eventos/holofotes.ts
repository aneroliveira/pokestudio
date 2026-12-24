export interface Holofote {
  /** Datas reais em ISO com offset explícito, como em `Evento.periodo`. */
  inicio: string;
  fim: string;
  /** Um ou mais Pokémon em destaque na mesma hora. Nome da espécie igual ao
   *  do índice da Pokédex — o número e o sprite saem de lá. */
  pokemon: string[];
  bonus: string;
}

/**
 * Hora do Holofote: toda quinta, das 18h às 19h. Fica fora de EVENTOS pra não
 * encher mais o calendário — tem seção própria embaixo dele.
 * Fonte: páginas de cada Spotlight Hour no Leek Duck (24/12/2026).
 */
export const HOLOFOTES: Holofote[] = [
  {
    inicio: "2026-12-24T18:00:00-03:00",
    fim: "2026-12-24T19:00:00-03:00",
    pokemon: ["Delibird"],
    bonus: "2× XP por captura",
  },
  {
    inicio: "2026-12-31T18:00:00-03:00",
    fim: "2026-12-31T19:00:00-03:00",
    pokemon: ["Plusle", "Minun"],
    bonus: "2× doces por captura",
  },
  {
    inicio: "2027-01-07T18:00:00-03:00",
    fim: "2027-01-07T19:00:00-03:00",
    pokemon: ["Machop"],
    bonus: "2× doces por transferência",
  },
  {
    inicio: "2027-01-14T18:00:00-03:00",
    fim: "2027-01-14T19:00:00-03:00",
    pokemon: ["Shroomish"],
    bonus: "2× Poeira Estelar por captura",
  },
  {
    inicio: "2027-01-21T18:00:00-03:00",
    fim: "2027-01-21T19:00:00-03:00",
    pokemon: ["Goldeen", "Remoraid", "Finneon"],
    bonus: "2× XP por evolução",
  },
  {
    inicio: "2027-01-28T18:00:00-03:00",
    fim: "2027-01-28T19:00:00-03:00",
    pokemon: ["Stunky"],
    bonus: "2× XP por captura",
  },
];

/** Os que ainda não terminaram, do mais próximo pro mais distante. */
export function proximosHolofotes(agora: Date): Holofote[] {
  return HOLOFOTES.filter((item) => new Date(item.fim) > agora).sort(
    (a, b) => new Date(a.inicio).getTime() - new Date(b.inicio).getTime(),
  );
}
