# Trip Split

A command-line expense-splitting application built with TypeScript and Node.js.

Trip Split helps friends manage shared trip expenses. It calculates how much each person paid, how expenses are shared, and who owes money or should receive money back.

## Features

- Store trip expenses in a separate `costs.json` file.
- Track who paid for each expense.
- Specify which friends share each expense.
- Calculate each person's balance automatically.
- Display a payment report.
- Generate a payment plan showing who pays whom.
- Display expenses sorted from highest to lowest.
- Provide help through command-line commands.

## Technologies Used

- TypeScript
- Node.js
- JSON
- Git and GitHub

## Project Structure

```text
trip-split/
├── costs.json
├── split.ts
├── package.json
└── README.md
```

## How to Run

Make sure Node.js and the required project dependencies are installed.

Run the application from the project directory:

```bash
node split.ts
```

You can also choose a specific command:

```bash
node split.ts plan
node split.ts costs
node split.ts help
```

## Available Commands

| Command | Description |
|---|---|
| `node split.ts` | Display the payment report and settlement instructions |
| `node split.ts plan` | Display a weekly payment plan |
| `node split.ts costs` | Display expenses from highest to lowest |
| `node split.ts help` | Display available commands |

## Example Output

For the example Pokhara trip, the total expenses are Rs 13,900, shared among four friends: Sita, Hari, Gita, and Ram.

The settlement instructions are:

```text
Sita pays Hari Rs 1200
Ram pays Hari Rs 700
Ram pays Gita Rs 400
```

These instructions show how the friends can settle their expenses.

## What I Learned

1. **Working with arrays and objects:** I learned how to store expenses as objects inside an array and use loops to process each expense. I also learned how to use `map()` and `reduce()` to extract and calculate information.

2. **Working with functions and JSON:** I learned how to organize code into reusable functions and read expense information from a JSON file. This helped me understand how to separate data from the program logic.

## Future Improvements

- Add support for creating multiple trips.
- Improve expense validation and error handling.
- Add a feature to record completed payments.

## Author

Jayanti Acharya

Built as a Week 2 TypeScript and Node.js learning project.
