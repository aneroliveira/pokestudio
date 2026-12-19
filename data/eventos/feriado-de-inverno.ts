import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/winter-holiday-2026 (confirmado
 * 04/12/2026). Nome oficial: "Festas de fim de ano" — o "Feriado de
 * Inverno" de antes era tradução provisória. Slug mantido pra não quebrar
 * link. Os fantasiados usam o sprite da forma normal; Mega Glalie chega ao
 * nível Super Max (as Megarreides dele são de 23/12 a 29/12, ver
 * mega-glalie.ts). Presente de Natal (login em 25/12): leekduck.com/events/holiday-gift-timed-research.
 */
export const feriadoDeInverno: Evento = {
  slug: "feriado-de-inverno",
  titulo: "Festas de fim de ano",
  periodo: {
    inicio: "2026-12-22T10:00:00-03:00",
    fim: "2026-12-28T20:00:00-03:00",
  },
  periodoTexto: "Terça, 22/12 às 10h até Segunda, 28/12 às 20h (horário local)",
  tema: "agua",
  badge: "4 fantasiados novos · Rolycoly brilhante · Mega Glalie Super Max",
  estreias: {
    lista: [
      { nome: "Tangela com traje festivo", tipos: ["Grass"], origem: "Estreia fantasiada, com shiny — selvagem." },
      { nome: "Tangrowth com traje festivo", tipos: ["Grass"], origem: "Estreia fantasiada, com shiny — reides de 3 estrelas." },
      { nome: "Wooper de Paldea com traje festivo", tipos: ["Poison", "Ground"], origem: "Estreia fantasiada, com shiny — selvagem." },
      { nome: "Clodsire com traje festivo", tipos: ["Poison", "Ground"], origem: "Estreia fantasiada, com shiny — reides de 3 estrelas." },
      { nome: "Rolycoly", tipos: ["Rock"], origem: "Estreia do shiny — reides de 1 estrela." },
    ],
    dica: "Mega Glalie chega ao nível Super Max pela primeira vez, com o golpe novo Raio Congelante+ (170 de poder em reide). Pesquisa de Campo e GO Pass dão Megaenergia de Glalie.",
  },
  encontros: [
    { nome: "Delibird com laço festivo", tipos: ["Ice", "Flying"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Vanillite", tipos: ["Ice"], nota: "Selvagem, com shiny.", shiny: true },
    { nome: "Cryogonal", tipos: ["Ice"], nota: "Selvagem, com shiny.", shiny: true },
  ],
  reides: [
    {
      nivel: "1 estrela",
      chefes: [
        {
          nome: "Dedenne com traje festivo",
          tipos: ["Electric", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm702.icon.png",
        },
        {
          nome: "Wooloo com traje festivo",
          tipos: ["Normal"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm831.icon.png",
        },
        {
          nome: "Rolycoly",
          tipos: ["Rock"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm837.icon.png",
        },
      ],
    },
    {
      nivel: "3 estrelas",
      chefes: [
        {
          nome: "Sudowoodo com traje festivo",
          tipos: ["Rock"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm185.icon.png",
        },
        {
          nome: "Tangrowth com traje festivo",
          tipos: ["Grass"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm465.icon.png",
        },
        {
          nome: "Charjabug com traje festivo",
          tipos: ["Bug", "Electric"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm737.icon.png",
        },
        {
          nome: "Clodsire com traje festivo",
          tipos: ["Poison", "Ground"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm980.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Gelo está \"magro\" no plano (Baxcalibur 2907 → Cetitan 2375): Mega Glalie Super Max com Raio Congelante+ vira uma Mega de Gelo de verdade — juntar Megaenergia de Glalie na Pesquisa de Campo, no GO Pass e nas Megarreides dele (23/12 → 29/12). GO Pass grátis (Deluxe US$4,99; +6 ranques US$6,99): rank 1 dá metade da distância pra chocar ovos (Deluxe: 2× Poeira ao abrir presentes), rank 20 dá 1,5× PE em reides (Deluxe: +1 Passe de Reide grátis por dia). Tarefas extras do GO Pass a partir de 25/12 às 10h e sem limite diário de Pontos GO de 26/12 a 28/12. Resgatar até 30/12 às 20h. Presente de Natal: quem entrar no jogo em 25/12 ganha uma Pesquisa temporária com Delibird e Sudowoodo fantasiados, Ovo da Sorte, Doce Raro e Passe de Reide Premium — resgatar até 28/12 às 20h.",
    linkPlano: true,
  },
};
