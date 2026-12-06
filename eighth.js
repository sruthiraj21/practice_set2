function windows(arr, k) {
    let result = [];

    for (let i = 0; i <= arr.length - k; i++) {
        let temp = [];

        for (let j = i; j < i + k; j++) {
            temp.push(arr[j]);
        }

        result.push(temp);
    }

    return result;
}

console.log(windows([1, 2, 3, 4, 5], 3));
console.log(windows([1, 2], 3));

function movingAverage(arr, k) {
    let result = [];

    for (let i = 0; i <= arr.length - k; i++) {
        let sum = 0;

        for (let j = i; j < i + k; j++) {
            sum += arr[j];
        }

        result.push(sum / k);
    }

    return result;
}

console.log(movingAverage([10, 20, 30, 40], 2));