// 3 way to reverse array


// Using .reverse() method
const poor = ['Elon', 'Bill', 'Mark', 'Abid']
const reverse = poor.reverse()
console.log (reverse);


// Using for of loop:

const marks = [65, 54, 98, 65, 78, 32, 654, 897, 321]
const rev_marks = []
for (const mark of marks){
    console.log (mark)
    rev_marks.unshift(mark)
}
console.log (rev_marks)



// Using for loop:

const numbers = [6545, 65, 89, 654, 321, 12]
const revNum = []
for (let i = 0; i < numbers.length; i++){
    const num = numbers[i]
    console.log (num)
    revNum.unshift(num)
}
console.log (revNum)


// Using for loop in reverse
const revNumber = []
for (let i = numbers.length - 1; i >= 0; i--){
    const number = numbers[i]
    console.log (number)
    revNumber.push(number)
}
console.log (revNumber)
