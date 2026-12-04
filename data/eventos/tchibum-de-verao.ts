import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/pokemon-go-summer-splash-2026
 * (confirmado 04/12/2026). Evento regional do Hemisfério Sul — vale pro
 * Brasil. O post não lista selvagens, reides, ovos nem bônus, só a
 * Pesquisa temporária em três etapas e o "Explorar Juntos" nos fotodiscos
 * de pontos do Rio de Janeiro, Melbourne, Buenos Aires e Santiago (mapa
 * ainda não divulgado). O Squirtle com chapéu de festa usa o sprite normal.
 */
export const tchibumDeVerao: Evento = {
  slug: "tchibum-de-verao",
  titulo: "Tchibum de Verão",
  periodo: {
    inicio: "2026-12-07T10:00:00-03:00",
    fim: "2027-01-31T20:00:00-03:00",
  },
  periodoTexto: "Segunda, 07/12 às 10h até Domingo, 31/01 às 20h (horário local)",
  tema: "agua",
  badge: "Só no Hemisfério Sul — vale pro Brasil",
  encontros: [
    {
      nome: "Squirtle com chapéu de festa",
      tipos: ["Water"],
      nota: "Recompensa da Pesquisa temporária e do Explorar Juntos.",
    },
    {
      nome: "Psyduck",
      tipos: ["Water"],
      nota: "Recompensa da Pesquisa temporária, junto de outros do tipo Água.",
    },
    {
      nome: "Marill",
      tipos: ["Water", "Fairy"],
      nota: "Recompensa da Pesquisa temporária, junto de outros do tipo Água.",
    },
  ],
  notaCuradoria: {
    texto:
      "Pesquisa temporária grátis pra Brasil, Argentina, Austrália, Bolívia, Chile, Nova Zelândia, Paraguai, Peru e Uruguai, em três etapas: Primeiro Tchibum a partir de 21/12, Segundo Tchibum a partir de 04/01 e Terceiro Tchibum a partir de 18/01 (cada uma libera depois de concluir a anterior). Dá PE, Poeira Estelar e encontros com Pokémon de Água. Concluir e resgatar tudo até 31/01 às 20h. No Rio de Janeiro, o \"Explorar Juntos\" dá pesquisa e itens girando fotodiscos em pontos icônicos (mapa ainda não divulgado), com mais um Squirtle de chapéu no fim. Evento de coleção — nada essencial pro plano de reide.",
  },
};
