import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/gone-fishing-2027 (confirmado
 * 18/12/2026). Tatsugiri: nas Américas a Forma Pendular (ícone fDROOPY);
 * Pyukumuku sem ícone no CDN do GO — sprite da PokeAPI. Frillish macho e fêmea ficam na nota.
 */
export const fuiPescar: Evento = {
  slug: "fui-pescar",
  titulo: "Fui Pescar",
  periodo: {
    inicio: "2027-01-19T10:00:00-03:00",
    fim: "2027-01-25T20:00:00-03:00",
  },
  periodoTexto: "Terça, 19/01 às 10h até Segunda, 25/01 às 20h (horário local)",
  tema: "agua",
  badge: "Estreia: Wishiwashi · Tatsugiri brilhante",
  estreias: {
    lista: [
      { nome: "Wishiwashi", tipos: ["Water"], origem: "Estreia no jogo, em encontros do Jogo em Grupo. Em batalha de Treinador vira Forma Cardume com 25% de PS ou mais." },
      { nome: "Tatsugiri", tipos: ["Dragon", "Water"], origem: "Estreia do shiny — reides de 1 estrela (nas Américas, Forma Pendular)." },
    ],
  },
  encontros: [
    { nome: "Magikarp", tipos: ["Water"], nota: "Selvagem e no Módulo Atrair Chuvoso, com shiny.", shiny: true },
    { nome: "Goldeen", tipos: ["Water"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Remoraid", tipos: ["Water"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Finneon", tipos: ["Water"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Lapras", tipos: ["Water", "Ice"], nota: "Módulo Atrair Chuvoso, com shiny.", shiny: true },
    { nome: "Gyarados", tipos: ["Water", "Flying"], nota: "Módulo Atrair Chuvoso, raro, com shiny.", shiny: true },
    { nome: "Feraligatr", tipos: ["Water"], nota: "Módulo Atrair Chuvoso, com shiny.", shiny: true },
    { nome: "Sharpedo", tipos: ["Water", "Dark"], nota: "Módulo Atrair Chuvoso, com shiny.", shiny: true },
    { nome: "Wailord", tipos: ["Water"], nota: "Módulo Atrair Chuvoso a partir de 22/01, raro, com shiny.", shiny: true },
  ],
  reides: [
    {
      nivel: "1 estrela",
      chefes: [{ nome: "Tatsugiri", tipos: ["Dragon", "Water"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm978.fDROOPY.icon.png" }],
    },
    {
      nivel: "3 estrelas",
      chefes: [
        { nome: "Pyukumuku", tipos: ["Water"], imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/771.png" },
        { nome: "Dondozo", tipos: ["Water"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm977.icon.png" },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Água está \"ok\" no plano (Gyarados 3246 → Kyogre 2798): Magikarp de sobra dá Doce pra subir o Gyarados, e um Feraligatr ou Lapras bem avaliado pode entrar como reserva. Módulo Atrair Chuvoso o evento todo: Slowpoke, Shellder, Staryu, Magikarp, Gyarados, Lapras, Feraligatr, Sharpedo, Wailmer, Dewpider e Arrokuda; de 22/01 em diante também Starmie, Mantine, Wailord, Frillish (macho e fêmea) e Mareanie. Pesquisa de Campo dá Megaenergia de Slowbro. GO Pass do evento (grátis; Deluxe US,99): rank 1 dobra a duração do Atrair Chuvoso (Deluxe: 2× PE em reides), rank 20 dá 2× PE em boas jogadas; sem limite de Pontos GO de 23/01 a 25/01. Resgatar até 27/01 às 20h.",
    linkPlano: true,
  },
};
