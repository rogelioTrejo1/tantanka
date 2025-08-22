import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/test"], // ✅ solo el directorio
  moduleFileExtensions: ["ts", "js", "json"],
  testMatch: ["**/*.test.ts"], // ✅ aquí defines el patrón
  clearMocks: true,
  verbose: true
};

export default config;
