import { defaults } from "jest-config"

export default {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  transformIgnorePatterns: [
    "/node_modules/(?!@paralleldrive/cuid2)/", // <-- transform ESM module
  ],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1", // fix .js imports in ESM
  },
  globals: {
    "ts-jest": {
      useESM: true,
    },
  },
}
