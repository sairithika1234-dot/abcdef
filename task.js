//positive or negative 

function number(a) {
    if (a > 0) {
        console.log("positive number");
    } else if (a < 0) {
        console.log("negative number");
    } else {
        console.log("It is zero");
    }
}
number(10);

// eligible to vote 
function voting(a) {
    if (a >= 18) {
        console.log("eligible to vote");
    } else {
        console.log("not eligible");
    }
}
voting(12);

//largest number 
function largest(a, b, c) {
    if ((a > b) && (a > c)) {
        console.log("a is greatest");
    } else if ((b > a) && (b > c)) {
        console.log("b is greatest");
    } else {
        console.log("c is greatest");
    }
}
largest(20, 45, 30);

//leap year
function leapyear(a) {
    if (a % 4 == 0) {
        console.log("It is leap year");
    } else {
        console.log("Not a leap year");
    }
}
leapyear(2004);

// student grades
function grades(a) {
    if (a > 90) {
        console.log("A* grade");
    } else if ((a > 80) && (a < 90)) {
        console.log("A grade");
    } else if ((a > 70) && (a < 80)) {
        console.log("B grade");
    } else if ((a > 60) && (a < 70)) {
        console.log("C grade");
    } else {
        console.log("D grade");
    }
}
grades(67);

//divisibility
function divisible(a) {
    if ((a % 3 == 0) && (a % 5 == 0)) {
        console.log("Divisible by 3 and 5");
    } else {
        console.log("Not Divisible by 3 and 5");
    }
}
divisible(30);

// simple calculator
function calculator(a, b, operator) {
    if (operator == "+") {
        console.log(a + b);
    } else if (operator == "-") {
        console.log(a - b);
    } else if (operator == "*") {
        console.log(a * b);
    } else if (operator == "/") {
        console.log(a / b);
    } else {
        console.log("Invalid Operator");
    }
}
calculator(20, 10, "+");

// vowels or consonants
function vowel(a) {
    if (
        a == "a" || a == "e" || a == "i" ||
        a == "o" || a == "u" ||
        a == "A" || a == "E" || a == "I" ||
        a == "O" || a == "U"
    ) {
        console.log("Vowel");
    } else {
        console.log("Consonant");
    }
}
vowel("e");

// triangles
function triangle(a, b, c) {
    if ((a == b) && (b == c)) {
        console.log("Equilateral Triangle");
    } else if ((a == b) || (b == c) || (a == c)) {
        console.log("Isosceles Triangle");
    } else {
        console.log("Scalene Triangle");
    }
}
triangle(5, 5, 8);

// Even numbers between 1 and 100
for (let i = 1; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// Sum of odd numbers
let i = 1;
let sum = 0;
while (i <= 50) {
    if (i % 2 != 0) {
        sum = sum + i;
    }
    i++;
}
console.log("Sum of odd numbers =", sum);

// Multiplication Table
let num = 7;
let j = 1;
console.log("Multiplication Table of", num);
do {
    console.log(num + " x " + j + " = " + (num * j));
    j++;
} while (j <= 10);

//factorial
let fact = 5;
let factorial = 1;
for (let i = 1; i <= fact; i++) {
    factorial = factorial * i;
}
console.log("Factorial =", factorial);

// Number of digits
let number1 = 12345;
let count = 0;
while (number1 > 0) {
    count++;
    number1 = Math.floor(number1 / 10);
}
console.log("Number of digits =", count);

// reverse a number
let number2 = 12345;
let reverse = 0;
while (number2 > 0) {
    let rem = number2 % 10;
    reverse = reverse * 10 + rem;
    number2 = Math.floor(number2 / 10);
}
console.log("Reverse =", reverse);

//palindrome
let number3 = 121;
let temp = number3;
let rev = 0;
while (temp > 0) {
    let rem = temp % 10;
    rev = rev * 10 + rem;
    temp = Math.floor(temp / 10);
}
if (number3 == rev) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}

// Sum of digits 
let number4 = 456;
let total = 0;
do {
    let rem = number4 % 10;
    total = total + rem;
    number4 = Math.floor(number4 / 10);
} while (number4 > 0);
console.log("Sum of digits =", total);

// Prime numbers between 1 and 50
for (let i = 2; i <= 50; i++) {
    let prime = true;

    for (let j = 2; j < i; j++) {
        if (i % j == 0) {
            prime = false;
            break;
        }
    }

    if (prime) {
        console.log(i);
    }
}

// accepting numbers until it is 0
let numbers = [12, 25, 18, 40, 0];
let index = 0;

do {
    console.log(numbers[index]);
    index++;
} while (numbers[index - 1] != 0);