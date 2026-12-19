import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/communityday-january-2027-charcadet
 * (confirmado 18/12/2026). Slug mantido de quando o Pokémon ainda não
 * tinha sido anunciado, pra não quebrar link.
 */
export const communityDayJaneiro: Evento = {
  slug: "community-day-janeiro",
  titulo: "Community Day: Charcadet",
  periodo: {
    inicio: "2027-01-16T14:00:00-03:00",
    fim: "2027-01-16T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 16/01, das 14h às 17h (horário local)",
  tema: "comunidade",
  badge: "Armarouge e Ceruledge com golpe exclusivo · 3× Poeira",
  encontros: [
    {
      nome: "Charcadet",
      tipos: ["Fire"],
      nota: "Aparece muito mais na natureza, com shiny e chance de Fundo Especial.",
      shiny: true,
    },
    {
      nome: "Armarouge",
      tipos: ["Fire", "Psychic"],
      nota: "Evoluir até 21h: Canhão de Armadura (160 de poder em reide). Com Charcadet de companheiro, vencer 3 Pokémon Psíquicos.",
    },
    {
      nome: "Ceruledge",
      tipos: ["Fire", "Ghost"],
      nota: "Evoluir até 21h: Lâmina Cruel (75 de poder em reide). Com Charcadet de companheiro, vencer 3 Pokémon Fantasma.",
    },
  ],
  notaCuradoria: {
    texto:
      "Fantasma está \"subnivelado\" no plano (Lunala 2289 → Gengar 2049): Ceruledge entra nas reservas, e um Armarouge com Canhão de Armadura (160 em reide) é Fogo de respeito, embora Fogo já esteja \"pronto\". Até 21h dá pra evoluir com o requisito facilitado (3 vitórias contra Psíquico ou Fantasma com Charcadet de companheiro). Bônus: 3× Poeira, 2× Doce, 2× chance de Doce GG (nível 31+), Incenso e Atrair mais longos; das 14h às 21h, 1 Troca Especial extra e trocas com metade da Poeira. Pesquisa paga (US$1,99): 3 Charcadet com Fundo Especial, Passe de Reide Premium e Doce Raro GG.",
    linkPlano: true,
  },
};
