// 3) Remove Duplicates

const removeDuplicates = (arr) => {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
};

console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));


// 4) Capitalize Word

const capitalizeWord = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
};

console.log(capitalizeWord('javascript'));


// 5) Count Words

const countWords = (sentence) => {
    return sentence.trim().split(' ').filter(word => word !== '').length;
};

console.log(countWords('  Hello   world  '));


// 6) Chunk Array

const chunkArray = (arr, size) => {
    let result = [];

    while (arr.length) {
        result.push(arr.splice(0, size));
    }

    return result;
};

console.log(chunkArray([1, 2, 3, 4, 5], 2));


// 7) Range

const range = (start, end, step = 1) => {
    let result = [];

    for (let i = start; i <= end; i += step) {
        result.push(i);
    }

    return result;
};

console.log(range(1, 5, 2));


// 8) Flatten Array

const flattenArray = (nestedArr) => {
    return nestedArr.flat(Infinity);
};

console.log(flattenArray([1, [2, [3, 4]], 5]));

// .flat() — შლის მასივის შიგნით ჩაშენებულ მასივებს.

// Infinity — შლის ყველა დონეს, რამდენიც არ უნდა იყოს.