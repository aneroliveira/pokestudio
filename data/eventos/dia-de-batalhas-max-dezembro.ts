import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/gigantamax-inteleon-max-battle-day-2026
 * (confirmado 01/12/2026). Estreia do Inteleon Gigamax brilhante. Slug
 * mantido de quando o Pokémon ainda não tinha sido anunciado, pra não
 * quebrar link. Inteleon não está no roster de Megas — sprite curado
 * manualmente (.fGIGANTAMAX).
 */
export const diaDeBatalhasMaxDezembro: Evento = {
  slug: "dia-de-batalhas-max-dezembro",
  titulo: "Dia de Batalhas Max: Inteleon Gigamax",
  periodo: {
    inicio: "2026-12-05T14:00:00-03:00",
    fim: "2026-12-05T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 05/12, das 14h às 17h (horário local)",
  tema: "mega",
  badge: "Estreia: Inteleon Gigamax brilhante",
  reides: [
    {
      nivel: "Batalhas Max de 6 estrelas (05/12, 14h–17h)",
      chefes: [
        {
          nome: "Inteleon Gigamax",
          tipos: ["Water"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm818.fGIGANTAMAX.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Das 14h às 17h: todos os Pontos de Energia com Batalhas Gigamax, renovação mais rápida e Pontos extras, 8× Partículas Max dos Pontos, limite de partículas 1.600 e até 3 Trocas Especiais. Das 0h às 17h: 2× partículas explorando, com 1/4 da distância (coletar antes as partículas do menu Proximidades). Reide Remota até 20 de 04/12 às 21h a 06/12 à 1h (Brasília). Ingresso (US$4,99): Cogumelo Max, 25.000 PE, 6.400 partículas e 2× PE em Batalhas Max. Água já está \"ok\" no plano — o Inteleon Gigamax entra mais pela coleção e pelo shiny.",
    linkPlano: true,
  },
};
