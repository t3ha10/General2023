const numberOfCells = 7 * 6; // seven days for 6 weeks per calendar

class CalenderBuilder {
  constructor (yearCalendar, monthCalendar, numberOfDates, previousMonthDates, startDays) {
    this.yearCalendar = yearCalendar;
    this.monthCalendar = monthCalendar;
    this.numberOfDates = numberOfDates;
    this.previousMonthDates = previousMonthDates;
    this.startDays = startDays;

    this.createYear();
    this.createMonth();
    this.displayDays();
    this.displayCells();
  }
  createYear() {
    let year = document.getElementById("title");
    year.textContent = this.yearCalendar;
  }
  createMonth() {
    let month = document.getElementById("month");
    const NameOfMonths = [
      {
        "month": "1",
        "name": "January",
      },
      {
        "month": "2",
        "name": "February",
      },
      {
        "month": "3",
        "name": "March",
      },
      {
        "month": "4",
        "name": "April",
      },
      {
        "month": "5",
        "name": "May",
      },
      {
        "month": "6",
        "name": "June",
      },
      {
        "month": "7",
        "name": "July",
      },
      {
        "month": "8",
        "name": "August",
      },
      {
        "month": "9",
        "name": "September",
      },
      {
        "month": "10",
        "name": "October",
      },
      {
        "month": "11",
        "name": "November",
      },
      {
        "month": "12",
        "name": "December",
      },
    ]
    for (let i = 0; i < NameOfMonths.length; i++) {
      if (this.monthCalendar == NameOfMonths[i].month) {
        month.textContent = NameOfMonths[i].name;
      }
    }
  }
  displayDays() {
    const nameOfDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    let days = document.getElementById("days");
    for (let i = 0; i < nameOfDays.length; i++) {
      let div = document.createElement("div");
      days.appendChild(div);
      div.setAttribute("class", "day");
      div.textContent = nameOfDays[i];
    }
  }
  calculateDates() {
    const result = [];
    let firstNumber = this.previousMonthDates - this.startDays + 2 + 1;
    let today = getToday();
    for (let i = firstNumber; i <= this.previousMonthDates; i++) {
      result.push({
        "date": i,
        "month": this.monthCalendar == 1 ? 12 : this.monthCalendar - 1,
        "year": this.monthCalendar == 1 ? this.yearCalendar - 1 : this.yearCalendar,
        "current": false,
        "today": false,
      })
    }
    for ( let i = 1; i <= this.numberOfDates; i++) {
      result.push({
        "date": i,
        "month": this.monthCalendar,
        "year": this.yearCalendar,
        "current": true,
        "today": i == today.date && this.monthCalendar == today.month,
      })
    }
    for (let i = 1; i <= numberOfCells - this.numberOfDates -(this.previousMonthDates - firstNumber + 1); i++) {
      result.push({
        "date": i,
        "month": this.monthCalendar == 12 ? 1 : this.monthCalendar + 1,
        "year": this.monthCalendar == 12 ? this.yearCalendar + 1 : this.yearCalendar,
        "current": false,
        "today": false,
      })
    }
    // console.log(result);
    return result;
  }
  displayCells() {
    let list = this.calculateDates();
    let dates = document.getElementById("dates");

    for (let i = 0; i < numberOfCells; i++) {
      let data = list[i];
      let cell = document.createElement("div");

      dates.appendChild(cell);
      cell.setAttribute("class", "date");
      cell.setAttribute("date", data.date);
      cell.setAttribute("month", data.month);
      cell.setAttribute("year", data.year);
      cell.textContent = data.date;

      if (data.current == true) {
        cell.setAttribute("class", cell.getAttribute("class") + " current");

        if (data.today == true) {
          cell.setAttribute("class", cell.getAttribute("class") + " today");
        }
      }
    }
  }
}
// (yearCalendar, monthCalendar, numberOfDates, previousMonthDates, startDays)
var sep = new CalenderBuilder(2023, 9, 30, 31, 6)
