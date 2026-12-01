import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/winter-holiday-2026 (confirmado 01/12/2026) —
 * só datas. Nome em português provisório ("Winter Holiday"); trocar pelo
 * oficial quando sair o post pt-BR.
 */
export const feriadoDeInverno: Evento = {
  slug: "feriado-de-inverno",
  titulo: "Feriado de Inverno 2026",
  periodo: {
    inicio: "2026-12-22T10:00:00-03:00",
    fim: "2026-12-28T20:00:00-03:00",
  },
  periodoTexto: "Terça, 22/12 às 10h até Segunda, 28/12 às 20h (horário local)",
  tema: "agua",
  badge: "Detalhes ainda não anunciados",
  notaCuradoria: {
    texto:
      "Só datas confirmadas até agora — o evento de Natal costuma trazer Pokémon fantasiados e bônus de presentes.",
  },
};
