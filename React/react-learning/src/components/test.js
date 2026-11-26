// console.log(2+2+"2");
// console.log(2+2+"2"-2);
// console.log("2"*2+2);
// console.log("2"*2+"2");
// console.log(2 + undefined);
// console.log(2 + null);
// console.log(typeof ("2" + null));
// console.log(this);
 function thisIS(){
    console.log(this);
    
 }

 let this2 = () => {
    console.log(this);
    
 }

//  thisIS();
//  this2();

function counterCheck(num) {
    let count = num
    return {
        increment() { count++ },
        decrement() { count-- },
        getValue() { return count }
        
    } 
}

// counterCheck(increment());
let c = counterCheck(10)

c.increment()
console.log(c.getValue());

let arrays = ["banana", "apple", "orange", "egg", "waterMelon", "strawberry", "éclair", "3", "!choco",]
let newArrays = arrays.toSorted((a, b) => a.localeCompare(b))
console.log(newArrays);
