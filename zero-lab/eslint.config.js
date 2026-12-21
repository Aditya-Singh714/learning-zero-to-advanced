import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
    },
  },
  { ignores: ["messy.js", "minimal-functions.js", "minimal-destructure.js"] },
];
