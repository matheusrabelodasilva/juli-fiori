import { AtelierConfig } from "../models/AtelierConfig";
import { Category } from "../models/Category";
import type { ArtisanProduct } from "../models/ArtisanProduct";
import { BagProduct } from "../models/ProductVariants";

/**
 * ==========================================================================
 * CONFIGURAÇÃO CENTRAL DO ATELIÊ — Juli Fiori
 * ==========================================================================
 */
export const ATELIER_CONFIG = new AtelierConfig({
  brandName: "Juli Fiori",
  brandTagline: "Ateliê de Crochê",
  whatsappNumber: "5512997188156",
  instagram: "@juli.fiorirs",
  localDeliveryCities: ["Campos do Jordão", "São José dos Campos"],
});

export const PORTFOLIO_CATEGORIES: Category[] = [
  new Category({
    id: "todos",
    label: "Todas as Bolsas",
    title: "Acervo de Bolsas Juli Fiori",
    description:
      "Clique na setinha de cada bolsa para ver todos os ângulos ou amplie a foto para conhecer sua história.",
  }),
  new Category({
    id: "bolsas",
    label: "Bolsas",
    title: "Bolsas em Crochê",
    description:
      "Bolsas artesanais tecidas à mão — use a setinha em cada carta para conferir todas as fotos do modelo.",
  }),
];

/**
 * Peças reais do ateliê Juli Fiori — foco exclusivo nas bolsas artesanais.
 */
export const PORTFOLIO_PRODUCTS: ArtisanProduct[] = [
  new BagProduct({
    id: 1,
    title: "Bolsa Intreccio 🩷🧡🤍",
    price: 300,
    story:
      "“Essa é uma das minhas bolsas favoritas, principalmente pelo significado. Quando comecei a pensar na marca, a primeira coisa que veio na minha mente era que, independentemente de qualquer coisa, eu queria que tivesse a cor laranja, rosa e branca. E assim foi! O nome dela é inspirado no primeiro nome que pensei para a marca (Intreccio), porém acabei optando pelo nosso nome atual por me identificar mais. Essa bolsa foi feita com muito carinho, espero que gostem 🥹🤍🧡🩷”",
    images: [
      "images/real-bolsa-intreccio-2.jpg",
      "images/real-bolsa-intreccio-3.jpg",
    ],
  }),
  new BagProduct({
    id: 2,
    title: "Bolsa Dalia 🍇🌸",
    price: 90,
    story:
      "“Essa bolsa foi uma criação 100% original misturando conceitos que aprendi fazendo outras bolsas. Ela foi um presente que fiz para a minha avó, que me ensinou o início do crochê. Tentei criar algo diferente do que eu já tinha feito e o resultado foi esse. Amei a estética e pretendo trazer outras opções trabalhando em volta desse modelo!” 😙🍇",
    images: ["images/real-bolsa-vinho-1.jpg", "images/real-bolsa-vinho-2.jpg"],
  }),
  new BagProduct({
    id: 3,
    title: "Bolsa Moonshadow 🌒✨",
    price: 85,
    story:
      "“Essa é uma bolsa muito especial, foi a primeira bolsa que decidi fazer e me abriu as portas para esse mundo de acessórios de crochê. O nome escolhido tem um significado muito especial ligado à música. Espero que gostem!” 🧶💙",
    images: [
      "images/real-bolsa-azul-1.jpg",
      "images/real-bolsa-azul-2.jpg",
      "images/real-bolsa-azul-3.jpg",
    ],
  }),
  new BagProduct({
    id: 4,
    title: "Bolsa Notte ✨🖤",
    price: 150,
    story:
      "“Particularmente a minha favorita, adorei o processo de fazer ela e hoje uso ela em todo canto!” 🧶🖤✨",
    images: ["images/real-bolsa-preta-1.jpg", "images/real-bolsa-preta-2.jpg"],
  }),
  new BagProduct({
    id: 5,
    title: "Bolsa Espresso 🤎",
    price: 130,
    story:
      "“Nossa bolsa espresso foi feita pensando em praticidade e versatilidade, para que ela fosse usada no dia a dia e em ocasiões especiais de forma flexível. A bolsa conta com um chaveiro removível que dá todo um charme pra ela 🤌🏻. De longe uma das mais queridinhas 🤎✨”",
    images: [
      "images/real-bolsa-espresso-1.jpg",
      "images/real-bolsa-espresso-2.jpg",
      "images/real-bolsa-espresso-3.jpg",
      "images/real-bolsa-espresso-4.jpg",
    ],
  }),
  new BagProduct({
    id: 6,
    title: "Bolsa Caminos 💜🩷🧡",
    price: 100,
    story:
      "“Essa é a nossa bolsa Caminos, feita pra ser algo mais leve e divertido pra esse verão. A inspiração veio de uma personagem latina de um jogo que arrasa e com certeza arrasaria com essa bolsa 🙂‍↔️💜🩷🧡”",
    images: [
      "images/real-bolsa-caminos-1.jpg",
      "images/real-bolsa-caminos-2.jpg",
      "images/real-bolsa-caminos-3.jpg",
    ],
  }),
  new BagProduct({
    id: 7,
    title: "Bolsa Evangeline 🪷🌟",
    price: 120,
    story:
      "“Essa é a nossa bolsa Evangeline, criada pra ser uma opção mais versátil e que transmita esse ar de verão também. Ela é muito especial e foi inspirada na minha princesa favorita de todos os tempos 🐸👑”",
    images: [
      "images/real-bolsa-evangeline-1.jpg",
      "images/real-bolsa-evangeline-2.jpg",
      "images/real-bolsa-evangeline-3.jpg",
      "images/real-bolsa-evangeline-4.jpg",
      "images/real-bolsa-evangeline-5.jpg",
    ],
  }),
];
