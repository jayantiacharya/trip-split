 /*   Day 1: Rs 50
    Day 2: Rs 100
    Day 3: Rs 150
    Day 4: Rs 200
    Day 5: Rs 250 */

let day = 1;
let price = 0;
for(day=1; day<=5; day++){
    price += 50;
    console.log(`Day ${day}:Rs${price}`);
}