// function dbounce(func, delay) {
//   let timer;

//   return function (...args) {
//     timer = setTimeout(() => {
//       clearTimeout(timer);
//       func.apply(this, args);
//     }, delay);
//   };
// }

function debounce(func, delay) {
  let time;
  return function (...arg) {
    const later = () => {
      clearTimieout(time);
      func.apply(this, arg);
    };
    clearTimeout(time);
    time = setTimeout(later, delay);
  };
}

const betterFunction = debounce((a, b, c) => {
  console.log(a + b + c);
}, 200);

// Simulating rapid calls
betterFunction(1, 2, 3);
// Only the last call will execute after 2 seconds
