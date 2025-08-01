// let city = prompt("Enter your city name").toLowerCase();

// if(city=== "karachi"){
//     document.write("Welcome to the city of Lights"  + "<br>")
// }else if( city === "lahore"){
//     document.write("Welcome to the city of garden and culters" + "<br>")
// }else if( city === "peshawar"){
//     document.write("Welcome to the city of flowers" + "<br>")
// }else if( city === "sukkur"){
//     document.write("Welcome to the city of Gate way of sindh" + "<br>")
// }else {
//     document.write("Welcome to Pakistan!" + "<br>")
// }

// //Q no 2
// let gender = prompt("Enter your gender:" + "\n" + "1-Male" + "\n" + "2-Female").toLowerCase()

// if(gender === "male"){
//    document.write("Good Morning Sir!")
// }else if(gender === "female"){
//     document.write("Good Morning Ma'am!")
// }

//Q no 3
// let traffic = prompt("Enter Traffic light color for information").toLowerCase();

// if( traffic === "red"){
//     document.write("Must stop")
// }else if(traffic === "yellow"){
//     document.write("Ready to move")
// }else if(traffic === "green"){
//     document.write("Move Now")
// }

//Q no 4
// let fuel = prompt("Enter how much amount of fuel in your vehicle (in liters) :");

// fuel = parseFloat(fuel);

// if(fuel < 0.25){
//     document.write("Please refill the fuel in your vehicle")
// }else{
//     document.write("fuel level is sufficiant")
// }

//Q no 5
// var a = 4; 
// if (++a === 5){ 
// alert("given condition for variable a is true"); 
// }

// var b = 82; 

// if (b++ === 83){ 
// alert("given condition for variable b is true"); 
// } 

// var c = 12; 

// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 

// if (c === 13){ 
// alert("condition 2 is true"); 
// } 

// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 

// if(c === 14){ 
// alert("condition 4 is true"); 
// } 
// var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 

// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 

// if (true){ 
// alert("True"); 
// } 

// if (false){ 
// alert("False"); 
// } 
 
// if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// }

//Q no 6
// let num1 = prompt("Enter 1st subject marks!");
// let num2 = prompt("Enter 2nd subject marks!");
// let num3 = prompt("Enter 3rd subject marks!");
// let total = prompt("Enter total number for calculation");
// document.write( "Total number is = "+ total + "<br>");

// num1 = Number(num1)
// num2 = Number(num2)
// num3 = Number(num3)
// total = Number(total)

// let obtainMarks = num1 + num2 + num3;
// document.write("Obtain Marks = " +obtainMarks + "<br>")

// let percentage = ( obtainMarks / total) * 100;
// document.write("Percentage =" + percentage.toFixed(2) + "%<br>");

// if(percentage <= 40){
//     document.write("Grade = Fail");
// }else if(percentage <= 60){
//     document.write( "Grade = D")
// }else if(percentage <= 70){
//     document.write( "Grade = C")
// }else if(percentage <= 80){
//     document.write( "Grade = B")
// }else if(percentage <= 90){
//     document.write( "Grade = A")
// }else if(percentage <= 100){
//     document.write("Grade = A+1")
// }else {
//     document.write("Your result does not found")
// }


//Q no 7
// let myNumber = 6;
// let num = prompt("Guess the number! " + "\n" + "Number is between 1 to 10");
// num = Number(num);

// if(myNumber === num){
//     console.log("Bingo! Correct answer")
// }else{
//     console.log("Close enough to right answer")
// }

//Q no 8
// let check = prompt("Enter a number");
// check = Number(check);

// if(check % 3=== 0){
//     alert("The number is divisible by 3")
// }else {
//     alert("Not divisible by 3")
// }
 
//Q no 9
// let  input = prompt("Enter any number");


// if(input % 2 !==0){
//     console.log("this is an odd number")
// }else{
//     console.log("this is an even number")
// }

//Q no 10
// let temp = prompt("Enter the Temperature");

// if(temp > 40){
//     console.log("It is too Hot outside")
// }else if(temp > 30){
//     console.log("The  Weather today is normal")
// }else if(temp > 20){
//     console.log("Today's Weather is Cold")
// }else if(temp > 10){
//     console.log("OMG! Today's weather is so cold ")
// }else{
//     console.log("It's frezzing outside STAY SAFE!")
// }

//Q no 11
let a = prompt("Enter first number");
let b = prompt("Enter second number ");
let operator = prompt("Enter operator");

a = Number(a);
b = Number(b);

if(operator === "+"){
    alert("Result is " + (a+b))
}else if(operator === "-"){
    alert( "Result is " + (a-b))
}else if(operator === "*"){
    alert("Result is " + (a * b))
}else if(operator === "/"){
    alert("Result is " + (a / b))
}else if(operator === "%"){
    alert("Result is " + (a % b))
}else{
    alert("Not valid value")
}