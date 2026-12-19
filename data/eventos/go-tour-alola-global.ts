import type { Evento } from "@/models/evento";

/**
 * Fonte: pokemongo.com/pt_BR/news/save-the-date-go-tour-2027 (datas) e
 * leekduck.com/events/pokemon-go-tour-alola-global-2027 (atualizado
 * 04/12/2026, horários e conteúdo). Os presenciais (Kaohsiung e Los
 * Angeles, 19–21/02) ficam de fora do calendário. Nome oficial "Tipo Nulo" confirmado em
 * pokemongo.com/pt_BR/news/type-null-and-silvally (18/12/2026). Nomes dos habitats e dos
 * Pikachu fantasiados ainda em inglês no Leek Duck — trocar pelos oficiais
 * quando sair o post pt-BR. Tipo Nulo não tem ícone no CDN do GO ainda —
 * usa o sprite da PokeAPI.
 */
export const goTourAlolaGlobal: Evento = {
  slug: "go-tour-alola-global",
  titulo: "Pokémon GO Tour: Alola — Global",
  periodo: {
    inicio: "2027-02-27T10:00:00-03:00",
    fim: "2027-02-28T18:00:00-03:00",
  },
  periodoTexto: "Sábado, 27/02 e Domingo, 28/02/2027, das 10h às 18h (horário local)",
  tema: "lendario",
  badge: "Estreia: Tipo Nulo · ingresso US$14,99",
  estreias: {
    lista: [
      { nome: "Tipo Nulo", tipos: ["Normal"], origem: "Estreia no jogo, com shiny — reides de 5 estrelas e Pesquisa Especial grátis (a partir de 22/02). Evolui pra Silvally com 20 corações de companheiro e 50 Doces. Novo item: Fragmentos de Memória, trocados com o Professor Willow por discos que mudam o tipo do Silvally (e do golpe Multiataque)." },
      { nome: "Pikachu fantasiado de Elio e Selene", tipos: ["Electric"], origem: "Quatro fantasias novas (bonés e chapéus de Elio e Selene) — reides de 1 estrela nos dois dias." },
      { nome: "Comfey", tipos: ["Fairy"], origem: "Estreia global do shiny — Ovos de 10 km." },
    ],
    dica: "Com ingresso: Pesquisa de Obra-Prima com Poipole brilhante e pesquisa com escolha entre Solgaleo e Lunala.",
  },
  reides: [
    {
      nivel: "5 estrelas — os dois dias",
      chefes: [
        {
          nome: "Tipo Nulo",
          tipos: ["Normal"],
          imagem: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/772.png",
        },
        {
          nome: "Tapu Koko",
          tipos: ["Electric", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm785.icon.png",
        },
        {
          nome: "Tapu Lele",
          tipos: ["Psychic", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm786.icon.png",
        },
        {
          nome: "Tapu Bulu",
          tipos: ["Grass", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm787.icon.png",
        },
        {
          nome: "Tapu Fini",
          tipos: ["Water", "Fairy"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm788.icon.png",
        },
      ],
    },
    {
      nivel: "5 estrelas — Sábado, 27/02",
      chefes: [
        {
          nome: "Lunala",
          tipos: ["Psychic", "Ghost"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm792.icon.png",
        },
      ],
    },
    {
      nivel: "5 estrelas — Domingo, 28/02",
      chefes: [
        {
          nome: "Solgaleo",
          tipos: ["Psychic", "Steel"],
          imagem: "https://raw.githubusercontent.com/pokemon-go-api/assets/main/Pokemon/pm791.icon.png",
        },
      ],
    },
  ],
  notaCuradoria: {
    texto:
      "Lunala (sábado) é a titular de Fantasma no plano (Lunala 2289, tipo \"subnivelado\") — chance de pegar uma melhor. Habitats trocam de hora em hora (10h–18h) com as formas de Alola e os iniciais Rowlet, Litten e Popplio; Tapus no Incenso pra todos. Grátis o dia todo: até 6 Trocas Especiais com metade da Poeira e corações de companheiro em dobro. Ingresso (US$14,99, os dois dias): mais chance de shiny, Incenso em dobro, até 9 Passes de Reide por dia e evolução pras formas de Alola de Raichu, Exeggutor e Marowak.",
    linkPlano: true,
  },
};
