const name = document.getElementById("name")
const surname = document.getElementById("surname")
const age = document.getElementById("age")

let person = {
    personName: "",
    personSurname: "",
    personAge: ""
}

function formSaver(){
    person.personName = name.value
    person.personSurname = surname.value
    person.personAge = Number(age.value)
    localStorage.setItem("personSave", JSON.stringify(person))
}

name.value = JSON.parse(localStorage.getItem("personSave")).personName
surname.value = JSON.parse(localStorage.getItem("personSave")).personSurname
age.value = JSON.parse(localStorage.getItem("personSave")).personAge