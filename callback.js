function processNumber(callback) {
  const number = 350;

  callback(number);
}

function displayNumber(value) {
  console.log(value);
}

processNumber(displayNumber);
