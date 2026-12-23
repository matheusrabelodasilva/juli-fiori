import { defineConfig } from "vite";

/**
 * `base: "./"` garante que os assets compilados funcionem tanto em
 * subcaminhos do GitHub Pages (https://usuario.github.io/repo/)
 * quanto em um domínio próprio (https://julifiori.com.br/).
 */
export default defineConfig({
  base: "./",
});
