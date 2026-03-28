let count = 6;
let a =[];

for(let i = 1; a.length< count; i++){
    a.push(i);
}

let i = 0;
let j = 2;

while (i < count && j < count) {
    let temp = a[j];
    a[j] = a[i];
    a[i] = temp;
    i++;
    j++;
}

console.log(a);

