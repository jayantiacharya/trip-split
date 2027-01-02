
import { readFileSync } from "node:fs";

// 1. Calculate each person's share
function share(amount: number, parts: number) {
  if (amount < 0) {
    throw new Error(`Bad amount: ${amount}`);
  }

  return Math.round(amount / parts);
}

// 2. Display payment status
function status(name: string, balance: number) {
  if (balance < 0) {
    return `${name} owes ${rs(-balance)}`;
  } else if (balance > 0) {
    return `${name} gets back ${rs(balance)}`;
  } else {
    return `${name} is settled`;
  }
}

// 3. Create a weekly payment plan
function plan(name: string, owed: number, perWeek = 1000) {
  let left = owed;
  let week = 0;

  while (left > 0) {
    const pay = left < perWeek ? left : perWeek;

    left = left - pay;
    week++;

    console.log(`Week ${week}: ${name} pays ${rs(pay)}`);
  }
}

// 4. Format amounts
const rs = (amount: number) => `Rs ${amount}`;

// 5. Read command from terminal
function readCommand(word = "report") {
  return word.toLowerCase();
}

// 6. Trip information
const trip = "Pokhara trip";
const friends = ["Sita", "Hari", "Gita", "Ram"];

const command = readCommand(process.argv[2]);

// 7. Read expenses from JSON
const costs = JSON.parse(
  readFileSync("costs.json", "utf8")
);

// 8. Initialize everyone's balance
const balances: Record<string, number> = {
  Sita: 0,
  Hari: 0,
  Gita: 0,
  Ram: 0
};

// 9. Process every expense
for (const { amount, paidBy, sharedBy } of costs) {
  if (!friends.includes(paidBy)) {
    throw new Error(`Unknown friend: ${paidBy}`);
  }

  const each = share(amount, sharedBy.length);

  balances[paidBy] = balances[paidBy] + amount;

  for (const name of sharedBy) {
    balances[name] = balances[name] - each;
  }
}

// 10. Calculate total expenses
const amounts = costs.map((cost) => cost.amount);

const total = amounts.reduce(
  (sum, amount) => sum + amount,
  0
);

console.log(`${trip}: ${friends.length} people, ${rs(total)} spent`);

// 11. Run the requested command
switch (command) {
  case "report":
    for (const name of Object.keys(balances)) {
      console.log(status(name, balances[name]));
    }
    break;

  case "plan":
    for (const name of friends) {
      if (balances[name] < 0) {
        plan(name, -balances[name]);
      }
    }
    break;

  case "costs":
    for (const cost of [...costs].sort((a, b) => b.amount - a.amount)) {
      console.log(`${rs(cost.amount)} ${cost.item}, paid by ${cost.paidBy}`);
    }
    break;

  case "help":
    console.log("Commands: report, plan, costs, help");
    break;

  default:
    console.log(`Unknown command: ${command}`);
}
