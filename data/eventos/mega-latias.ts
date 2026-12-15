import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-latias-in-mega-raids-january-2027 (confirmado 15/12/2026). O Leek Duck diz 22h no fim;
 * mantenho 21h seguindo a correção dos cards anteriores.
 */
export const megaLatias: Evento = {
  slug: "mega-latias",
  titulo: "Mega Latias",
  periodo: {
    inicio: "2027-01-13T06:00:00-03:00",
    fim: "2027-01-19T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 13/01 às 6h até Terça, 19/01 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide: 13/01 18h–19h",
  reides: [
    {
      nivel: "Megarreides",
      chefes: [{ nome: "Mega Latias", tipos: ["Dragon", "Psychic"] }],
    },
  ],
  notaCuradoria: {
    texto: "Mega Latias é Dragão/Psíquico, mais defensiva que a Mega Latios. Dragão \"pronto\" e Psíquico \"excelente\" no plano — reide pra shiny e Megaenergia. Hora de Reide em 13/01, das 18h às 19h.",
    linkPlano: true,
  },
};
