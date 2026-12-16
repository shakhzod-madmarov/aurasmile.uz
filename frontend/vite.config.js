import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    manifest: !isSsrBuild,
    sourcemap: false,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes("node_modules")) {
                  if (
                    id.includes("react-dom") ||
                    id.includes("react-router") ||
                    id.includes("/react/") ||
                    id.includes("\\react\\") ||
                    id.includes("scheduler")
                  ) {
                    return "vendor-react";
                  }
                  if (id.includes("react-toastify") || id.includes("canvas-confetti")) {
                    return "vendor-ui";
                  }
                }
                return undefined;
              },
            },
          },
        }),
  },
}));
