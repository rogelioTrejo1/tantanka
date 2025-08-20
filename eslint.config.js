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
      "no-unused-vars": "warn",
      "no-console": "off",
      "comma-dangle": ["error", "never"],
      curly: ["error", "multi-line"],
      "keyword-spacing": ["error"],
      "space-before-function-paren": ["error", "never"]
    }
  },
  {
    ignores: ["dist/**", "node_modules/**"]
  }
];