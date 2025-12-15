exports.config = {
  runner: 'local',
  framework: 'mocha',
  specs: ['./test/**/*.spec.js'],
  mochaOpts: { timeout: 300000 },
  logLevel: 'info',
  services: ['appium']
}