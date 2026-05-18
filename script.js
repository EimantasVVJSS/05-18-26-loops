// 1
// for(let number = 1; number <=10; number++){
//     console.log(number)
// }

// 2

// for(let number2 = 10; number2 >=1; number2--) {
//     console.log(number2)
// }

//3 

// for(let i1 = 10; i1 >= 1; i1 -= 2) {
//     console.log(i1)
// }

// 4 

// for(let i2 = 1; i2 <=5; i2++) {
//     console.log(i2 * 2)
// }

// 5
// let i3 = 0
// for(symbol in i3) {
//     if (i3 = 3) {
//         break
//     }
//     console.log(i3)
// } 



// for in 

// const array1 = [1, 5, 4, 2]
// for(key in array1) {
//     console.log(`the number ${array1[key]} is in ${key}`);
// }

// let myText = 'Nemuno ziedas';
// for(index in myText) {
//     console.log(index)
//     console.log(myText[index])
// }

// for in uzd
// 1

// const date = new Date()
// const ms = date.getMilliseconds().toString()
// for (const index in ms) {
//     console.log(ms[index])
// }


const leFamily = {
me: 33, 
father: 55,
mother: 53,
sister: 32, 
brother1: 28,
brother2: 25,
aunt: 61, 
uncle: 60,
cousin1: 37,
cousin2: 37,
grandfather1: 79,
grandmother1: 77,
grandfather2: 81,
grandmother2: 80,
cat: 3,
dog: 7, 
parrot: 2
}

// let counter = 0;

// for (key in leFamily) { 
//     console.log(leFamily[key])
//     if (leFamily[key] > 65) {
//         counter++ 
//         // console.log(counter)               
//     } 
// }
// console.log(counter)

let counter = 0;

for (key in leFamily) { 
    console.log(leFamily[key])
    if (leFamily[key] > 65) {
        counter++ 
        // console.log(counter)               
    } 
}
console.log(counter)