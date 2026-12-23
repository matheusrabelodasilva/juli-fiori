/**
 * Gerencia animações sutis de entrada ao rolar a página usando IntersectionObserver,
 * com verificação imediata em saltos por âncora (#secao) para nunca deixar
 * nenhum conteúdo invisível.
 */
export class ScrollRevealManager {
  private readonly selector: string;
  private elements: HTMLElement[] = [];

  constructor(selector = ".reveal") {
    this.selector = selector;
  }

  public init(): void {
    this.elements = Array.from(
      document.querySelectorAll<HTMLElement>(this.selector)
    );
    if (this.elements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      this.revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
    );

    this.elements.forEach((el) => observer.observe(el));

    // Revela imediatamente elementos já no viewport ou atingidos por clique em âncora
    const revealVisibleNow = () => {
      const limit = window.innerHeight + 120;
      this.elements.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit && rect.bottom >= -120) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    };

    revealVisibleNow();
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    window.addEventListener("hashchange", () => {
      window.setTimeout(revealVisibleNow, 120);
    });
  }

  private revealAll(): void {
    this.elements.forEach((el) => el.classList.add("is-visible"));
  }
}
