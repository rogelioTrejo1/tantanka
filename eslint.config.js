// eslint.config.js
import tseslint from "typescript-eslint";
import js from "@eslint/js";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.base.json",
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    rules: {
      // Semistandard-style rules
      semi: ["error", "always"],
      quotes: ["error", "double"],
      indent: ["error", 2],
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "no-unused-vars": "off",
      "no-console": "off",
      "comma-dangle": ["error", "never"],
      curly: ["error", "multi-line"],
      "keyword-spacing": ["error"],
      "space-before-function-paren": ["error", "never"],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          "argsIgnorePattern": "^_",
          "varsIgnorePattern": "^_",
          "caughtErrorsIgnorePattern": "^_",
          "ignoreRestSiblings": true
        }
      ]
    }
  },
  {
    ignores: ["dist/**", "node_modules/**"]
  }
];