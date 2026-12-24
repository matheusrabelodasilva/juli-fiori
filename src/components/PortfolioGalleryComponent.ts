import type { ArtisanProduct } from "../models/ArtisanProduct";
import type { CategoryId } from "../models/interfaces";
import type { CatalogRepository } from "../services/CatalogRepository";
import { BaseComponent } from "./BaseComponent";

export type ProductSelectHandler = (
  product: ArtisanProduct,
  photoIndex: number
) => void;

/**
 * Componente do portfólio em formato de "deck de fotos":
 * cada peça agrupa suas próprias fotos empilhadas como cartas de baralho,
 * exibindo apenas a imagem e o nome embaixo + a setinha circular para o
 * visitante passar entre as fotos daquela peça.
 */
export class PortfolioGalleryComponent extends BaseComponent<HTMLElement> {
  private readonly repository: CatalogRepository;
  private readonly onSelectProduct: ProductSelectHandler;

  private readonly tabsContainer: HTMLElement | null;

  private activeCategory: CategoryId = "todos";
  private currentItems: ArtisanProduct[] = [];
  private photoIndices: Map<number, number> = new Map();

  constructor(
    gridRoot: HTMLElement,
    repository: CatalogRepository,
    onSelectProduct: ProductSelectHandler
  ) {
    super(gridRoot);
    this.repository = repository;
    this.onSelectProduct = onSelectProduct;

    this.tabsContainer = document.getElementById("portfolioTabs");
  }

  public override render(): void {
    this.renderTabs();
    this.renderGrid();
  }

  public selectCategory(categoryId: CategoryId): void {
    if (categoryId === this.activeCategory) return;
    this.activeCategory = categoryId;
    this.updateTabsActiveState();
    this.renderGrid();
  }

