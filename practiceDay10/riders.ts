const rides = ["Sita", "Ram", "Ram", "Gita", "Ram"];
    const counts = new Map<string, number>(); 
    for (const name of rides) {
      if (counts.has(name)) {    
        counts.set(name, counts.get(name) + 1);  
      } else {
        counts.set(name, 1); 
      }
    }
    console.log(counts);
    console.log(counts.get("Sita"), counts.get("Hari"));
// counts is an empty map, if counts has the name it will add the count and if it doesnt have it will first add it and set the value to 1.

// Map(3) { 'Sita' => 1, 'Ram' => 3, 'Gita' => 1 }

    let most = "";
    let best = 0;
    for (const [name, count] of counts) {
      if (count > best) {
        most = name;    
        best = count;  
      }
    }
    console.log(`${most} rode ${best} times`); 
/*
1st iteration 
count = 1(sita's count), best = 0 1>0, most = sita, best 1 
2nd iteration
count = 3(Ram's count), best = 1(from 1st iteration), 3>1, most = Ram, best = 3
3rd iteration
count = 1(Gita's count), best = 3(from 2nd iteration), 1>3 false, it goes to console and prints ram since if block wont be executed anymore.
*/
