/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: {
                    DEFAULT: 'var(--primary)',
                    hover: 'var(--primary-hover)',
                    foreground: 'var(--primary-foreground)',
                    glow: 'var(--primary-glow)',
                    subtle: 'var(--primary-subtle)',
                },
                destructive: {
                    DEFAULT: 'var(--destructive)',
                    foreground: 'var(--destructive-foreground)',
                    subtle: 'var(--destructive-subtle)',
                },
                success: 'var(--success)',
                warning: 'var(--warning)',
                background: 'var(--background)',
                surface: {
                    DEFAULT: 'var(--surface)',
                    hover: 'var(--surface-hover)',
                    elevated: 'var(--surface-elevated)',
                },
                sidebar: {
                    bg: 'var(--sidebar-bg)',
                    hover: 'var(--sidebar-item-hover)',
                    active: 'var(--sidebar-item-active)',
                },
                border: {
                    DEFAULT: 'var(--border)',
                    strong: 'var(--border-strong)',
                },
                foreground: {
                    DEFAULT: 'var(--foreground)',
                    muted: 'var(--foreground-muted)',
                    subtle: 'var(--foreground-subtle)',
                },
                accent: {
                    emerald: 'var(--accent-emerald)',
                    amber: 'var(--accent-amber)',
                    rose: 'var(--accent-rose)',
                    sky: 'var(--accent-sky)',
                },
            },
            borderRadius: {
                sm: 'var(--radius-sm)',
                md: 'var(--radius-md)',
                lg: 'var(--radius-lg)',
                xl: 'var(--radius-xl)',
                '2xl': 'var(--radius-2xl)',
            },
            boxShadow: {
                sm: 'var(--shadow-sm)',
                DEFAULT: 'var(--shadow)',
                md: 'var(--shadow-md)',
                lg: 'var(--shadow-lg)',
                primary: 'var(--shadow-primary)',
                emerald: 'var(--shadow-emerald)',
            },
            transitionDuration: {
                fast: '150ms',
                base: '250ms',
                slow: '400ms',
            },
        },
    },
    plugins: [],
}
