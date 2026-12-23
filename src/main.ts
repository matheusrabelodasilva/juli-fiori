import "./styles/main.css";
import { IntreccioApp } from "./app/IntreccioApp";
import {
  ATELIER_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PRODUCTS,
} from "./data/catalogData";
import { CatalogRepository } from "./services/CatalogRepository";

document.addEventListener("DOMContentLoaded", () => {
  const repository = new CatalogRepository(
    PORTFOLIO_CATEGORIES,
    PORTFOLIO_PRODUCTS
  );
  const app = new IntreccioApp(ATELIER_CONFIG, repository);
  app.bootstrap();
});
