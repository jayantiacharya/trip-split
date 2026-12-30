/* 7. Make practice/meals.ts yourself (about 8 minutes). The output must be:

    [ 'Noodles', 'Rice and curry' ]
    1650

   a. Make an array called meals. It holds three objects, and each one has an item, an amount and a paidBy. Sita paid 600 for Noodles. Hari paid 900 for Rice and curry. Gita paid 150 for Juice.
   b. Use filter to keep the meals of Rs 500 or more.
   c. Use map to make a list of their items, and print it.
   d. Add up all three amounts with a for...of loop, and print the total. Use destructuring in the first line of the loop.
*/

const meals = [
    {
    "item": "Noodles",
    "amount": 600,
    "paidBy": "sita"
    }
    ,
    {
    "item": "Rice and Curry",
    "amount": 900,
    "paidBy": "Hari"
    },
    {
    "item": "juice",
    "amount": 150,
    "paidBy": "Gita"
    }
];

console.log(meals.filter((meal) => meal.amount >= 500));
console.log(meals.map((meal) => meal.item));


let total = 0;

for (const { amount } of meals) {
    total = total + amount;
}

console.log(total);
  
