import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  ignores: [
    'vendor/**',
    '.agents/**',
    'orca/themes/**'
  ]
}, {
  rules: {
    'style/comma-dangle': ['error', 'never'],
    'vue/comma-dangle': ['error', 'never']
  }
})
