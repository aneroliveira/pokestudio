import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/clone-special-raid-day-2026 (confirmado
 * 01/12/2026). Dia de Reides Especial dos Clones: Mewtwo de Armadura só
 * das 14h às 17h, os clones de 3 estrelas das 6h às 21h fora dessa
 * janela. Sem shiny nenhum desta vez. Slug mantido de quando o chefe ainda
 * não tinha sido anunciado, pra não quebrar link. Sprites curados
 * manualmente (clones usam o ícone da forma normal).
 */
export const diaDeReidesDezembro: Evento = {
  slug: "dia-de-reides-dezembro",
  titulo: "Dia de Reides Especial: Clones",
  periodo: {
    inicio: "2026-12-19T00:00:00-03:00",
    fim: "2026-12-19T23:59:00-03:00",
  },
  periodoTexto: "Sábado, 19/12, o dia todo (Mewtwo de Armadura só das 14h às 17h, horário local)",
  tema: "lendario",
  badge: "Mewtwo de Armadura com Golpe Psíquico, 14h–17h",
  reides: [
    {
      nivel: "5 estrelas (14h–17h)",
      chefes: [
        {
          nome: "Mewtwo de Armadura",
          tipos: ["Psychic"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm150.fA.icon.png",
        },
      ],
    },
    {
      nivel: "3 estrelas (6h–21h, menos 14h–17h)",
      chefes: [
        {
          nome: "Venusaur clone",
          tipos: ["Grass", "Poison"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm3.icon.png",
        },
        {
          nome: "Charizard clone",
          tipos: ["Fire", "Flying"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm6.icon.png",
        },
        {
          nome: "Blastoise clone",
          tipos: ["Water"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm9.icon.png",
        },
      ],
    },
    {
      nivel: "1 estrela",
      chefes: [
        {
          nome: "Pikachu clone",
          tipos: ["Electric"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm25.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Mewtwo de Armadura capturado aqui já vem com Golpe Psíquico (95 de poder em reide). Psíquico já está \"excelente\" no plano (Mewtwo X 4724) — vale mais pela coleção, e não tem shiny nesta edição. Grátis: até 6 Passes de Reide nos Ginásios (o dia todo) e Reide Remota até 20 (18/12 às 7h → 20/12 às 6h59, Brasília). Ingresso (US$4,99): até 14 passes, mais chance de Doce Raro GG, +50% PE e 2× Poeira em reides.",
    linkPlano: true,
  },
};
