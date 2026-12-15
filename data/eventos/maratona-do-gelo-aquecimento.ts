import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/monthly-content-update-jan2027 (nome
 * oficial) e leekduck.com/events/winter-marathon-warming-up-2027 (datas,
 * provisórias), confirmado 15/12/2026. Detalhes ainda não anunciados.
 */
export const maratonaDoGeloAquecimento: Evento = {
  slug: "maratona-do-gelo-aquecimento",
  titulo: "Maratona do Gelo: Aquecimento",
  periodo: {
    inicio: "2027-01-05T10:00:00-03:00",
    fim: "2027-01-11T20:00:00-03:00",
  },
  periodoTexto: "Terça, 05/01 às 10h até Segunda, 11/01 às 20h (horário local)",
  tema: "agua",
  badge: "Detalhes ainda não anunciados",
  notaCuradoria: {
    texto:
      "Só nome e datas confirmados até agora (horários provisórios). Se trouxer Pokémon de Gelo, vale de olho: Gelo está \"magro\" no plano.",
    linkPlano: true,
  },
};
