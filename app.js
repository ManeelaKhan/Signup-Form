let saveUser = "";
let savePassword = "";

function signup() {
    saveUser = user.value;
    savePassword = password.value;
    if (saveUser && savePassword) {
        msg.innerText = "Signup Successful ✅"
    } else {
        msg.innerText =  "Fill All Fields ❌"
    }
}

function toggle(id) {
    let input = document.getElementById(id);
    input.type = input.type === "password"? "text": "password"
}