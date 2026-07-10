# Async Task Processing Engine

## Overview

This project implements a Mini Task Processing Engine using Vanilla JavaScript.

The engine simulates multiple asynchronous API requests and handles task execution with dependencies, retries, concurrency control, caching, timeout handling, execution logging, and final summary generation.

No external libraries are used.

---

## Features Implemented

### 1. Fake API Simulation
- Simulates asynchronous API calls using Promises.
- Uses task delay to mimic network requests.
- Randomly fails requests to simulate network errors.

### 2. Task Dependency Handling
- A task starts only after all its dependencies complete successfully.
- Independent tasks can execute in parallel.




### 3. Retry Mechanism
- Failed tasks are retried automatically.
- Retry delays are applied between attempts.
- Tasks are marked as failed after maximum retries.

### 4. Concurrency Control
- Limits the number of running tasks at a time.
- New tasks start when previous tasks complete.

### 5. Progress Tracking
Tracks current execution state:

- Running tasks
- Completed tasks
- Failed tasks
- Skipped tasks
- Pending tasks

### 6. Promise Cache
- Stores pending API Promises.
- Prevents duplicate API requests for the same task type.

### 7. Timeout Handling
- Uses `Promise.race()` to limit task execution time.
- Tasks exceeding the timeout are treated as failed.

### 8. Dependency Failure Handling
- If a dependency fails, dependent tasks are skipped.
- Skipped tasks are not executed.

### 9. Execution Logging
Maintains execution history containing:

```javascript
{
    id: 1,
    status: "success",
    retries: 0,
    duration: 1200
}
```

The log stores:
- Task ID
- Execution status
- Retry count
- Execution duration

### 10. Final Summary
Generates a summary report containing:

- Total tasks
- Successful tasks
- Failed tasks
- Skipped tasks
- Average execution time

Example:

```
======================

Total Tasks : 8

Succeeded : 5

Failed : 2

Skipped : 1

Average Execution Time : 1250 ms

======================
```

---

## Project Structure

```
AsyncDrill4
│
├── task1.js
├── task2.js
├── task3.js
├── task4.js
├── task5.js
├── task6.js
├── task7.js
├── task8.js
├── task9.js
├── task10.js
│
└── tests
    ├── task1Test.js
    ├── task2Test.js
    ├── task3Test.js
    ├── task4Test.js
    ├── task5Test.js
    ├── task6Test.js
    ├── task7Test.js
    ├── task8Test.js
    ├── task9Test.js
    └── task10Test.js
```


## Concepts Used

- JavaScript Promises
- async/await
- Promise.race()
- Error handling
- Timers (`setTimeout`)
- Closures
- Modular functions
- Asynchronous control flow

---

## Conclusion

This project demonstrates how to design and manage complex asynchronous workflows in JavaScript using reusable functions and built-in language features.