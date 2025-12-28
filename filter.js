// let arr = [1,2,3,4,5];
// console.log(arr.filter(x => x > 1));

let arr = [1,2,3,4,5];
let filterResult = arr.filter(x => x > 1);
console.log("Filter: ", filterResult);
document.getElementById('filter').innerText = filterResult;