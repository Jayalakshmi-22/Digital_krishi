import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        // Agricultural theme colors
        agricultural: {
          primary: "hsl(122, 44%, 33%)", // #2E7D32
          secondary: "hsl(36, 92%, 58%)", // #FFA726
          background: "hsl(104, 50%, 94%)", // #F1F8E9
          text: "hsl(98, 71%, 11%)", // #1B5E20
          accent: "hsl(19, 30%, 41%)", // #795548
          warning: "hsl(14, 100%, 57%)", // #FF5722
          success: "hsl(122, 60%, 40%)",
          info: "hsl(204, 100%, 50%)",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        // Multilingual font stacks
        telugu: ["'Noto Sans Telugu'", "'Noto Sans'", "sans-serif"],
        kannada: ["'Noto Sans Kannada'", "'Noto Sans'", "sans-serif"],
        hindi: ["'Noto Sans Devanagari'", "'Noto Sans'", "sans-serif"],
        malayalam: ["'Noto Sans Malayalam'", "'Noto Sans'", "sans-serif"],
        multilingual: [
          "'Noto Sans'", 
          "'Noto Sans Devanagari'", 
          "'Noto Sans Telugu'", 
          "'Noto Sans Kannada'", 
          "'Noto Sans Malayalam'", 
          "system-ui", 
          "sans-serif"
        ],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "voice-pulse": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.7",
            transform: "scale(1.05)",
          },
        },
        "slide-in-right": {
          from: {
            opacity: "0",
            transform: "translateX(20px)",
          },
          to: {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "slide-in-left": {
          from: {
            opacity: "0",
            transform: "translateX(-20px)",
          },
          to: {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-in": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },
        "grow": {
          from: {
            transform: "scale(0.95)",
            opacity: "0",
          },
          to: {
            transform: "scale(1)",
            opacity: "1",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "voice-pulse": "voice-pulse 2s infinite",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-in-left": "slide-in-left 0.3s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        "grow": "grow 0.2s ease-out",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.75rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1.2" }],
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      boxShadow: {
        "agricultural": "0 4px 14px 0 rgba(46, 125, 50, 0.1)",
        "agricultural-lg": "0 8px 32px 0 rgba(46, 125, 50, 0.15)",
      },
      backgroundImage: {
        "agricultural-gradient": "linear-gradient(135deg, hsl(122, 44%, 33%) 0%, hsl(36, 92%, 58%) 100%)",
        "field-pattern": `
          linear-gradient(45deg, hsl(104, 20%, 88%) 25%, transparent 25%), 
          linear-gradient(-45deg, hsl(104, 20%, 88%) 25%, transparent 25%), 
          linear-gradient(45deg, transparent 75%, hsl(104, 20%, 88%) 75%), 
          linear-gradient(-45deg, transparent 75%, hsl(104, 20%, 88%) 75%)
        `,
      },
      backdropBlur: {
        "agricultural": "8px",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"), 
    require("@tailwindcss/typography"),
    // Custom plugin for agricultural theme utilities
    function({ addUtilities, theme }: any) {
      const newUtilities = {
        '.text-agricultural-primary': {
          color: theme('colors.agricultural.primary'),
        },
        '.text-agricultural-secondary': {
          color: theme('colors.agricultural.secondary'),
        },
        '.bg-agricultural-gradient': {
          backgroundImage: theme('backgroundImage.agricultural-gradient'),
        },
        '.shadow-agricultural': {
          boxShadow: theme('boxShadow.agricultural'),
        },
        '.backdrop-agricultural': {
          backdropFilter: `blur(${theme('backdropBlur.agricultural')})`,
        },
        '.font-agricultural': {
          fontFamily: theme('fontFamily.multilingual'),
        },
      };
      addUtilities(newUtilities);
    },
  ],
} satisfies Config;
