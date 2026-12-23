export default {
  build: {
    lib: {
      entry: ['./index.js', './src/core.js'],
      formats: ['es'],
    },
    rolldownOptions: {
      output: {
        minify: true,
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
      },
    },
  },
}
