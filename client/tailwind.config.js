export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.12)',
      },
      backgroundImage: {
        glass: 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.16), transparent 28%), radial-gradient(circle at bottom right, rgba(139, 92, 246, 0.12), transparent 32%)',
      },
    },
  },
  plugins: [],
};
