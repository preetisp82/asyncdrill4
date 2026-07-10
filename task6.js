const cache = new Map();

function fakeApi(task) {

    // Check cache
    if (cache.has(task.type)) {
        console.log(`Returning Cached Promise for "${task.type}"`);
        return cache.get(task.type);
    }

    console.log(`Making API Call for "${task.type}"`);

    const promise = new Promise((resolve, reject) => {

        setTimeout(() => {

            const fail = Math.random() < 0.3;

            if (fail) {
                cache.delete(task.type); // remove failed promise
                reject(new Error("Network Error"));
            } else {

                resolve({
                    success: true,
                    taskId: task.id,
                    type: task.type
                });

            }

        }, task.delay);

    });

    // Store Promise immediately
    cache.set(task.type, promise);

    return promise;
}

module.exports = fakeApi;