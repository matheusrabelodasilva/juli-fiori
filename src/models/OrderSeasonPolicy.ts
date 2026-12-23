export interface SeasonStatus {
  readonly isOpen: boolean;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
}

/**
 * Regra de domínio (POO) que encapsula o calendário oficial de encomendas
 * do ateliê Juli Fiori:
 * - Encomendas abertas: Dezembro (12), Janeiro (1), Junho (6) e Julho (7).
 * - Outros meses: apenas peças disponíveis na vitrine (pronta entrega).
 */
export class OrderSeasonPolicy {
  private readonly openMonths: ReadonlySet<number>;

  constructor(openMonths: readonly number[] = [1, 6, 7, 12]) {
    this.openMonths = new Set(openMonths);
  }

  public isCustomOrderOpen(date: Date = new Date()): boolean {
    const month = date.getMonth() + 1; // 1 = Janeiro ... 12 = Dezembro
    return this.openMonths.has(month);
  }

  public getStatus(date: Date = new Date()): SeasonStatus {
    if (this.isCustomOrderOpen(date)) {
      return {
        isOpen: true,
        badge: "Encomendas Abertas",
        title: "Período de encomendas aberto!",
        description:
          "Recebemos encomendas em dezembro, janeiro, junho e julho — você pode pedir peças inspiradas no acervo, enviar um modelo novo para análise ou escolher da vitrine.",
      };
    }

    return {
      isOpen: false,
      badge: "Apenas Vitrine",
      title: "Fora do período de encomendas",
      description:
        "Recebemos encomendas apenas em dezembro e janeiro, e em junho e julho. Neste período, ficam disponíveis somente as peças da vitrine.",
    };
  }
}
