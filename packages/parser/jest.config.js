module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
    // fast-check 5 only ships ES modules, which Jest cannot require, so ts-jest
    // compiles it. Keep this pattern to fast-check: one that also matched the
    // dist/ of the other packages would hide a build in the wrong module format.
    '[/\\\\]node_modules[/\\\\]fast-check[/\\\\].+\\.js$': [
      'ts-jest',
      { tsconfig: { allowJs: true, isolatedModules: true, module: 'commonjs', target: 'es2022' } },
    ],
  },
  transformIgnorePatterns: ['[/\\\\]node_modules[/\\\\](?!fast-check[/\\\\])'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts',
    '!src/**/__tests__/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'clover'],
};
