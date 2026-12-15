import type { Evento } from "@/models/evento";

/**
 * Fonte: leekduck.com/events/mega-mawile-in-mega-raids-january-2027 e leekduck.com/events/raikou-entei-suicune-in-5-star-raid-battles-january-2027 (confirmado 15/12/2026). O Leek Duck diz 22h no fim;
 * mantenho 21h seguindo a correção dos cards anteriores.
 */
export const megaMawile: Evento = {
  slug: "mega-mawile",
  titulo: "Mega Mawile + Raikou, Entei e Suicune",
  periodo: {
    inicio: "2027-01-20T06:00:00-03:00",
    fim: "2027-01-26T21:00:00-03:00",
  },
  periodoTexto: "Quarta, 20/01 às 6h até Terça, 26/01 às 21h (horário local)",
  tema: "mega",
  badge: "Hora de Reide dos cães lendários: 20/01 18h–19h",
  reides: [
    {
      nivel: "Megarreides",
      chefes: [{ nome: "Mega Mawile", tipos: ["Steel", "Fairy"] }],
    },
    {
      nivel: "Reides de 5 estrelas — cães lendários (20/01 → 26/01)",
      chefes: [
        { nome: "Raikou", tipos: ["Electric"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm243.icon.png" },
        { nome: "Entei", tipos: ["Fire"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm244.icon.png" },
        { nome: "Suicune", tipos: ["Water"], imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm245.icon.png" },
      ],
    },
  ],
  notaCuradoria: {
    texto: "Prioridade: Raikou! Elétrico é o \"buraco\" do plano (Regieleki 1563) — um Raikou bem avaliado vira titular. Entei reforça Fogo (já \"pronto\", Entei 2211 está nas reservas). Mega Mawile é Aço/Fada: ajuda a Fada, que está \"subnivelado\". Hora de Reide dos três cães em 20/01, das 18h às 19h.",
    linkPlano: true,
  },
};
