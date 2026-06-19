/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      colors: {
        base: {
          950: '#06070b',
          900: '#0b0e14',
          800: '#11141d',
          700: '#181c28'
        },
        violet: {
          500: '#7c3aed',
          400: '#9461f7'
        },
        cyan: {
          400: '#22d3ee',
          300: '#67e8f9'
        },
        slate: {
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b'
        }
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(124, 58, 237, 0.45)',
        glowCyan: '0 0 40px -10px rgba(34, 211, 238, 0.45)'
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #7c3aed 0%, #22d3ee 100%)',
        'grad-radial': 'radial-gradient(circle at 50% 0%, rgba(124,58,237,0.25), transparent 60%)'
      },
      animation: {
        scan: 'scan 3s linear infinite',
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulseSlow 4s ease-in-out infinite'
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseSlow: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 0.8 }
        }
      }
    }
  },
  plugins: []
}