  protected override bindEvents(): void {
    this.tabsContainer?.addEventListener("click", (event) => {
      const target = event.target as HTMLElement | null;
      const btn = target?.closest<HTMLButtonElement>(".tab-btn");
      if (!btn) return;
      const categoryId = btn.dataset.category as CategoryId | undefined;
      if (categoryId) {
        this.selectCategory(categoryId);
      }
    });

    // Links de atalho por categoria no rodapé
    document
      .querySelectorAll<HTMLAnchorElement>("[data-jump-category]")
      .forEach((link) => {
        link.addEventListener("click", () => {
          const cat = link.dataset.jumpCategory as CategoryId | undefined;
          if (cat) this.selectCategory(cat);
        });
      });

    // Delegação de eventos nos decks de fotos
    this.root.addEventListener("click", (event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const deck = target.closest<HTMLElement>(".piece-deck");
      if (!deck) return;

      // 1. Ampliar foto no Lightbox
      if (target.closest("[data-open-lightbox]")) {
        this.openLightboxForDeck(deck);
        return;
      }

      // 2. Setinha circular ou clique na carta de trás -> próxima foto da mesma peça
      if (
        target.closest("[data-next-photo]") ||
        target.closest(".deck-card--back")
      ) {
        this.advancePhoto(deck);
        return;
      }

      // 3. Clique na imagem principal abre o Lightbox para ver grande
      if (target.closest(".deck-photo__media")) {
        this.openLightboxForDeck(deck);
      }
    });

    // Suporte a teclado (Enter/Espaço avança a foto do deck)
    this.root.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("button")) return;
      const deck = target?.closest<HTMLElement>(".piece-deck");
      if (!deck) return;
      event.preventDefault();
      this.advancePhoto(deck);
    });
  }

  private openLightboxForDeck(deck: HTMLElement): void {
    const index = Number(deck.dataset.itemIndex);
    const product = this.currentItems[index];
    if (!product) return;
    const photoIdx = this.photoIndices.get(product.id) ?? 0;
    this.onSelectProduct(product, photoIdx);
  }

  private advancePhoto(deck: HTMLElement): void {
    const index = Number(deck.dataset.itemIndex);
    const product = this.currentItems[index];
    if (!product || product.photoCount <= 1) return;

    const currentPhoto = this.photoIndices.get(product.id) ?? 0;
    const nextPhoto = (currentPhoto + 1) % product.photoCount;
    this.photoIndices.set(product.id, nextPhoto);

    const frontImg = deck.querySelector<HTMLImageElement>("[data-front-img]");
    const backImg = deck.querySelector<HTMLImageElement>("[data-back-img]");
    const counterEl = deck.querySelector<HTMLElement>("[data-photo-counter]");

    // Pequena animação de embaralhamento das cartas
    deck.classList.remove("is-shuffling");
    void deck.offsetWidth;
    deck.classList.add("is-shuffling");

    if (frontImg) {
      frontImg.src = product.getImageAt(nextPhoto);
      frontImg.alt = `${product.title} — foto ${nextPhoto + 1}`;
    }
    if (backImg) {
      backImg.src = product.getImageAt(nextPhoto + 1);
      backImg.alt = `${product.title} — próxima foto`;
    }
    if (counterEl) {
      counterEl.textContent = `${nextPhoto + 1}/${product.photoCount}`;
    }
  }

  private renderTabs(): void {
    if (!this.tabsContainer) return;

    this.tabsContainer.innerHTML = this.repository
      .getCategories()
      .map((cat) => {
        const count = this.repository.countByCategory(cat.id);
        const isActive = cat.id === this.activeCategory;
        return `
          <button
            type="button"
            class="tab-btn ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-category="${cat.id}"
          >
            <span>${this.escapeHtml(cat.label)}</span>
            <span class="tab-btn__count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  private updateTabsActiveState(): void {
    this.tabsContainer
      ?.querySelectorAll<HTMLButtonElement>(".tab-btn")
      .forEach((btn) => {
        const isActive = btn.dataset.category === this.activeCategory;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
  }

  private renderGrid(): void {
    this.currentItems = this.repository.getProductsByCategory(this.activeCategory);

    this.root.innerHTML = this.currentItems
      .map((product, index) => {
        const photoIdx = this.photoIndices.get(product.id) ?? 0;
        const frontSrc = product.getImageAt(photoIdx);
        const backSrc = product.getImageAt(photoIdx + 1);
        const hasMultiple = product.photoCount > 1;

        return `
        <article
          class="piece-deck ${hasMultiple ? "" : "piece-deck--single"}"
          style="animation-delay: ${index * 75}ms"
          data-item-index="${index}"
          tabindex="0"
          aria-label="${this.escapeHtml(product.title)}. ${
            hasMultiple
              ? "Use a setinha para alternar entre as fotos desta peça."
              : "Clique para ampliar a foto."
          }"
        >
          ${
            hasMultiple
              ? `
          <!-- CARTA DE TRÁS: Próxima foto da mesma peça espiando por baixo -->
          <div class="deck-card deck-card--photo deck-card--back" aria-hidden="true">
            <div class="deck-photo__media">
              <img
                src="${this.escapeHtml(backSrc)}"
                alt="${this.escapeHtml(product.title)} — próxima foto"
                loading="lazy"
                data-back-img
              />
            </div>
            <div class="deck-photo__caption deck-photo__caption--ghost"></div>
          </div>
          `
              : ""
          }

          <!-- CARTA DA FRENTE: Foto + Apenas o Nome embaixo + Setinha circular -->
          <div class="deck-card deck-card--photo deck-card--front">
            <div class="deck-photo__media">
              <img
                src="${this.escapeHtml(frontSrc)}"
                alt="${this.escapeHtml(product.title)} — foto ${photoIdx + 1}"
                loading="lazy"
                data-front-img
              />
              <span class="piece-card__badge">${this.escapeHtml(product.categoryLabel)}</span>
              ${
                hasMultiple
                  ? `<span class="piece-card__counter" data-photo-counter>${photoIdx + 1}/${product.photoCount}</span>`
                  : ""
              }
              <button
                type="button"
                class="piece-card__zoom"
                data-open-lightbox
                aria-label="Ampliar foto de ${this.escapeHtml(product.title)}"
                title="Ampliar foto"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                  <path d="M11 8v6M8 11h6" />
                </svg>
              </button>
            </div>

            <div class="deck-photo__caption">
              <div class="deck-photo__meta">
                <h3 class="deck-photo__name">${this.escapeHtml(product.title)}</h3>
                <span class="deck-photo__price">${this.escapeHtml(product.formattedPrice)}</span>
              </div>
              ${
                hasMultiple
                  ? `
              <button
                type="button"
                class="deck-arrow-btn"
                data-next-photo
                aria-label="Ver próxima foto de ${this.escapeHtml(product.title)}"
                title="Próxima foto"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </button>
              `
                  : ""
              }
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }
}
