import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/community-day-december-2026 (confirmado
 * 01/12/2026). Retrospectiva com os Pokémon dos Community Days de 2026:
 * metade no sábado, metade no domingo. O destaque principal é das 14h às
 * 17h, mas os Pokémon aparecem das 9h às 21h nos dois dias, e os golpes
 * exclusivos valem pra evoluções de 12/12 9h a 13/12 21h — `periodo`
 * cobre essa janela inteira.
 */
export const communityDayDezembro: Evento = {
  slug: "community-day-dezembro",
  titulo: "Community Day de dezembro",
  periodo: {
    inicio: "2026-12-12T09:00:00-03:00",
    fim: "2026-12-13T21:00:00-03:00",
  },
  periodoTexto: "Sábado, 12/12 e Domingo, 13/12, das 14h às 17h (horário local — Pokémon em destaque das 9h às 21h)",
  tema: "comunidade",
  badge: "Todos os Pokémon dos Community Days de 2026",
  encontros: [
    { nome: "Vulpix", tipos: ["Fire"], nota: "Sábado. Evoluir dá Ninetales com Bola de Energia.", shiny: true },
    { nome: "Vulpix de Alola", tipos: ["Ice"], nota: "Sábado. Evoluir dá Ninetales de Alola com Água Gelada.", shiny: true },
    { nome: "Grookey", tipos: ["Grass"], nota: "Sábado. Thwackey evoluído dá Rillaboom com Planta Mortal.", shiny: true },
    { nome: "Scorbunny", tipos: ["Fire"], nota: "Sábado. Raboot evoluído dá Cinderace com Queimadura Explosiva.", shiny: true },
    { nome: "Lechonk", tipos: ["Normal"], nota: "Sábado. Evoluir dá Oinkologne com Tapa de Lama.", shiny: true },
    { nome: "Tinkatink", tipos: ["Fairy", "Steel"], nota: "Sábado. Tinkatuff evoluído dá Tinkaton com Martelo Gigatônico.", shiny: true },
    { nome: "Piplup", tipos: ["Water"], nota: "Sábado (raro). Prinplup evoluído dá Empoleon com Hidrocanhão.", shiny: true },
    { nome: "Zorua", tipos: ["Dark"], nota: "Domingo. Evoluir dá Zoroark com Soco Enganador.", shiny: true },
    { nome: "Pawniard", tipos: ["Dark", "Steel"], nota: "Domingo. Bisharp evoluído dá Kingambit com Humilhação Dividida.", shiny: true },
    { nome: "Sobble", tipos: ["Water"], nota: "Domingo. Drizzile evoluído dá Inteleon com Hidrocanhão.", shiny: true },
    { nome: "Nickit", tipos: ["Dark"], nota: "Domingo. Evoluir dá Thievul com Vento Congelante.", shiny: true },
    { nome: "Frigibax", tipos: ["Dragon", "Ice"], nota: "Domingo. Arctibax evoluído dá Baxcalibur com Fúria de Glaive.", shiny: true },
    { nome: "Gible", tipos: ["Dragon", "Ground"], nota: "Domingo (raro). Gabite evoluído dá Garchomp com Poder da Terra.", shiny: true },
    { nome: "Deino", tipos: ["Dark", "Dragon"], nota: "Domingo (raro). Zweilous evoluído dá Hydreigon com Balanço Violento.", shiny: true },
  ],
  notaCuradoria: {
    texto:
      "Os golpes exclusivos valem pra qualquer evolução entre sábado 9h e domingo 21h, não importa o dia do Pokémon. Kingambit precisa, até domingo 21h, derrotar 1 chefe de reide Sombrio ou Aço com o Bisharp de companheiro. Vale olhar se o Baxcalibur 2907 (titular de Gelo, tipo \"magro\" no plano) já tem Fúria de Glaive. Bônus (14h–17h): 2× PE, 2× Poeira e 2× Doce em capturas, 2× chance de Doce GG (nível 31+), metade da distância pra chocar ovos, Incenso de 3h, Módulo Atrair de 1h, até 2 Trocas Especiais com metade da Poeira. Shiny com a mesma chance do Community Day original. Pesquisa Especial paga (US$4,99): encontros com Fundo Especial, MT Elite de ataque carregado e de ataque ágil e Radar Rocket.",
    linkPlano: true,
  },
};
