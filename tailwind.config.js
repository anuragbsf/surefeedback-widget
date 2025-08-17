/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: "ph-",
  content: [
    "./resources/js/src/**/*.{js,ts,vue}",
    "./resources/views/**/*.blade.php",
    "./public/**/*.html",
  ],
  safelist: [
    /ph-util-.*$/,
    /ph-util-loading-.*$/,
    /-enter-active$/,
    /-leave-active$/,
    /-enter$/,
    /-leave-to$/,
    /el-loading.*$/,
    /circular$/,
    'html',
  ],
  theme: {
    fontSize: {
      xs: "10px",
      sm: "11px",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "4rem",
    },
    extend: {
      colors: {
        "modal-transparent": "#1c202780",
        primary: "var(--ph-accent-color, #4353ff)",
        "primary-100": "var(--ph-accent-color-10,#4353ff1A)",
        "dark-gray": {
          "50": "#F9FAFB",
          "100": "#F4F5F7",
          "200": "#E5E7EB",
          "300": "#D2D6DC",
          "400": "#9FA6B2",
          "500": "#6B7280",
          "600": "#4F5764",
          "700": "#2E343E",
          "800": "#1D2127",
          "900": "#15181C",
        },
      },
      width: {
        "7": "1.75rem",
      },
      height: {
        "7": "1.75rem",
      },
      flex: {
        "100": "1 1 100%",
      },
      boxShadow: {
        DEFAULT: "0 0 0 1px rgba(35, 40, 45, 0.12), 0 0 3px rgba(0, 0, 0, 0.2)",
        md: "0 0 10px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, .1), 0 4px 6px -2px rgba(0, 0, 0, .05)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, .1), 0 10px 10px -5px rgba(0, 0, 0, .04)",
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, .25)",
      },
    },
  },
  plugins: [],
};
