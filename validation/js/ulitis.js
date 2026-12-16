function setAttributesforEl() {
    let el = arguments[0];
    for (let i = 1; i < arguments.length; i = i + 2) {
        let key = arguments[i];
        let value = arguments[i + 1];
        el.setAttribute(key, value);
    }
}

function validateEmail(text) {
    return text.match(
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
}
// setAttributesforEl(el, "type", "radio", "id", "man", "name", "men");