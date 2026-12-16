class SearchPopupBuilder {
  constructor() {
    this.inputSearch = document.getElementById("input_search");
    this.popupSearch = document.getElementById("search_popup");
    this.searchFunction = document.getElementById("search_function");

    this.showHidePopup();
    this.displayInits();
    this.listenInputContents();
  }

  showHidePopup() {
    this.inputSearch.addEventListener("focus", () => {
      this.popupSearch.setAttribute("class", "search_popup")
      this.searchFunction.setAttribute("class", "show")
    })
    this.inputSearch.addEventListener("blur", () => {
      this.popupSearch.setAttribute("class", "search_popup hide ")
      this.searchFunction.setAttribute("class", "search_function")
    
    })
  }
  displayInits() {
    let inits = searchObject.inits;
    for (let i = 0; i < inits.length; i++) {
      let div = document.createElement("div");
      this.popupSearch.appendChild(div);
      div.textContent = inits[i];
    }
  }
  clearInits() {
    this.popupSearch.innerHTML = "";
  }
  listenInputContents() {
    this.inputSearch.addEventListener('keyup', (e) => {
      // reset the list needs to show
     this.clearInits();

      let text = this.inputSearch.value;
      this.searchContents(text);
    })
  }

  searchContents(text) {
    let contents = searchObject.contents;
    let count = 0;

    for (let i = 0; i < contents.length; i++) {
      if (contents[i].includes(text)) {
        let div = document.createElement("div");
        this.popupSearch.appendChild(div);
        count = count + 1;
        if (count == 6) {
          break;
        }
        div.textContent = contents[i];
      }
    }
  }
}
var serPopup = new SearchPopupBuilder();