import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        /* ------------------ */
        /* JOIS COLORS (existing) */
        /* ------------------ */
        jois: {
          pink: "hsl(var(--jois-pink))",
          yellow: "hsl(var(--jois-yellow))",
          green: "hsl(var(--jois-green))",
          blue: "hsl(var(--jois-blue))",
        },

        /* ------------------ */
        /* 🌾 PONGAL COLORS (ADDED) */
        /* ------------------ */
        "pongal-orange": "hsl(var(--pongal-orange))",
        "pongal-yellow": "hsl(var(--pongal-yellow))",
        "pongal-green": "hsl(var(--pongal-green))",
        "pongal-gold": "hsl(var(--pongal-gold))",

        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },

      fontFamily: {
        heading: ["Baloo 2", "Poppins", "system-ui", "sans-serif"],
        body: ["Nunito Sans", "Inter", "system-ui", "sans-serif"],
      },

      backgroundImage: {
        /* Existing */
        "gradient-hero": "var(--gradient-hero)",
        "gradient-pink": "var(--gradient-pink)",
        "gradient-yellow": "var(--gradient-yellow)",
        "gradient-green": "var(--gradient-green)",
        "gradient-blue": "var(--gradient-blue)",
        "gradient-daynight": "var(--gradient-daynight)",

        /* 🌾 Pongal orange-only gradient (ADDED) */
        "gradient-pongal-orange":
          "linear-gradient(90deg, hsl(var(--pongal-orange)), hsl(25 100% 62%), hsl(var(--pongal-orange)))",
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      transitionTimingFunction: {
        springy: "cubic-bezier(0.68,-0.55,0.27,1.55)",
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        wave: {
          "0%,100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-25%)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "card-pop": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.03)" },
        },
      },

      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 3s ease-in-out infinite",
        wave: "wave 8s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s ease-out",
        "slide-in": "slide-in 0.8s ease-out",
        "card-pop": "card-pop 180ms ease-springy both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
