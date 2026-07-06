import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';  // اضافه برای React best practices
import imports from 'eslint-plugin-import';  // محبوب برای import sorting

export default tseslint.config(  // استفاده از tseslint.config برای flat
  { ignores: ['dist', 'node_modules'] },  // global ignores
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,  // شامل recommendedTypeChecking اگر بخوای strict
      react.configs.recommended,
      react.configs['jsx-runtime'],  // برای React 17+ بدون import React
      reactHooks.configs.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2022,  // آپدیت به آخرین
      globals: globals.browser,
      parserOptions: {
        project: './tsconfig.json',  // برای type-checking پیشرفته
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      import: imports,
    },
    rules: {

      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],  // ignore _vars
      '@typescript-eslint/no-explicit-any': 'warn',  
      '@typescript-eslint/consistent-type-imports': 'warn',  
      
      // React Hooks
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      
      // Import sorting 
      'import/order': 'warn',
      'import/no-unresolved': 'error',
      
     
      'no-console': 'warn',  
      'eqeqeq': 'error',  
    },
    settings: {
      react: { version: 'detect' }, 
      'import/resolver': { typescript: true },  
    },
  },
  {
    files: ['**/*.js'],  
    ...tseslint.configs.disableTypeChecked, 
  }
);