function booleanThrottle(func, delay) {
  let isThrottled = false;

  return function (...args) {
    if (!isThrottled) {
      func.apply(this, args);
      isThrottled = true;
      setTimeout(() => {
        isThrottled = false;
      }, delay);
    }
  };
}

const throttledFunction = booleanThrottle((a, b, c) => {
  console.log(a + b + c);
},200);

// Simulating rapid calls
throttledFunction(1, 2, 3);
throttledFunction(4, 5, 6);
throttledFunction(7, 8, 9);
// Only the first call will execute immediately, others within 200ms will be ignored
