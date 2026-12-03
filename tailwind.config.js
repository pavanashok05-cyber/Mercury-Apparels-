/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07090d",
          900: "#0b0e14",
          800: "#11151d",
          700: "#191f2a",
        },
        indigo: {
          deep: "#101a3a",
          night: "#0c132b",
          ink: "#080d1e",
        },
        denim: {
          50: "#f2f6fb",
          100: "#e2ebf5",
          200: "#c5d7e9",
          300: "#9bbbd7",
          400: "#6a96c0",
          500: "#4577a6",
          600: "#335e8b",
          700: "#2b4c70",
          800: "#28415e",
          900: "#253850",
          950: "#162336",
        },
        copper: {
          300: "#e6c9a8",
          400: "#d4a878",
          500: "#c08a52",
        },
      },
      fontFamily: {
        display: ["Archivo", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1.1)" },
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(.22,1,.36,1) both",
        "slow-zoom": "slowZoom 18s ease-out both",
        "scroll-line": "scrollLine 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
