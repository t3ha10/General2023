const RegisterObject = {
    "contents": [ 
        {
            "type": "name",
            "name": "name",
            "title": "Name:",
            "required": true,
            "kind": "input",
        },
        {
            "type": "email",
            "name": "email",
            "title": "Email Address:",
            "required": true,
            "kind": "inputEmail",
        },
        {
            "type": "password",
            "name": "pw",
            "title": "Password:",
            "required": true,
            "kind": "inputPassword",
        },
        {
            "type": "password",
            "name": "cfmpw",
            "title": "Confirm Password:",
            "required": true,
            "kind": "inputPassword",
        },
        {
            "type": "gender",
            "name": "gender",
            "title": "Gender:",
            "required": true,
            "kind": "radio",
            "options": [
                "Man", "Woman"
            ]
        },
        {
            "type": "date",
            "name": "birthday",
            "title": "Birthday:",
            "required": true,
            "kind": "inputDate",
        },
    ],
    "pw": "",
    "cfpw": "",

}