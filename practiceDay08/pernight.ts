function perNight(total: number, nights: number) {
    if (nights <= 0) {
        throw new Error(`Bad nights: ${nights}`);
    }

    return Math.round(total / nights);
}

console.log(perNight(6000, 2)); // 3000
console.log(perNight(6000, 4)); // 1500
console.log(perNight(6000, 0)); // Error: Bad nights: 0