import { CONFIG_NAME_PREFIX, prefixes } from '../constants.js';
import { files, warnToError } from '../utils/index.js';
import storybookPlugin from 'eslint-plugin-storybook';
/** @import { ESLint, Linter } from 'eslint' */

/** @type {Record<string, ESLint.Plugin>} */
// eslint-disable-next-line jsdoc/reject-any-type
const plugins = /** @type {any} */ ({ [prefixes.storybook]: storybookPlugin });

/**
 * The `storybook` mixin creates an ESLint config for
 * [eslint-plugin-storybook](https://www.npmjs.com/package/eslint-plugin-storybook) to assist with component development in
 * [Storybook](https://storybook.js.org).
 *
 * Rule Prefixes:
 *
 * - The `eslint-plugin-storybook` rules are prefixed with `storybook`
 * @param {object} options
 * @param {Linter.Config['files']=} options.files Set the files for this config. By default, this applies to all `js/ts` extension variants with `.story.ext` and `.stories.ext`.
 * @param {Linter.Config['files']=} options.mainFiles Set the files for the .storybook/main file config. By default, this applies to all `js/ts` extension variants with `.storybook/main`.
 * @returns {Linter.Config[]}
 */
export function storybook(options = {}) {
  return storybookPlugin.configs['flat/recommended'].map((config, i) => {
    switch (config.name) {
      case 'storybook:recommended:stories-rules':
        return {
          ...config,
          plugins,
          files: options.files ?? [files.stories],
          name: `${CONFIG_NAME_PREFIX}/${storybook.name}/${i}-${config.name}`,
          rules: {
            ...warnToError(/** @type {Partial<Linter.RulesRecord>} */ (config.rules)),
            'storybook/csf-component': 'error',
            'storybook/no-stories-of': 'error',
            'import-x/no-anonymous-default-export': 'off',
          },
        };
      case 'storybook:recommended:main-rules':
        return {
          ...config,
          plugins,
          files: options.mainFiles ?? [files.storybookMain],
          name: `${CONFIG_NAME_PREFIX}/${storybook.name}/${i}-${config.name}`,
        };
      case undefined: {
        throw new Error('Not implemented yet: undefined case');
      }
      default:
        // Known other cases: 'storybook:recommended:setup'
        return {
          ...config,
          plugins,
          files: options.files ?? [files.stories],
          name: `${CONFIG_NAME_PREFIX}/${storybook.name}/${i}-${config.name}`,
        };
    }
  });
}
