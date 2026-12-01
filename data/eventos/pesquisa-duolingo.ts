import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/duolingo-2026 (confirmado 01/12/2026).
 * Parceria com o Duolingo: a pesquisa temporária vem por um código da Web
 * Store ganho na missão "Festa de Pokémon do Duo" do app.
 */
export const pesquisaDuolingo: Evento = {
  slug: "pesquisa-duolingo",
  titulo: "Pesquisa: Pokémon GO + Duolingo",
  periodo: {
    inicio: "2026-11-16T22:00:00-03:00",
    fim: "2026-12-31T23:59:00-03:00",
  },
  periodoTexto: "Missão no Duolingo até 21/12 — concluir a pesquisa até 31/12 às 23h59 (horário local)",
  tema: "psiquico",
  badge: "Missão no Duolingo até 21/12",
  encontros: [
    {
      nome: "Pikachu",
      tipos: ["Electric"],
      nota: "Recompensa da pesquisa, com Fundo Especial e chance de shiny.",
      shiny: true,
    },
    {
      nome: "Meowth",
      tipos: ["Normal"],
      nota: "Recompensa da pesquisa, com Fundo Especial e chance de shiny.",
      shiny: true,
    },
    {
      nome: "Chatot",
      tipos: ["Normal", "Flying"],
      nota: "Recompensa da pesquisa, com Fundo Especial e chance de shiny.",
      shiny: true,
    },
    {
      nome: "Lucario",
      tipos: ["Fighting", "Steel"],
      nota: "Recompensa da pesquisa, com Fundo Especial e chance de shiny.",
      shiny: true,
    },
  ],
  notaCuradoria: {
    texto:
      "Como pegar: fazer pelo menos 1 lição por dia no Duolingo na missão \"Festa de Pokémon do Duo\" (até 21/12, 23h59) e completar 7 lições em dias diferentes até 29/12 — o código sai no app e é resgatado na Pokémon GO Web Store. Depois, concluir a pesquisa até 31/12 às 23h59.",
  },
};
