//Task 1 — Employee Eligibility
console.log("Task 1 — Employee Eligibility");
var empName = prompt("Enter employee name:");
let empAge = prompt("Enter age:");
let experience = prompt("Enter experience:");
let salary = prompt("Enter salary:");
if(empAge >= 21 && experience >=1 && salary >=20000){
    console.log("Emplyoee is eligible");
}
else if(empAge<21){
    console.log("Emplyoee is not eligible. Because age is below 21");
}
else if(experience<1){
    console.log("Emplyoee is not eligible. Because experience is below 1 year");
}
else{
    console.log("Emplyoee is not eligible. Because salary is below 20000");
}


//Task 2 — ATM Withdrawal
console.log("Task 2 — ATM Withdrawal")
let balance1 = 10000
let withdrawalAmt = prompt("Enter the withdrawal amount")
if(withdrawalAmt > 0 && withdrawalAmt <= balance1 && withdrawalAmt % 100 ===0){
    balance1= balance1 - withdrawalAmt
    console.log("Withdrawal successful")
    console.log("Remaining balance: ", balance1);
}
else if( withdrawalAmt<=0){
    console.log("Invaid amount")
}
else if( withdrawalAmt > balance1){
    console.log("Amount is insufficient")
}
else{
    console.log("Withdrawal amount should be a multiple of 100")
}


//Task 3 — Login System with 3 Attempts
console.log(" Task 3 — Login System with 3 Attempts");
let correctUsername = "admin"
let correctPassword = "12345"
let attempt = 0
while(attempt<3){
    var userName = prompt("Enter User Name : ")
    let password = prompt("Enter the password : ")
    attempt++;

    if(userName === correctUsername && password === correctPassword){
        console.log("Login Successful");
        break;
    }
    else if(attempt===3){
        console.log("Account is locked");
    } 
    else {
        console.log("Invalid username or password");
    }
}


//Task 4 — Student Grade System
console.log("Task 4 — Student Grade System");
let Maths = Number(prompt("Enter Math mark : "));
let English = Number(prompt("Enter English mark : "));
let Science = Number(prompt("Enter Science mark : "));
let Social = Number(prompt("Enter Social mark : "));
let Computer = Number(prompt("Enter Computer mark : "));


let total = Maths + English + Science + Social + Computer
let average = total/5
let grade
console.log("Total Marks : ", total);
console.log("Average Marks : ", average);
if(average>=90){
    grade = "A";
}
else if(average>=80){
    grade = "B";
}
else if(average>=70){
    grade = "C";
}
else if(average>=60){
    grade = "D";
}
else{
    grade = "F";
}

console.log("Grade : ", grade);



// Task 5 — Number Pattern
console.log("Task 5 — Number Pattern");
console.log("For loop - Method 1")
for(let i=1;i<=5;i++){
    console.log(i);
}

console.log("For loop - Method 2")
for(let i=5;i>=1;i--){
    console.log(i);
}

console.log("For loop - Method 3(while loop)")
let i=1
let result = ""
while(i<=5){
    result = result + i + " "
    i++
}
console.log(result);



//Task 6 — Shopping Cart
console.log("Task 6 — Shopping Cart");
let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
let prices = [50000, 1000, 2000, 15000];
let totalPrice = 0
for(let i=0; i< products.length; i++){
    console.log(products[i] + " : " + prices[i]);
    totalPrice = totalPrice + prices[i]
}
console.log("Total Price : ", totalPrice)



//Task 7 — Employee Object
console.log("Task 7 — Employee Object");
let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Software Engineer",
    salary: 45000
};
for(let i in employee){
    console.log(i," : ",employee[i]);
}
function calculateBonus(){
    if(employee.salary>=40000){
        console.log("Bonus = 5000");
    }
    else{
        console.log("Bonus = 3000");
    }
}
calculateBonus()


//Task 8 — Bank Account Functions
console.log("Task 8 — Bank Account Functions");
function deposit(balance,amount){
    return balance + amount
}
function withdraw(balance,amount){
    return balance - amount
}
function checkBalance(balance){
    return balance
}
let balance = 10000
console.log("Initial Balance : ",balance);

balance = deposit(balance,5000)
console.log("Deposited : ₹5000");

balance = withdraw(balance,2000)
console.log("Withdrawan : ₹2000");

balance = checkBalance(balance)
console.log("Current balance : ₹", balance);



// Task 9 — Callback Calculator
console.log(" Task 9 — Callback Calculator");
function add(a,b){
    return a+b
}
function sub(a,b){
    return a-b
}
function mul(a,b) {
    return a*b
}
function div(a,b) {
    return a/b
}
function calculate(callback,a,b){
    return callback(a,b)
}

console.log("addition : ",calculate(add, 20, 10));
console.log("subtaction : ",calculate(sub, 20, 10));
console.log("multiplication : ",calculate(mul, 20, 10));
console.log("division : ",calculate(div, 20, 10));
