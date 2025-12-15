const base = require('../wdio.conf').config;
exports.config = {
  ...base,
  capabilities: [{
    platformName: 'iOS',
    automationName: 'XCUITest',
    deviceName: 'iPhone 14',
    platformVersion: '17.0',
    app: '/path/LojaEBAC-sim.app',
    noReset: false
  }]
};