//Combine two arrays into one new array. Log the result.
const number = [2,3,4,5,6,7,8,10];
const number1 = [22,44,55];

const join = number.concat(number1);
console.log(join);

//Take a portion of an array (not the whole thing) without changing the original. Log the result.\
const slice = join.slice(3,6);
console.log(slice)
console.log('Array is not change: ', join);

//Turn an array of words into a single sentence string.
const array = ['Mango','Banana','Licci'];
const oneSentance = array.join(" ");
console.log(oneSentance)

//Check two variables (one array, one not) and log whether each is an array.

const variable1 = ['Fahad','Sabit','Noysoth','jaki'];
const variable2 = 'Shoron';
if(Array){
    console.log(Array.isArray(variable1))
}else if ( Array){
    console.log(Array.isArray(variable2));
}else{
    console.log('There is some mistake');
}

//Reverse an array of at least 5 items. Log the result.
const revarse = variable1.reverse();
console.log(revarse);

// Sort an array of names alphabetically. Log the result.
const short = variable1.sort();
console.log(short);

//Sort an array of numbers in ascending order, keeping numeric order correct (not string order).
const numberArray = [2,3,4,20,40,5,6,];
const anotherShort= numberArray.sort();
console.log(anotherShort);