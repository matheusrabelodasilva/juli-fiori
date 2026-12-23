import type { AtelierConfigData } from "./interfaces";

/**
 * Encapsula as informações centrais do ateliê em um único objeto imutável.
 */
export class AtelierConfig {
  public readonly brandName: string;
  public readonly brandTagline: string;
  public readonly localDeliveryCities: readonly string[];

  private readonly _whatsappNumber: string;
  private readonly _instagram: string;

  constructor(data: AtelierConfigData) {
    this.brandName = data.brandName;
    this.brandTagline = data.brandTagline;
    this.localDeliveryCities = [...data.localDeliveryCities];
    this._whatsappNumber = (data.whatsappNumber ?? "").replace(/\D/g, "");
    this._instagram = (data.instagram ?? "").trim();
  }

  public get whatsappNumber(): string {
    return this._whatsappNumber;
  }

  public get hasWhatsApp(): boolean {
    return this._whatsappNumber.length >= 10;
  }

  public get instagram(): string {
    return this._instagram;
  }

  public get hasInstagram(): boolean {
    return this._instagram.length > 0;
  }

  public get localDeliverySummary(): string {
    if (this.localDeliveryCities.length === 0) {
      return "Entrega local a combinar";
    }
    if (this.localDeliveryCities.length === 1) {
      return `Entrega pessoalmente em ${this.localDeliveryCities[0]}`;
    }
    const last = this.localDeliveryCities[this.localDeliveryCities.length - 1];
    const head = this.localDeliveryCities.slice(0, -1).join(", ");
    return `Entrega pessoalmente em ${head} e ${last}`;
  }
}
