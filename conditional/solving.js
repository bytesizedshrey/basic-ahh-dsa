//accept 2 number and tell the greatest
let prompt = require('prompt-sync')()

let number1 = Number(prompt('Enter The Number : '))
let number2 = Number(prompt('Enter The Number : '))

if(number1 > number2){
    console.log('HEY number 2 , Number 1 is greater then you bruh...')
}else {
    console.log('BRUH, number 2 is greater then you number 1.')
}

// check odd or even

if(number1 % 2 === 0){
    console.log('even')
}else{
    console.log('odd')
}

// accept the year is leap or not

let year = Number(prompt('Enter the year : '))

 if(year % 4 === 0 && year % 100 != 0){
    console.log('leap year')
 } else if(year % 400 == 0) {
    console.log('leap year')
 } else {
    console.log('no leap year...')
 }