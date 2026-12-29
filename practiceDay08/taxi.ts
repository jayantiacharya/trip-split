/*function taxi(km: number, rate = 50) {
    return km * rate;
    }*/
const taxi = (km: number, rate= 50) => km * rate;
    console.log(taxi(10)); //500
    console.log(taxi(10, 60)); //600
    console.log(taxi(10, undefined)); // 500