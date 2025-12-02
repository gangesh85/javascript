function throttle(func, delay) {
    let lastCall = 0;

    return function(...args) {
        const now = new Date();
        if(now - lastCall >= delay) {
            lastCall = now;
            console.log(lastCall)
            func.apply(this, args)
        }
    }
}

const throttledFunction = throttle((a, b, c) => {
    console.log(a + b + c);
}
, 0);

// Simulating rapid calls
throttledFunction(1, 2, 3);
throttledFunction(4, 5, 6);
throttledFunction(7, 8, 9);
// Only the first call will execute immediately, others within 200ms will be ignored
