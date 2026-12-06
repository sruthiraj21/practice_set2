function countBy(arr, keyFn) {
    let result = {};

    for (let i = 0; i < arr.length; i++) {
        let key = keyFn(arr[i]);

        if (result[key] === undefined) {
            result[key] = 1;
        } else {
            result[key]++;
        }
    }

    return result;
}

console.log(countBy(
    ['apple', 'avocado', 'banana', 'cherry', 'blueberry'],
    (w) => w[0]
));