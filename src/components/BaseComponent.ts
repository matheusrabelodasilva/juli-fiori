import type { IRenderable } from "../models/interfaces";

/**
 * Classe Abstrata Base para Componentes de Interface (POO na camada de UI).
 *
 * Encapsula a referência tipada ao elemento raiz do DOM (`root`),
 * previne XSS via `escapeHtml` e padroniza o ciclo de vida (`mount` -> `render`).
 */
export abstract class BaseComponent<TElement extends HTMLElement = HTMLElement>
  implements IRenderable
{
  protected readonly root: TElement;

  protected constructor(root: TElement) {
    this.root = root;
  }

  public mount(): void {
    this.render();
    this.bindEvents();
  }

  public abstract render(): void;

  /**
   * Hook opcional para subclasses registrarem seus listeners de eventos.
   */
  protected bindEvents(): void {
    // Implementado pelas subclasses quando necessário
  }

  protected escapeHtml(raw: string): string {
    return raw
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
}
