// Create an array with 3 items of your choice. Log it.
const array = ['Mango','Banana','Licci'];
console.log(array);

//Log the length of the array from Task 1.
console.log(array.length);

// Log the item at index 0 and index 2 of the array.
console.log(array[0],array[1]);

//Change the item at index 1 to a new value. Log the array.
const change = array[1]='goyaba';
console.log(array);

//Add one item to the end of the array. Log the array.
const newItem = array.push('kitkat');
console.log(array);

//Remove the last item from the array. Log the array and the removed value.

const removeItem = array.pop();
console.log('Remove Item Name Is: ',removeItem);
console.log(array);

//Add one item to the start of the array. Log the array.
const startAddItem = array.unshift('Kolixa');
console.log(array);

//Remove the first item from the array. Log the array and the removed value.
const removeStartItem = array.shift();
console.log(array);

// Check whether the array contains a specific value. Log true or false.Practice this one at list 5 time's
const cheak = 'Mango';
if(array.includes(cheak)){
    console.log(true);
}else{
    console.log(false);
}

//Find the position of a specific value in the array. Log the number. Practice this one at list 5 time's
const find = array.indexOf('Licci');
console.log(find);

// Loop through the array with a for loop and log each item. Practice this one at list 5 time's
for(let i = 0; i<array.length; i++){
    console.log(array[i]);
}

// Loop through the array with a while loop and log each item. Practice this one at list 5 time's
let e=0;
while(e<array.length){
    console.log('Item Is: ',array[e]);
    e++;
}



