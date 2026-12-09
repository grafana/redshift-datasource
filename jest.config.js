// force timezone to UTC to allow tests to work regardless of local timezone
// generally used by snapshots, but can affect specific tests
process.env.TZ = 'UTC';
const { grafanaESModules, nodeModulesToTransform } = require('./.config/jest/utils');
const baseConfig = require('./.config/jest.config');

const esModules = ['@wojtekmaj/date-utils', 'get-user-locale', 'marked', 'memoize', 'mimic-function', 'react-calendar'];

module.exports = {
  // Jest configuration provided by Grafana scaffolding
  ...baseConfig,
  // Inform Jest to only transform specific node_module packages.
  // d3-interpolate 3.0.2 ships only .mjs. The scaffolded transform matches
  // .js/.ts, so Jest tries to load that file as CommonJS.
  transform: {
    ...baseConfig.transform,
    '^.+\\.mjs$': baseConfig.transform['^.+\\.(t|j)sx?$'],
  },
  transformIgnorePatterns: [
    nodeModulesToTransform([
      ...grafanaESModules,
      '@marcbachmann/cel-js',
      '@react-hookz/web',
      '@ver0/deep-equal',
      ...esModules,
    ]),
  ],
};
