import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        rich: "#101010",
        graphite: "#181818",
        charcoal: "#222222",
        ivory: "#F2F0EC",
        warmgrey: "#AAA8A3",
        stone: "#777777",
        bordergrey: "#303030",
        hoversurface: "#292929",
      },
      letterSpacing: {
        editorial: "0.22em",
        tightest: "-0.04em",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
