// chapter 5 workout

// ===============================
// Flattening

// use reduce() in combo with concat(),
// to flatten an array of arrays into a single array
// that has all the elements of the original array
{
  const arr = [
    [1, 2, 3],
    [4, 5, 6],
  ];

  const flat = arr.reduce((acc, arr) => {
    // combine the accumulated array with the current array
    return acc.concat(arr);
    // start with an empty array
  }, []);

  console.log(flat);
}

// const a = [1, 2, 3];

// returns a new array
//[ 1, 2, 3, 33, 44 ]
// console.log(a.concat([33, 44]));

// ===============================
// your own loop

// write a higher order function called loop(),
// similar to traditional for loop
//func takes:
// start value: loop begins with this value
// test function: check current value and if condition false, stop the loop
// update function, in each loop , takes the current value and produces a next value
// body function, everything that happens in each iteration, receives the current value

function loop(
  value, // start loop value
  test, // loop condition
  update, // next value
  body, // do something with value
) {
  // keep going as long as test is true
  while (test(value)) {
    // do something with the value, print, calc something
    body(value);

    // eg: increment of decrement and so on
    // produces the next value
    value = update(value);
  }
}

// increment and print value
loop(
  0,
  (v) => v < 5,
  (v) => (v += 1),
  (v) => console.log(`value: ${v}`),
);

// counting down
loop(
  5,
  (v) => v > 0,
  (v) => (v -= 1),
  (v) => console.log(v),
);

// increment by 2
loop(
  2,
  (v) => v < 10,
  (v) => (v += 2),
  (v) => console.log(v),
);

// ===============================
// everything

// ===============================
// dominant writing direction
