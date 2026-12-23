/**
 * Contratos e tipos fundamentais da arquitetura POO da Juli Fiori.
 */

export type CategoryId = "todos" | "bolsas" | "blusas" | "acessorios" | "decoracao";

export type ProductCategoryId = Exclude<CategoryId, "todos">;

export interface IIdentifiable {
  readonly id: number;
}

export interface IWhatsAppMessageable {
  buildWhatsAppSummary(): string;
}

export interface IRenderable {
  mount(): void;
  render(): void;
}

export interface AtelierConfigData {
  readonly brandName: string;
  readonly brandTagline: string;
  readonly whatsappNumber?: string;
  readonly instagram?: string;
  readonly localDeliveryCities: readonly string[];
}

export interface OrderInquiryData {
  readonly customerName: string;
  readonly orderType: string;
  readonly categoryLabel: string;
  readonly deliveryPreference: string;
  readonly details: string;
}
