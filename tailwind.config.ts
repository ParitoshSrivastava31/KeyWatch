import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#FAF9F5',
          subtle: '#F4F2EB',
          muted: '#EFECE3',
        },
        ink: {
          DEFAULT: '#181816',
          secondary: '#4A4841',
          muted: '#7A766D',
          faint: '#A6A297',
        },
        border: {
          subtle: '#ECE9E0',
          DEFAULT: '#E2DEC5',
          strong: '#CFCAB7',
        },
        copper: {
          50: '#FDF7F2',
          100: '#FAEDE1',
          200: '#F5D7C0',
          300: '#EEB794',
          400: '#E48F60',
          500: '#D96B27', // Signature tactile copper/terracotta
          600: '#C15219',
          700: '#9E3C14',
          800: '#7E3014',
          900: '#672A14',
        },
        forest: {
          50: '#F2F7F4',
          100: '#E2EEE7',
          200: '#C6DDD0',
          500: '#2E6349', // Anodized dark sage/forest
          600: '#234F3A',
          700: '#1C3E2E',
          800: '#163124',
          900: '#12261C',
        },
        brass: {
          50: '#FDFBF2',
          100: '#FAF4DC',
          500: '#B88628',
          700: '#855E16',
        },
      },
      boxShadow: {
        'tactile': '0 1px 3px rgba(24, 24, 22, 0.04), 0 6px 16px rgba(24, 24, 22, 0.03)',
        'tactile-hover': '0 2px 6px rgba(24, 24, 22, 0.06), 0 14px 28px rgba(24, 24, 22, 0.06)',
        'keycap': '0 3px 0 #DCD7C9, 0 6px 16px rgba(24, 24, 22, 0.05)',
        'copper-glow': '0 0 35px -8px rgba(217, 107, 39, 0.22)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
