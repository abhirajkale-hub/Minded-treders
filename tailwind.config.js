/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                bounce: {
                    "0%, 100%": {
                        transform: "translateY(-25%)",
                        animationTimingFunction: "cubic-bezier(0.8,0,1,1)",
                    },
                    "50%": {
                        transform: "none",
                        animationTimingFunction: "cubic-bezier(0,0,0.2,1)",
                    },
                },
                "slide-up": {
                    "0%": {
                        transform: "translateY(100px)",
                        opacity: "0",
                    },
                    "100%": {
                        transform: "translateY(0)",
                        opacity: "1",
                    },
                },
                "scale-bounce": {
                    "0%": {
                        transform: "scale(0.8)",
                        opacity: "0",
                    },
                    "50%": {
                        transform: "scale(1.05)",
                        opacity: "0.8",
                    },
                    "100%": {
                        transform: "scale(1)",
                        opacity: "1",
                    },
                },
                "rainbow-shift": {
                    "0%, 100%": {
                        backgroundPosition: "0% 50%",
                    },
                    "50%": {
                        backgroundPosition: "100% 50%",
                    },
                },
                typewriter: {
                    "0%": {
                        width: "0",
                    },
                    "100%": {
                        width: "100%",
                    },
                },
                blink: {
                    "0%, 100%": {
                        borderColor: "transparent",
                    },
                    "50%": {
                        borderColor: "hsl(var(--primary))",
                    },
                },
                glitch: {
                    "0%, 100%": {
                        transform: "translate(0)",
                    },
                    "20%": {
                        transform: "translate(-2px, 2px)",
                    },
                    "40%": {
                        transform: "translate(-2px, -2px)",
                    },
                    "60%": {
                        transform: "translate(2px, 2px)",
                    },
                    "80%": {
                        transform: "translate(2px, -2px)",
                    },
                },
                "glitch-1": {
                    "0%, 100%": {
                        transform: "translate(0)",
                    },
                    "10%": {
                        transform: "translate(-2px, -2px)",
                    },
                    "20%": {
                        transform: "translate(2px, 2px)",
                    },
                    "30%": {
                        transform: "translate(-2px, 2px)",
                    },
                    "40%": {
                        transform: "translate(2px, -2px)",
                    },
                    "50%": {
                        transform: "translate(-2px, -2px)",
                    },
                    "60%": {
                        transform: "translate(2px, 2px)",
                    },
                    "70%": {
                        transform: "translate(-2px, 2px)",
                    },
                    "80%": {
                        transform: "translate(2px, -2px)",
                    },
                },
                "glitch-2": {
                    "0%, 100%": {
                        transform: "translate(0)",
                    },
                    "10%": {
                        transform: "translate(2px, 2px)",
                    },
                    "20%": {
                        transform: "translate(-2px, -2px)",
                    },
                    "30%": {
                        transform: "translate(2px, -2px)",
                    },
                    "40%": {
                        transform: "translate(-2px, 2px)",
                    },
                    "50%": {
                        transform: "translate(2px, 2px)",
                    },
                    "60%": {
                        transform: "translate(-2px, -2px)",
                    },
                    "70%": {
                        transform: "translate(2px, -2px)",
                    },
                    "80%": {
                        transform: "translate(-2px, 2px)",
                    },
                },
                float: {
                    "0%, 100%": {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: "0.7",
                    },
                    "50%": {
                        transform: "translateY(-20px) rotate(180deg)",
                        opacity: "1",
                    },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                bounce: "bounce 1s infinite",
                "slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                "scale-bounce": "scale-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "rainbow-shift": "rainbow-shift 3s ease-in-out infinite",
                typewriter: "typewriter 3s steps(40) 1s 1 normal both, blink 1s steps(2) infinite",
                glitch: "glitch 2s infinite",
                "glitch-1": "glitch-1 0.5s infinite",
                "glitch-2": "glitch-2 0.5s infinite",
                float: "float 6s ease-in-out infinite",
            },
        },
    },
    plugins: [],
}
