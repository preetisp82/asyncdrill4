const executionLog = [];

function addExecutionLog(task, status, retries, startTime) {
    executionLog.push({
        id: task.id,
        status: status,
        retries: retries,
        duration: Date.now() - startTime
    });
}

function getExecutionLog() {
    return executionLog;
}

function clearExecutionLog() {
    executionLog.length = 0;
}

module.exports = {
    addExecutionLog,
    getExecutionLog,
    clearExecutionLog
};