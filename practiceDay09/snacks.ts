const snacks = ["chips", "nuts", "juice"];
    snacks.push("biscuits");  // ["chips","nuts","juice","biscuits"]
    snacks[1] = "noodles"; //["chips","noodles","juice","biscuits"]
    console.log(snacks.length);  //4
    console.log(snacks[1]);      // noodles
    console.log(snacks[snacks.length - 1]); // biscuits
    console.log(snacks[4]); // undefined

