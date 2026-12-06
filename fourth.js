function chunk(arr, size) {
    let result = [];

    for (let i = 0; i < arr.length; i += size) {
        let temp = [];

        for (let j = i; j < i + size && j < arr.length; j++) {
            temp.push(arr[j]);
        }

        result.push(temp);
    }

    return result;
}

console.log(chunk([1, 2, 3, 4, 5], 2));
console.log(chunk([], 3));