/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: ["class"],
    theme: {
        extend: {
            colors: {
                "primary": "#00BFFF",
                "background-light": "#F8F9FA",
                "background-dark": "#1E2632",
                "text-headline": "#EAEAEA",
                "text-body": "#B0B0B0",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"],
                "body": ["Roboto", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
        screens: {
            ...defaultTheme.screens,
        },
    },
    plugins: [],
}