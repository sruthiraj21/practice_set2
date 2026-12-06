function range(start, end, step = 1) {
    let result = [];

    if (end === undefined) {
        end = start;
        start = 0;
    }

    if (step > 0) {
        for (let i = start; i < end; i += step) {
            result.push(i);
        }
    } else if (step < 0) {
        for (let i = start; i > end; i += step) {
            result.push(i);
        }
    }

    return result;
}

function squaresOfEvens(n) {
    let result = [];

    for (let i = 0; i < n; i++) {
        if (i % 2 === 0) {
            result.push(i * i);
        }
    }

    return result;
}

console.log(range(5));
console.log(range(2, 10, 3));
console.log(range(5, 0, -2));
console.log(squaresOfEvens(10));