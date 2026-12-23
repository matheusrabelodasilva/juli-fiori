import { ArtisanProduct, type ArtisanProductBaseProps } from "./ArtisanProduct";

type VariantProps = Omit<ArtisanProductBaseProps, "category" | "categoryLabel">;

/**
 * Subclasse concreta para Bolsas em Crochê.
 */
export class BagProduct extends ArtisanProduct {
  constructor(props: VariantProps) {
    super({
      ...props,
      category: "bolsas",
      categoryLabel: "Bolsas",
    });
  }

  public override getPieceKind(): string {
    return "bolsa";
  }
}

/**
 * Subclasse concreta para Blusas em Crochê.
 */
export class BlouseProduct extends ArtisanProduct {
  constructor(props: VariantProps) {
    super({
      ...props,
      category: "blusas",
      categoryLabel: "Blusas",
    });
  }

  public override getPieceKind(): string {
    return "blusa";
  }
}

/**
 * Subclasse concreta para Acessórios em Crochê.
 */
export class AccessoryProduct extends ArtisanProduct {
  constructor(props: VariantProps) {
    super({
      ...props,
      category: "acessorios",
      categoryLabel: "Acessórios",
    });
  }

  public override getPieceKind(): string {
    return "peça de acessório";
  }
}

/**
 * Subclasse concreta para Decoração em Crochê.
 */
export class DecorProduct extends ArtisanProduct {
  constructor(props: VariantProps) {
    super({
      ...props,
      category: "decoracao",
      categoryLabel: "Decoração",
    });
  }

  public override getPieceKind(): string {
    return "peça de decoração";
  }
}
