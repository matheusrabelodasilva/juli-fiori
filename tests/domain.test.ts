import { describe, expect, it } from "vitest";
import {
  ATELIER_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PRODUCTS,
} from "../src/data/catalogData";
import { AtelierConfig } from "../src/models/AtelierConfig";
import { OrderInquiry } from "../src/models/OrderInquiry";
import { OrderSeasonPolicy } from "../src/models/OrderSeasonPolicy";
import { BagProduct } from "../src/models/ProductVariants";
import { CatalogRepository } from "../src/services/CatalogRepository";
import { WhatsAppService } from "../src/services/WhatsAppService";

describe("Domínio POO — Juli Fiori", () => {
  it("aplica herança, polimorfismo e múltiplas fotos em cada variante de ArtisanProduct", () => {
    const bag = PORTFOLIO_PRODUCTS.find((p) => p instanceof BagProduct);

    expect(bag).toBeDefined();
    expect(bag!.getPieceKind()).toBe("bolsa");
    expect(bag!.photoCount).toBeGreaterThanOrEqual(2);
    expect(bag!.getImageAt(0)).toBe(bag!.coverImage);
    expect(bag!.getImageAt(bag!.photoCount)).toBe(bag!.coverImage);
  });

  it("filtra e contabiliza peças corretamente no CatalogRepository", () => {
    const repo = new CatalogRepository(PORTFOLIO_CATEGORIES, PORTFOLIO_PRODUCTS);

    expect(repo.countByCategory("todos")).toBe(7);
    expect(repo.countByCategory("bolsas")).toBe(7);
    expect(repo.findProductById(1)?.title).toContain("Bolsa Intreccio");
    expect(repo.findProductById(1)?.price).toBe(300);
    expect(repo.findProductById(2)?.title).toContain("Bolsa Dalia");
    expect(repo.findProductById(2)?.price).toBe(90);
    expect(repo.findProductById(3)?.title).toContain("Bolsa Moonshadow");
    expect(repo.findProductById(3)?.price).toBe(85);
    expect(repo.findProductById(4)?.title).toContain("Bolsa Notte");
    expect(repo.findProductById(4)?.price).toBe(150);
    expect(repo.findProductById(5)?.title).toContain("Bolsa Espresso");
    expect(repo.findProductById(5)?.price).toBe(130);
    expect(repo.findProductById(5)?.photoCount).toBe(4);
    expect(repo.findProductById(6)?.title).toContain("Bolsa Caminos");
    expect(repo.findProductById(6)?.price).toBe(100);
    expect(repo.findProductById(6)?.photoCount).toBe(3);
    expect(repo.findProductById(7)?.title).toContain("Bolsa Evangeline");
    expect(repo.findProductById(7)?.price).toBe(150);
    expect(repo.findProductById(7)?.photoCount).toBe(5);
    expect(repo.findProductById(1)?.formattedPrice).toContain("300,00");
    expect(PORTFOLIO_PRODUCTS.every((p) => p.story.trim().length > 0)).toBe(true);
  });

  it("encapsula dados de WhatsApp e Instagram no AtelierConfig", () => {
    expect(ATELIER_CONFIG.hasWhatsApp).toBe(true);
    expect(ATELIER_CONFIG.whatsappNumber).toBe("5512997188156");
    expect(ATELIER_CONFIG.hasInstagram).toBe(true);
    expect(ATELIER_CONFIG.instagram).toBe("@juli.fiorirs");
    expect(ATELIER_CONFIG.localDeliverySummary).toContain("Campos do Jordão");
    expect(ATELIER_CONFIG.localDeliverySummary).toContain("São José dos Campos");

    const unconfigured = new AtelierConfig({
      brandName: "Juli Fiori",
      brandTagline: "Ateliê de Crochê",
      localDeliveryCities: ["Campos do Jordão"],
    });

    expect(unconfigured.hasWhatsApp).toBe(false);
    expect(unconfigured.hasInstagram).toBe(false);
  });

  it("valida corretamente uma OrderInquiry sem coletar dados sensíveis", () => {
    const invalid = new OrderInquiry({
      customerName: "A",
      orderType: "Peça da vitrine (pronta entrega)",
      categoryLabel: "Bolsas",
      deliveryPreference: "Entrega pessoalmente em Campos do Jordão",
      details: "ok",
    });
    expect(invalid.validate().valid).toBe(false);

    const valid = new OrderInquiry({
      customerName: "Mariana",
      orderType: "Encomenda inspirada no acervo (igual ou em outras cores)",
      categoryLabel: "Bolsas",
      deliveryPreference: "Entrega pessoalmente em Campos do Jordão",
      details: "Gostaria da Bolsa Marsala.",
    });
    expect(valid.validate().valid).toBe(true);

    // Sanitização e limite máximo contra abuso de payload
    const sanitized = new OrderInquiry({
      customerName: "Ana\u0000Clara\u0007",
      orderType: "Peça da vitrine (pronta entrega)",
      categoryLabel: "Bolsas",
      deliveryPreference: "Entrega pessoalmente em Campos do Jordão",
      details: "Quero a Bolsa Intreccio\u0000!",
    });
    expect(sanitized.customerName).toBe("AnaClara");
    expect(sanitized.details).toBe("Quero a Bolsa Intreccio!");

    const tooLong = new OrderInquiry({
      customerName: "A".repeat(120),
      orderType: "Peça da vitrine (pronta entrega)",
      categoryLabel: "Bolsas",
      deliveryPreference: "Entrega pessoalmente em Campos do Jordão",
      details: "Detalhes válidos aqui",
    });
    expect(tooLong.validate().valid).toBe(false);
  });

  it("aplica a regra de períodos de encomenda na OrderSeasonPolicy (Dez/Jan e Jun/Jul)", () => {
    const policy = new OrderSeasonPolicy();

    expect(policy.isCustomOrderOpen(new Date(2026, 0, 15))).toBe(true);
    expect(policy.isCustomOrderOpen(new Date(2026, 5, 10))).toBe(true);
    expect(policy.isCustomOrderOpen(new Date(2026, 6, 20))).toBe(true);
    expect(policy.isCustomOrderOpen(new Date(2026, 11, 5))).toBe(true);

    expect(policy.isCustomOrderOpen(new Date(2026, 2, 12))).toBe(false);
    expect(policy.isCustomOrderOpen(new Date(2026, 4, 18))).toBe(false);
    expect(policy.isCustomOrderOpen(new Date(2026, 9, 25))).toBe(false);
    expect(policy.getStatus(new Date(2026, 2, 12)).badge).toBe("Apenas Vitrine");
  });

  it("gera mensagem formatada e URL segura no WhatsAppService", () => {
    const inquiry = new OrderInquiry({
      customerName: "Julia",
      orderType: "Modelo novo (envio de referência para análise)",
      categoryLabel: "Blusas",
      deliveryPreference: "Entrega pessoalmente em São José dos Campos",
      details: "Gostei da Blusa Vermelha Ombro a Ombro.",
    });

    const activeService = new WhatsAppService(ATELIER_CONFIG);
    const url = activeService.buildOrderUrl(inquiry);
    expect(url.startsWith("https://wa.me/5512997188156?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Julia");
    expect(decodeURIComponent(url)).toContain("São José dos Campos");

    const unconfigured = new AtelierConfig({
      brandName: "Juli Fiori",
      brandTagline: "Ateliê de Crochê",
      localDeliveryCities: ["Campos do Jordão", "São José dos Campos"],
    });
    const fallbackService = new WhatsAppService(unconfigured);
    expect(fallbackService.buildOrderUrl(inquiry).startsWith("https://wa.me/?text=")).toBe(true);
  });
});
