import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-glalie-in-mega-raids-december-2026 e
 * leekduck.com/events/lugia-in-5-star-raid-battles-december-2026
 * (confirmado 01/12/2026) — 23/12 6h → 29/12, Hora de Reide do Lugia em
 * 23/12 18h–19h. O Leek Duck diz 22h no fim; mantenho 21h seguindo a
 * correção dos cards anteriores. Lugia não está no roster de Megas —
 * sprite curado manualmente.
 */
export const megaGlalie: Evento = {
  slug: "mega-glalie",
  titulo: "Mega Glalie + Lugia",
  periodo: {
    inicio: "2026-12-23T06:00:00-03:00",
    fim: "2026-12-29T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 23/12 às 6h até Terça, 29/12 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide extra: Lugia, 23/12 18h–19h",
  reides: [
    {
      nivel: "Mega Raids + reides comuns (23/12 → 29/12)",
      chefes: [
        {
          nome: "Mega Glalie",
          tipos: ["Ice"],
        },
      ],
    },
    {
      nivel: "Reides de 5 estrelas — Lugia (23/12 → 29/12)",
      chefes: [
        {
          nome: "Lugia",
          tipos: ["Psychic", "Flying"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm249.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Mega Glalie é Mega de Gelo — o tipo está \"magro\" no plano (Baxcalibur 2907 → Cetitan 2375), e nas Festas de fim de ano ele chega ao Super Max com Raio Congelante+ (170 de poder em reide) — vale juntar a Megaenergia dessas reides. Lugia é mais defensivo, entra pelo shiny. Todos com shiny.",
    linkPlano: true,
  },
};
