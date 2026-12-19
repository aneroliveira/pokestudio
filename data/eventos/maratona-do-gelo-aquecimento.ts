import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/winter-marathon-warming-up-2027
 * (confirmado 18/12/2026). Pikachu de viseira usa o sprite normal.
 */
export const maratonaDoGeloAquecimento: Evento = {
  slug: "maratona-do-gelo-aquecimento",
  titulo: "Maratona do Gelo: Aquecimento",
  periodo: {
    inicio: "2027-01-05T10:00:00-03:00",
    fim: "2027-01-11T20:00:00-03:00",
  },
  periodoTexto: "Terça, 05/01 às 10h até Segunda, 11/01 às 20h (horário local)",
  tema: "comunidade",
  badge: "Estreia do Clobbopus brilhante · pesquisa grátis com 10 Doces Raros GG",
  estreias: {
    lista: [
      { nome: "Clobbopus", tipos: ["Fighting"], origem: "Estreia do shiny — Ovos de 5 km e Pesquisa de Campo." },
      { nome: "Pikachu com viseira de maratona", tipos: ["Electric"], origem: "Recompensa da Pesquisa temporária grátis, com shiny." },
    ],
    dica: "Mais chance de Machop e Scraggy brilhantes.",
  },
  encontros: [
    { nome: "Machop", tipos: ["Fighting"], nota: "Selvagem, com mais chance de shiny.", shiny: true },
    { nome: "Scraggy", tipos: ["Dark", "Fighting"], nota: "Selvagem, com mais chance de shiny.", shiny: true },
    { nome: "Mankey", tipos: ["Fighting"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Makuhita", tipos: ["Fighting"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Crabrawler", tipos: ["Fighting"], nota: "Pesquisa de Campo, com shiny.", shiny: true },
    { nome: "Flamigo", tipos: ["Flying", "Fighting"], nota: "Pesquisa de Campo, com shiny.", shiny: true },
    { nome: "Farfetch'd de Galar", tipos: ["Fighting"], nota: "Ovos de 5 km, com shiny.", shiny: true },
    { nome: "Tyrogue", tipos: ["Fighting"], nota: "Ovos de 5 km, com shiny.", shiny: true },
    { nome: "Riolu", tipos: ["Fighting"], nota: "Ovos de 5 km, com shiny.", shiny: true },
  ],
  notaCuradoria: {
    texto:
      "Pesquisa temporária grátis vale muito: 12.600 PE, 12.600 Poeira, 20 Doces Raros e 10 Doces Raros GG — ótimo pra subir os lendários do plano. Concluir até 11/01 às 20h. De 08/01 a 11/01, a Pesquisa de Campo dá Megaenergia de Medicham ou Lopunny. Lutador já está \"excelente\" no plano, então os selvagens são mais pra shiny e doce. GO Pass do evento (grátis; Deluxe US$4,99): rank 10 dá 2× PE ao girar Poképaradas, rank 20 dá metade da distância pra chocar (Deluxe 1/4); sem limite de Pontos GO de 09/01 a 11/01. Resgatar até 13/01 às 20h.",
    linkPlano: true,
  },
};
