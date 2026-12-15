import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/shadow-palkia-in-shadow-raids-january-2027
 * (confirmado 15/12/2026) — reides sombrosas de 5 estrelas de 06/01 6h a
 * 02/02. O Leek Duck diz 22h no fim; mantenho 21h seguindo a correção dos
 * cards anteriores. Sprite curado manualmente.
 */
export const reidesSombrosasPalkia: Evento = {
  slug: "reides-sombrosas-palkia",
  titulo: "Reides Sombrosas: Palkia",
  periodo: {
    inicio: "2027-01-06T06:00:00-03:00",
    fim: "2027-02-02T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 06/01 às 6h até Terça, 02/02 às 21h (horário local)",
  tema: "sombrio",
  badge: "Quase um mês inteiro",
  reides: [
    {
      nivel: "Reides Sombrosas de 5 estrelas (06/01 → 02/02)",
      chefes: [
        {
          nome: "Palkia Sombroso",
          tipos: ["Water", "Dragon"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm484.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Palkia Sombroso é atacante de Dragão de topo e bom de Água. Água está \"ok\" no plano (Gyarados 3246 → Kyogre 2798) e Dragão \"pronto\" (Salamence 3671) — um Palkia Sombroso vira titular nos dois. Precisa de Cristal Púrpura pra acalmar o chefe; o Leek Duck não fala em shiny nem em só fim de semana — conferir no jogo.",
    linkPlano: true,
  },
};
