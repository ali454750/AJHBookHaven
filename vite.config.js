import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { exec } from "child_process";

const jsxInJs = () => ({
  name: "jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    const file = id.split("?")[0];
    if (!/[\\/]src[\\/].*\.js$/.test(file)) return null;
    return transformWithEsbuild(code, file, { loader: "jsx", jsx: "automatic" });
  },
});

const openEdgeOnStart = () => ({
  name: "open-edge-on-start",
  configureServer(server) {
    server.httpServer?.once("listening", () => {
      const url = "http://localhost:3000";
      const cmd =
        process.platform === "win32"
          ? `start "" msedge ${url}`
          : process.platform === "darwin"
          ? `open -a "Microsoft Edge" ${url}`
          : `microsoft-edge ${url}`;
      exec(cmd);
    });
  },
});

export default defineConfig({
  server: {
    host: "::",
    port: 3000,
    strictPort: true,
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { ".js": "jsx" },
    },
  },
  plugins: [jsxInJs(), react(), openEdgeOnStart()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
