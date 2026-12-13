console.log("hello world")
console.log("how are you")
console.log("I am fine")
console.log("what are you doing")
const name = "olotu"
const hobby = "gaming"
const country = "Nigeria"
console.log("my name is " + name )
console.log("my favourite hobby is " + hobby)

 
const age = 14
const status = age >= 18 ? "adult" : "minor"
console.log("i am an " + status)
console.log(age)
const day = "tuesday"
switch (day) {
    case "Monday":
        console.log("start of the week")
        break
    case "friday":
        console.log("almost the weekend")
        break
    case "saturday":
    case "sunday":
        console.log("weekend")
        break
    default:
        console.log("midweek grind")
}
 
const studentName = "olotu"
const score = 45

let grade
let message  
if (score >= 90) {
    grade = "A"
    message = "excellent work"
} else if ( score >= 80) {
    grade = "B"
    message = "good work"
} else if (score >= 70) {
    grade = "C"
    message = "good effort"
} else if (score >= 60) {
    grade = "D"
    message = "try harder"
} else {
    grade = "F"
    message = " just give up"
}
console.log("student:" + studentName)
console.log("score:" + score)
console.log("grade:" + grade)
console.log("feedback:" + message)

function greet(name) {
    console.log("welcome," + name + "!")
}
 greet("levi")
 

function add(a,b) {
    return a + b
 }
 const result = add(10,8)
 console.log(result)

function greet(name = "levi") {
    console.log("hey " + name + ", welcome")
 }
 greet("sophie")
greet()
 
const globalVar = "i exist everywhere"

function myFunction() {
    const localVar = " i only exist inside this function"
    console.log(globalVar)
    console.log(localVar)
}
myFunction()
console.log(globalVar)

sayHi()

function sayHi() {
    console.log("Hi!")
}
 
function calculateTip(bill, tipPercent) {
    const tip = bill * (tipPercent / 100)
    const total = bill + tip
    return {tip, total}
}
 
const finalScore = calculateTip(85, 20)
console.log("tip: " + (finalScore. tip))
console.log("total: " + (finalScore . total)) 
 

const input = document.getElementById("task-input")
const addBtn = document.getElementById("add-btn")
const taskList = document.getElementById("task-list")
const count = document.getElementById("count")

function updateCount() {
    const total = taskList.querySelectorAll("li").length
    const done = taskList.querySelectorAll(".done").length
    count.textContent = done + " of " + total + " task complete"
}

function addTask() {
    const text = input.value.trim()
    /* the code above is used to collect the user input*/
    if (!text) return
    /*the code above is used to check if the field is empty*/
    const li = document.createElement("li")
    li.textContent = text
    /*the code above is used to create a new variable and the content of the new variable is gotten from the user input */

    li.addEventListener("click", () => {
        li.classList.toggle("done")
        updateCount()
    })
    /* the code above is used to add and event and when you click on a task on the list it is marked done */

    taskList.appendChild(li)
    input.value = ""
    updateCount()
}
/* the code above is used to keep addding tasks to the list */
addBtn.addEventListener("click" , addTask)
input.addEventListener("keydown" , (e) => {
    if (e.key === "Enter") addTask()
})