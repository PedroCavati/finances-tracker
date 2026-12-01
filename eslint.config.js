const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintConfigPrettier = require("eslint-config-prettier");

module.exports = defineConfig([
  expoConfig,
  eslintConfigPrettier, // Sempre por último para sobrescrever regras de formatação
  {
    ignores: ["dist/*"],
  },
]);
