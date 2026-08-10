tailwind.config = {
  theme: {
    extend: {
      colors: {
        deep:       '#00502A',
        'deep-dark': '#023B1F',
        medium:     '#1D6B45',
        scarlet:    '#C1272D',
        'scarlet-dark': '#A81F25',
        mint:       '#8FD0A9',
        mist:       '#D6E6DC',
        ink:        '#14201A',
        paper:      '#FFFFFF',
        surface:    '#F7FAF8',
        surface2:   '#EEF3F0',
        tint:       '#E9F0EB',
        hair:       '#E2E8E4',
        muted:      '#5D6F65',
      },
      fontFamily: {
        serif: ['Spectral', 'ui-serif', 'Georgia', 'serif'],
        sans:  ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        lg: '16px',
      },
      boxShadow: {
        'soft-sm': '0 1px 2px rgba(20,32,26,0.06), 0 1px 1px rgba(0,80,42,0.05)',
        'soft':    '0 6px 20px -6px rgba(0,80,42,0.18), 0 3px 8px -3px rgba(20,32,26,0.08)',
        'soft-lg': '0 24px 48px -16px rgba(0,80,42,0.28), 0 10px 20px -10px rgba(20,32,26,0.14)',
        'scarlet': '0 10px 26px -8px rgba(193,39,45,0.45)',
        'card-hover': '0 14px 30px -18px rgba(0,80,42,.35)',
      },
      maxWidth: {
        site: '1120px',
      },
    }
  }
}
