// let arr = [1,2,3,4,5,6,7,8,9,10];
// console.log(arr.map(x => x * 2));

let arr = [ 1,2,3 ];
let mapResult = arr.map(x => x * 2);
console.log("Map: ", mapResult);
document.getElementById('map').innerText = mapResult;
