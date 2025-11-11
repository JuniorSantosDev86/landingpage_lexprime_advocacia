/* eslint-env node */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isAnalyze = process.env.ANALYZE === "true";

function chunkAnalyzer() {
  return {
    name: "lexprime-chunk-analyzer",
    apply: "build",
    generateBundle(_, bundle) {
      if (!isAnalyze) {
        return;
      }
      const rows = Object.values(bundle)
        .filter((chunk) => chunk.type === "chunk")
        .map((chunk) => {
          const size = chunk.code ? chunk.code.length : 0;
          return {
            file: chunk.fileName,
            sizeLabel: `${(size / 1024).toFixed(2)} KB`,
            sizeBytes: size,
            modules: chunk.modules ? Object.keys(chunk.modules).length : 0,
          };
        })
        .sort((a, b) => b.sizeBytes - a.sizeBytes);
      if (rows.length) {
        console.group("🔍 Bundle analysis");
        console.table(rows);
        console.groupEnd();
      }
    },
  };
}

const manualChunks = (id) => {
  if (id.includes("node_modules")) {
    if (id.includes("react")) {
      return "vendor-react";
    }
    if (id.includes("react-router-dom")) {
      return "vendor-router";
    }
    return "vendor";
  }
};

export default defineConfig({
  plugins: [react(), ...(isAnalyze ? [chunkAnalyzer()] : [])],
  build: {
    target: "es2022",
    minify: "esbuild",
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        chunkFileNames: "assets/chunks/[name]-[hash].js",
        entryFileNames: "assets/entry/[name]-[hash].js",
        assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
        manualChunks,
      },
    },
  },
});
