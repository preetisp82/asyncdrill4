const fakeApi = require("./task1.js");

async function executeTasks(tasks) {
    const taskCache = {};
    const failedTasks = new Set();

    async function runTask(task) {
        if (taskCache[task.id]) {
            return taskCache[task.id];
        }

        taskCache[task.id] = (async () => {

            for (const depId of task.dependsOn) {
                const dependencyTask = tasks.find(
                    t => t.id === depId
                );
                try {
                    await runTask(dependencyTask);
                } catch (err) {
                    console.log(`Task ${task.id} Skipped`);
                    throw new Error("Skipped");
                }
            }

            console.log(`Starting Task ${task.id}`);
            try {
                const result = await fakeApi(task);
                console.log(`Completed Task ${task.id}`);
                return result;
            } catch (err) {
                failedTasks.add(task.id);
                console.log(`Task ${task.id} Failed`);
                throw err;
            }
        })();
        return taskCache[task.id];
    }
    return Promise.allSettled(
        tasks.map(task => runTask(task))
    );
}
module.exports = executeTasks;