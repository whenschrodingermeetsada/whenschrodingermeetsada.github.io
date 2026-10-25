import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        brand: "#12b735",
        paper: "#fffefb",
        mist: "#f6f7f3"
      },
      boxShadow: {
        comic: "8px 8px 0 #12b735",
        soft: "0 10px 35px rgba(17,17,17,.07)"
      },
      borderRadius: {
        comic: "28px"
      }
    }
  },
  plugins: []
} satisfies Config;
