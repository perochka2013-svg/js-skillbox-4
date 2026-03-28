let n = 0;
let m = 100;
let count = 100;
let a = [];

while(a.length < count){
    let range = Math.abs(m - n);
    let min = Math.min (n, m);
    let NumberInRange = Math.round(Math.random() * range);
    let result = min + NumberInRange;
    
    a.push(result)
}

console.log(a);