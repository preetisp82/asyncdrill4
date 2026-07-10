function fakeApi(task) {

    const apiPromise = new Promise((resolve, reject) => {

        setTimeout(() => {

            const fail = Math.random() < 0.3;

            if (fail) {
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

    const timeoutPromise = new Promise((_, reject) => {

        setTimeout(() => {

            reject(new Error("Request Timeout"));

        }, 2500);

    });

    // Whichever finishes first wins
    return Promise.race([
        apiPromise,
        timeoutPromise
    ]);
}

module.exports = fakeApi;