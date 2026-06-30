//print natural number upto n value. 
let prompt = require('prompt-sync')()

let n = Number(prompt('Enter a number : '))

// for(let i = 0 ; i <= n ; i++){
//     console.log(i)
// }

// //reverse
// for(let i = n ; i >= 1 ; i--){
//     console.log(`reverse ${i}`)
// }

//take a number as input and print its table
for(let i = 1; i<= 10; i++){
    console.log(n * i)
}
