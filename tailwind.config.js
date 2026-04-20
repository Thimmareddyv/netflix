/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'netflix-red': '#e50914',
                'netflix-black': '#141414',
                'netflix-gray': '#8c8c8c', // Light gray for text
                'netflix-dark-gray': '#333333', // Darker gray for input backgrounds
            },
            fontFamily: {
                sans: ['Helvetica', 'Arial', 'sans-serif'],
            },
            backgroundImage: {
                'hero-pattern': "url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')",
            }
        },
    },
    plugins: [],
}
