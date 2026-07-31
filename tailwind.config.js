/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Grand Budapest Hotel palette + Apple minimalism
        'gb-red': { 50: '#fdf2f2', 100: '#fde8e8', 200: '#fbd5d5', 300: '#f7b0b0', 400: '#f08080', 500: '#e34444', 600: '#cc2b2b', 700: '#a82222', 800: '#8b1f1f', 900: '#741e1e', 950: '#3f0a0a' },
        'gb-gold': { 50: '#fdf8f0', 100: '#f9ecd8', 200: '#f2d9b0', 300: '#ebc17e', 400: '#e0a04e', 500: '#d4882e', 600: '#c0701f', 700: '#a05a1b', 800: '#83471c', 900: '#6c3c1b', 950: '#3c1e0d' },
        'gb-cream': { 50: '#fdfcfa', 100: '#faf5ef', 200: '#f5ebe0', 300: '#ede0cc', 400: '#e2d0b4', 500: '#d4ba96', 600: '#c4a07a', 700: '#a8845f', 800: '#8c6e50', 900: '#735b43', 950: '#3d2e22' },
        'gb-pink': { 50: '#fdf4f2', 100: '#fceae6', 200: '#f9d6cc', 300: '#f5b8a6', 400: '#ed8e70', 500: '#e06d4a', 600: '#cc512d', 700: '#a83f22', 800: '#8a3622', 900: '#733021', 950: '#3d140d' },
        'gb-brown': { 50: '#f6f2ef', 100: '#ece5dd', 200: '#ddd0c0', 300: '#c8b29a', 400: '#b09472', 500: '#a07a54', 600: '#936447', 700: '#7a4f3a', 800: '#634232', 900: '#51372c', 950: '#2c1c16' },
        'gb-mint': { 50: '#f0f8f4', 100: '#dcefe6', 200: '#bbe0d0', 300: '#8ecbb4', 400: '#64b494', 500: '#449a78', 600: '#337c5f', 700: '#2b634e', 800: '#264f3f', 900: '#214235', 950: '#10231d' },
        'gb-dark': { 50: '#f5f5f4', 100: '#e7e7e5', 200: '#d2d2cf', 300: '#afafaa', 400: '#85857e', 500: '#6a6a63', 600: '#575752', 700: '#484844', 800: '#3d3d39', 900: '#353532', 950: '#1c1c1b' },
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        'body': ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        'mono': ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        'gb': '6px',
        'gb-lg': '10px',
        'ticket': '4px',
      },
      boxShadow: {
        'gb': '0 2px 8px rgba(60, 20, 20, 0.06), 0 1px 2px rgba(60, 20, 20, 0.04)',
        'gb-lg': '0 8px 30px rgba(60, 20, 20, 0.08), 0 2px 8px rgba(60, 20, 20, 0.04)',
        'gb-xl': '0 16px 48px rgba(60, 20, 20, 0.10), 0 4px 12px rgba(60, 20, 20, 0.06)',
        'ticket': '0 4px 16px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.10)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'curtain-open': 'curtainOpen 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(24px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        curtainOpen: { '0%': { transform: 'scaleX(1)' }, '100%': { transform: 'scaleX(0.15)' } },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseSoft: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
        glow: { '0%': { boxShadow: '0 0 5px rgba(201, 169, 110, 0.3)' }, '100%': { boxShadow: '0 0 20px rgba(201, 169, 110, 0.6)' } },
      },
    },
  },
  plugins: [],
}
