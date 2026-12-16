const tableNumber = {
  "buttons": [],
  "results": [],
  "numbersOfUser": [],
  "resultContent": {
    "win": "You win",
    "lose": "Sorry, you lose, you need to try another opportunity!"
  },
}
class GameBuilder {
  constructor(max, maxSelection = 3) {
    this.max = max;
    this.maxSelection = maxSelection;

    this.screen = document.getElementById("screen");
    this.btnOK = document.getElementById("btn_result");
    this.btnReset = document.getElementById("btn_reset");
    this.resultContent = document.getElementById("result_content");

    this.numbers = tableNumber.buttons;
    this.results = tableNumber.results;
    this.seletedNumbers = tableNumber.numbersOfUser;

    this.gameDone = false;

    this.buildNumbers();
    this.displayNumber();
    this.createRandomNumber();
    this.listenBtnOK();
    this.listenBtnReset();
  }

  buildNumbers() {
    for (let i = 1; i <= this.max; i++) {
      this.numbers.push(i);
    }
    // Messy arrangement for numbers
    // this.numbers.sort(function () {
    //   return Math.random() - 0.5;
    // });
  }
  
  displayNumber() {
    for (let i = 0; i < this.numbers.length; i++) {
      let elNumber = document.createElement("div");
      this.screen.appendChild(elNumber);
      elNumber.textContent = this.numbers[i];
      elNumber.setAttribute("class", "number")
      elNumber.addEventListener("click", () => {
        // check game is done or not and reset
        if (this.gameDone == true) {
          this.resetGame();
        }

        // Highlight number
        this.onClickNumber(elNumber.textContent, elNumber);
        console.log(this.seletedNumbers)
      })
    }
  }
  onClickNumber(number, attribute) {
    // check maxSelection
    if (this.seletedNumbers.length == this.maxSelection) {
      return;
    }

    // check exist
    let isExist = this.checkExistInArray(number, this.seletedNumbers);
    
    // if exist then stop
    if (isExist == true) {
      return;
    }

    // if not exist then add to selection
    this.seletedNumbers.push(number);
    attribute.setAttribute("class", attribute.getAttribute("class") + " selected")
  }
  checkExistInArray(x, array) {
    for (let i = 0; i < array.length; i++) {
      if (x == array[i]) {
        return true;
      }
    }
    return false;
  }

  createRandomNumber() {
    // TODO:no duplication
    for (let i = 0; i < this.maxSelection; i++) {
    
      // don't generate 0 number, just from 1 to max
      let result = Math.floor(Math.random() * this.max) + 1;
      this.results.push(result);
    }
    console.log(this.results);
  }
  listenBtnOK() {
    this.btnOK.addEventListener("click", () => {
      this.showHightlightResult();
      // check if user win or not
      let userWin = this.checkWinOrNot();

      // Show result
      this.showResult(userWin);
    })
  }
  listenBtnReset() {
    let oldClasses = document.getElementsByClassName("selected");

    this.btnReset.addEventListener("click", () => {
        this.resetGame();
        console.log(oldClasses);


    })
  }
  showHightlightResult() {
    for (let i = 0; i < this.results.length; i++) {
      // - Find element to highlight
      let elNumber = this.findElNumber(this.results[i]);

      let elClass = elNumber.getAttribute("class");

      if (elClass.includes("selectedResult") == false) {
        // - Set color
        elNumber.setAttribute("class", elClass + " selectedResult");
      }
    }
  }
  checkWinOrNot() {
    for (let i = 0; i < this.maxSelection; i++) {
      for (let j = 0; j < this.maxSelection; j++) {
        if (this.seletedNumbers[i] == this.results[j]) {
          // User win
          return true;
        }
      }
    }
  }
  showResult(userWin) {
    if (userWin == true) {
      this.resultContent.textContent = tableNumber.resultContent.win;
    } else {
      this.resultContent.textContent = tableNumber.resultContent.lose;
    }
    this.gameDone = true;
  }
  findElNumber(x) {
    let elNumbers = document.getElementsByClassName("number");
    for (let i = 0; i < elNumbers.length; i++) {
      if (x == elNumbers[i].textContent) {
        return elNumbers[i];
      }
    }
  }
  resetGame() {
    this.results = [];
    this.seletedNumbers = [];
    this.gameDone = false;
    this.resetSelection(" selected selectedResult");
    this.resetSelection(" selectedResult");
    this.resetSelection(" selected");
    this.resultContent.textContent = "";


    this.createRandomNumber();
  }
  resetSelection(text) {
    let els = [...document.getElementsByClassName(text)];

    for (let i = 0; i < els.length; i++) {
      let el = els[i]
      let oldClass = el.getAttribute("class");
      let newClass = oldClass.replaceAll(text, "");
      el.setAttribute("class", newClass);
    }
  }
} 




var game = new GameBuilder(40);