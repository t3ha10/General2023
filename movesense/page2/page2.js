class page2Builder {
    constructor() {
        this.displayInfDetail();
        this.createBirthYear();
        this.listenGenderSelection();
        this.listenEmailInput();
        this.listenYearSelection();
        this.listenButtonContinue();
    }
    
    displayInfDetail() {
        let card = document.getElementsByClassName("card")[0];
        card.addEventListener("click", function() {
            let infDetail = document.getElementsByClassName("inf_detail")[0];
            let infDetailClass = infDetail.getAttribute("class");
            if(infDetailClass.includes("active")) {
                let newInfDetailClass = infDetailClass.replace(" active", "");
                infDetail.setAttribute("class", newInfDetailClass)
            } else {
                infDetail.setAttribute("class", infDetailClass + " active");
            }
        })
    }
    createBirthYear() {
        const d = new Date();
        const currentYear = d.getFullYear()
        let inputBirthyear = document.getElementsByClassName("input_birthyear")[0];
        for (let i = 1900; i <= currentYear; i++) {
            let elOption = document.createElement("option");
            inputBirthyear.appendChild(elOption);
            elOption.textContent = i;
            elOption.setAttribute("value", i);

        }
    }
    displayInfExtraBtn() {
        let infExtra = document.getElementsByClassName("inf_extra")[0];
        let infExtraClass = infExtra.getAttribute("class");
        if(infExtraClass.includes("display_none")) {
            let newInfExtraClass = infExtraClass.replace(" display_none", "");
            infExtra.setAttribute("class", newInfExtraClass);
        } 
    }
    listenGenderSelection() {
       let btnGenders = document.getElementsByClassName("btn_gender");
       for (let i = 0; i < btnGenders.length; i++) {
            let item = btnGenders[i];
            item.addEventListener("click", (e) => {
                console.log(1)
                let element = e.target
                this.onClickGender(element)
                this.validateForm();

            })
        }

    }
    resetGenderButtons() {
        let buttons = document.getElementsByClassName('btn_gender')

        for (let i = 0 ; i < buttons.length ; i++) {
            let btn = buttons[i]

            btn.className = btn.getAttribute('class').replace('btn_secondary', 'btn_subtle').replace(' btn_gender_active', '')
        }
    }
    resetInfExtraBtn() {
        let infExtra = document.getElementsByClassName("inf_extra")[0];
        if (infExtra.className.includes("display_none") == false) {
            infExtra.className = infExtra.getAttribute("class")+ " display_none"
        }
    }
    selectGenderButton(el) {
        // change btn on click from "btn_subtle" -> "btn_secondary"
        el.className = el.getAttribute('class').replace('btn_subtle', 'btn_secondary')
        if (el.className.includes("btn_extra")) {
            this.displayInfExtraBtn();

        }
        // display icon tick before "gender"
        if (el.className.includes("btn_gender_active") == false) {
            el.className = el.getAttribute('class') + " btn_gender_active"

        }
    }
    onClickGender(el) {
        // reset all btn to "btn_subtle"
        this.resetGenderButtons();
        this.resetInfExtraBtn();
        // change btn on click from "btn_subtle" -> "btn_secondary"
        this.selectGenderButton(el);
    }

    listenEmailInput() {
        let email = document.getElementById("email");

        email.addEventListener("input", () => {
            console.log(2)

            this.validateForm();
        })
    }
    listenYearSelection() {
        let birthYear = document.getElementById("birthyear");
        birthYear.addEventListener("change", () => {
            this.validateForm();
            console.log(3)

        })
    }

    checkEmail() { // output : boolean
        // if email is empty => false
        let email = document.getElementById("email");
        if (email.value == "") {
            return false;
        }
        // check email is correct (@.) => if not => false
        if (email.value.includes("@") == false || email.value.includes(".") == false) {
            return false;
        }
        // after all else => true
        return true
    }

    checkYear() { // output: boolean
        const d = new Date();
        const currentYear = d.getFullYear()
        // if year is empty => false
        let inputBirthyear = document.getElementById("birthyear");
        if (inputBirthyear.value == "") {
            return false;
        } 
        // if age < 0 => false
        if (currentYear - inputBirthyear.value <= 0) {
            return false;
        }
        // if age > 130 => false
        if (currentYear - inputBirthyear.value > 130) {
            return false;
        } 

        // after all else => true
        return true;

    }

    checkGender() { // output: boolean
        // check 3 button if no selection => false
        let btnSelection = document.getElementsByClassName("btn_secondary");
        return btnSelection.length != 0;
    }

    checkForm() {
        // check email;
            // if false -- return false
        if (this.checkEmail() == false) {
            return false;
        }
    
        // check Year
            // if false -- return false
        if (this.checkYear() == false) {
            return false;

        }
        // check gender
            // if false -- return false
        if (this.checkGender() == false) {
            return false;
        }

        return true;
    }
    toggleButtonContinue(yes) {
        let btnContinue = document.getElementById("btn_continue");
        
        if (yes) {
            btnContinue.classList.remove("btn_primary_disabled");
            btnContinue.classList.add("btn_primary");
            
        } else {
            btnContinue.classList.remove("btn_primary");
            btnContinue.classList.add("btn_primary_disabled");
        }
    }
    listenButtonContinue() {
        let btnContinue = document.getElementById("btn_continue");

        btnContinue.addEventListener("click", function() {
            window.location.assign("../page3/page3.html")
        })
    }
    validateForm() {
        // check form
        if (this.checkForm() == false) {
            // if yes ==> enable continue button
            this.toggleButtonContinue(false);
        } else {
            // if no ==> disable continue button
            this.toggleButtonContinue(true);
        }
    }
}

var page2 = new page2Builder();