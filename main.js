let num = [12, 12, 33, 1, 7]
console.log(num);
num.splice(2, 1)
console.log(num);


let usersName = []
let usersYear = []


function getInput(placeholder, type) {
    let input = document.createElement("input")
    input.placeholder = placeholder
    input.type = type

    return input
}

function getAddBtn(text) {
    let btn = document.createElement("button")
    btn.textContent = text
    return btn
}

function getAge(year) {
    return 2026 - year
}

function getBox() {
    let div = document.createElement("div")
    return div
}

function getTable() {
    let table = document.createElement("table")
    let thead = document.createElement("thead")
    let tr = document.createElement("tr")
    let tbody = document.createElement("tbody")

    let nameTd = document.createElement("td")
    nameTd.textContent = "user Name"

    let yearTd = document.createElement("td")
    yearTd.textContent = "user Bith Year"

    let ageTd = document.createElement("td")
    ageTd.textContent = "user Age"

    let removeTd = document.createElement("td")
    removeTd.textContent = "Delete"

    tr.append(nameTd, yearTd, ageTd, removeTd)
    thead.append(tr)
    table.append(thead, tbody)

    document.body.append(table)

    return tbody
}


function getUserTr(userName, userYear, index) {

    let age = getAge(userYear)

    let tr = document.createElement("tr")
    let nameTd = document.createElement("td")
    let yearTd = document.createElement("td")
    let ageTd = document.createElement("td")
    let removeTd = document.createElement("td")

    let removeBtn = document.createElement("button")
    removeBtn.textContent = "Delete"

    removeBtn.onclick = function () {
        usersName.splice(index, 1)
        usersYear.splice(index, 1)
        render(usersName, usersYear)

    }

    nameTd.textContent = userName
    yearTd.textContent = userYear
    ageTd.textContent = age

    removeTd.append(removeBtn)

    tr.append(nameTd, yearTd, ageTd, removeTd)

    return tr

}

let box = getBox()
let addBtn = getAddBtn("Add new user")
let userNameInp = getInput("Name", "text")
let userYearInp = getInput("Birth Year", "number")

box.append(userNameInp, userYearInp)

document.body.append(box, addBtn)

let usersTable = getTable()

addBtn.onclick = function () {
    let nameValue = userNameInp.value
    let yearValue = Number(userYearInp.value)

    usersName.push(nameValue)
    usersYear.push(yearValue)

    render(usersName, usersYear)

    userNameInp.value = ""
    userYearInp.value = ""


}

function render(nameArr, yearArr) {
    usersTable.innerHTML = ""
    for (let i = 0; i < nameArr.length; i++) {
        console.log(i);
        let newUserTr = getUserTr(nameArr[i], yearArr[i], i)
        usersTable.append(newUserTr)
    }
}