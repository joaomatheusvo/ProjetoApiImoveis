import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-plugin-prettier";

export default [
  {
    files: ["**/*.{js,mjs,cjs}"],

    languageOptions: {
      ecmaVersion: 2018,
      sourceType: "module",
      globals: {
        ...globals.node,
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
      },
    },

    plugins: {
      prettier,
    },

    rules: {
      ...js.configs.recommended.rules,

      "class-methods-use-this": "off",
      "no-param-reassign": "off",
      camelcase: "off",
      "no-underscore-dangle": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "next" }],

      "prettier/prettier": "error",
    },
  },
];
