import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/pokemon-champions-celebration-event-2026
 * (confirmado 01/12/2026). As reides de 5 estrelas da celebração (Latias,
 * Latios, Heatran, os Espadachins, Regieleki e Regidrago, de 09/12 a
 * 15/12) estão em mega-gengar.ts, junto da rotação de Mega Raid da mesma
 * semana.
 */
export const celebracaoPokemonChampions: Evento = {
  slug: "celebracao-pokemon-champions",
  titulo: "Celebração de Pokémon Champions",
  periodo: {
    inicio: "2026-12-08T10:00:00-03:00",
    fim: "2026-12-14T20:00:00-03:00",
  },
  periodoTexto: "Terça, 08/12 às 10h até Segunda, 14/12 às 20h (horário local)",
  tema: "lendario",
  badge: "Fundo Especial nos lendários das reides",
  encontros: [
    {
      nome: "Charmander",
      tipos: ["Fire"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Starly",
      tipos: ["Normal", "Flying"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Grookey",
      tipos: ["Grass"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Absol",
      tipos: ["Dark"],
      nota: "Selvagem (raro), com shiny.",
      shiny: true,
    },
    {
      nome: "Gible",
      tipos: ["Dragon", "Ground"],
      nota: "Selvagem (raro), com shiny.",
      shiny: true,
    },
  ],
  reides: [
    {
      nivel: "1 estrela",
      chefes: [
        {
          nome: "Bagon",
          tipos: ["Dragon"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm371.icon.png",
        },
        {
          nome: "Litten",
          tipos: ["Fire"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm725.icon.png",
        },
        {
          nome: "Frigibax",
          tipos: ["Dragon", "Ice"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm996.icon.png",
        },
      ],
    },
    {
      nivel: "3 estrelas",
      chefes: [
        {
          nome: "Raichu",
          tipos: ["Electric"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm26.icon.png",
        },
        {
          nome: "Garchomp",
          tipos: ["Dragon", "Ground"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm445.icon.png",
        },
        {
          nome: "Rillaboom",
          tipos: ["Grass"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm812.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Os lendários das reides de 5 estrelas (09/12 → 15/12, ver Mega Gengar + Celebração) só têm o Fundo Especial durante este evento, até 14/12 às 20h. Pesquisa de Campo dá Doces Raros e o Kecleon aparece mais nas Poképaradas. GO Pass (Deluxe US$4,99): rank 1 dá 7× energia do Transportador GO pro Pokémon HOME (não acumula com o Community Day), rank 10 dá 2× Doce em capturas e rank 20 dá +3.000 PE por reide (Deluxe: até 2 Passes de Reide grátis por dia). Resgatar até 16/12 às 20h.",
    linkPlano: true,
  },
};
