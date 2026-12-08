import eslintReactPlugin from '@eslint-react/eslint-plugin';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import globals from 'globals';
import { fixupPluginRules } from '@eslint/compat';
import { files, warnToError } from '../utils/index.js';
import { CONFIG_NAME_PREFIX, prefixes } from '../constants.js';
/** @import { Linter } from 'eslint' */

const recommended = eslintReactPlugin.configs.recommended;

/**
 * The `react` mixin creates an ESLint config for [@eslint-react/eslint-plugin](https://www.npmjs.com/package/@eslint-react/eslint-plugin)
 * and [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) to assist with
 * [React](https://react.dev) application development.
 *
 * > [!NOTE]
 * >
 * > `@eslint-react/eslint-plugin` re-implements the `eslint-plugin-react-hooks` rules. Those duplicates are disabled
 * > here so `eslint-plugin-react-hooks` (the official React plugin) remains the single source for the hooks rules.
 *
 * Rule Prefixes:
 *
 * - The `@eslint-react/eslint-plugin` rules are prefixed with `@eslint-react`
 * - The `eslint-plugin-react-hooks` rules are prefixed with `react-hooks`
 * @param {object} options
 * @param {Linter.Config['files']=} options.files Set the files for this config. By default, this applies to all js/ts variant file extensions.
 * @returns {Linter.Config}
 */
export function react(options = {}) {
  return {
    name: `${CONFIG_NAME_PREFIX}/${react.name}`,
    files: options.files ?? [files.jsTs],
    languageOptions: {
      ...recommended.languageOptions,
      globals: globals.browser,
    },
    settings: recommended.settings,
    plugins: {
      [prefixes.react]: eslintReactPlugin,
      // Use fixupPluginRules for ESLint v9 support until the plugin is updated
      [prefixes.reactHooks]: fixupPluginRules(reactHooksPlugin),
    },
    rules: {
      ...warnToError(recommended.rules),
      ...warnToError(reactHooksPlugin.configs.recommended.rules),

      // Disable the rules that duplicate the eslint-plugin-react-hooks rules
      '@eslint-react/error-boundaries': 'off',
      '@eslint-react/exhaustive-deps': 'off',
      '@eslint-react/globals': 'off',
      '@eslint-react/immutability': 'off',
      '@eslint-react/purity': 'off',
      '@eslint-react/refs': 'off',
      '@eslint-react/rules-of-hooks': 'off',
      '@eslint-react/set-state-in-effect': 'off',
      '@eslint-react/set-state-in-render': 'off',
      '@eslint-react/static-components': 'off',
      '@eslint-react/unsupported-syntax': 'off',
      '@eslint-react/use-memo': 'off',

      '@eslint-react/dom-no-missing-button-type': 'error',
      '@eslint-react/dom-no-unknown-property': 'error',
      '@eslint-react/dom-no-unsafe-target-blank': 'error',
      '@eslint-react/jsx-no-useless-fragment': ['error', { allowExpressions: false }],
      '@eslint-react/no-missing-component-display-name': 'error',
    },
  };
}
