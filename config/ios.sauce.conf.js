const base = require('../wdio.conf').config;

exports.config = {
  ...base,
  user: process.env.SAUCE_USERNAME,
  key: process.env.SAUCE_ACCESS_KEY,
  hostname: 'ondemand.us-west-1.saucelabs.com',
  port: 443,
  protocol: 'https',
  capabilities: [{
    platformName: 'iOS',
    automationName: 'XCUITest',
    deviceName: 'iPhone 14',
    platformVersion: '17',
    app: 'storage:filename=LojaEBAC.ipa'
  }]
};