var body = document.body
// change dark theme
var themeSetting = document.getElementById("theme")

themeSetting.addEventListener("click", function() {
  // var body = document.getElementsByTagName("body")[0]

  var theme = body.getAttribute("class")

  if (theme == "black_theme") {
    // change to white
    body.removeAttribute("class");
    themeSetting.textContent = "Dark theme: Off";
  } else {
    // change to black
    body.setAttribute("class", "black_theme")
    themeSetting.textContent = "Dark theme: On";
  }
})

// show/hide the setting popup
var btnSetting = document.getElementById("btn_setting")
var popupSetting = document.getElementById("st_popup")
btnSetting.addEventListener("click", function() {
  var popupClass = popupSetting.getAttribute("class")

  if (popupClass.includes("hide")) {
    // show popup
    popupSetting.setAttribute("class", "st_popup")

    // body.addEventListener("mousedown", function() {
    //   popupSetting.setAttribute("class", "st_popup hide")
    // })
  } else {
    // hide popup
    popupSetting.setAttribute("class", "st_popup hide")
  }
})

//show/hide the menu popup
var btnMenu = document.getElementById("btn_menu")
var popupMenu = document.getElementById("mn_popup")
btnMenu.addEventListener("click", function() {
  var popupClass = popupMenu.getAttribute("class")
  if (popupClass.includes("hide")) {
    popupMenu.setAttribute("class", "hidden_scroll")
  } else {
    popupMenu.setAttribute("class", "hidden_scroll hide")
  }
})
//show/hide the search popup
var inputSearch = document.getElementById("input_search")
var popupSearch = document.getElementById("search_popup")
var searchFunction = document.getElementById("search_function")

inputSearch.addEventListener("focus", function() {
    popupSearch.setAttribute("class", "search_popup")
    searchFunction.setAttribute("class", "search_function border_none")
})
inputSearch.addEventListener("blur", function() {
  popupSearch.setAttribute("class", "search_popup hide ")

})
