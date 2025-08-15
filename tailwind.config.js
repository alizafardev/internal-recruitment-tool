/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        
        // Interview scheduling color scheme
        'interviewer': {
          DEFAULT: '#3174ad',
          light: '#4a90c3',
          dark: '#2a5f8f',
        },
        'candidate': {
          DEFAULT: '#28a745',
          light: '#34ce57',
          dark: '#1e7e34',
        },
        'overlap': {
          DEFAULT: '#dc3545',
          light: '#e74c3c',
          dark: '#c82333',
        },
        'scheduled': {
          DEFAULT: '#fd7e14',
          light: '#ff8c42',
          dark: '#e8690b',
        },
        'neutral': {
          DEFAULT: '#6c757d',
          light: '#868e96',
          dark: '#495057',
        },
        
        // Blue color scheme
        'blue': {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        
        // UI Colors
        'ui': {
          'bg-light': '#f8f9fa',
          'border-light': '#dee2e6',
          'text-primary': '#333333',
          'text-secondary': '#495057',
          'text-muted': '#6c757d',
          'success': '#28a745',
          'info': '#17a2b8',
          'warning': '#ffc107',
          'danger': '#dc3545',
        }
      },
      
      spacing: {
        // Custom spacing based on project patterns
        '15': '15px',
        '18': '18px',
        '22': '22px',
        '30': '30px',
        '35': '35px',
        '40': '40px',
        '45': '45px',
        '50': '50px',
        '60': '60px',
        '70': '70px',
        '80': '80px',
        '90': '90px',
        '100': '100px',
      },
      
      borderRadius: {
        '4': '4px',
        '5': '5px',
        '8': '8px',
        '10': '10px',
        '12': '12px',
        '15': '15px',
        '20': '20px',
      },
      
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '28px' }],
        'xl': ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
      },
      
      boxShadow: {
        'card': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 8px rgba(0, 0, 0, 0.15)',
        'button': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'button-hover': '0 4px 8px rgba(0, 0, 0, 0.2)',
      },
      
      height: {
        'calendar': '700px',
        'card': '200px',
        'button': '40px',
        'input': '38px',
      },
      
      minHeight: {
        'screen': '100vh',
        'calendar': '600px',
      },
    },
  },
  plugins: [
    // Custom utilities
    function({ addUtilities, theme }) {
      const newUtilities = {
        // Card styles
        '.card': {
          backgroundColor: theme('colors.ui.bg-light'),
          borderRadius: theme('borderRadius.8'),
          border: `1px solid ${theme('colors.ui.border-light')}`,
          padding: theme('spacing.15'),
        },
        '.card-hover': {
          '&:hover': {
            boxShadow: theme('boxShadow.card-hover'),
            transform: 'translateY(-1px)',
            transition: 'all 0.2s ease-in-out',
          },
        },
        
        // Button styles
        '.btn': {
          border: 'none',
          borderRadius: theme('borderRadius.5'),
          padding: '10px 20px',
          cursor: 'pointer',
          fontSize: theme('fontSize.sm'),
          fontWeight: '500',
          transition: 'all 0.2s ease-in-out',
          transform: 'translateZ(0)',
        },
        '.btn-primary': {
          backgroundColor: theme('colors.interviewer.DEFAULT'),
          color: theme('colors.gray.100'),
          '&:hover': {
            backgroundColor: theme('colors.interviewer.dark'),
            color: theme('colors.gray.200'),
            boxShadow: theme('boxShadow.button-hover'),
            transform: 'scale(1.05) translateZ(0)',
          },
          '&:active': {
            transform: 'scale(0.95) translateZ(0)',
          },
          '&:focus': {
            outline: 'none',
            boxShadow: `0 0 0 4px ${theme('colors.interviewer.DEFAULT')}30`,
          },
        },
        '.btn-success': {
          backgroundColor: theme('colors.candidate.DEFAULT'),
          color: 'white',
          '&:hover': {
            backgroundColor: theme('colors.candidate.dark'),
            boxShadow: theme('boxShadow.button-hover'),
          },
        },
        '.btn-danger': {
          backgroundColor: theme('colors.overlap.DEFAULT'),
          color: 'white',
          '&:hover': {
            backgroundColor: theme('colors.overlap.dark'),
            boxShadow: theme('boxShadow.button-hover'),
          },
        },
        '.btn-warning': {
          backgroundColor: theme('colors.scheduled.DEFAULT'),
          color: 'white',
          '&:hover': {
            backgroundColor: theme('colors.scheduled.dark'),
            boxShadow: theme('boxShadow.button-hover'),
          },
        },
        '.btn-blue': {
          backgroundColor: theme('colors.blue.600'),
          color: theme('colors.gray.100'),
          borderRadius: theme('borderRadius.5'),
          padding: '10px 20px',
          cursor: 'pointer',
          fontSize: theme('fontSize.sm'),
          fontWeight: '500',
          transition: 'all 0.2s ease-in-out',
          transform: 'translateZ(0)',
          '&:hover': {
            backgroundColor: theme('colors.blue.700'),
            color: theme('colors.gray.200'),
            boxShadow: theme('boxShadow.button-hover'),
            transform: 'scale(1.05) translateZ(0)',
          },
          '&:active': {
            transform: 'scale(0.95) translateZ(0)',
          },
          '&:focus': {
            outline: 'none',
            boxShadow: `0 0 0 4px ${theme('colors.blue.500')}30`,
          },
        },
        
        // Input styles
        '.input': {
          padding: '8px 12px',
          borderRadius: theme('borderRadius.4'),
          border: `1px solid ${theme('colors.ui.border-light')}`,
          fontSize: theme('fontSize.sm'),
          '&:focus': {
            outline: 'none',
            borderColor: theme('colors.interviewer.DEFAULT'),
            boxShadow: `0 0 0 2px ${theme('colors.interviewer.DEFAULT')}20`,
          },
        },
        
        // Layout utilities
        '.flex-center': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        '.flex-between': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        '.flex-start': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        },
        
        // Text utilities
        '.text-primary': {
          color: theme('colors.ui.text-primary'),
        },
        '.text-secondary': {
          color: theme('colors.ui.text-secondary'),
        },
        '.text-muted': {
          color: theme('colors.ui.text-muted'),
        },
        
        // Calendar event colors
        '.event-interviewer': {
          backgroundColor: theme('colors.interviewer.DEFAULT'),
          borderColor: theme('colors.interviewer.DEFAULT'),
          color: 'white',
          borderRadius: theme('borderRadius.4'),
        },
        '.event-candidate': {
          backgroundColor: theme('colors.candidate.DEFAULT'),
          borderColor: theme('colors.candidate.DEFAULT'),
          color: 'white',
          borderRadius: theme('borderRadius.4'),
        },
        '.event-overlap': {
          backgroundColor: theme('colors.overlap.DEFAULT'),
          borderColor: theme('colors.overlap.DEFAULT'),
          color: 'white',
          borderRadius: theme('borderRadius.4'),
          fontWeight: 'bold',
        },
        '.event-scheduled': {
          backgroundColor: theme('colors.scheduled.DEFAULT'),
          borderColor: theme('colors.scheduled.DEFAULT'),
          color: 'white',
          borderRadius: theme('borderRadius.4'),
          fontWeight: 'bold',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}
