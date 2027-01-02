function toRupees(amount: number | string): number {
  if (typeof amount === "string") {
    return Number(amount);
  } else {
    return amount;
  }
}
console.log(toRupees(800) + toRupees("700"));