import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/new-years-2027 (confirmado 01/12/2026) — só
 * datas. Nome em português provisório; trocar pelo oficial quando sair o
 * post pt-BR.
 */
export const anoNovo2027: Evento = {
  slug: "ano-novo-2027",
  titulo: "Ano Novo 2027",
  periodo: {
    inicio: "2026-12-29T10:00:00-03:00",
    fim: "2027-01-04T20:00:00-03:00",
  },
  periodoTexto: "Terça, 29/12 às 10h até Segunda, 04/01 às 20h (horário local)",
  tema: "lendario",
  badge: "Detalhes ainda não anunciados",
  notaCuradoria: {
    texto: "Só datas confirmadas até agora.",
  },
};
