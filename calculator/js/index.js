class calculatorBuilder {
  constructor() {
    this.list = calculatorObject.calculation;

    this.displayNumbers();
    this.displayOperator();
    this.displayCalculation();
  
  }
  displayCalculation() {
    let calculation = document.getElementById("calculation");
    calculation.textContent = this.list.join(' ');
  }
  displayNumbers() {
    let numbers = document.getElementById("numbers");
    for (let i = 0; i < calculatorObject.numbers.length; i++) {
      let number = calculatorObject.numbers[i];
      let button = document.createElement("button");
      numbers.appendChild(button);
      button.textContent = number;
      button.addEventListener("click", () => {

        this.onClickNumber(number);
      })
    }
  }
  displayOperator() {
    let operator = document.getElementById("operator");
    for (let i = 0; i < calculatorObject.signs.length; i++) {
      let sign = calculatorObject.signs[i];
      let button = document.createElement("button");
      operator.appendChild(button);
      button.textContent = sign;
      button.addEventListener("click", () => {
        this.onClickOperator(sign);
      })
    }
  }
  onClickNumber(number) {
    let length = this.list.length;
    if (length == 0) {
      this.displayResult();
      this.list.push(number);
    } else if (checkIsNumber(this.list[length - 1])) {
      // the last item is number, merge number into last item
      this.list[length - 1] = this.list[length - 1] * 10 + number;
    } else {
      // the last item is not number, push in this.list
      this.list.push(number);
    }
    this.displayCalculation();
  }
  onClickOperator(sign) {
    if (sign == "AC") {
    this.list = [];

    this.displayCalculation();
    this.displayResult();

    } else if (sign == "=") {
      this.calculate();
      this.list = [];
    } else {
      this.list.push(sign);
      this.displayCalculation();
    }
  }

  calculate() {
    this.calculateBracket();
    this.calculateMD(this.list);
    this.calculateAS(this.list);
    this.displayResult();
    // ["(", "25", "+", "10", ")", "x", "3"]
    // [(25 - (10 - 2 + 1)) x (3 - 3) : 3 + 1]
  }
  calculateBracket() {
    for (let i = 0; i < this.list.length; i++) {
      let brackets = [];
      if (this.list[i] == "(") {
        let index;
        let start;


        for (let j = i + 1; j < this.list.length; j++) {

          if (this.list[j] == "(") {
            brackets = [];
            start = i;
            i = j;

          } else if (this.list[j] != ")") {
            brackets.push(this.list[j]);
          } else {
            index = j;
            break;

          }
        }


        this.calculateMD(brackets);
        this.calculateAS(brackets);

        let result = brackets[0];

        // remove brackets
        this.list.splice(i, index + 1 - i)

        // insert result
        this.list.splice(i, 0, result);

        if (start != undefined) {
          i = start - 1;
        }
      }
    }
  }
  calculateMD(array) {

    for ( let i = 0; i < array.length; i++) {
      if (array[i] == "x") {
        let item = array[i - 1] * array[i + 1];
        array[i - 1] = item;
        array.splice(i, 2);
        i = i - 1;
      } else if (array[i] == ":") {
        let item = array[i - 1] / array[i + 1];
        array[i - 1] = item;
        array.splice(i, 2);
        i = i - 1;
      }
    }


  }
  calculateAS(array) {
    for ( let i = 0; i < array.length; i++) {
      if (array[i] == "+") {
        let item = parseInt(array[i - 1]) + parseInt(array[i + 1]);
        array[i - 1] = item;
        array.splice(i, 2);
        i = i - 1;
      } else if (array[i] == "-") {
        let item = parseInt(array[i - 1]) - parseInt(array[i + 1]);
        array[i - 1] = item;
        array.splice(i, 2);
        i = i - 1;

      }
    }
  }

  displayResult() {
    let result = document.getElementById("result");
    
    result.textContent = this.list[0];
  }

}

var cal = new calculatorBuilder();