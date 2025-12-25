//  ====================
//   CHAPTER 6 , 7 ,8 , 9 
// =====================

// Q1

 document.writeln(" Q1 "  + "<br>" + "<br>" )



var a = 10 ;
// let b = ++a ;
console.log(a)

document.writeln("Result :   "  + "<br>"   )
document.writeln("..................................... "  + "<br>"   )


document.writeln(" The Value of ++a  is: " + a + "<br>" + "<br>" );

document.writeln("Value of ++a is: " + (++a) + "<br>" );
document.writeln("Now the value of a is: " +  a  + "<br>" + "<br>" )


  
 document.writeln("Value of a++ is: " + (a++) + "<br>" );
 document.writeln("Now the value of a is: " +  a  + "<br>" + "<br>" )


 

 
  document.writeln("The value of --a is: " + (--a) + "<br>");
  document.writeln("Now the value of a is: " +  a  + "<br>" + "<br>" )

  document.writeln("The value of --a is: " + (a--) + "<br>");
  document.writeln("Now the value of a is: " +  a  + "<br>" + "<br>" )






  // Q2
 document.writeln("Q2 "  + "<br>" )



var a = 2 
var b = 1

var result = --a - --b + ++b +b-- ;




document.writeln("a = " + a + "<br>");
  document.writeln("b = " + b + "<br>");
  document.writeln ("result = " + result + "<br>" + "<br>")



// Q3 

var spec = prompt ("apna name enter karein ")

alert ("hello   "  +  spec + "  welcome to our website "   ) ;



// Q5


var num = prompt ("enter a number ")


if (num ===""||num ===  null ){
  num = 5 ;
}

document.writeln( "Table of " + num + "<br>" + "<br>" )

for (var i = 1 ; i <= 10 ; i++){
  document.writeln(num  + "x" + i + "=" + (num*i) + "<br>")
}

// Q6 


// (a) 

var user = prompt ("Enter first Subject Name ")

var subject1 = prompt ("Enter a First  Subject Name ")
var subject2 = prompt ("Enter a Second   Subject Name ")
var subject = prompt ("Enter a third  Subject Name ")

// (b) 


var subject1 = prompt ("Enter a First  Subject Name ")
var subject2 = prompt ("Enter a Second   Subject Name ")
var subject3 = prompt ("Enter a third  Subject Name ")

var totalMarks = 100 

// (c) 

var subject1 = prompt ("Enter a First  Subject Name ")
var subject2 = prompt ("Enter a Second   Subject Name ")
var subject3 = prompt ("Enter a third  Subject Name ")

var totalMarks = 100 


var obtainedMarks1 = prompt ("Enter obtained marks for first subject  ")
var obtainedMarks2 = 56 
var obtainedMarks3 = 92


// (d) 

var subject1 = prompt ("Enter a First  Subject Name ")
var subject2 = prompt ("Enter a Second   Subject Name ")
var subject3 = prompt ("Enter a third  Subject Name ")

let totalMarks = 100 



var obtainedMarks2 = prompt ("Enter obtained marks for second  subject  ")
var  obtainedMarks3 = prompt ("Enter obtained marks for third  subject  ")


// (e)  

var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");

let totalmarks = 100;

let obtainedMarks1 = Number(prompt("Enter obtained marks for first subject"));
let obtainedMarks2 = Number(prompt("Enter obtained marks for second subject"));
let obtainedMarks3 = Number(prompt("Enter obtained marks for third subject"));


let totalobtained= obtainedMarks1 + obtainedMarks2  + obtainedMarks3

percentage = (totalobtained/(totalmarks*3))*100


document.writeln (subject1 + " " +  obtainedMarks1 +  "/" + totalmarks + "<br>"  ) ;
document.writeln(subject2 + " " +obtainedMarks2 + "/" + totalmarks + "<br>" ) ;
document.writeln(subject3 + " " +obtainedMarks3 + "/" + totalmarks + "<br>"); 
document.wrieln("Total :" + totalobtained + "/" + totalmarks + "<br>")
  document.writeln("Percentage: " + percentage.toFixed(2) + "%");


      

