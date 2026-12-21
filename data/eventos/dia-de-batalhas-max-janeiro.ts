import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/gigantamax-toxtricity-max-battle-day-2027
 * (confirmado 21/12/2026). Nome em português provisório até sair o post
 * oficial pt-BR. O ingresso é estimado pelo Leek Duck com base nos eventos
 * anteriores, ainda não confirmado. Slug mantido de quando o Pokémon ainda
 * não tinha sido anunciado. Sprite curado manualmente (.fGIGANTAMAX).
 */
export const diaDeBatalhasMaxJaneiro: Evento = {
  slug: "dia-de-batalhas-max-janeiro",
  titulo: "Dia de Batalhas Max: Toxtricity Gigamax",
  periodo: {
    inicio: "2027-01-23T14:00:00-03:00",
    fim: "2027-01-23T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 23/01, das 14h às 17h (horário local)",
  tema: "mega",
  badge: "Toxtricity Gigamax em Batalhas Max de 6 estrelas, com shiny",
  reides: [
    {
      nivel: "Batalhas Max de 6 estrelas (23/01, 14h–17h)",
      chefes: [
        {
          nome: "Toxtricity Gigamax",
          tipos: ["Electric", "Poison"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm849.fGIGANTAMAX.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Elétrico é o \"buraco\" do plano (Regieleki 1563): Toxtricity Gigamax é atacante Elétrico forte nas Batalhas Max, então vale juntar grupo. Só depois de vencer dá pra saber se veio na Forma Aguda ou Grave. Ingresso provável (US$4,99, ainda não confirmado): Cogumelo Max, 25.000 PE, 6.400 Partículas Max e 2× PE em Batalhas Max. Os bônus de Pontos de Energia devem seguir os Dias de Batalhas Max anteriores — atualizar quando sair o post oficial.",
    linkPlano: true,
  },
};
