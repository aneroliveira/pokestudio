import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-steelix-in-mega-raids-january-2027 e leekduck.com/events/reshiram-in-5-star-raid-battles-january-2027 (confirmado 15/12/2026). O Leek Duck diz 22h no fim;
 * mantenho 21h seguindo a correção dos cards anteriores.
 */
export const megaSteelix: Evento = {
  slug: "mega-steelix",
  titulo: "Mega Steelix + Reshiram",
  periodo: {
    inicio: "2027-01-27T06:00:00-03:00",
    fim: "2027-02-02T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 27/01 às 6h até Terça, 02/02 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide do Reshiram: 27/01 18h–19h",
  reides: [
    {
      nivel: "Megarreides",
      chefes: [{ nome: "Mega Steelix", tipos: ["Steel", "Ground"] }],
    },
    {
      nivel: "Reides de 5 estrelas — Reshiram (27/01 → 02/02)",
      chefes: [
        { nome: "Reshiram", tipos: ["Dragon", "Fire"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm643.icon.png" },
      ],
    },
  ],
  notaCuradoria: {
    texto: "Reshiram é Dragão/Fogo de topo — os dois tipos já estão \"pronto\" no plano, então é mais upgrade do que necessidade. Mega Steelix é Aço/Terrestre e não muda o plano. Hora de Reide do Reshiram em 27/01, das 18h às 19h.",
    linkPlano: true,
  },
};
