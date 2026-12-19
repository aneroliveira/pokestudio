import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/froslass-super-mega-raid-day-2027
 * (confirmado 18/12/2026). Slug mantido de quando o chefe ainda não tinha
 * sido anunciado.
 */
export const superMegaRaidDayJaneiro: Evento = {
  slug: "super-mega-raid-day-janeiro",
  titulo: "Dia de Super Megarreides: Froslass",
  periodo: {
    inicio: "2027-01-09T14:00:00-03:00",
    fim: "2027-01-09T17:00:00-03:00",
  },
  periodoTexto: "Sábado, 09/01, das 14h às 17h (horário local)",
  tema: "mega",
  badge: "Estreia: Mega Froslass, já no nível Super Max",
  estreias: {
    lista: [
      {
        nome: "Mega Froslass",
        tipos: ["Ice", "Ghost"],
        origem: "Estreia em Super Megarreides, com shiny (mais chance nelas). Chega ao Super Max com Esfera Climática+ de Gelo (125 de poder em reide).",
      },
    ],
    dica: "Froslass pega nas Super Megarreides já vem com Meganível 1 desbloqueado.",
  },
  notaCuradoria: {
    texto:
      "Mega Froslass é Gelo/Fantasma — os dois tipos estão fracos no plano (Gelo \"magro\", Fantasma \"subnivelado\"), então vale juntar Megaenergia. Desafio global de 08/01 22h a 10/01 1h (Brasília) aumenta o poder da Esfera Climática+ e o PC da Mega no Super Max de 11/01 a 24/01. Bônus: até 20 Reides a Distância (08/01 21h → 10/01 1h), até 6 Passes de Reide grátis girando Ginásios. Ingresso (US$4,99, das 14h às 17h): até 14 Passes, mais chance de Doce Raro GG, +5.000 PE e +5.000 Poeira. Super Megarreides só aparecem em alguns Ginásios — ver no Mapa.",
    linkPlano: true,
  },
};
