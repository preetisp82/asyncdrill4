const fakeApi=require("./task1");
//Task 2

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

async function executeTasks(tasks){
    const taskPromises={};

    async function runTask(task){
        if(taskPromises[task.id]){
            return taskPromises[task.id];
        }
        taskPromises[task.id] = (async()=>{
            for(const dependencyId of task.dependsOn){
                const dependencyTask =
                tasks.find(
                    t=>t.id===dependencyId
                );
                await runTask(dependencyTask);
            }
            console.log(
                `Task ${task.id} started`
            );
            const result =
            await fakeApi(task);
            console.log(
                `Task ${task.id} completed`
            );
            return result;
        })();
        return taskPromises[task.id];
    }
    const results =
    await Promise.all(
        tasks.map(task=>runTask(task))
    );
    return results;
}

module.exports=executeTasks;
// executeTasks(tasks)
// .then(result=>{
//     console.log(result);
// })
// .catch(error=>{
//     console.log(error.message);
// });