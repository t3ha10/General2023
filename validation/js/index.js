class RegisterBuilder {
    constructor() {
        this.container = document.getElementById("contents");
        this.contents = RegisterObject.contents;

        this.displayContents();
        // this.listenSubmitBtn();
        this.listenInputEmail();

    }

    displayContents() {
        for (let i = 0; i < this.contents.length; i++) {
            let item = this.contents[i];
            let kind = item.kind;
            let title = item.title;
            let type = item.type;
            let name = item.name;

            if (kind == "input") {
                this.renderUIflCouple(name, title);
            } else if (kind == "inputEmail") {
                let el = this.renderUIflCouple(name, title);

                setAttributesforEl(el, "type", type, "id", name, "pattern", ".+@beststartupever\.com", "placeholder", "sophie@example.com", "size", "30", "required", "");
            } else if (kind == "inputPassword") {
                let el = this.renderUIflCouple(name, title);

                setAttributesforEl(el, "type", type, "id", name, "name", type, "minlength", "8", "required", "");
            } else if (kind == "radio") {
                this.renderRadio(name, title, this.contents[i].options);
            } else {
                let el = this.renderUIflCouple(name, title);

                setAttributesforEl(el, "type", type, "id", name, "name", type, "required", "");
            }
        }
    }
    renderUIflCouple(name, title) {
        let inputGroup = document.createElement("div");
        this.container.appendChild(inputGroup);
        inputGroup.setAttribute("class", "input_group " + name);
        
        let label = document.createElement("label");
        inputGroup.appendChild(label);
        label.setAttribute("for", name);
        label.textContent = title;
        
        let elNote = document.createElement("input");
        inputGroup.appendChild(elNote);
        setAttributesforEl(elNote, "id", name, "class", "");

        let elResult = document.createElement("p");
        inputGroup.appendChild(elResult);
        elResult.setAttribute("class", "check_result " + name)
        elResult.textContent = "";


        return elNote;
    }
    
    renderRadio(name, title, options) {   
        let inputGroup = document.createElement("div");
        this.container.appendChild(inputGroup);
        inputGroup.setAttribute("class", "input_group");
        
        let elTitle = document.createElement("div");
        inputGroup.appendChild(elTitle);
        elTitle.setAttribute("class", name);
        elTitle.textContent = title;

        let elNote = document.createElement("div");
        inputGroup.appendChild(elNote);
        for (let i = 0; i < options.length; i++) {
            let input = document.createElement("input");
            let el = elNote.appendChild(input);
            setAttributesforEl(el, "type", "radio", "id", options[i], "name", title, "value", options[i]);
            let label = document.createElement("label");
            elNote.appendChild(label);
            label.setAttribute("for", options[i]);
            label.textContent = options[i];
        }
        let elResult = document.createElement("p");
        inputGroup.appendChild(elResult);
        elResult.setAttribute("class", "check_result")
        elResult.textContent = "";

    }
    // renderRedStar() {
    //     let required = this.contents[i].required;
    //     if (required == true) {

    //     } 
    // }

    listenSubmitBtn () {
        let submitBtn = document.getElementById("btn_submit");
        submitBtn.addEventListener("click", () => {
            this.checkPassword();
        })

    }

    listenInputEmail() {
        let inputEmail = document.getElementById("email");
        inputEmail.addEventListener('keyup', (e) => {
            let text = inputEmail.value;
            this.checkEmail(text);
        })

    }
    checkEmail(text) {
        let elTxtResult = document.getElementsByClassName("email")[1];
        if (validateEmail(text) ) {
            elTxtResult.textContent = text + " is valid.";
            elTxtResult.setAttribute("class", "check_result email green");

        } else {
            elTxtResult.textContent = text + " is invalid.";
            elTxtResult.setAttribute("class", "check_result email red");

        }






    }
    listenInputPw() {
        let inputPw = document.getElementById("pw");
        inputPw.addEventListener("keypress", () => {
            let text = inputPw.value;
            this.inputPw(text);
        })
    }
    inputPw(text) {

    }
    inputCfPw(text) {

    }
    checkPassword() {
        
    }

}
var register = new RegisterBuilder();