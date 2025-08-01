let a = 10;
document.write("The value of a is: " + a + "<br>");

a = ++a;
document.write("The value of ++a is: " +a + "<br>");
document.write("Now the value of a is :" +a + "<br>");

a++;
document.write("The value of a++ is: " +(a - 1) + "<br>");
document.write("Now the value of a is :" +a + "<br>");


a = --a;
document.write("The value of --a is: " + a + "<br>");
document.write("Now the value of a is :" + a + "<br>");


document.write("The value of a-- is: " + a + "<br>");
a--;
document.write("Now the value of a is :" + a + "<br>");

//Q no 2
let a1 =2 ;
b1 =  1;
 
let result = --a1 - --b1 + ++b1 + b1--; 
document.write( "Result is = " + result + "<br>");

console.log( "a1=1" + "-" + "b1 =0" + "+" + "b1 =1" + "+" + "b1 =1");

//Qno 3
// let greet = prompt("Enter your name!");
// alert("Welcome "+ greet);

//Qno 4
// let first= prompt("Enter table number");
// let sec = prompt("Enter table length");
   
// let table=first
// for(let i=1;i<=sec;i++){
//     document.write(`${table}x${i}=${table*i}`,"<br>");
//   }
  
//Q no 5
let sub1 = prompt("Enter your 1st subject");
let sub2 = prompt("Enter your 2nd subject");
let sub3 = prompt("Enter your 3rd subject");

let mark1 = prompt("Enter your marks " + sub1);
let mark2 = prompt("Enter your marks " + sub2);
let mark3 = prompt("Enter your marks " + sub3);

let totalpersubmarks = 100;

mark1 = Number(mark1);
mark2 = Number(mark2);
mark3 = Number(mark3);


let obtain = mark1 + mark2 + mark3;
let total =  totalpersubmarks * 3 ;
let percentage = ( obtain / total) * 100 ;


document.write("<h3>Student result</h3>")
document .write("Student obtain marks = " + obtain + "<br>");
document.write( " Total marks =" + total + "<br>");
document.write(" The student result is =" + percentage.toFixed(2) + "%<br>");




