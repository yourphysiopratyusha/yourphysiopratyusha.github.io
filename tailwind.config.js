// Home page: Tailwind utilities only, without the base reset.
module.exports = {
    content: ['./index.html', './script.js'],
    corePlugins: { preflight: false },
    theme: {
        extend: {
            colors: {
                gray: { 100: '#f1f3ec', 200: '#dfe5d9', 300: '#c3cdbf', 400: '#d3e0d4', 500: '#5a6b5f', 600: '#4a5a4f', 700: '#33443a', 800: '#1f3328', 900: '#15231b' },
                primary: '#2e4a3b',
                accent: '#9a5238',
                mint: '#fbf8ef', // warm white
                'mint-light': '#e8eee4', // blush
                'mint-dark': '#dfe5d9', // blush dark
            },
            fontFamily: {
                sans: ['Figtree', 'sans-serif'],
                bellefair: ['DM Serif Display', 'serif'],
            },
        },
    },
};
