/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: 'var(--bg)',
          'bg-secondary': 'var(--bg-secondary)',
          surface: 'var(--surface)',
          'surface-secondary': 'var(--surface-secondary)',
          'surface-tertiary': 'var(--surface-tertiary)',
          text: 'var(--text)',
          'text-muted': 'var(--text-muted)',
          'text-subtle': 'var(--text-subtle)',
          border: 'var(--border)',
          'border-subtle': 'var(--border-subtle)',
          accent: 'var(--accent)',
          'accent-hover': 'var(--accent-hover)',
          'accent-surface': 'var(--accent-surface)',
          'accent-foreground': 'var(--accent-foreground)',
          sage: 'var(--sage)',
          'sage-surface': 'var(--sage-surface)',
          mint: 'var(--sage)',
          'mint-hover': 'var(--sage)',
          'mint-surface': 'var(--sage-surface)',
          'mint-foreground': 'var(--accent-foreground)',
          electric: 'var(--text-muted)',
          'electric-surface': 'var(--surface-tertiary)',
          gold: 'var(--accent)',
          'gold-surface': 'var(--accent-surface)',
          destructive: 'var(--destructive)',
          'destructive-surface': 'var(--destructive-surface)',
          'destructive-foreground': 'var(--destructive-foreground)',
          overlay: 'var(--overlay)',
          ring: 'var(--ring)',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        cinzel: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        section: ['24px', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        body: ['16px', { lineHeight: '1.5' }],
        meta: ['12px', { lineHeight: '1.45', letterSpacing: '0.01em' }],
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      keyframes: {
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        floatSubtle: 'floatSubtle 4.5s ease-in-out infinite',
        fadeIn: 'fadeIn 0.2s ease-out',
        slideUp: 'slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
