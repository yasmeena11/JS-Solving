// // Q1

// var userName = "John";
// var userAge = 30;

// userName = window.prompt("Enter your name: ", userName);
// userAge = window.prompt("Enter your age: ", userAge);

// console.log("Hello " + userName + ", you are " + userAge + " years old.");


// // Q2 

// var egp = Number(window.prompt("Enter amount in EGP: "));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP"
// );



// // Q3 
// var x = Number(window.prompt("Enter a number: "));

// if (x % 2 == 0) {
//     console.log(x + " is an even number");
// } else {
//     console.log(x + " is an odd number");
// }



// // Q4

// var hour = Number(window.prompt("Enter the hour (0-23): "));

// if (hour >= 0 && hour < 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour < 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }



// // Q5

// var score1 = Number(window.prompt("Enter your score: "));

// var score2 = Number(window.prompt("Enter your score: "));

// var score3 = Number(window.prompt("Enter your score: "));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 90) {
//     console.log("Pass");
// } else if (average >= 50) {
//     console.log("Pass");
// } else {
//     console.log("Failed");
// }


// // Q6

// var num1 = Number(window.prompt("Enter the first number: "));
// var num2 = Number(window.prompt("Enter the second number: "));


// var operation = window.prompt("Enter the operation (+, -, *, /): ");

// switch (operation) {
//     case ("+"):
//         console.log(num1 + num2);
//         break;

//     case ("-"):
//         console.log(num1 - num2);
//         break;

//     case ("*"):
//         console.log(num1 * num2);
//         break;

//     case ("/"):
//         console.log(num1 / num2);
//         break;

//     default:
//         console.log("Invalid operation");
// }




// // Q7

// var num = Number(window.prompt("Enter a number: "));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


// // Q8

// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }



// // Q9

// var result = 1;
// for (var i = 5; i >= 1; i--) {
//     result *= i;
// }
// console.log(result);



// // Q10

// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);



// // Q11

// var num1 = Number(window.prompt("Enter a number: "));
// var num2 = Number(window.prompt("Enter another number: "));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After swapping: num1 = " + num1 + ", num2 = " + num2);





// // Q12

// var userAge = Number(window.prompt("Enter your age: "));
// var hasTicket = window.prompt("Do you have a ticket? ");

// if (userAge >= 18 || hasTicket == "yes") {
//     console.log("Access granted: true");
// }
// else {
//     console.log("Access granted: false");
// }




// // Q13

// var num1 = Number(window.prompt("Enter the first number: "));
// var num2 = Number(window.prompt("Enter the second number: "));
// var num3 = Number(window.prompt("Enter the third number: "));

// if (num1 > num2) {

//     if (num1 > num3) {
//         console.log("Largest number is: " + num1);
//     }
//     else {
//         console.log("Largest number is: " + num3);
//     }
// }
// else {
//     if (num2 > num3) {
//         console.log("Largest number is: " + num2);
//     }
//     else {
//         console.log("Largest number is: " + num3);
//     }
// }




// // Q14 

// var hour = Number(window.prompt("Enter the hour: "));
// var rate = Number(window.prompt("Enter the rate: "));

// var regular;
// var overTime;

// if (hour > 40) {
//     regular = 40 * rate;
//     overTime = (hour - 40) * rate * 1.5;
// } else {
//     regular = hour * rate;
//     overTime = 0;
// }

// var total = regular + overTime;

// console.log("Regular: $" + regular + ", Overtime: $" + overTime + ", Total: $" + total);



// // Q15

// var weight = Number(window.prompt("Enter your weight in kg: "));
// var height = Number(window.prompt("Enter your height in inches: "));
// var BMI = weight / (height * height);

// if (BMI < 18.5) {
//     console.log("Underweight");
// }
// else if (BMI >= 18.5 && BMI < 24.9) {
//     console.log("Normal weight");
// }
// else if (BMI >= 25 && BMI < 29.9) {
//     console.log("Overweight");
// }
// else {
//     console.log("Obesity");
// }





// // Q16

// var purchaseAmount = Number(window.prompt("Enter the purchase amount: "));

// var tax = purchaseAmount * 0.10;
// var discount;

// if (purchaseAmount > 100) {
//     discount = purchaseAmount * 0.05;
// }
// else {
//     discount = 0;
// }
// var finalPrice = purchaseAmount + tax - discount;

// console.log("Purchase Amount: $" + purchaseAmount, "Tax: $" + tax, "Discount: $" + discount, "Final Price: $" + finalPrice);





// // Q17

// var balance = Number(window.prompt("Enter your account balance: "));

// var operation = Number(window.prompt("Enter the operation (1 for balance, 2 for withdrawal, 3 for deposit): "));

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + balance);
//         break;

//     case 2:
//         var amount = Number(window.prompt("Enter the withdrawal amount: "));

//         balance = balance - amount;

//         console.log("Withdrew $" + amount + ". New balance: $" + balance);
//         break;

//     case 3:
//         var amount = Number(window.prompt("Enter the deposit amount: "));

//         balance = balance + amount;

//         console.log("Deposited $" + amount + ". New balance: $" + balance);
//         break;

//     default:
//         console.log("Invalid operation");
// }



// // Q18

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 3 == 0) {
//         console.log("Fizz");
//     }

//     else if (i % 5 == 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }
// }





// // Q19

// var rows = Number(window.prompt("Enter number of rows: "));

// for (var i = 1; i <= rows; i++) {
//     var row = "";

//     for (var k = 1; k <= i; k++) {
//         row += "* ";
//     }
//     console.log(row);
// }


// // Q20

// var num = (window.prompt("Enter a number: "));
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum += Number(num[i]);
// }
// console.log("Sum of digits: " + sum);


