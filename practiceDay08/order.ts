
function share(amount: number, parts: number) {  
    return Math.round(amount / parts);
}
console.log(share(1500, 3));