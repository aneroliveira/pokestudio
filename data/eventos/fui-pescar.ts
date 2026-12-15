import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/monthly-content-update-jan2027 (nome
 * oficial) e leekduck.com/events/gone-fishing-2027 (datas, provisórias),
 * confirmado 15/12/2026. Detalhes ainda não anunciados.
 */
export const fuiPescar: Evento = {
  slug: "fui-pescar",
  titulo: "Fui Pescar",
  periodo: {
    inicio: "2027-01-19T10:00:00-03:00",
    fim: "2027-01-25T20:00:00-03:00",
  },
  periodoTexto: "Terça, 19/01 às 10h até Segunda, 25/01 às 20h (horário local)",
  tema: "agua",
  badge: "Detalhes ainda não anunciados",
  notaCuradoria: {
    texto:
      "Só nome e datas confirmados até agora (horários provisórios). Nas edições anteriores, o Fui Pescar teve Magikarp de sobra — bom pra doce de Gyarados, o titular de Água do plano.",
    linkPlano: true,
  },
};
