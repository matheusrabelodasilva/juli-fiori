import type { AtelierConfig } from "../models/AtelierConfig";
import type { OrderInquiry } from "../models/OrderInquiry";

/**
 * Serviço dedicado à formatação de mensagens e geração de links para WhatsApp.
 *
 * Caso o número ainda não esteja configurado em `AtelierConfig`, o serviço gera
 * a mensagem formatada pronta e usa o link genérico `https://wa.me/?text=...`
 * (ou permite copiar a mensagem) sem quebrar a experiência do usuário.
 */
export class WhatsAppService {
  private readonly config: AtelierConfig;

  constructor(config: AtelierConfig) {
    this.config = config;
  }

  public isConfigured(): boolean {
    return this.config.hasWhatsApp;
  }

  public buildGreetingMessage(): string {
    return (
      `Olá, *${this.config.brandName}*!\n\n` +
      `Vim pelo portfólio online e gostaria de conversar sobre uma *peça artesanal em crochê*. ` +
      `Podemos escolher as cores e combinar os detalhes?`
    );
  }

  public buildOrderMessage(inquiry: OrderInquiry): string {
    return (
      `*NOVO CONTATO — ${this.config.brandName.toUpperCase()}*\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `_${this.config.brandTagline}_\n\n` +
      `*Nome:* ${inquiry.customerName}\n` +
      `*Tipo de pedido:* ${inquiry.orderType}\n` +
      `*Categoria / Peça:* ${inquiry.categoryLabel}\n` +
      `*Preferência de entrega:* ${inquiry.deliveryPreference}\n` +
      `*Detalhes / Referência:*\n${inquiry.details}\n` +
      `━━━━━━━━━━━━━━━━━━━\n` +
      `Aguardo seu retorno para conversarmos sobre essa peça!`
    );
  }

  public buildUrl(rawMessage: string): string {
    const encoded = encodeURIComponent(rawMessage);
    if (this.config.hasWhatsApp) {
      return `https://wa.me/${this.config.whatsappNumber}?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  }

  public buildOrderUrl(inquiry: OrderInquiry): string {
    return this.buildUrl(this.buildOrderMessage(inquiry));
  }
}
