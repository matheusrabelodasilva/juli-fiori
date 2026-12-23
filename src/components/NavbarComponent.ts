import { BaseComponent } from "./BaseComponent";

/**
 * Gerencia a barra de navegação fixa, o efeito visual ao rolar,
 * o Scroll Spy das seções e o menu mobile acessível.
 */
export class NavbarComponent extends BaseComponent<HTMLElement> {
  private readonly menuToggle: HTMLButtonElement | null;
  private readonly navLinksContainer: HTMLElement | null;
  private readonly navLinks: NodeListOf<HTMLAnchorElement>;
  private readonly sections: NodeListOf<HTMLElement>;

  constructor(root: HTMLElement) {
    super(root);
    this.menuToggle = document.getElementById("menuToggle") as HTMLButtonElement | null;
    this.navLinksContainer = document.getElementById("navLinks");
    this.navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-link");
    this.sections = document.querySelectorAll<HTMLElement>("main section[id]");
  }

  public override render(): void {
    this.updateScrollState();
  }

  protected override bindEvents(): void {
    window.addEventListener("scroll", () => this.updateScrollState(), {
      passive: true,
    });

    if (this.menuToggle && this.navLinksContainer) {
      this.menuToggle.addEventListener("click", () => this.toggleMobileMenu());

      this.navLinksContainer.querySelectorAll("a").forEach((anchor) => {
        anchor.addEventListener("click", () => this.closeMobileMenu());
      });
    }
  }

  private updateScrollState(): void {
    this.root.classList.toggle("scrolled", window.scrollY > 36);

    const scrollPosition = window.scrollY + 150;
    this.sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (id && scrollPosition >= top && scrollPosition < top + height) {
        this.navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  private toggleMobileMenu(): void {
    if (!this.navLinksContainer || !this.menuToggle) return;
    const isOpen = this.navLinksContainer.classList.toggle("open");
    this.menuToggle.classList.toggle("is-open", isOpen);
    this.menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  private closeMobileMenu(): void {
    if (!this.navLinksContainer || !this.menuToggle) return;
    this.navLinksContainer.classList.remove("open");
    this.menuToggle.classList.remove("is-open");
    this.menuToggle.setAttribute("aria-expanded", "false");
  }
}
