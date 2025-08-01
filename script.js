//ch no 1
//Q no 1
// alert('Welcome to my Web page');

//Q no 2
// alert('Error! please enter valid Password');

//Q no 3
// alert('Welcome to JS land' + "\n" + 'Happy Coding');

//Q no 4
// alert('Welcome to JS Land');
// alert("Happy Coding!");

//Q no 5
// let msg = "Hello... I can run JS in browser's console";
// alert(msg);

//Ch no 2
//Q no1
let userName;
console.log(userName)

//Q no 2
let myName = "Ansa Ansari";
console.log(myName);
 
//Q no 3
// let massage = "Hello World";
// alert(massage);

//Q no 4
// let stuName = "Ali";
// alert(stuName);

// let age = " 15 years old!";
// alert(age);

// let edu = "Certified Mobile Application Development";
// alert(edu);

//Q no 5
// let pizza = ("PIZZA " +"\n" + "PIZZ" +"\n" + "PIZ" + "\n" + "PI" +"\n" + "P");
// alert(pizza); 

//Q no 6
// let email = "ansa.hameed@gmail.com"
// alert("This is my email address " + email);

// //Q no 7
// let book = "A Smart way to learn Javascript"
// alert("I am trying to learn JS from the Book " + book);

//Q no 8
let ans = "Yah! I can write HTML content through javascript ";
document.write(ans +"<br>");

//Chapter 3
//Q no1
// let myAge = 25;
// alert("I am " + myAge + " Year old");

//Q no 3
let birthYear = 2000;
document.write("My Birthday Year is " +birthYear + "<br>");

//Qno 4
let line1 = "Ali";
let line2 = "Bags";
let line3 = 10;
document.write(line1 + " ordered " + line3 +" "+ line2 + " from XYZ Bags Store ");

//chapter 4
//Q no 1
let a = 10; 
b = 20;
c = 30;
console.log(a+b+c);

//Q no 2
//legal name
// let name;
// let myTrip;
// let ans123 ;
// let my_trip ;
// let $for ;

//illegal name
// let 1name;
// let mytrip;
// let 123r ;
// let my trip ;
// let #ghkj ;

//Q no 3
document.write("<h1>Rules of variables naming in JS </h1>")
document.write("<p>varibles only contain , numbers , $ , _ </p>")
document.write("<p>varibles must begin with a letter $ , or _ </p>")
document.write("<p>varibles names are case sensitive </p>")
document.write("<p>varibles names should not be JS keywords </p>");

//chapter 5
//Q no1
let add = 2;
let add1 = 5;
document.write("the sum of 2 and 5 is " + (add + add1) + "<br>");
document.write("the subtraction of 2 and 5 is " + (add-add1) + "<br>");
document.write("the Multiplication of 2 and 5 is " + (add*add1) + "<br>");
document.write("the Division of 2 and 5 is " + (add/add1) + "<br>");
document.write("the Modulus of 2 and 5 is " + (add%add1) +"<br>");


//Q no 2
let value;
document.write("value after varible declaration is " + value + "<br>");

value = 9;
document.write("Initial value is " + value + "<br>");

document.write("value after increment is " + (++value) + "<br>");

let newVar = value + 8;
document.write("value after addition is " + newVar + "<br>");

document.write("value after decrement is " + (--value) + "<br>");

let val1 = value % 3 ;
document.write("The remainder is " + val1 + "<br>");


//Q no 4
let ticket = 300;
let myTicket = ticket * 5;
console.log("The cost of 5 tickets is " + myTicket);

//Q no 5
let table = prompt("Enter your table number");
num = Number(table);

document.write("<h3>table of "+num + "</h3> <br>" );

for(let i = 1 ; i <=10  ; i++){
    console.log(num + "x" + i + "=" + (num * i));
}

//Q no 6
let celcius = 40;
let far = 30;

let converter = ((celcius * 9/5)+32);
console.log( "F" + "=" + converter);

let converter1 = ((far - 32) * 9/5);
console.log( "C" + "=" + converter1);

//Q no 7
let item = "pen";
let qty = 4 ;
let price = 300 ;

let item1 = " eraser";
let qty1 = 6 ;
let price1 = 200 ;
 

let shippingCharges = 250 ;

let total = ((qty * price) + (qty1 * price1) + shippingCharges );

console.log( qty  + item + " price is = " +  qty * price );
console.log( qty1 + item1 + " price is = " +  qty1 * price1 );
console.log("Shipping Charger is = " + shippingCharges);
console.log("Total amount is = " + total );

