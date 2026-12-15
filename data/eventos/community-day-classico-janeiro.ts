import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/communitydayclassic-treecko-jan-2027
 * (confirmado 15/12/2026). Slug mantido de quando o Pokémon ainda não
 * tinha sido anunciado, pra não quebrar link.
 */
export const communityDayClassicoJaneiro: Evento = {
  slug: "community-day-classico-janeiro",
  titulo: "Community Day Clássico: Treecko",
  periodo: {
    inicio: "2027-01-02T14:00:00-03:00",
    fim: "2027-01-02T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 02/01, das 14h às 17h (horário local)",
  tema: "comunidade",
  badge: "Sceptile com Planta Mortal · 3× PE",
  encontros: [
    {
      nome: "Treecko",
      tipos: ["Grass"],
      nota: "Aparece muito mais na natureza, com shiny e chance de Fundo Especial.",
      shiny: true,
    },
    {
      nome: "Sceptile",
      tipos: ["Grass"],
      nota: "Evoluir Grovyle até 02/01 às 21h dá Sceptile com Planta Mortal (100 de poder em reide).",
    },
  ],
  notaCuradoria: {
    texto:
      "Planta está \"baixa\" no plano (Chesnaught 2533 → Venusaur 2720): um Sceptile com Planta Mortal (e Mega Sceptile, se tiver energia) é reforço direto — vale guardar doce pra evoluir e talvez subir dois. Bônus das 14h às 21h: 3× PE ao capturar, Incenso de 3h, Módulo Atrair de 1h que puxa Treecko (com mais chance de shiny e Fundo Especial). Pesquisa paga (US$1,99): 3 Treecko com Fundo Especial, Passe de Reide Premium e Doce Raro GG — dá pra presentear o ingresso a amigos de nível Grande Amizade ou acima.",
    linkPlano: true,
  },
};
