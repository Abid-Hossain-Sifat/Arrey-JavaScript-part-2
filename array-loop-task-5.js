const original = [1, 2, 3];
console.log ('Original:', original);
const copy = original.slice (0);
// console.log (copy);
copy[0] = 99;
console.log ('Copy:', copy);