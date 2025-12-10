// 1)  Alerts:


// Quections
// i) Write an alert that shows "Hello, World!"?
// ii) Show an alert with your name?
// iii) Show a number using alert()?
// iv) Store a message in a variable and show it in an alert?
// v)Combine two strings and display them in an alert?

// Answers
// i)
// alert('"Hello, World!"')
// ii)
//  alert(" M.Sami Zahid")
// iii)
//  alert(10)
// iv)
//  var uname="Sami"
//  alert(uname)
// v)
//     var fName="Sami"
//     var lName=" Zahid"
//     var fullName= fName + lName
//     alert(fullName)




// 2)Variables for Strings: Declaring and Using Text Data
  


// Quections
// i) Declare a variable userName and assign your name to it?
// ii)  Store a welcome message in a variable and alert() it?
// iii)  Combine first name and last name into one variable?
// iv) Store your favorite quote in a variable?
// v)Create a variable city and show <Welcome to [city]!= in an alert?
 
// Answers
// i)
// var uname="M.Sami Zahid"
// alert(uname)
// ii)
// var invite="Welcome"
// alert(invite)
// iii)
// var fName="Sami"
// var lName=" Zahid"
// var fullName= fName + lName;
// alert(fullName)
// iv)
// var uname='"Sami"'
// alert(uname)
// v)
// var city=["Karachi","lahore","Islamabad"]
// alert(city[0])


// 3) 3.Variables for Numbers: Storing and Using Numerical Data:



// Quections
// i)   Declare a variable age and assign your age to it?
// ii)  Store two numbers in variables and add them?
// iii) Subtract one number from another?
// iv)  Multiply two numbers stored in variables?
// v)   Show a message like: <You are 20 years old"? 

//Answers
// i)
// var age="16"
// console.log(age)
// ii)
// var num1=10
// var num2=10
// var add=+num1 + num2;
// console.log(add)
// iii)
// var num1=10
// var num2=10
// var Subtract=num1 - num2;
// console.log(Subtract)
// iv)
// var num1=10
// var num2=10
// var multiply=num1*num2
// console.log(multiply)
// v)
// var message="I am 20 years old"
// console.log(message)


// 4)Math Expressions: Performing Arithmetic Operations:



// Question
// i) Create two variables: x = 10, y = 5  add them and show result?
// ii)Subtract y from x and alert the answer?
// iii) Multiply x and y, and log result to the console?
// iv) Divide x by y?
// v) Find the remainder of x % y?


// Answer
// i)
// var x=10;
// var y=5;
// var add=x+y;
// console.log(add);
// ii)
// var x=10;
// var y=5;
// var subtract=x-y;
// console.log(subtract);
// iii)
//  var x=10;
//  var y=5;
//  var multi=x*y
//  console.log(multi)
// iv)
//  var x=10;
//  var y=5;
//  var Divide=x/y;
//  console.log(Divide)
// v)
//  var x=10;
//  var y=5;
//  var remainder=x%y
//  console.log(remainder)


// 5)Prompt: Getting Input from the User


// i)Ask the user9s name and greet them
// ii)Ask the user9s age and display it.
// iii)Ask the user for a number, double it, and show the result.
// iv) Ask for favorite colour and show a message like: <"Wow! I like blue too!"?
// v)Ask for city name, and say: <You are from [city]?

// i)
// var uname="sami"
// var namePrompt=prompt("Enter Your Name")
// if (uname===namePrompt){
//   console.log("Welcome To Class");
  
// }else {
//     console.log("You are not allow");
   
// }

// ii)
// var agePrompt=prompt("Enter Your Age")
// var age=16
// if(age==agePrompt){
//     console.log("My age is also same");
// }else{
//     console.log("Age not Right");
// }

// iii)
// var num=prompt("Enter num")
// var double=num*2
// prompt(double)

// iv)
// var wow="Enter Your Favourite Color"
// var prompt=prompt(wow)
// if(prompt == "blue"){
//     console.log('"Wow! I like blue too!"')
// }else{
//     console.log("nice color")
// }
// v)
// var text=("What is your city name")
// var promptt=prompt(text)
// var cities=["karachi"]
// if(promptt === cities[0]){
//     console.log( "You are from "+cities[0])
// }else{
//     console.log("not found")
// }


// 6)If Statement and Comparison Operators: Controlling Flow



// Question
// i).Ask user age. If age < 30, show "You're still young man"?
// ii) Ask for a number. If it's even, show "Even number"?
// iii)Compare two numbers and show which one is greater?
// iv)Ask the user for password. If correct, say "Access granted"?
// v)Use ==, ===, !=, !== to compare two values:
// == (loose equality)
// === (strict equality)
// != (loose inequality)
// !== (strict inequality


// Answer
// i)
// var promptt= prompt("Enter Your Age")
// if(promptt<=30){
//     alert("You're still young man.")
// }
// ii)
// var promptt=prompt("Enter a number")
// if(promptt%2){
//     alert("Even Number")
// }else{
    
//     alert("Not an Even Number")
// }
// iii)
// var num1=10
// var num2=20
// if(num1 > num2){
//     console.log("is greater")
// }else{
    
//     console.log("is less than")
// }
// iv)
// var promptt=prompt("Enter Password")
// var password="Sir Ibrahim"
// if(promptt===password){
//     console.log("(Correct) Enter in class")
// }else{
//     console.log("Password Incorrect")
// }
// v)
// ===)
// var num="2"
// if(num === 2){
//     console.log(num)
// }
// ==)
// var num="2"
// if(num == 2){
//     console.log(num)
// }
// !=)
// var num=2
// if(num != 2){
//     console.log(num)
// }
// !==)
// var num=2
// if(num !== 2){
//     console.log(num)
// }

