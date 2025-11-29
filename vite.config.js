import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      config: {
        // Tell the tailwind plugin we want class-based dark mode + what files to scan
        darkMode: "class",
        content: [
          "./index.html",
          "./src/**/*.{js,jsx,ts,tsx,html}"
        ],
      },
    }),
  ],
});
