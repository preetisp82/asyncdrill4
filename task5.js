const fakeApi=require("./task1");


async function executeTasks(tasks) {
    const progress = {
        running: 0,
        completed: 0,
        failed: 0,
        skipped: 0,
        pending: tasks.length
    };

    function showProgress() {
        console.log("--------------------------");
        console.log(`Running   : ${progress.running}`);
        console.log(`Completed : ${progress.completed}`);
        console.log(`Failed    : ${progress.failed}`);
        console.log(`Skipped   : ${progress.skipped}`);
        console.log(`Pending   : ${progress.pending}`);
        console.log("--------------------------\n");
    }
    const cache = {};
    async function runTask(task) {
        if (cache[task.id]) {
            return cache[task.id];
        }
        cache[task.id] = (async () => {
            for (const dep of task.dependsOn) {
                const dependencyTask = tasks.find(
                    t => t.id === dep
                );
                try {
                    await runTask(dependencyTask);
                } catch (err) {
                    progress.skipped++;
                    progress.pending--;
                    console.log(`Task ${task.id} Skipped`);
                    showProgress();
                    throw err;
                }
            }
            progress.running++;
            progress.pending--;
            console.log(`Starting Task ${task.id}`);
            showProgress();
            try {
                const result = await fakeApi(task);
                progress.running--;
                progress.completed++;
                console.log(`Completed Task ${task.id}`);
                showProgress();
                return result;
            } catch (err) {
                progress.running--;
                progress.failed++;

                console.log(`Task ${task.id} Failed`);
                showProgress();
                throw err;
            }
        })();
        return cache[task.id];
    }
    return Promise.allSettled(
        tasks.map(task => runTask(task))
    );
}
module.exports = executeTasks;
