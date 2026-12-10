import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
        display: ['"Bebas Neue"', "sans-serif"],
      },
      boxShadow: {
        hairline: "inset 0 0 0 1px rgba(241,237,233,.07)",
        "hairline-btn": "inset 0 0 0 1px rgba(241,237,233,.08)",
        "btn-top": "inset 0 1px 0 rgba(255,255,255,.4)",
      },
      transitionTimingFunction: {
        falco: "cubic-bezier(.22,1,.36,1)",
      },
      colors: {
        falco: {
          page: "#131212",
          deep: "#171615",
          card: "#1a1918",
          raised: "#232120",
          tab: "#2a2826",
          chip: "#262423",
          text: "#f1ede9",
          soft: "#aaa49f",
          muted: "#8a847f",
          loss: "#5c5754",
          pink: "#eb4799",
          ink: "#5e5852",
          line: "rgba(241,237,233,0.07)",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
        gold: {
          DEFAULT: "hsl(var(--primary))",
          glow: "hsl(var(--gold-glow))",
        },
        navy: {
          deep: "hsl(var(--navy-deep))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "wing-left": {
          "0%": { opacity: "0", transform: "translateX(-80px) rotate(-12deg) scale(0.8)" },
          "60%": { opacity: "1", transform: "translateX(5px) rotate(1deg) scale(1.02)" },
          "100%": { opacity: "1", transform: "translateX(0) rotate(0deg) scale(1)" },
        },
        "wing-right": {
          "0%": { opacity: "0", transform: "translateX(80px) rotate(12deg) scale(0.8)" },
          "60%": { opacity: "1", transform: "translateX(-5px) rotate(-1deg) scale(1.02)" },
          "100%": { opacity: "1", transform: "translateX(0) rotate(0deg) scale(1)" },
        },
        "swoop-in": {
          "0%": { opacity: "0", transform: "translateY(-40px) scale(0.7)" },
          "50%": { opacity: "0.8", transform: "translateY(5px) scale(1.05)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "talon-strike": {
          "0%": { opacity: "0", transform: "translateY(-60px) scaleY(0.4)" },
          "70%": { opacity: "1", transform: "translateY(3px) scaleY(1.03)" },
          "100%": { opacity: "1", transform: "translateY(0) scaleY(1)" },
        },
        "glide-up": {
          "0%": { opacity: "0", transform: "translateY(50px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "feather-float": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "25%": { transform: "translateY(-6px) rotate(1deg)" },
          "75%": { transform: "translateY(4px) rotate(-1deg)" },
        },
        "hero-logo-drop": {
          "0%": { opacity: "0", transform: "translateY(-100px) rotate(-20deg) scale(0.5)" },
          "60%": { opacity: "1", transform: "translateY(10px) rotate(3deg) scale(1.08)" },
          "80%": { transform: "translateY(-4px) rotate(-1deg) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(0deg) scale(1)" },
        },
        "spread-wings": {
          "0%": { opacity: "0", transform: "scaleX(0) scaleY(0.8)" },
          "50%": { opacity: "1", transform: "scaleX(1.1) scaleY(1.05)" },
          "100%": { opacity: "1", transform: "scaleX(1) scaleY(1)" },
        },
        "falcon-fly-up": {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)", opacity: "0" },
          "5%": { opacity: "1" },
          "25%": { transform: "translateY(-30vh) translateX(-20px) rotate(-3deg)" },
          "50%": { transform: "translateY(-60vh) translateX(15px) rotate(2deg)" },
          "75%": { transform: "translateY(-90vh) translateX(-10px) rotate(-2deg)" },
          "95%": { opacity: "1" },
          "100%": { transform: "translateY(-120vh) translateX(5px) rotate(0deg)", opacity: "0" },
        },
        "falcon-wing-flap": {
          "0%, 100%": { transform: "scaleX(1)" },
          "15%": { transform: "scaleX(0.7) scaleY(1.1)" },
          "30%": { transform: "scaleX(1.1) scaleY(0.95)" },
          "45%": { transform: "scaleX(0.75) scaleY(1.08)" },
          "60%": { transform: "scaleX(1.05) scaleY(0.97)" },
          "75%": { transform: "scaleX(0.8) scaleY(1.05)" },
          "90%": { transform: "scaleX(1)" },
        },
        "heart-rise": {
          "0%": { transform: "translate(-50%, 0) scale(1)", opacity: "1" },
          "100%": { transform: "translate(-50%, -120px) scale(0.6)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "wing-left": "wing-left 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "wing-right": "wing-right 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "swoop-in": "swoop-in 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards",
        "talon-strike": "talon-strike 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "glide-up": "glide-up 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "feather-float": "feather-float 4s ease-in-out infinite",
        "hero-logo-drop": "hero-logo-drop 1s cubic-bezier(0.34,1.56,0.64,1) forwards",
        "spread-wings": "spread-wings 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "falcon-fly-up": "falcon-fly-up 2.2s cubic-bezier(0.4,0,0.2,1) forwards",
        "falcon-wing-flap": "falcon-wing-flap 0.5s ease-in-out infinite",
        "heart-rise": "heart-rise 1.6s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;