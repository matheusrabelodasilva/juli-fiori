import { AtelierConfig } from "../models/AtelierConfig";
import { Category } from "../models/Category";
import type { ArtisanProduct } from "../models/ArtisanProduct";
import { BagProduct, BlouseProduct } from "../models/ProductVariants";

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
    label: "Todas as Peças",
    title: "Acervo Completo Juli Fiori",
    description:
      "Clique na setinha de cada peça para ver todos os ângulos ou amplie a foto para admirar os detalhes dos pontos.",
  }),
  new Category({
    id: "bolsas",
    label: "Bolsas",
    title: "Bolsas em Crochê",
    description:
      "Bolsas artesanais tecidas à mão — use a setinha em cada carta para conferir todas as fotos do modelo.",
  }),
  new Category({
    id: "blusas",
    label: "Blusas",
    title: "Blusas em Crochê",
    description:
      "Blusas feitas à mão com caimento leve e acabamento artesanal.",
  }),
];

/**
 * Peças reais do ateliê Juli Fiori — cada peça reúne suas próprias fotos
 * em um deck interativo e sua história autoral exibida ao ampliar.
 */
export const PORTFOLIO_PRODUCTS: ArtisanProduct[] = [
  new BagProduct({
    id: 1,
    title: "Bolsa Intreccio",
    story:
      "Nossa peça destaque que carrega a paleta vibrante da Juli Fiori — entrelaçando laranja, rosa e branco ponto a ponto, finalizada com a nossa plaquinha dourada.",
    images: [
      "images/real-bolsa-intreccio-2.jpg",
      "images/real-bolsa-intreccio-3.jpg",
    ],
  }),
  new BagProduct({
    id: 2,
    title: "Bolsa Dalia 🍇🌸",
    story:
      "“Essa bolsa foi uma criação 100% original misturando conceitos que aprendi fazendo outras bolsas. Ela foi um presente que fiz para a minha avó, que me ensinou o início do crochê. Tentei criar algo diferente do que eu já tinha feito e o resultado foi esse. Amei a estética e pretendo trazer outras opções trabalhando em volta desse modelo!” 😙🍇",
    images: ["images/real-bolsa-vinho-1.jpg", "images/real-bolsa-vinho-2.jpg"],
  }),
  new BagProduct({
    id: 3,
    title: "Bolsa Moonshadow 🌒✨",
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
    story:
      "“Particularmente a minha favorita, adorei o processo de fazer ela e hoje uso ela em todo canto!” 🧶🖤✨",
    images: ["images/real-bolsa-preta-1.jpg", "images/real-bolsa-preta-2.jpg"],
  }),
  new BlouseProduct({
    id: 5,
    title: "Top Vivace ❤️‍🔥",
    story:
      "“Essa foi uma peça que me pegou desde o início. Ela me acompanhou durante um semestre inteiro da faculdade e toda vez que eu sentava para continuar a sua confecção, eu sentia que estava brevemente livre do meu papel de universitária, mesmo que por uns instantes. Amo a cor vibrante que ela tem ❤️‍🔥”",
    images: [
      "images/real-blusa-vermelha-1.jpg",
      "images/real-blusa-vermelha-2.jpg",
    ],
  }),
];
