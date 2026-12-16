// API: http://api.dha.com/api/session/login
// Method: POST
// JSON Data: { username: string, password: string }
// sucess => result: { result: true }
// fail => result: { message: "Wrong username or password." }

let username = document.getElementById("username");
let password = document.getElementById("password");
let btnLogin = document.getElementById("btn_login");


async function login() {
  let userInput = username.value;
  let pwInput = password.value;

  let submitData = {
    username: userInput,
    password: pwInput,
  };

  let response = await fetch("http://api.dha.com/api/session/login", {
    method: "post", 
    body: JSON.stringify(submitData),
  });

  let result = await response.json();

  return result;
}

function onClickLogin() {
  btnLogin.addEventListener("click", async function() {
    let result = await login();

    if (result.result == true) {
      alert('Đăng nhập thành công.')
    } else {
      alert(result.message)
    }
  })
}
onClickLogin();