import typography from "@tailwindcss/typography";

const config = {
    content: [
        "./src/_components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    plugins: [typography],
};

export default config;
