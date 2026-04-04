let array = [9,5,38,48,6];
let n = 6;

for(arr of array){
    let arr = array.indexOf(n);
    if (arr > 0) {
        console.log(' индекс элемента =', arr);
        break;
    } else {
        console.log('элемент не найден');
        break;
    }
   
    }