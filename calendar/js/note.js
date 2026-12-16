class NoteManager {
    constructor() {
        this.note = document.getElementById("add_content");
        this.notes = [];// [{"date": number, "month": number, "year": number, "texts": [string] }]
        
        this.listenDateSelection();
        this.listenInputEnter();

        // Select today as default
        let today = getToday();
        this.selectedDate = {"date": today.date, "month": today.month, "year": today.year};
        this.displayDateOfNote(today.date, today.month, today.year);
        let todayItem = this.findNotesByDate(today.date, today.month, today.year);
        this.displayNotes(todayItem);
    }
    displayDateOfNote(date, month, year) {
        let dateSelection = document.getElementById("note_day_title");
        dateSelection.textContent = displayNumberAsText(date) + "/" + displayNumberAsText(month) + "/" + year;
    }
    findNotesByDate(date, month, year) {
        for (let i = 0; i < this.notes.length; i++) {
            let item = this. notes[i];
            if (item.date == date && item.month == month && item.year == year) {
                return item;
            }
        }
        return null;
    }
    displayNotes(item) {
        if (item == null) {
            return;
        }
        for (let i = 0; i < item.texts.length; i++) {
            let div = document.createElement("div");
            this.note.appendChild(div);
            div.textContent = item.texts[i];
        }
    }
    clearSelectedDate() {
        let selectedDate = document.getElementsByClassName("selected_date");
        for (let i = 0; i < selectedDate.length; i++) {
            let selectedDateClass = selectedDate[i].getAttribute("class");
            let newClass = selectedDateClass.replace("selected_date", "");
            selectedDate[i].setAttribute("class", newClass);
        }
    }
    clearNote() {
        this.note.innerHTML = "";
    }
    saveNotes(date, month, year, text) {
        let isFound = false;
        for (let i = 0; i < this.notes.length; i++) {
            let item = this.notes[i];
            if (item.date == date && item.month == month && item.year == year) {
                item.texts.push(text);
                isFound = true;
            }
        }
        if (isFound == false) {
            let data = {
                "date": date,
                "month": month,
                "year": year,
                "texts": [text],
            }
            this.notes.push(data);
        }
    }
    listenDateSelection() {
        let dates = document.getElementsByClassName("date");
        for (let i = 0; i < dates.length; i++) {
            let el = dates[i];

            el.addEventListener("click", () => {
                this.clearSelectedDate();
                this.clearNote();

                // display value
                let date = el.getAttribute("date");
                let month = el.getAttribute("month");
                let year = el.getAttribute("year");

                this.displayDateOfNote(date, month, year);

                //display selected date indicator
                el.setAttribute("class", el.getAttribute("class") + " selected_date");
                
                // save selected value
                this.selectedDate = {
                    "date": date,
                    "month": month,
                    "year": year,
                };
                
                // find notes of selected date
                let item = this.findNotesByDate(date, month, year);
                
                // display notes of selected date
                this.displayNotes(item);
            })
        }
    }
    listenInputEnter() {
        let noteInput = document.getElementById("note_input");

        noteInput.addEventListener('keypress', (e) => {
            if (e.key == 'Enter') {
                let text = noteInput.value;

                // add note
                let div = document.createElement("div");
                this.note.appendChild(div);
                div.textContent = text;
                
                //save above note 
                this.saveNotes(this.selectedDate.date, this.selectedDate.month, this.selectedDate.year, text);
                
                // console.log(text);
                
                
                noteInput.value = "";
            }
        })
    }
}
var note = new NoteManager();