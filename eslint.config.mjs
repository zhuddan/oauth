import antfu from '@antfu/eslint-config'
import pluginNext from '@next/eslint-plugin-next'
// import tailwindcss from 'eslint-plugin-tailwindcss' // ??

export default antfu(
  {
    react: true,
    typescript: true,
  },
  // tailwindcss.configs['flat/recommended'],
  {
    plugins: {
      '@next/next': pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals']?.rules,
      // ...tailwindcss.configs.recommended.rules,
      'node/prefer-global/process': 'off',
      // 'tailwindcss/no-custom-classname': 'off',
      'react-refresh/only-export-components': 'off',
    },
  },
)
