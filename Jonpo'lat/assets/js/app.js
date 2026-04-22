// // 1 vazifa
let son = +prompt("Son kiriting", '');

function juftToq(son) {
    if (son % 2 === 0) {
        alert("Kiritilgan son juft")
    } else {
        alert("Kiritilgan son toq")
    }
}

juftToq(son);

// //2 vazifa
let num1 = +prompt("Son kiriting", '');
let num2 = +prompt("Son kiriting", '');

if (num1 > num2) {
    alert(`Birinchi son: ${num1} katta`)
} else {
    alert(`Ikkinchi son: ${num2} katta`)
}

// // 3 vazifa
let yil = Number(prompt("Tug'ulgan yilingizni kiritig:"));
alert(2026 - yil);

// // 4 vazifa 
let a = +prompt("Son kiriting", '');
let b = +prompt("Son kiriting", '');
let c = +prompt("Son kiriting", '');


function engKattaTop(a, b, c) {
    return `${Math.max(a, b, c)} soni eng katta`;
}
alert(engKattaTop(a, b, c));

// 5 vazifa
let x = +prompt("Son1 kiriting", '');
let y = +prompt("Son2 kiriting", '');
alert(`x + y = ${x + y},    x - y = ${x - y},   x * y = ${x * y},   x / y = ${x / y}`);

// // 6 vazifa
let yigindi = 0;

for (let i = 1; i <= 10; i++) {
    yigindi += i;
}
alert(`1 dan 10 gacha bolgan sonlar yigindisi: ${yigindi}`);