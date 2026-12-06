function flatten(arr, depth = 1) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {

        if (Array.isArray(arr[i]) && depth > 0) {
            result.push(...flatten(arr[i], depth - 1));
        } else {
            result.push(arr[i]);
        }

    }

    return result;
}

console.log(flatten([1, [2, [3, [4]]]]));

console.log(flatten([1, [2, [3, [4]]]], Infinity));