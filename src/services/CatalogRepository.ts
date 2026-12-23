import type { ArtisanProduct } from "../models/ArtisanProduct";
import type { Category } from "../models/Category";
import type { CategoryId } from "../models/interfaces";

/**
 * Repositório orientado a objetos responsável por gerenciar o catálogo de
 * peças artesanais e categorias, isolando a lógica de filtragem e busca da UI.
 */
export class CatalogRepository {
  private readonly products: readonly ArtisanProduct[];
  private readonly categories: readonly Category[];

  constructor(categories: Category[], products: ArtisanProduct[]) {
    this.categories = [...categories];
    this.products = [...products];
  }

  public getCategories(): readonly Category[] {
    return this.categories;
  }

  public getCategoryById(categoryId: CategoryId): Category {
    return (
      this.categories.find((cat) => cat.id === categoryId) ?? this.categories[0]
    );
  }

  public getAllProducts(): readonly ArtisanProduct[] {
    return this.products;
  }

  public getProductsByCategory(categoryId: CategoryId): ArtisanProduct[] {
    return this.products.filter((product) => product.matchesCategory(categoryId));
  }

  public countByCategory(categoryId: CategoryId): number {
    return this.getProductsByCategory(categoryId).length;
  }

  public findProductById(id: number): ArtisanProduct | undefined {
    return this.products.find((product) => product.id === id);
  }
}
