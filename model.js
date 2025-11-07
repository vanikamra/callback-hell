const pies = ["tomatillo"]; // our in memory database

function randomDelay(callback) {
  // simulates network call to a real database so we have a reason to need callbacks
  setTimeout(function timedOut() {
    callback();
  }, Math.random() * 2000);
}

export function addPie(pie, cb) {
  randomDelay(() => {
    pies.push(pie);
    cb(pie, pies.length);
  });
}

export function getPies(cb) {
  randomDelay(() => {
    cb(pies);
  });
}

export function deletePie(chosenPie, cb) {
  randomDelay(() => { // simulate network call
    const index = pies.indexOf(chosenPie); // find the pie in the array
    if (index > -1) { // pie found // index is valid
      pies.splice(index, 1); // remove the pie from the array
      cb(null, pies.length); // no error, return the new length
    } else { // pie not found
      cb(new Error('Pie not found'), pies.length); // pass an error to the callback
    }
  });
}
// pass this function a 2-parameter, error-first callback // (err, data)=>{}
// to handle the exceptional case if the pie isn't in the pies array
// or the happy path if such a pie is available

