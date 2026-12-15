import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-latios-in-mega-raids-january-2027 (confirmado 15/12/2026). O Leek Duck diz 22h no fim;
 * mantenho 21h seguindo a correção dos cards anteriores.
 */
export const megaLatios: Evento = {
  slug: "mega-latios",
  titulo: "Mega Latios",
  periodo: {
    inicio: "2027-01-06T06:00:00-03:00",
    fim: "2027-01-12T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 06/01 às 6h até Terça, 12/01 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide: 06/01 18h–19h",
  reides: [
    {
      nivel: "Megarreides",
      chefes: [{ nome: "Mega Latios", tipos: ["Dragon", "Psychic"] }],
    },
  ],
  notaCuradoria: {
    texto: "Mega Latios é Dragão/Psíquico, com shiny. Dragão já está \"pronto\" (Salamence 3671) e Psíquico \"excelente\" — entra mais pelo shiny e pela Megaenergia, que dá bônus de doce pra Dragão e Psíquico nas reides. Hora de Reide em 06/01, das 18h às 19h.",
    linkPlano: true,
  },
};
