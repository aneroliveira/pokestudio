import type { Evento } from "@/models/evento";

/**
 * Fonte:
 * pokemongo.com/pt_BR/news/choose-your-path-daydream-destinations-2026
 * (confirmado 01/12/2026). Pesquisa temporária das semanas sem evento na
 * temporada Destinos dos Sonhos — só a de dezembro entra no calendário; as
 * outras (12–18/01, 26/01–01/02 e 16–21/02) ficam na nota.
 */
export const escolhaSeuCaminhoDestinos: Evento = {
  slug: "escolha-seu-caminho-destinos",
  titulo: "Escolha Seu Caminho: Destinos dos Sonhos",
  periodo: {
    inicio: "2026-12-15T10:00:00-03:00",
    fim: "2026-12-21T20:00:00-03:00",
  },
  periodoTexto: "Terça, 15/12 às 10h até Segunda, 21/12 às 20h (horário local)",
  tema: "psiquico",
  badge: "Escolha: Explorar, Capturar ou Batalhar",
  notaCuradoria: {
    texto:
      "Pesquisa temporária grátis: o caminho escolhido (Explorar, Capturar ou Batalhar) define as tarefas e os bônus da semana. O prazo conta no fuso em que a pesquisa foi resgatada. Repete em 12–18/01, 26/01–01/02 e 16–21/02.",
  },
};
