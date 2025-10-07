module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: { bg: '#111827', card: '#1F2937', text: '#F9FAFB', sub: '#D1D5DB' },
        primary: '#2563EB',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      boxShadow: { soft: '0 8px 24px rgba(37, 99, 235, 0.15)' },
      borderRadius: { xl2: '1rem' }
    }
  },
  plugins: [],
};
