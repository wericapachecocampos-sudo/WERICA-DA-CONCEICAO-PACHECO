const nameInput = document.querySelector('#nome');
const nameRule = document.querySelector('#name-rule');
nameInput.addEventListener("input", () => {
    const value = nameInput.value;
    console.log(value);
    if (value.length >= 7) {
        nameRule.classList.add("validRule")
        nameRule.classList.remove("invalidRule")
    } else {
        nameRule.classList.add("invalidRule")
        nameRule.classList.remove("validRule")
    }
});
const dateInput = document.querySelector('#data');
const dateRule = document.querySelector('#date-rule');
dateInput.addEventListener("input", () => {
    const value = dateInput.value;
    console.log(value);
    const dateParts = value.split('/');
    const [day, month, year] = dateParts;
    const birthDate = new Date(`${year}-${month}-${day}`);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age >= 18) {
        dateRule.classList.add("validRule")
        dateRule.classList.remove("invalidRule")
    } else {
        dateRule.classList.add("invalidRule")
        dateRule.classList.remove("validRule")
    }
});
const cpfInput = document.querySelector('#cpf');
const cpfRule = document.querySelector('#cpf-rule');
cpfInput.addEventListener("input", () => {
    const value = cpfInput.value;
    console.log(value);
    const cpfRegex = /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/;
    const cpfIsValid = cpfRegex.test(value);
    if (cpfIsValid) {
        cpfRule.classList.add("validRule")
        cpfRule.classList.remove("invalidRule")
    } else {
        cpfRule.classList.add("invalidRule")
        cpfRule.classList.remove("validRule")
    }
});


const emailInput = document.querySelector('#email');
const emailRule =document.querySelector('#email-rule');
emailInput.addEventListener("input", () => {
    const value = emailInput.value;
    console.log(value);
  
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    const emailIsValid = emailRegex.test(value);
    if (emailIsValid) {

        emailRule.classList.add("validRule")
        emailRule.classList.remove("invalidRule")
    } else {
        emailRule.classList.add("invalidRule")
        emailRule.classList.remove("validRule")
    
    }
});
const telefoneInput = document.querySelector('#telefone');
const telefoneRule = document.querySelector('#telefone-rule');
telefoneInput.addEventListener("input", () => {
    const value = telefoneInput.value;
    console.log(value);
const telefoneRegex = /^\(?\d{2}\)?[\s-]?\d{4,5}-?\d{4}$/;
const telefoneIsValid = telefoneRegex.test(value);
if (telefoneIsValid) 
    {
        telefoneRule.classList.add("validRule")
        telefoneRule.classList.remove("invalidRule")
} else {
        telefoneRule.classList.add("invalidRule")
        telefoneRule.classList.remove("validRule")
}});
