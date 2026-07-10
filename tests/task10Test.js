const runTask9 = require("./task9Test.js");

const generateSummary = require("../task10.js");


async function run() {

    const executionLog = await runTask9();

    generateSummary(executionLog);

}


run();