// jekyll-postcss doesn't pass a source path to PostCSS, but Tailwind needs one to
// resolve its imports and @source paths. They're relative to assets/css.
const setSourcePath = {
  postcssPlugin: 'set-source-path',
  Once(_root, { result }) {
    result.opts.from = 'assets/css/tailwind.css'
  },
}

module.exports = {
  plugins: [
    setSourcePath,
    require('@tailwindcss/postcss'),
  ]
}
