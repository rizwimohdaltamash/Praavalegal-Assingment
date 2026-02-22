/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#4F6EF7',
          orange: '#E8943A',
          dark: '#2B2D42',
          purple: '#B4BCEF',
          lightbg: '#EEF0FB',
        },
      },
      animation: {
        float1: 'float1 6s ease-in-out infinite',
        float2: 'float2 8s ease-in-out infinite',
        float3: 'float3 7s ease-in-out infinite',
        float4: 'float4 9s ease-in-out infinite',
        float5: 'float5 5.5s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.8s ease-out forwards',
        fadeInRight: 'fadeInRight 1s ease-out forwards',
        blob: 'blob 10s ease-in-out infinite',
      },
      keyframes: {
        float1: {
          '0%, 100%': { transform: 'rotate(-6deg) translateY(0px)' },
          '50%': { transform: 'rotate(-6deg) translateY(-12px)' },
        },
        float2: {
          '0%, 100%': { transform: 'rotate(8deg) translateY(0px)' },
          '50%': { transform: 'rotate(8deg) translateY(-16px)' },
        },
        float3: {
          '0%, 100%': { transform: 'rotate(-4deg) translateY(0px)' },
          '50%': { transform: 'rotate(-4deg) translateY(-10px)' },
        },
        float4: {
          '0%, 100%': { transform: 'rotate(5deg) translateY(0px)' },
          '50%': { transform: 'rotate(5deg) translateY(-14px)' },
        },
        float5: {
          '0%, 100%': { transform: 'rotate(-3deg) translateY(0px)' },
          '50%': { transform: 'rotate(-3deg) translateY(-8px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '60% 40% 70% 30% / 50% 60% 40% 60%' },
          '50%': { borderRadius: '40% 60% 30% 70% / 60% 40% 60% 40%' },
        },
      },
    },
  },
  plugins: [],
}
