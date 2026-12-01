    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            canvas: '#F8FAFC',
            surface: '#FFFFFF',
            borderSubtle: '#E2E8F0',
            ink: '#0F172A',
            inkMuted: '#64748B',
            accent: '#4F46E5',
            accentHover: '#4338CA',
          },
          boxShadow: {
            subtle: '0 1px 2px 0 rgba(15, 23, 42, 0.03)',
            card: '0 4px 16px -2px rgba(15, 23, 42, 0.05), 0 1px 3px 0 rgba(15, 23, 42, 0.03)',
            modal: '0 20px 40px -12px rgba(15, 23, 42, 0.16)',
          }
        }
      }
    };

