
var num = 15;

if (num % 2 == 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


var a = 25;
var b = 40;
var c = 15;

if (a > b && a > c) {
    console.log("A is largest");
} else if (b > a && b > c) {
    console.log("B is largest");
} else {
    console.log("C is largest");
}


var num = 5;

for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


var sum = 0;

for (var i = 1; i <= 10; i++) {
    sum = sum + i;
}

console.log("Total: " + sum);


for (var i = 20; i >= 1; i--) {
    console.log(i);
}
