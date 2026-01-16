/** @type {import('lint-staged').Config} */
const config = {
  // TypeScript/JavaScript files
  "*.{js,jsx,ts,tsx}": ["prettier --write"],

  // Styles
  "*.{css,scss}": ["prettier --write"],

  // JSON, Markdown, etc.
  "*.{json,md,mdx,yml,yaml}": ["prettier --write"],
};

export default config;
