import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/chingling-hatch-day-2026 (confirmado
 * 04/12/2026). Chingling em Ovos de 2 km. Slug mantido de quando o Pokémon
 * ainda não tinha sido anunciado, pra não quebrar link.
 */
export const diaDeChocarDezembro: Evento = {
  slug: "dia-de-chocar-dezembro",
  titulo: "Dia de Chocar: Chingling",
  periodo: {
    inicio: "2026-12-26T11:00:00-03:00",
    fim: "2026-12-26T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 26/12, das 11h às 17h (horário local)",
  tema: "comunidade",
  badge: "Chingling em Ovos de 2 km, com mais chance de shiny",
  encontros: [
    {
      nome: "Chingling",
      tipos: ["Psychic"],
      nota: "Choca muito mais de Ovos de 2 km, com mais chance de shiny.",
      shiny: true,
    },
  ],
  notaCuradoria: {
    texto:
      "Bônus das 11h às 17h: 2× Doce ao chocar, metade da distância pra chocar e mais chance de Ovos de 2 km nas Poképaradas — dá pra guardar espaço na bolsa de ovos antes. Pesquisa temporária grátis: Incubadora e PE. Pesquisa paga (US$1,99): 1/4 da distância pra chocar, Peça Estrela e 2 Super Incubadoras. As duas expiram às 17h. Os bônus não acumulam com outros eventos ou GO Pass. Evento de coleção — nada essencial pro plano de reide.",
  },
};
