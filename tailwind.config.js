/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        vaylo: {
          primary: {
            900: "#020253",
            800: "#3B3B82",
            700: "#555590",
            600: "#7F7FA8",
            500: "#9595B7",
          },
          secondary: {
            800: "#2539EF",
            700: "#3F4FEF",
            600: "#5563E8",
            500: "#6A75E3",
            400: "#969DDA",
          },
          neutral: {
            900: "#141414",
            800: "#2C2B2B",
            700: "#393939",
            600: "#404040",
            500: "#4D4B4B",
            400: "#979797",
            300: "#A9A9A9",
            200: "#D2D2D2",
            100: "#FFFFFF",
          },
        },
      },
      spacing: {
        "level-8": "8px",
        "level-16": "16px",
        "level-24": "24px",
        "level-32": "32px",
        "level-40": "40px",
        "level-56": "56px",
        "level-72": "72px",
        "level-80": "80px",
        "level-96": "96px",
        "level-120": "120px",
        gutter: "30px",
      },
      maxWidth: {
        "grid-desktop-hd": "1440px",
        "grid-desktop": "1024px",
        "grid-tablet": "768px",
        "grid-mobile": "320px",
      },
      gridTemplateColumns: {
        "vaylo-desktop-hd": "repeat(12, minmax(0, 65px))",
        "vaylo-desktop": "repeat(12, minmax(0, 50px))",
        "vaylo-tablet": "repeat(6, minmax(0, 88px))",
        "vaylo-mobile": "repeat(2, minmax(0, 130px))",
      },
      gap: {
        gutter: "30px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
