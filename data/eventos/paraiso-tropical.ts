import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/tropical-paradise-2026 (confirmado
 * 01/12/2026). Estreia do Pyukumuku (sem ícone no CDN do GO ainda — usa o
 * sprite da PokeAPI) e nível Super Max do Mega Slowbro, cujas Megarreides
 * são de 02/12 a 08/12 (ver mega-slowbro.ts).
 */
export const paraisoTropical: Evento = {
  slug: "paraiso-tropical",
  titulo: "Paraíso Tropical",
  periodo: {
    inicio: "2026-12-01T10:00:00-03:00",
    fim: "2026-12-07T20:00:00-03:00",
  },
  periodoTexto: "Terça, 01/12 às 10h até Segunda, 07/12 às 20h (horário local)",
  tema: "agua",
  badge: "Estreia: Pyukumuku · Mega Slowbro Super Max",
  estreias: {
    lista: [
      {
        nome: "Pyukumuku",
        tipos: ["Water"],
        origem: "Estreia no jogo, com shiny — reides de 3 estrelas e GO Pass.",
      },
    ],
    dica: "Pyukumuku aprende o ataque ágil Encharcar. Mega Slowbro chega ao nível Super Max pela primeira vez, com o golpe novo Água Gelada+ (160 de poder em reide).",
  },
  encontros: [
    {
      nome: "Slowpoke",
      tipos: ["Water", "Psychic"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Shellder",
      tipos: ["Water"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Wingull",
      tipos: ["Water", "Flying"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Slakoth",
      tipos: ["Normal"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Snorlax",
      tipos: ["Normal"],
      nota: "Selvagem, com shiny.",
      shiny: true,
    },
    {
      nome: "Exeggutor de Alola",
      tipos: ["Grass", "Dragon"],
      nota: "Selvagem de 04/12 10h a 07/12 20h, com shiny — junto de Hoppip, Lotad e Shroomish.",
      shiny: true,
    },
  ],
  reides: [
    {
      nivel: "1 estrela",
      chefes: [
        {
          nome: "Diglett de Alola",
          tipos: ["Ground", "Steel"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm50.fALOLA.icon.png",
        },
        {
          nome: "Frillish (macho e fêmea)",
          tipos: ["Water", "Ghost"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm592.icon.png",
        },
        {
          nome: "Sandygast",
          tipos: ["Ghost", "Ground"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm769.icon.png",
        },
      ],
    },
    {
      nivel: "3 estrelas",
      chefes: [
        {
          nome: "Pyukumuku",
          tipos: ["Water"],
          imagem:
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/771.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Água já está \"ok\" no plano (Gyarados 3246 → Kyogre 2798) — o evento vale mais pelo Mega Slowbro Super Max: Pesquisa de Campo dá Megaenergia de Slowbro e o rank 20 do GO Pass dá 5× Megaenergia explorando com Slowpoke, Slowbro ou Slowking de companheiro (depois de megaevoluir o Slowbro uma vez). Rank 10: 2× PE por reide. GO Pass grátis (Deluxe US$4,99; +6 ranques US$6,99); resgatar até 09/12 às 20h.",
    linkPlano: true,
  },
};
