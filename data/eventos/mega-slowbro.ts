import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-slowbro-in-mega-raids-december-2026 e
 * leekduck.com/events/regidrago-in-5-star-raid-battles-december-2026
 * (confirmado 01/12/2026) — 02/12 6h → 08/12, Hora de Reide do Regidrago
 * em 02/12 18h–19h. O Leek Duck diz 22h no fim; mantenho 21h seguindo a
 * correção dos cards anteriores. Regidrago não está no roster de Megas —
 * sprite curado manualmente.
 */
export const megaSlowbro: Evento = {
  slug: "mega-slowbro",
  titulo: "Mega Slowbro + Regidrago",
  periodo: {
    inicio: "2026-12-02T06:00:00-03:00",
    fim: "2026-12-08T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 02/12 às 6h até Terça, 08/12 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide extra: Regidrago, 02/12 18h–19h",
  reides: [
    {
      nivel: "Mega Raids + reides comuns (02/12 → 08/12)",
      chefes: [
        {
          nome: "Mega Slowbro",
          tipos: ["Water", "Psychic"],
        },
      ],
    },
    {
      nivel: "Reides de 5 estrelas — Regidrago (02/12 → 08/12)",
      chefes: [
        {
          nome: "Regidrago",
          tipos: ["Dragon"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm895.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Mega Slowbro dá a Megaenergia que leva ele ao Super Max (com Água Gelada+), novidade do Paraíso Tropical. Dragão já está \"pronto\" no plano (Salamence 3671) — Regidrago entra mais pelo shiny e pela coleção. Todos com shiny.",
    linkPlano: true,
  },
};
