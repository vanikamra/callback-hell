import * as model from "./model.js";
import * as view from "./view.js";

export function addPie(pie, cb) {
  model.addPie(pie, (addedPie, piesLength) => {
    view.newPie(addedPie, piesLength);
    cb();
  });
}

export function showPies(cb) {
  model.getPies((pies) => {
    view.showPies(pies, pies.length);
    cb();
  });
}
export function eatPie(chosenPie, cb) {
  model.deletePie(chosenPie, (err, piesLength) => { // error-first callback // (err, data) 
    if (err) { // handle the error case
      view.noSuchPie(chosenPie); // display the error message
    } else { // handle the happy path // pie was found and deleted
      view.atePie(chosenPie, piesLength); // confirm the pie was eaten
    }
    cb(); // continue interaction regardless of error or success
  });
}
// look at the model for clues about how to implement your callback function

console.log("controller loaded");
// TEST SEQUENCE – checks all controller/model/view connections
showPies(() => {
  addPie("apple", () => {
    eatPie("tomatillo", () => {
      eatPie("pumpkin", () => {
        showPies(() => {
          console.log("✅ All tests complete!");
        });
      });
    });
  });
});
