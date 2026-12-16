var elmClock = document.getElementsByClassName("watch_numbers")[0];

//create hours
for (var i = 0; i < 12; i++) {
    var div = document.createElement("div");
    elmClock.appendChild(div);
    div.classList.add("hour_number");
    var degree = i * 30;
    div.style.transform = "rotate(" + degree + "deg)"
}