const fakeApi=require("./task1");

let running=0;
let index=0;

function runTask(tasks){
    if(index>=tasks.length&&running===0){
        return;
    }
    while(running<3&&index<tasks.length){
        const task=tasks[index++];
        running++;
        console.log(`Task ${task.id} Started`);
        fakeApi(task)
        .then(()=>{
            console.log(`Task ${task.id} Completed`);
        })
        .catch(()=>{
            console.log(`Task ${task.id} Failed`);
        })
        .finally(()=>{
            running--;
            runTask(tasks);
        });
    }
}
module.exports=runTask;