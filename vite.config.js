import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { structuredDataForPath } from "./structured-data.js";

const faviconHeadPlugin = {
  name: "bahar-hancer-favicon-head",
  transformIndexHtml() {
    return [
      {
        tag: "link",
        attrs: {
          rel: "icon",
          type: "image/png",
          href: "/assets/favicon/favicon-96x96.png",
          sizes: "96x96",
        },
        injectTo: "head",
      },
      {
        tag: "link",
        attrs: {
          rel: "icon",
          type: "image/svg+xml",
          href: "/assets/favicon/favicon.svg",
        },
        injectTo: "head",
      },
      {
        tag: "link",
        attrs: {
          rel: "shortcut icon",
          href: "/assets/favicon/favicon.ico",
        },
        injectTo: "head",
      },
      {
        tag: "link",
        attrs: {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/assets/favicon/apple-touch-icon.png",
        },
        injectTo: "head",
      },
      {
        tag: "meta",
        attrs: {
          name: "apple-mobile-web-app-title",
          content: "Bahar Hançer Pilates",
        },
        injectTo: "head",
      },
      {
        tag: "link",
        attrs: {
          rel: "manifest",
          href: "/assets/favicon/site.webmanifest",
        },
        injectTo: "head",
      },
    ];
  },
};

const llmsDiscoveryPlugin = {
  name: "bahar-hancer-llms-discovery",
  transformIndexHtml() {
    return [
      {
        tag: "link",
        attrs: {
          rel: "describedby",
          href: "/llms.txt",
          type: "text/markdown",
        },
        injectTo: "head",
      },
    ];
  },
};

const structuredDataPlugin = {
  name: "bahar-hancer-structured-data",
  transformIndexHtml(html, ctx) {
    const sourceRoot = `${resolve(__dirname, "src")}/`;
    const relativeFile = ctx.filename.startsWith(sourceRoot)
      ? ctx.filename.slice(sourceRoot.length)
      : "index.html";
    const pathname = relativeFile === "index.html"
      ? "/"
      : `/${relativeFile.replace(/index\.html$/, "")}`;
    const data = structuredDataForPath(pathname);

    if (!data) return [];

    return {
      html: html.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/g,
        "",
      ),
      tags: [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(data),
          injectTo: "head",
        },
      ],
    };
  },
};

const businessAddressPlugin = {
  name: "bahar-hancer-business-address",
  transformIndexHtml(html) {
    return html
      .replaceAll(
        "Mustafa Kemal Mah. 201. Cad. No: 76 C, Toroslar / Mersin",
        "Mustafa Kemal Mah. 201. Cad. Toros Park Apt. No: 76/C, 33090 Toroslar / Mersin",
      )
      .replaceAll(
        "Mustafa Kemal Mahallesi 201. Cadde No: 76 C",
        "Mustafa Kemal Mahallesi, 201. Cadde, Toros Park Apt. No: 76/C, 33090 Toroslar / Mersin",
      );
  },
};

export default defineConfig({
  base: "/",
  root: "src",
  server: {
    port: 3001,
    open: true,
  },
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        silenceDeprecations: ['import'],
      },
    }
  },
  publicDir: "../public",
  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        blog: resolve(__dirname, "src/blog/index.html"),
        mersinPilates: resolve(__dirname, "src/mersin-pilates-salonu/index.html"),
        mersinPilatesHocasi: resolve(__dirname, "src/mersin-pilates-hocasi-bahar-hancer/index.html"),
        reformerPilates: resolve(__dirname, "src/reformer-pilates-toroslar/index.html"),
        hamakYogasi: resolve(__dirname, "src/mersin-hamak-yogasi/index.html"),
        hamileKlinikPilates: resolve(__dirname, "src/toroslar-hamile-klinik-pilates/index.html"),
        gizlilikPolitikasi: resolve(__dirname, "src/gizlilik-politikasi/index.html"),
        kullanimKosullari: resolve(__dirname, "src/kullanim-kosullari/index.html"),
        cerezPolitikasi: resolve(__dirname, "src/cerez-politikasi/index.html"),
        uyelikDersKurallari: resolve(__dirname, "src/uyelik-ve-ders-kurallari/index.html"),
      },
      output: {
        entryFileNames: "assets/js/[name].js",
        chunkFileNames: "assets/js/[name].js",
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name;
          const ext = name.split(".").pop().toLowerCase();
          if (name.includes('favicon') || ext === 'ico' || ext === 'webmanifest') {
            return "assets/favicon/[name][extname]";
          }
          if (/woff2?|ttf|eot|otf/i.test(ext)) {
            return "assets/fonts/[name][extname]";
          }
          if (/png|jpe?g|svg|gif|webp/i.test(ext)) {
            return "assets/images/[name][extname]";
          }
          if (ext === 'css') {
            return "assets/css/[name][extname]";
          }
          return "assets/[name][extname]";
        },
      },
    },
  },
  plugins: [
    vue(),
    faviconHeadPlugin,
    llmsDiscoveryPlugin,
    businessAddressPlugin,
    structuredDataPlugin,
  ],
  resolve: {
    alias: {
      vue: "vue/dist/vue.esm-bundler.js",
      "@": resolve(__dirname, "src"),
    },
  },
});
