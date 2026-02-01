const colors = ['red', 'blue', 'green', 'yellow', 'orange'];


const rev_colors = [];

for (const color of colors){
    console.log (color);
    rev_colors.unshift(color)
}
console.log (rev_colors);