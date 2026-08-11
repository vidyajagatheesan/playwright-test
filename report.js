const reporter = require('cucumber-html-reporter');

const optiona ={
    theme: 'bootstrap',
    jsonFile: './reports/cucumber-report.json',
    output: './reports/cucumber-report.html',
    reportSuiteAsScenarios: true,
    launchReport: true,

    metadata:{
        "App Version": "1.0",
        "Test Environment": "QA",
        "Browser": "Chrome",
        "Platform": "Windows 11",
        "Executed": "Local"
    }
}