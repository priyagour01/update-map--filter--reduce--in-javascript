// let arr = [1,2,3,4,5];
// console.log(arr.reduce((a, b) => a + b));


let arr = [1,2,3,4,5];
let reduceResult = arr.reduce((a,b) => a + b);
console.log("Reduce: ", reduceResult);
document.getElementById('reduce').innerText = reduceResult;