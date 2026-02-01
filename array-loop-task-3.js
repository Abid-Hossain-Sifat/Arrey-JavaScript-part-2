var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
let concatNumber = '';

for (let number of numbers){
    
    // console.log (number);
    concatNumber = concatNumber.concat (number);
    // number++
    // console.log (concatNumber)
}
console.log (concatNumber);