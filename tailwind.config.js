/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#0b0c0e',
          900: '#111317',
          800: '#181b20',
          700: '#22262d',
          600: '#2e333c',
        },
        steel: '#c8ccd2',
        accent: {
          DEFAULT: '#FF6B00',
          soft: '#ff8124',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // ponytail: brushed-steel fake via layered gradients, no image asset needed
        brushed:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, #22262d 0%, #14171b 100%)',
      },
      keyframes: {
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
      },
      animation: {
        sheen: 'sheen 0.9s ease-out',
      },
    },
  },
  plugins: [],
}
