import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-skarmory-in-mega-raids-december-2026 e
 * leekduck.com/events/ho-oh-in-5-star-raid-battles-december-2026
 * (confirmado 01/12/2026) — 16/12 6h → 22/12, Hora de Reide do Ho-Oh em
 * 16/12 18h–19h. O Leek Duck diz 22h no fim; mantenho 21h seguindo a
 * correção dos cards anteriores. Ho-Oh não está no roster de Megas —
 * sprite curado manualmente.
 */
export const megaSkarmory: Evento = {
  slug: "mega-skarmory",
  titulo: "Mega Skarmory + Ho-Oh",
  periodo: {
    inicio: "2026-12-16T06:00:00-03:00",
    fim: "2026-12-22T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 16/12 às 6h até Terça, 22/12 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide extra: Ho-Oh, 16/12 18h–19h",
  reides: [
    {
      nivel: "Mega Raids + reides comuns (16/12 → 22/12)",
      chefes: [
        {
          nome: "Mega Skarmory",
          tipos: ["Steel", "Flying"],
        },
      ],
    },
    {
      nivel: "Reides de 5 estrelas — Ho-Oh (16/12 → 22/12)",
      chefes: [
        {
          nome: "Ho-Oh",
          tipos: ["Fire", "Flying"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm250.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Fogo já está \"pronto\" no plano (Chandelure 3175) — Ho-Oh entra mais pelo shiny. Mega Skarmory é Aço/Voador: ajuda de leve o Voador, que está \"baixa\" no plano (Braviary 1732). Todos com shiny.",
    linkPlano: true,
  },
};
