var elementBtn = document.getElementsByClassName("btn")[0];
var elementInput = document.getElementsByClassName("input")[0];
var elementResult = document.getElementsByClassName("result")[0];



// create buttons
for (var i = 0; i < 9; i++) {
  var btn = document.createElement("button");
  btn.textContent = i + 1;
  elementBtn.appendChild(btn);
}

// [Solution 2]: listen click on keyboard
var dataInputs = [];
var userInputs = '';
var elementKeyboard = document.getElementsByClassName("keyboard")[0];
elementKeyboard.addEventListener("click", function (event) {
  var clickedBtn = event.target;
  var text = clickedBtn.textContent;  // 1

  if (text.length > 1) {
    return;
  }

  // reset screen, result
  if (dataInputs.length == 0 && userInputs.length == 0) {
    elementInput.textContent = '';
    elementResult.textContent = '';


  }

  // 1. Input
  if (text != "+" && text != "-" && text != "=") {
    userInputs = userInputs + text;
  } else if (text == "+" || text == "-") {
    // 3. push number to Array
    dataInputs.push(userInputs);
    //  4. push operator to array
    dataInputs.push(text);
    // 5. continue input new number => reset input
    userInputs = '';
  } else {
    // 6. if is "=" => ket thu so
    // 3. push number to Array
    dataInputs.push(userInputs);
    // 5. continue input new number => reset input
    userInputs = '';
  }

  // 8. calculate
  var result = parseInt(dataInputs[0]);
  for (i = 0 ; i < dataInputs.length ; i = i + 2) {
      x = parseInt(dataInputs[i + 2])
      o = dataInputs[i + 1]
      
      if (o == "+") {
          result = result + x;
      } else if (o == "-") {
          result = result - x;
      }
  }

  // display result
  if (text == "=") {
    elementResult.textContent = "= " + result;
  }


  // sdisplay screen

  if (text != "=") {
    elementInput.textContent = elementInput.textContent + text;
  }

  // reset data
  if (text == "=") {
    dataInputs = [];
  }
})