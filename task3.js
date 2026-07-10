const fakeApi=require("./task1");

const tasks=[
  {id:1,type:"user",delay:1200,dependsOn:[]},
  {id:2,type:"posts",delay:3000,dependsOn:[1]},
  {id:3,type:"comments",delay:2000,dependsOn:[2]},
  {id:4,type:"albums",delay:1500,dependsOn:[1]},
  {id:5,type:"photos",delay:3500,dependsOn:[4]},
  {id:6,type:"todos",delay:800,dependsOn:[]},
  {id:7,type:"settings",delay:500,dependsOn:[1]},
  {id:8,type:"notifications",delay:2500,dependsOn:[7]}
];

function wait(ms){
    return new Promise(resolve=>setTimeout(resolve,ms));
}

async function executeWithRetry(task){
    const retryIntervals=[500,1000,2000];
    let retries=0;
    while(true){
        try{
            const result=await fakeApi(task);
            console.log(`Task ${task.id} Success`);
            return result;
        }
        catch(error){
            console.log(`Task ${task.id} Failed Attempt ${retries+1}`);
            if(retries===3){
                console.log(`Task ${task.id} Marked as Failed`);
                throw new Error("Failed");
            }
            console.log(`Retrying Task ${task.id} after ${retryIntervals[retries]}ms`);
            await wait(retryIntervals[retries]);
            retries++;
        }
    }
}

async function testRetry(){
    for(const task of tasks){
        try{
            const result=await executeWithRetry(task);
            console.log(result);
        }
        catch(error){
            console.log(`Task ${task.id} Final Status: Failed`);
        }
    }
}

testRetry();