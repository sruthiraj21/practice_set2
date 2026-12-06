function zip(...arrays) {
    let result = [];

    let minLength = arrays[0].length;

    for (let i = 1; i < arrays.length; i++) {
        if (arrays[i].length < minLength) {
            minLength = arrays[i].length;
        }
    }

    for (let i = 0; i < minLength; i++) {
        let temp = [];

        for (let j = 0; j < arrays.length; j++) {
            temp.push(arrays[j][i]);
        }

        result.push(temp);
    }

    return result;
}

console.log(zip([1, 2, 3], ['a', 'b', 'c'], [true, false]));
function unzip(pairs) {
    let result = [];

    for (let i = 0; i < pairs[0].length; i++) {
        let temp = [];

        for (let j = 0; j < pairs.length; j++) {
            temp.push(pairs[j][i]);
        }

        result.push(temp);
    }

    return result;
}

console.log(unzip([[1, 'a'], [2, 'b']]));
