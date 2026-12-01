
// 1. Positive, Negative or Zero

var num = prompt("Enter a number");

if (num > 0) {
    document.write("Positive Number<br>");
}
else if (num < 0) {
    document.write("Negative Number<br>");
}
else {
    document.write("Zero<br>");
}


// 2. Find the Largest Number

var num1 = 20;
var num2 = 45;
var num3 = 30;

if (num1 > num2 && num1 > num3) {
    document.write("Largest Number: " + num1 + "<br>");
}
else if (num2 > num1 && num2 > num3) {
    document.write("Largest Number: " + num2 + "<br>");
}
else {
    document.write("Largest Number: " + num3 + "<br>");
}


// 3. Multiplication Table

var table = prompt("Enter a number for table");

for (var i = 1; i <= 10; i++) {
    document.write(table + " x " + i + " = " + (table * i) + "<br>");
}


// 4. Count Vowels

var text = "JavaScript";
var count = 0;

for (var i = 0; i < text.length; i++) {
    if (
        text[i] == "a" ||
        text[i] == "e" ||
        text[i] == "i" ||
        text[i] == "o" ||
        text[i] == "u"
    ) {
        count++;
    }
}

document.write("Total Vowels: " + count + "<br>");


// 5. Reverse a String

var word = "hello";
var reverse = "";

for (var i = word.length - 1; i >= 0; i--) {
    reverse = reverse + word[i];
}

document.write("Original: " + word + "<br>");
document.write("Reverse: " + reverse + "<br>");
