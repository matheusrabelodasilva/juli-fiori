import { LightboxModalComponent } from "../components/LightboxModalComponent";
import { NavbarComponent } from "../components/NavbarComponent";
import { OrderFormComponent } from "../components/OrderFormComponent";
import { PortfolioGalleryComponent } from "../components/PortfolioGalleryComponent";
import { ScrollRevealManager } from "../components/ScrollRevealManager";
import type { AtelierConfig } from "../models/AtelierConfig";
import { OrderSeasonPolicy } from "../models/OrderSeasonPolicy";
import type { CatalogRepository } from "../services/CatalogRepository";
import { WhatsAppService } from "../services/WhatsAppService";

/**
 * Orquestrador principal da aplicação (Facade / Composition Root).
 *
 * Responsável por conectar a camada de domínio (Config, Repository, WhatsAppService)
 * aos componentes de interface orientados a objetos.
 */
export class IntreccioApp {
  private readonly config: AtelierConfig;
  private readonly repository: CatalogRepository;
  private readonly whatsappService: WhatsAppService;

  constructor(config: AtelierConfig, repository: CatalogRepository) {
    this.config = config;
    this.repository = repository;
    this.whatsappService = new WhatsAppService(config);
  }

  public bootstrap(): void {
    this.applyConfigBindings();
    this.mountComponents();
    this.updateFooterYear();
  }

  private applyConfigBindings(): void {
    const configMap: Record<string, string> = {
      brandName: this.config.brandName,
      brandTagline: this.config.brandTagline,
      localDeliverySummary: this.config.localDeliverySummary,
      instagram: this.config.instagram,
      whatsappDisplay: this.formatPhoneDisplay(this.config.whatsappNumber),
    };

    document.querySelectorAll<HTMLElement>("[data-config]").forEach((el) => {
      const key = el.dataset.config;
      if (key && configMap[key]) {
        el.textContent = configMap[key];
      }
    });

    // Oculta cartões opcionais de Instagram/WhatsApp direto enquanto não configurados
    const instagramCard = document.getElementById("instagramContactCard");
    if (instagramCard) {
      if (this.config.hasInstagram) {
        const cleanHandle = this.config.instagram.replace(/^@/, "");
        instagramCard.setAttribute(
          "href",
          `https://www.instagram.com/${encodeURIComponent(cleanHandle)}/`
        );
        instagramCard.hidden = false;
      } else {
        instagramCard.hidden = true;
      }
    }

    const whatsappCard = document.getElementById(
      "whatsappContactCard"
    ) as HTMLAnchorElement | null;
    if (whatsappCard) {
      if (this.whatsappService.isConfigured()) {
        whatsappCard.href = this.whatsappService.buildUrl(
          this.whatsappService.buildGreetingMessage()
        );
        whatsappCard.hidden = false;
      } else {
        whatsappCard.hidden = true;
      }
    }

    const floatingWa = document.getElementById(
      "floatingWhatsapp"
    ) as HTMLAnchorElement | null;
    if (floatingWa) {
      if (this.whatsappService.isConfigured()) {
        floatingWa.href = this.whatsappService.buildUrl(
          this.whatsappService.buildGreetingMessage()
        );
        floatingWa.hidden = false;
      } else {
        floatingWa.hidden = true;
      }
    }
  }

  private mountComponents(): void {
    const navbarEl = document.getElementById("navbar");
    if (navbarEl) {
      new NavbarComponent(navbarEl).mount();
    }

    const formEl = document.getElementById(
      "orderForm"
    ) as HTMLFormElement | null;
    const seasonPolicy = new OrderSeasonPolicy();
    const orderForm = formEl
      ? new OrderFormComponent(formEl, this.whatsappService, seasonPolicy)
      : null;
    orderForm?.mount();

    const lightboxEl = document.getElementById("lightbox");
    const lightbox = lightboxEl
      ? new LightboxModalComponent(lightboxEl, (product) => {
          orderForm?.prefillFromProduct(product);
          document
            .getElementById("encomendas")
            ?.scrollIntoView({ behavior: "smooth" });
        })
      : null;
    lightbox?.mount();

    const gridEl = document.getElementById("portfolioGrid");
    if (gridEl) {
      const gallery = new PortfolioGalleryComponent(
        gridEl,
        this.repository,
        (product, photoIndex) => lightbox?.open(product, photoIndex)
      );
      gallery.mount();
    }

    new ScrollRevealManager().init();
  }

  private formatPhoneDisplay(digits: string): string {
    const local = digits.startsWith("55") ? digits.slice(2) : digits;
    if (local.length === 11) {
      return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
    }
    return digits;
  }

  private updateFooterYear(): void {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }
}
