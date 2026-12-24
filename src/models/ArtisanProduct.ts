import type {
  IIdentifiable,
  IWhatsAppMessageable,
  ProductCategoryId,
} from "./interfaces";

export interface ArtisanProductBaseProps {
  readonly id: number;
  readonly title: string;
  readonly price: number;
  readonly story: string;
  readonly category: ProductCategoryId;
  readonly categoryLabel: string;
  readonly images: readonly string[];
}

/**
 * Classe Abstrata Base (Abstração + Herança + Polimorfismo).
 *
 * Cada peça artesanal agrupa seu conjunto próprio de fotografias (`images`),
 * permitindo navegar entre os ângulos no deck de cartas e no Lightbox.
 */
export abstract class ArtisanProduct implements IIdentifiable, IWhatsAppMessageable {
  public readonly id: number;
  public readonly title: string;
  public readonly price: number;
  public readonly story: string;
  public readonly category: ProductCategoryId;
  public readonly categoryLabel: string;
  public readonly images: readonly string[];

  private static readonly BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  protected constructor(props: ArtisanProductBaseProps) {
    this.id = props.id;
    this.title = props.title;
    this.price = props.price;
    this.story = props.story;
    this.category = props.category;
    this.categoryLabel = props.categoryLabel;
    this.images = [...props.images];
  }

  public get formattedPrice(): string {
    return ArtisanProduct.BRL_FORMATTER.format(this.price);
  }

  public get coverImage(): string {
    return this.images[0] ?? "";
  }

  public get photoCount(): number {
    return this.images.length;
  }

  public getImageAt(index: number): string {
    if (this.images.length === 0) return "";
    const safeIndex = ((index % this.images.length) + this.images.length) % this.images.length;
    return this.images[safeIndex];
  }

  /**
   * Método polimórfico: cada subclasse define seu rótulo de destaque.
   */
  public abstract getPieceKind(): string;

  public matchesCategory(categoryId: string): boolean {
    return categoryId === "todos" || this.category === categoryId;
  }

  public buildWhatsAppSummary(): string {
    return `Olá! Gostei muito da ${this.getPieceKind()} "${this.title}" (${this.formattedPrice}) que vi no portfólio da Juli Fiori. Gostaria de conversar sobre ela!`;
  }
}
