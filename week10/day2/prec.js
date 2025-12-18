let sampleArr = ['kamal', 'sourabh','sunil', 'sudama']


// reading
console.log(sampleArr);
const newArr = sampleArr[2];
console.log(newArr)


// updataing array 

// adding at back 
sampleArr.push("kamal2");
console.log( typeof sampleArr)

// adding at front 
sampleArr.unshift("deepak")
console.log(sampleArr)

// removing using shift from Front and POP from end

sampleArr.pop();
console.log(sampleArr);

sampleArr.shift();
console.log(sampleArr);



