const trip = "Pokhara trip";
const people = 4;

const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;

let total = 0;
total = total + sitaPaid;
total = total + hariPaid;
total = total + gitaPaid;
total = total + ramPaid;

const share = total / people;
const sitaBalance = sitaPaid - share;
const hariBalance = hariPaid - share;
const gitaBalance = gitaPaid - share;
const ramBalance = ramPaid - share;

console.log(`${trip}: ${people} people, Rs ${total} in all`);
console.log(`Each share: Rs ${share}`);

const check = sitaBalance + hariBalance + gitaBalance + ramBalance;
const message = check === 0 ? "Balances add up to 0" : "Balances are wrong";
console.log(message);

if (sitaBalance < 0) {
  console.log(`Sita owes Rs ${-sitaBalance}`);
} else if (sitaBalance > 0) {
  console.log(`Sita gets back Rs ${sitaBalance}`);
} else {
  console.log("Sita is settled");
}

if (hariBalance < 0) {
  console.log(`Hari owes Rs ${-hariBalance}`);
} else if (hariBalance > 0) {
  console.log(`Hari gets back Rs ${hariBalance}`);
} else {
  console.log("Hari is settled");
}

if (gitaBalance < 0) {
  console.log(`Gita owes Rs ${-gitaBalance}`);
} else if (gitaBalance > 0) {
  console.log(`Gita gets back Rs ${gitaBalance}`);
} else {
  console.log("Gita is settled");
}

if (ramBalance < 0) {
  console.log(`Ram owes Rs ${-ramBalance}`);
} else if (ramBalance > 0) {
  console.log(`Ram gets back Rs ${ramBalance}`);
} else {
  console.log("Ram is settled");
}

let left = -ramBalance;
let week = 0;

while (left > 0) {
  const pay = left < 1000 ? left : 1000;
  left = left - pay;
  week++;
  console.log(`Week ${week}: Ram pays Rs ${pay}`);
}