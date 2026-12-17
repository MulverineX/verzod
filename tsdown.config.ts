import { defineConfig } from "tsdown"

export default defineConfig({
  entry: ["src/index.ts", "src/zod-v3.ts", "src/zod-v4.ts"],
  sourcemap: true,
  clean: true,
  outDir: "dist",
  dts: true,
  format: ["esm"],
  target: "es2016",
  fixedExtension: false
})
