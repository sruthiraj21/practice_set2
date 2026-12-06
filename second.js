function product(...arrays) {
    let result = [];

    if (arrays.length === 0) {
        return [[]];
    }

    for (let i = 0; i < arrays.length; i++) {
        let newResult = [];

        for (let j = 0; j < arrays[i].length; j++) {
            if (i === 0) {
                newResult.push([arrays[i][j]]);
            } else {
                for (let k = 0; k < result.length; k++) {
                    newResult.push([...result[k], arrays[i][j]]);
                }
            }
        }

        if (i === 0) {
            result = newResult;
        } else {
            result = newResult;
        }
    }

    return result;
}

function triples(n) {
    let result = [];

    for (let a = 1; a <= n; a++) {
        for (let b = a + 1; b <= n; b++) {
            for (let c = b + 1; c <= n; c++) {

                if (a * a + b * b === c * c) {
                    result.push([a, b, c]);
                }

            }
        }
    }

    return result;
}

console.log(triples(13));