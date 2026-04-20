import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import unusedImports from 'eslint-plugin-unused-imports';

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite,
		],
		plugins: {
			'simple-import-sort': simpleImportSort,
			'unused-imports': unusedImports,
		},
		rules: {
			'simple-import-sort/imports': [
				'warn',
				{
					groups: [
						// 1️⃣ React & react-router
						[
							'^react$',
							'^react-dom$',
							'^react/',
							'^react-dom/',
							'^react-router',
							'^react-router-dom',
						],

						// 2️⃣ External packages
						['^@?\\w'],

						// 3️⃣ Local imports
						[
							'^(@|components|constants|utils|hooks|pages)(/.*|$)',
							'^\\.\\.(?!/?$)',
							'^\\.\\./?$',
							'^\\.(?!/?$)',
							'^\\./?$',
						],

						// 4️⃣ Styles
						['^.+\\.css$', '^.+\\.scss$', '^.+\\.sass$'],
					],
				},
			],
			'simple-import-sort/exports': 'warn',
			'unused-imports/no-unused-imports': 'warn',
		},
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
	},
]);

// import js from '@eslint/js';
// import reactHooks from 'eslint-plugin-react-hooks';
// import reactRefresh from 'eslint-plugin-react-refresh';
// import { defineConfig, globalIgnores } from 'eslint/config';
// import globals from 'globals';
// import tseslint from 'typescript-eslint';

// export default defineConfig([
// 	globalIgnores(['dist']),
// 	{
// 		files: ['**/*.{ts,tsx}'],
// 		extends: [
// 			js.configs.recommended,
// 			tseslint.configs.recommended,
// 			reactHooks.configs.flat.recommended,
// 			reactRefresh.configs.vite,
// 		],
// 		languageOptions: {
// 			ecmaVersion: 2020,
// 			globals: globals.browser,
// 		},
// 	},
// ]);
