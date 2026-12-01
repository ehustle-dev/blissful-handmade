import { defineConfig } from "vite";
import { resolve } from "path";
import { readFileSync, writeFileSync } from "fs";

function absolute404() {
  return {
    name: "absolute-404-paths",
    apply: "build",
    closeBundle() {
      const file = resolve(__dirname, "dist/404.html");
      let html = readFileSync(file, "utf8");
      if (html.includes("<base")) {
        throw new Error("404.html must not include a base tag");
      }
      html = html.replace(/(href|src)="\.\//g, '$1="/blissful-handmade/');
      html = html.replace(
        /(href|src)="(?!(?:https?:|\/|data:|#|mailto:|tel:))([^"]+)"/g,
        '$1="/blissful-handmade/$2"'
      );
      writeFileSync(file, html);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [absolute404()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        collection: resolve(__dirname, "collection.html"),
        custom: resolve(__dirname, "custom.html"),
        maker: resolve(__dirname, "maker.html"),
        find: resolve(__dirname, "find-me.html"),
        contact: resolve(__dirname, "contact.html"),
        privacy: resolve(__dirname, "privacy.html"),
        notfound: resolve(__dirname, "404.html"),
        services: resolve(__dirname, "services.html"),
      },
    },
  },
});
