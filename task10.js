// task10.js


function generateSummary(executionLog) {


    const totalTasks = executionLog.length;


    const succeeded = executionLog.filter(
        task => task.status === "success"
    ).length;


    const failed = executionLog.filter(
        task => task.status === "failed"
    ).length;


    const skipped = executionLog.filter(
        task => task.status === "skipped"
    ).length;



    const totalTime = executionLog.reduce(
        (sum, task) => sum + task.duration,
        0
    );


    const averageTime = 
        totalTasks === 0 
        ? 0 
        : Math.round(totalTime / totalTasks);



    console.log("======================");

    console.log(`Total Tasks : ${totalTasks}`);

    console.log(`Succeeded : ${succeeded}`);

    console.log(`Failed : ${failed}`);

    console.log(`Skipped : ${skipped}`);

    console.log(
        `Average Execution Time : ${averageTime} ms`
    );

    console.log("======================");

}


module.exports = generateSummary;