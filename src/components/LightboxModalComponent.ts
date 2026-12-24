import type { ArtisanProduct } from "../models/ArtisanProduct";
import { BaseComponent } from "./BaseComponent";

export type OrderPieceHandler = (product: ArtisanProduct) => void;

/**
 * Lightbox limpo e focado nas imagens reais da peça selecionada,
 * permitindo navegar entre todas as fotos daquela peça e iniciar o pedido.
 */
export class LightboxModalComponent extends BaseComponent<HTMLElement> {
  private readonly onOrderPiece: OrderPieceHandler;

  private readonly imgEl: HTMLImageElement | null;
  private readonly categoryEl: HTMLElement | null;
  private readonly titleEl: HTMLElement | null;
  private readonly priceEl: HTMLElement | null;
  private readonly storyEl: HTMLElement | null;
  private readonly counterEl: HTMLElement | null;
  private readonly navWrapEl: HTMLElement | null;

  private product: ArtisanProduct | null = null;
  private photoIndex = 0;

  constructor(root: HTMLElement, onOrderPiece: OrderPieceHandler) {
    super(root);
    this.onOrderPiece = onOrderPiece;

    this.imgEl = document.getElementById("lightboxImg") as HTMLImageElement | null;
    this.categoryEl = document.getElementById("lightboxCategory");
    this.titleEl = document.getElementById("lightboxTitle");
    this.priceEl = document.getElementById("lightboxPrice");
    this.storyEl = document.getElementById("lightboxStory");
    this.counterEl = document.getElementById("lightboxCounter");
    this.navWrapEl = document.getElementById("lightboxNav");
  }

  public open(product: ArtisanProduct, startPhotoIndex = 0): void {
    this.product = product;
    this.photoIndex = startPhotoIndex;
    this.render();

    this.root.classList.add("open");
    this.root.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  public close(): void {
    this.root.classList.remove("open");
    this.root.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  public override render(): void {
    if (!this.product) return;

    if (this.imgEl) {
      this.imgEl.src = this.product.getImageAt(this.photoIndex);
      this.imgEl.alt = `${this.product.title} — foto ${this.photoIndex + 1}`;
    }
    if (this.categoryEl) this.categoryEl.textContent = this.product.categoryLabel;
    if (this.titleEl) this.titleEl.textContent = this.product.title;
    if (this.priceEl) this.priceEl.textContent = this.product.formattedPrice;
    if (this.storyEl) {
      this.storyEl.textContent = this.product.story;
      this.storyEl.hidden = !this.product.story.trim();
    }

    const total = this.product.photoCount;
    if (this.navWrapEl) {
      this.navWrapEl.hidden = total <= 1;
    }
    if (this.counterEl) {
      this.counterEl.textContent = `${this.photoIndex + 1} / ${total}`;
    }
  }

  protected override bindEvents(): void {
    this.root
      .querySelectorAll<HTMLElement>("[data-lightbox-close]")
      .forEach((el) => el.addEventListener("click", () => this.close()));

    document
      .getElementById("lightboxPrev")
      ?.addEventListener("click", () => this.step(-1));

    document
      .getElementById("lightboxNext")
      ?.addEventListener("click", () => this.step(1));

    document.getElementById("lightboxCta")?.addEventListener("click", () => {
      const selected = this.product;
      this.close();
      if (selected) {
        this.onOrderPiece(selected);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!this.root.classList.contains("open")) return;
      if (event.key === "Escape") this.close();
      if (event.key === "ArrowLeft") this.step(-1);
      if (event.key === "ArrowRight") this.step(1);
    });
  }

  private step(delta: number): void {
    if (!this.product || this.product.photoCount <= 1) return;
    const total = this.product.photoCount;
    this.photoIndex = (this.photoIndex + delta + total) % total;
    this.render();
  }
}
