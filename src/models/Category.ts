import type { CategoryId } from "./interfaces";

/**
 * Representa uma aba/categoria do catálogo de crochê.
 */
export class Category {
  public readonly id: CategoryId;
  public readonly label: string;
  public readonly title: string;
  public readonly description: string;

  constructor(params: {
    id: CategoryId;
    label: string;
    title: string;
    description: string;
  }) {
    this.id = params.id;
    this.label = params.label;
    this.title = params.title;
    this.description = params.description;
  }

  public isAllCategory(): boolean {
    return this.id === "todos";
  }
}
