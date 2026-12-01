import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-gengar-in-mega-raids-december-2026 e
 * leekduck.com/events/pokemon-champions-celebration-5-star-raid-battles-december-2026
 * (confirmado 01/12/2026) — 09/12 6h → 15/12, Hora de Reide em 09/12
 * 18h–19h. As reides de 5 estrelas são uma rotação da Celebração de
 * Pokémon Champions; a agenda por dia não foi anunciada. O Leek Duck diz
 * 22h no fim; mantenho 21h seguindo a correção dos cards anteriores.
 * Lendários não estão no roster de Megas — sprites curados manualmente.
 */
export const megaGengar: Evento = {
  slug: "mega-gengar",
  titulo: "Mega Gengar + lendários da Celebração",
  periodo: {
    inicio: "2026-12-09T06:00:00-03:00",
    fim: "2026-12-15T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 09/12 às 6h até Terça, 15/12 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide extra: 09/12 18h–19h",
  reides: [
    {
      nivel: "Mega Raids + reides comuns (09/12 → 15/12)",
      chefes: [
        {
          nome: "Mega Gengar",
          tipos: ["Ghost", "Poison"],
        },
      ],
    },
    {
      nivel: "Reides de 5 estrelas — rotação da Celebração (09/12 → 15/12)",
      chefes: [
        {
          nome: "Latias",
          tipos: ["Dragon", "Psychic"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm380.icon.png",
        },
        {
          nome: "Latios",
          tipos: ["Dragon", "Psychic"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm381.icon.png",
        },
        {
          nome: "Heatran",
          tipos: ["Fire", "Steel"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm485.icon.png",
        },
        {
          nome: "Cobalion",
          tipos: ["Steel", "Fighting"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm638.icon.png",
        },
        {
          nome: "Terrakion",
          tipos: ["Rock", "Fighting"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm639.icon.png",
        },
        {
          nome: "Virizion",
          tipos: ["Grass", "Fighting"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm640.icon.png",
        },
        {
          nome: "Regieleki",
          tipos: ["Electric"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm894.icon.png",
        },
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
      "Prioridade alta: Mega Gengar é a melhor Mega de Fantasma — o tipo que está \"subnivelado\" no plano (Lunala 2289 → Gengar 2049), e o Gengar da reserva vira Mega com a energia dessas reides. Na rotação de 5 estrelas, Regieleki importa: Elétrico é \"buraco\" no plano (Regieleki 1563). Os lendários capturados até 14/12 às 20h podem vir com Fundo Especial. Todos com shiny.",
    linkPlano: true,
  },
};
