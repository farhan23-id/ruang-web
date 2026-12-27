import nextJest from "next/jest.js";
import { Config } from "jest";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

const nextConfig = createJestConfig(config);

export default async function jestConfig() {
  const finalConfig = await nextConfig();

  finalConfig.transformIgnorePatterns = [
    "/node_modules/(?!(next-intl|use-intl|intl-messageformat|@formatjs|icu-minify)/)",
    "^.+\\.module\\.(css|sass|scss)$",
  ];

  return finalConfig;
}
