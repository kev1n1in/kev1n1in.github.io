// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://kev1n1in.github.io",
  integrations: [mdx(), sitemap()],
  // Astro 7 預設 compressHTML: "jsx" 會移除行內元素間空白，維持 v6 行為
  compressHTML: true,
});
