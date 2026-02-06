// Code Snippet 30: 

// let i = 1;
// let sum = 0;

// while (i <= 10) {
//     sum = sum + i;
//     i++;
// }

// document.write("The sum of numbers from 1 to 10 is:" + sum);

// completed

// Code Snippet 31:

// let num = prompt("Enter Any Number");
// let result = 0;

// document.write("Multiples of:" + num + "<br/>" );
// for(let i = 1; i<=10; i++){
//     result = num*i;

//     document.write(num + "x" + i + "=" + result + "<br/>");
// }

// completed

// Code Snippet 32:

// let Ans = " ";
// do{
//     Ans=prompt("Capital of Pakistan:","");
// }
// while(Ans!="islamabad");
// alert("Correct! Capital of Pakistan is : "+ Ans);

// completed


// Code Snippet 33:

// let Number = parseInt(prompt("Enter Number: ", " "));
// let Num = 2;

// while (Num <= Number - 1) {
//     if (Number % Num == 0) {
//         alert("Not a prime number: " + Number);
//         break;
//     }
//     Num++;

// }
// if (Num == Number) {
//     alert("It's a prime number: " + Number);
// }

// completed

// Code Snippet 34:

// for (let i = 0; i <= 15; i++) {
//     if (i % 2 !== 0) {
//         continue;
//     }
//     console.log(i);
// }

// Completed

// Code Snippet 35:

// let fruits = newArray(3);
// fruit[0] = "Apple";
// fruit[1] = "Banana";
// fruit[2] = "Blue berry";

// let fruits = newArray("Apple" , "Banana" , "Blue berry");

// Completed

// Code Snippet 36:

// let newArray = ["Ali", "Arham", "Abdullah"];
// alert("List of students:\n" + newArray[0] + ", " + newArray[1] + ", " + newArray[2]);

// completed

// Code snippet 37:

// let sum = 0;
// let marks = new Array(5);
// for (let i = 0; i < marks.length; i++) {
//     marks[i] = parseInt(prompt("Enter your marks: ", ""));
//     sum = sum + marks[i];
// }

// document.write("The total sum is: " + sum);

// Completed

// Code Snippet 38:

// let employee = [];

// employee[0] = ['John', 25, 'California'];
// employee[1] = ['David', 29, 'New Jersey'];

// document.write('<h3>Employee Details</h3>');
// document.write('<p><b>Name:</b> ' + employee[0][0] + '</p>');
// document.write('<p><b>Location:</b> ' + employee[0][2] + '</p>');
// document.write('<p><b>Name:</b> ' + employee[1][0] + '</p>');
// document.write('<p><b>Location:</b> ' + employee[1][2] + '</p>');

// Completed

// Code Snippet 39:

// let products = [
//     ['Laptop', 80000, 5],
//     ['Mobile', 45000, 10],
//     ['Headphones', 3000, 15]
// ];

// document.write('<h3>Product Details</h3>');

// for (let i = 0; i < products.length; i++) {
//     document.write('<p>');
//     document.write('<b>Name:</b> ' + products[i][0] + '<br>');
//     document.write('<b>Price:</b> ' + products[i][1] + '<br>');
//     document.write('<b>Quantity:</b> ' + products[i][2]);
//     document.write('</p>');
// }

// Completed

// Code Snippet 40:

// let products = [
//     ['Laptop', 80000, 5],
//     ['Mobile', 45000, 10]
// ];

// console.log(products[0][0]);

// products[1][1] = 40000;
// products.push(['Tablet', 60000, 4]);

// for (let i = 0; i < products.length; i++) {
//     console.log(products[i]);
// }

// completed

// Code Snippet 41:

// let products = [
//     ['Laptop', 80000, 5],
//     ['Mobile', 45000, 10],
//     ['Headphones', 3000, 15]
// ];

// document.write("<h3>Product Details</h3>");

// for (let i in products) {
//     document.write(
//         "Name: " + products[i][0] +
//         ", Price: " + products[i][1] +
//         ", Quantity: " + products[i][2] +
//         "<br>"
//     );
// }?

// Completed