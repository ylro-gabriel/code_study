//level 1 - Finding a Device
function findDevice(ledger, assetTag) {
  if (ledger[assetTag]) {
    return ledger[assetTag];
  }

  return;
}

// const ledger = {
//   101: {
//     type: "Laptop",
//     status: "CheckedIn",
//   },
//   102: {
//     type: "Monitor",
//     status: "CheckedOut",
//   },
//   103: {
//     type: "Keyboard",
//     status: "CheckedIn",
//   },
// };

// console.log(findDevice(ledger, "101"));
// console.log(findDevice(ledger, "102"));
// console.log(findDevice(ledger, "999"));
// console.log(findDevice(ledger, "101").type);

/*
Why does ledger[assetTag] work when assetTag is a function parameter?
because the input is a propertyname in string, bracket notation allows accessing its value


What happens internally when the asset tag doesn't exist?
it searches for it, then returns undefined


If you retrieve a device using findDevice(), then change its status property, would the original ledger also change? Why?
yes, because i did not made a copy, every modification i do inside the called function affects the original object
*/

//Level 2 - understanding nested objects
function getBorrower(ledger, assetTag) {
  if (ledger[assetTag] && ledger[assetTag].status === "CheckedOut") {
    return ledger[assetTag].borrower;
  }
  return;
}

// const ledger = {
//   101: {
//     type: "Laptop",
//     status: "CheckedOut",
//     borrower: {
//       name: "Alex",
//       email: "alex@example.com",
//     },
//     dueDate: "12/10/2026",
//   },
//   102: {
//     type: "Monitor",
//     status: "CheckedIn",
//     borrower: {
//       name: "",
//       email: "",
//     },
//     dueDate: "",
//   },
// };

// console.log(getBorrower(ledger, "101"));
// console.log(getBorrower(ledger, "102"));
// console.log(getBorrower(ledger, "999"));

// console.log(getBorrower(ledger, "101").email);

/*
What is the difference between ledger["101"] and ledger["101"].borrower?
ledger["101"] access that specific device object, while ledger["101"].borrower goes one level deeper to access the borrower object


How would you access Alex's email using only the ledger variable?
ledger["101"].borrower.email


Why should we check whether the device exists before accessing its status property?
so we save time, and code lines. with this method, we dont need to do other processes


If you return ledger["101"].borrower, are you returning a copy of the borrower object or a reference to the original?
i think its still a reference to the original object
*/

//Level 3 - counting devices by status
function countDevicesByStatus(ledger, status) {
    let counter = 0;

    for (const device in ledger){
        if (ledger[device]["status"] === status){
            counter++
        }
    }

    return counter;
}

const ledger = {
  101: { type: "Laptop", status: "CheckedOut" },
  102: { type: "Monitor", status: "CheckedIn" },
  103: { type: "Keyboard", status: "CheckedOut" },
  104: { type: "Mouse", status: "CheckedIn" },
  105: { type: "Tablet", status: "CheckedOut" },
  106: { type: "Printer", status: "Maintenance" },
};
console.log(countDevicesByStatus(ledger, "CheckedOut"));
console.log(countDevicesByStatus(ledger, "CheckedIn"));
console.log(countDevicesByStatus(ledger, "Maintenance"));
console.log(countDevicesByStatus(ledger, "Lost"));
//link: https://chatgpt.com/c/6b0fb6e6-1050-83ec-8ecf-43361e9ced03
