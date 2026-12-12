// this worker script,
// does not have access to global scope and dom elements
// just do the task and return value, the main script, updates the DOM, etc...

function task(event) {
  postMessage(event.data * event.data);
}

// our worker runs this task on the background
addEventListener("message", task);
