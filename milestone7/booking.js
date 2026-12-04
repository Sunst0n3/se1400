const signup = document.getElementById("sign_up_pop_up")
const thanks = document.getElementById("Thanks_popup")
const signUpButtons = document.querySelectorAll(".plans button")
const form = document.getElementById("signup-form")
const close = document.getElementById("close-thanks")
const cancel = document.getElementById("cancel-button")

signUpButtons.forEach(button => {
    button.addEventListener("click", () => {signup.showModal();});
}); 

form.addEventListener("submit", () => {thanks.showModal();});
close.addEventListener("click", () => {thanks.close();});
cancel.addEventListener("click", () => {signup.close();});

