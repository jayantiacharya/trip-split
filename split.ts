
function calculateTotal(amounts: number[]) {
  let total = 0;

  for (const amount of amounts) {
    total = total + amount;
  }

  return total;
}

function calculateShare(total: number, people: number) {
  return Math.round(total / people);
}

function calculateBalance(paid: number, share: number) {
  return paid - share;
}

function status(name: string, balance: number) {
  if (balance < 0) {
    return `${name} owes Rs ${-balance}`;
  } else if (balance > 0) {
    return `${name} gets back Rs ${balance}`;
  } else {
    return `${name} is settled`;
  }
}

function plan(name: string, owed: number, perWeek = 1000) {
  let left = owed;
  let week = 0;

  while (left > 0) {
    const pay = left < perWeek ? left : perWeek;

    left = left - pay;
    week++;

    console.log(`Week ${week}: ${name} pays Rs ${pay}`);
  }
}

const rs = (amount: number) => `Rs ${amount}`;

// Trip information
const trip = "Pokhara trip";
const people = 4;

const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;

// Calculate total
const total = calculateTotal([
  sitaPaid,
  hariPaid,
  gitaPaid,
  ramPaid
]);

// Calculate each person's share
const each = calculateShare(total, people);

// Calculate balances
const sitaBalance = calculateBalance(sitaPaid, each);
const hariBalance = calculateBalance(hariPaid, each);
const gitaBalance = calculateBalance(gitaPaid, each);
const ramBalance = calculateBalance(ramPaid, each);

// Display trip information
console.log(`${trip}: ${people} people, ${rs(total)} in all`);
console.log(`Each share: ${rs(each)}`);

// Check whether balances add up to zero
const check =
  sitaBalance + hariBalance + gitaBalance + ramBalance;

const message =
  check === 0 ? "Balances add up to 0" : "Balances are wrong";

console.log(message);

// Display everyone's payment status
console.log(status("Sita", sitaBalance));
console.log(status("Hari", hariBalance));
console.log(status("Gita", gitaBalance));
console.log(status("Ram", ramBalance));

// Ram's weekly payment plan
plan("Ram", -ramBalance);
