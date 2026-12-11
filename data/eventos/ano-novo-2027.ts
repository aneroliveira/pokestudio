import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/new-years-2027 (confirmado 11/12/2026).
 * Os fantasiados usam o sprite da forma normal. Ovos de 2 km (18 bebês, todos
 * com shiny) ficam só na nota pra não lotar a página.
 */
export const anoNovo2027: Evento = {
  slug: "ano-novo-2027",
  titulo: "Ano Novo 2027",
  periodo: {
    inicio: "2026-12-29T10:00:00-03:00",
    fim: "2027-01-04T20:00:00-03:00",
  },
  periodoTexto: "Terça, 29/12 às 10h até Segunda, 04/01 às 20h (horário local)",
  tema: "comunidade",
  badge: "Abra, Aipom e Popplio com mais chance de shiny · trocas sortudas",
  encontros: [
    { nome: "Abra", tipos: ["Psychic"], nota: "Mais chance de shiny — Pesquisa de Campo e caminho das bolas curvas.", shiny: true },
    { nome: "Aipom", tipos: ["Normal"], nota: "Mais chance de shiny — Pesquisa de Campo e caminho das Poképaradas.", shiny: true },
    { nome: "Popplio", tipos: ["Water"], nota: "Mais chance de shiny — Pesquisa de Campo e caminho das Frutas.", shiny: true },
    { nome: "Mr. Mime de Galar", tipos: ["Ice", "Psychic"], nota: "Recompensa do caminho das bolas curvas, com shiny.", shiny: true },
    { nome: "Gardevoir", tipos: ["Psychic", "Fairy"], nota: "Recompensa do caminho das Poképaradas, com shiny.", shiny: true },
    { nome: "Mamoswine", tipos: ["Ice", "Ground"], nota: "Recompensa do caminho das Frutas." },
  ],
  reides: [
    {
      nivel: "1 estrela",
      chefes: [
        {
          nome: "Pikachu com cartola de festa",
          tipos: ["Electric"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm25.icon.png",
        },
        {
          nome: "Jigglypuff com um laço",
          tipos: ["Normal", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm39.icon.png",
        },
        {
          nome: "Hoothoot com traje de Ano Novo",
          tipos: ["Normal", "Flying"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm163.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Pesquisa temporária grátis com 3 caminhos (bolas curvas, Poképaradas ou Frutas) — dá Doce Raro e Doce Raro GG, bons pra guardar pros lendários do plano. Pesquisa de Campo dá 2.027 Poeira Estelar. Trocas: a partir de 29/12 às 15h (Brasília), o mínimo garantido de trocas sortudas sobe de 45 pra 55, e Pokémon pegos em 2021 ou antes viram sortudos ao trocar — boa hora pra trocar Pokémon antigos com amigos. Ovos de 2 km com 18 bebês, todos com shiny (Pichu, Cleffa, Igglybuff, Togepi, Tyrogue, Smoochum, Elekid, Magby, Azurill, Wynaut, Budew, Chingling, Bonsly, Happiny, Munchlax, Riolu, Mantyke e Toxel). Concluir e resgatar a pesquisa até 04/01 às 20h. Itens de avatar grátis na loja: Paletó e Jaqueta curta de Ano-Novo 2027.",
  },
};
