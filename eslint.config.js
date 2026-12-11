import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  ignores: [
    'vendor/**',
    '.agents/**'
  ]
}, {
  rules: {
    'style/comma-dangle': ['error', 'never'],
    'vue/comma-dangle': ['error', 'never']
  }
})
