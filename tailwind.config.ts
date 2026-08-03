import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#050816", panel: "#111827", cyan: "#00E5FF", violet: "#6C63FF", mint: "#14F195" }, fontFamily: { display: ["var(--font-space)", "sans-serif"], body: ["var(--font-inter)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] } } }, plugins: [] };
export default config;
