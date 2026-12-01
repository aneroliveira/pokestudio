import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-falinks-in-mega-raids-december-2026 e
 * leekduck.com/events/tornadus-thundurus-landorus-therian-formes-in-5-star-raid-battles-december-2026
 * (confirmado 01/12/2026) — 30/12 6h → 05/01, Hora de Reide com o trio
 * Therian em 30/12 18h–19h. O Leek Duck diz 22h no fim; mantenho 21h
 * seguindo a correção dos cards anteriores. O trio não está no roster de
 * Megas — sprites curados manualmente (.fTHERIAN).
 */
export const megaFalinks: Evento = {
  slug: "mega-falinks",
  titulo: "Mega Falinks + Forças da Natureza (Therian)",
  periodo: {
    inicio: "2026-12-30T06:00:00-03:00",
    fim: "2027-01-05T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 30/12 às 6h até Terça, 05/01 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide extra: trio Therian, 30/12 18h–19h",
  reides: [
    {
      nivel: "Mega Raids + reides comuns (30/12 → 05/01)",
      chefes: [
        {
          nome: "Mega Falinks",
          tipos: ["Fighting"],
        },
      ],
    },
    {
      nivel: "Reides de 5 estrelas — Forma Therian (30/12 → 05/01)",
      chefes: [
        {
          nome: "Tornadus (Therian)",
          tipos: ["Flying"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm641.fTHERIAN.icon.png",
        },
        {
          nome: "Thundurus (Therian)",
          tipos: ["Electric", "Flying"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm642.fTHERIAN.icon.png",
        },
        {
          nome: "Landorus (Therian)",
          tipos: ["Ground", "Flying"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm645.fTHERIAN.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Prioridade alta pra dois buracos do plano: Thundurus Therian é um dos melhores atacantes de Elétrico (Elétrico é \"buraco\", Regieleki 1563) e Tornadus Therian reforça o Voador (\"baixa\", Braviary 1732). Landorus Therian é ótimo Terrestre, mas o tipo já está \"pronto\". Todos com shiny.",
    linkPlano: true,
  },
};
