// const user1 = 'mutasim';
// const user2 = 'tasnim';
// const user3 = 'shawon';

// const set = new Set();

// set.add(user1)
// set.add(user2)
// set.add(user3)
// console.log(set);



/*Remove duplicates using forEach  */

const arr = ['apple', 'orange', 'tomato', 'apple', 'banana']

// const removeDuplicates = arr => {
//     const newArr = [];

//     arr.forEach(element => {
//         if (!newArr.includes(element)) {
//             newArr.push(element)
//         }
//     });

//     return newArr;
// }

// console.log(removeDuplicates(arr));


/* Remove duplicates using set */

const removeDuplicates = arr => {
    const set = new Set(arr);
    return set;
}

console.log(removeDuplicates(arr));
