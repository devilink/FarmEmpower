import type { Config } from "tailwindcss";

const config: Config = {
  // 1. WE UPDATED THIS SECTION TO CATCH ALL FILE LOCATIONS
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // 2. THIS IS YOUR COLOR PALETTE
      colors: {
        brand: {
          green: '#065f46',       // Deep Green
          lightgreen: '#059669',  // Light Green
          gold: '#fbbf24',        // Gold
          dark: '#0f172a',        // Dark Blue/Slate
          surface: '#f8fafc',     // Off-white background
          muted: '#64748b',       // Gray text
        }
      }
    },
  },
  plugins: [],
};
export default config;