import type { OrderInquiryData } from "./interfaces";

export interface ValidationResult {
  readonly valid: boolean;
  readonly errorMessage?: string;
}

/**
 * Objeto de Valor (Value Object) que encapsula, sanitiza e valida uma
 * solicitação de pedido/encomenda antes de gerar a mensagem para o WhatsApp.
 *
 * - Remove caracteres de controle invisíveis (proteção contra abuso de texto).
 * - Impõe limites máximos de tamanho (evita URLs gigantes / abuso de payload).
 * - Não solicita nem armazena nenhum dado sensível.
 */
export class OrderInquiry {
  public static readonly MAX_NAME_LENGTH = 80;
  public static readonly MAX_DETAILS_LENGTH = 800;

  public readonly customerName: string;
  public readonly orderType: string;
  public readonly categoryLabel: string;
  public readonly deliveryPreference: string;
  public readonly details: string;

  constructor(data: OrderInquiryData) {
    this.customerName = OrderInquiry.sanitize(data.customerName);
    this.orderType = OrderInquiry.sanitize(data.orderType);
    this.categoryLabel = OrderInquiry.sanitize(data.categoryLabel);
    this.deliveryPreference = OrderInquiry.sanitize(data.deliveryPreference);
    this.details = OrderInquiry.sanitize(data.details, true);
  }

  private static sanitize(raw: string, allowNewlines = false): string {
    // Remove caracteres de controle ASCII (exceto quebra de linha quando permitida)
    const pattern = allowNewlines
      ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
      : /[\u0000-\u001F\u007F]/g;
    return raw.replace(pattern, "").trim();
  }

  public validate(): ValidationResult {
    if (this.customerName.length < 2) {
      return {
        valid: false,
        errorMessage: "Por favor, informe como podemos te chamar (mínimo 2 letras).",
      };
    }

    if (this.customerName.length > OrderInquiry.MAX_NAME_LENGTH) {
      return {
        valid: false,
        errorMessage: `O nome deve ter no máximo ${OrderInquiry.MAX_NAME_LENGTH} caracteres.`,
      };
    }

    if (!this.orderType) {
      return {
        valid: false,
        errorMessage:
          "Selecione o tipo de pedido (vitrine, peça inspirada no acervo ou modelo novo).",
      };
    }

    if (!this.categoryLabel) {
      return {
        valid: false,
        errorMessage: "Selecione a categoria ou tipo de peça que você deseja.",
      };
    }

    if (!this.deliveryPreference) {
      return {
        valid: false,
        errorMessage: "Escolha como prefere receber sua peça (entrega local).",
      };
    }

    if (this.details.length < 6) {
      return {
        valid: false,
        errorMessage:
          "Conte um pouquinho sobre a peça, cores desejadas ou referência do modelo.",
      };
    }

    if (this.details.length > OrderInquiry.MAX_DETAILS_LENGTH) {
      return {
        valid: false,
        errorMessage: `Os detalhes devem ter no máximo ${OrderInquiry.MAX_DETAILS_LENGTH} caracteres.`,
      };
    }

    return { valid: true };
  }
}
