/**
 * Next.js loads PostCSS config via Node in CommonJS mode unless your project is
 * explicitly ESM. Use `module.exports` so Next can read the top-level `plugins` key.
 */
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
};
