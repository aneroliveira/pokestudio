import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/shadow-dialga-in-shadow-raids-december-2026
 * (confirmado 01/12/2026) — reides sombrosas de 5 estrelas de 02/12 6h a
 * 05/01. Diferente das anteriores, a página não diz "todo fim de semana";
 * conferir no jogo. O Leek Duck diz 22h no fim; mantenho 21h seguindo a
 * correção dos cards anteriores. Dialga não está no roster de Megas —
 * sprite curado manualmente.
 */
export const reidesSombrosasDialga: Evento = {
  slug: "reides-sombrosas-dialga",
  titulo: "Reides Sombrosas: Dialga",
  periodo: {
    inicio: "2026-12-02T06:00:00-03:00",
    fim: "2027-01-05T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 02/12 às 6h até Terça, 05/01 às 21h (horário local)",
  tema: "sombrio",
  badge: "Um mês inteiro, com shiny",
  reides: [
    {
      nivel: "Reides Sombrosas de 5 estrelas (02/12 → 05/01)",
      chefes: [
        {
          nome: "Dialga Sombroso",
          tipos: ["Steel", "Dragon"],
          imagem:
            "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm483.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Prioridade alta: Dialga Sombroso é um dos atacantes mais fortes de Aço e de Dragão do jogo. Aço está \"ok\" no plano (Metagross 3390) e Dragão \"pronto\" (Salamence 3671) — um Dialga Sombroso vira titular dos dois. Reide sombrosa precisa de Cristal Púrpura pra acalmar o chefe; o Leek Duck não fala em só fim de semana desta vez.",
    linkPlano: true,
  },
};
