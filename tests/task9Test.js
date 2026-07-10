const {
    addExecutionLog,
    getExecutionLog,
    clearExecutionLog
} = require("../task9.js");


const tasks = [
    { id: 1, type: "user", delay: 1200, dependsOn: [] },
    { id: 2, type: "posts", delay: 3000, dependsOn: [1] },
    { id: 3, type: "comments", delay: 2000, dependsOn: [2] },
    { id: 4, type: "albums", delay: 1500, dependsOn: [1] },
    { id: 5, type: "photos", delay: 3500, dependsOn: [4] },
    { id: 6, type: "todos", delay: 800, dependsOn: [] },
    { id: 7, type: "settings", delay: 500, dependsOn: [1] },
    { id: 8, type: "notifications", delay: 2500, dependsOn: [7] }
];


async function runTask(task) {

    const startTime = Date.now();

    try {

        await new Promise(resolve => {
            setTimeout(resolve, task.delay);
        });


        const failed = Math.random() < 0.3;


        if (failed) {
            throw new Error("Network Error");
        }


        addExecutionLog(
            task,
            "success",
            0,
            startTime
        );

    } 
    catch(error) {

        addExecutionLog(
            task,
            "failed",
            3,
            startTime
        );

    }

}



async function run() {

    clearExecutionLog();


    for (const task of tasks) {
        await runTask(task);
    }


    return getExecutionLog();

}


    run().then(log => {

        console.log("======================");
        console.log("Execution Log");
        console.log("======================");

        console.log(log);

    });



module.exports = run;